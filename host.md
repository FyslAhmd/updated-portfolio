# Hosting Guide — `faysalpatwary.com` (Ubuntu VPS + PM2 + Nginx)

This guide walks through deploying this Next.js 16 portfolio (`updated-portfolio`) onto your existing Ubuntu 24.04 VPS (`ssh stylecity`) alongside `stylecity`, running on **port `3002`** behind **Nginx** with free **HTTPS (Let's Encrypt)**.

---

## Architecture Overview

| Setting | Value |
| :--- | :--- |
| **Server** | `ssh stylecity` (`faysal@srv1671206`, Ubuntu 24.04.5 LTS) |
| **App Directory** | `/var/www/portfolio` |
| **PM2 Process Name** | `portfolio` |
| **Internal Port** | `127.0.0.1:3002` |
| **Domain** | `faysalpatwary.com` & `www.faysalpatwary.com` |
| **Reverse Proxy** | Nginx + Certbot (HTTPS) |
| **Node.js Requirement** | Node.js `>= 20.9` (Next.js 16) |

---

## Step 1: Pre-Deployment Local Checks (Optional)

Before pushing to GitHub and deploying, double-check two project settings locally:

1. **Update canonical domain for SEO/OpenGraph**:
   In `src/constants/site-config.ts`, update `url` from `https://faysalahmad.dev` to `https://faysalpatwary.com`.
2. **Push latest code to GitHub**:
   Make sure your latest changes are pushed to `FyslAhmd/updated-portfolio`.

---

## Step 2: Configure DNS Records for `faysalpatwary.com`

In your domain registrar's DNS dashboard (Namecheap, Cloudflare, GoDaddy, etc.), add these records pointing to your VPS public IPv4 address:

| Type | Host / Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `<YOUR_VPS_IP>` | Auto / 300 |
| `A` | `www` | `<YOUR_VPS_IP>` | Auto / 300 |

> **Tip:** Find your VPS IP by running `curl -4 ifconfig.me` on the server.
> If you use Cloudflare, set Proxy Status to **DNS only (gray cloud)** until Certbot finishes issuing the SSL certificate.

Verify DNS propagation from your local machine or server:

```bash
dig +short faysalpatwary.com
dig +short www.faysalpatwary.com
```

Both should return `<YOUR_VPS_IP>`.

---

## Step 3: SSH Into Your Server & Verify Environment

Connect to your VPS:

```bash
ssh stylecity
```

Check your Node.js version and confirm port `3002` is free:

```bash
node -v
ss -tulpn | grep 3002
```

- `node -v` must be **v20.9.0 or newer** (e.g., v20.x or v22.x) for Next.js 16.
- `ss -tulpn | grep 3002` should return empty output (meaning port `3002` is free). If it is already used, pick another free port (e.g. `3003`) and use it consistently below.

---

## Step 4: Clone the Repository into `/var/www/portfolio`

Create the directory with `faysal` ownership (matching `/var/www/stylecity`):

```bash
sudo mkdir -p /var/www/portfolio
sudo chown -R faysal:faysal /var/www/portfolio
```

Clone the project:

```bash
# Using HTTPS (works immediately for public repos)
git clone https://github.com/FyslAhmd/updated-portfolio.git /var/www/portfolio

# OR using SSH (if your VPS has an SSH key added to GitHub)
# git clone git@github.com:FyslAhmd/updated-portfolio.git /var/www/portfolio
```

Move into the project folder:

```bash
cd /var/www/portfolio
```

---

## Step 5: Configure Environment Variables

The contact form API (`src/app/api/contact/route.ts`) uses **Resend** to send emails and requires `RESEND_API_KEY`.

Create `.env.local` in `/var/www/portfolio`:

```bash
nano /var/www/portfolio/.env.local
```

Add the following content:

```env
RESEND_API_KEY=re_your_actual_resend_api_key_here
```

Save and exit (`Ctrl + O`, `Enter`, `Ctrl + X`), then restrict file permissions:

```bash
chmod 600 /var/www/portfolio/.env.local
```

---

## Step 6: Install Dependencies & Build for Production

```bash
cd /var/www/portfolio
npm ci
npm run build
```

Verify the build succeeds without TypeScript or Next.js errors.

> **Low-RAM note:** Your server currently shows ~19% RAM usage, so `npm run build` should run comfortably. If a build ever gets killed due to memory, ensure swap is enabled or run `NODE_OPTIONS="--max-old-space-size=1536" npm run build`.

---

## Step 7: Run the App on Port `3002` with PM2

Create a PM2 ecosystem file in `/var/www/portfolio` so the port, host binding, and restarts are cleanly managed:

```bash
cat << 'EOF' > /var/www/portfolio/ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: "portfolio",
      cwd: "/var/www/portfolio",
      script: "node_modules/next/dist/bin/next",
      args: "start -H 127.0.0.1 -p 3002",
      env: {
        NODE_ENV: "production",
        PORT: 3002,
      },
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
    },
  ],
};
EOF
```

Start the app with PM2 and save the process list so it auto-starts after a server reboot:

```bash
pm2 start /var/www/portfolio/ecosystem.config.cjs
pm2 save
pm2 status
```

You should now see `city-backend`, `stylecity-frontend`, and `portfolio` all `online`.

Test locally on the server:

```bash
curl -I http://127.0.0.1:3002
```

You should see `HTTP/1.1 200 OK`.

> **Note:** Because the app binds to `127.0.0.1:3002`, you do **not** need to open port `3002` in UFW. All external traffic will flow safely through Nginx on ports `80` and `443`.

---

## Step 8: Configure Nginx Reverse Proxy

Create a new Nginx site configuration for `faysalpatwary.com`:

```bash
sudo nano /etc/nginx/sites-available/faysalpatwary.com
```

Paste the following configuration:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name faysalpatwary.com www.faysalpatwary.com;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript image/svg+xml;

    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache immutable Next.js static assets
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3002;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

Enable the site, test the Nginx config, and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/faysalpatwary.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

Test `http://faysalpatwary.com` in your browser before enabling HTTPS.

---

## Step 9: Enable Free HTTPS (SSL) with Certbot

Make sure Certbot and its Nginx plugin are installed (skip if already installed for `stylecity`):

```bash
sudo apt update
sudo apt install -y certbot python3-certbot-nginx
```

Issue and auto-configure the SSL certificate for both the root domain and `www`:

```bash
sudo certbot --nginx -d faysalpatwary.com -d www.faysalpatwary.com
```

Follow the prompts (enter your email, agree to terms, and choose to redirect HTTP to HTTPS if asked).

Verify automatic SSL renewal works:

```bash
sudo certbot renew --dry-run
```

Your site should now be live at **https://faysalpatwary.com**!

---

## Step 10: Verify Firewall & Reboot Safety

Confirm UFW allows Nginx (ports `80` and `443`) and PM2 startup is configured:

```bash
sudo ufw status
```

If you have not already configured PM2 to run on boot for this VPS, run `pm2 startup` and execute the `sudo env ...` command it prints, followed by `pm2 save`.

> **Note:** Your SSH banner showed `*** System restart required ***`. After you verify everything works and `pm2 save` is done, you can safely reboot later (`sudo reboot`) and confirm all three PM2 apps come back online automatically.

---

## Updating & Redeploying Later

Whenever you push new changes to GitHub, SSH into the server and run:

```bash
ssh stylecity
cd /var/www/portfolio
git pull origin main
npm ci
npm run build
pm2 reload portfolio
```

*(If your default branch is `master`, replace `main` with `master`.)*

---

## Troubleshooting

| Issue | Command / Fix |
| :--- | :--- |
| **App not loading / 502 Bad Gateway** | Check if PM2 app is running: `pm2 status` and `pm2 logs portfolio --lines 50` |
| **Nginx errors** | Run `sudo nginx -t` and inspect `sudo tail -n 50 /var/log/nginx/error.log` |
| **Port 3002 already in use** | Run `ss -tulpn \| grep 3002`, choose a free port (e.g., `3003`), update `ecosystem.config.cjs` and `/etc/nginx/sites-available/faysalpatwary.com`, then restart PM2 & reload Nginx |
| **Contact form returns 500** | Verify `RESEND_API_KEY` in `/var/www/portfolio/.env.local`, then restart PM2 (`pm2 restart portfolio --update-env`) |
| **Certbot fails DNS challenge** | Confirm `dig +short faysalpatwary.com` and `dig +short www.faysalpatwary.com` both point to your VPS IP and Cloudflare proxy (if used) is paused during issuance |
| **Node version too old for Next 16** | Upgrade Node to v20 LTS or v22 LTS (via `nvm` or NodeSource), reinstall dependencies (`npm ci`), rebuild (`npm run build`), and restart PM2 |
