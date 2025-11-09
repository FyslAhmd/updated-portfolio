"use client";

import { useEffect, useRef } from "react";

export function PhysicsCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current) return;

    let Matter: any;
    let engine: any;
    let render: any;
    let runner: any;

    const initMatter = async () => {
      // Dynamically import Matter.js on client side only
      Matter = await import("matter-js");
      
      // Import plugins
      await import("matter-attractors");
      await import("matter-wrap");
      
      Matter.use("matter-attractors");
      Matter.use("matter-wrap");

      const dimensions = {
        width: window.innerWidth,
        height: window.innerHeight,
      };

      // Create engine
      engine = Matter.Engine.create();
      engine.world.gravity.y = 0;
      engine.world.gravity.x = 0;
      engine.world.gravity.scale = 0.1;

      // Create renderer
      render = Matter.Render.create({
        element: canvasRef.current!,
        engine: engine,
        options: {
          showVelocity: false,
          width: dimensions.width,
          height: dimensions.height,
          wireframes: false,
          background: "transparent",
        },
      });

      // Create runner
      runner = Matter.Runner.create();

      // Create world
      const world = engine.world;
      world.gravity.scale = 0;

      // Create attractive body
      const attractiveBody = Matter.Bodies.circle(
        render.options.width / 2,
        render.options.height / 2,
        Math.max(dimensions.width / 25, dimensions.height / 25) / 2,
        {
          render: {
            fillStyle: "#000",
            strokeStyle: "#000",
            lineWidth: 0,
          },
          isStatic: true,
          plugin: {
            attractors: [
              function (bodyA: any, bodyB: any) {
                return {
                  x: (bodyA.position.x - bodyB.position.x) * 1e-6,
                  y: (bodyA.position.y - bodyB.position.y) * 1e-6,
                };
              },
            ],
          },
        }
      );

      Matter.World.add(world, attractiveBody);

      // Add bodies
      for (let i = 0; i < 60; i += 1) {
        const x = Matter.Common.random(0, render.options.width);
        const y = Matter.Common.random(0, render.options.height);
        const s =
          Matter.Common.random() > 0.6
            ? Matter.Common.random(10, 80)
            : Matter.Common.random(4, 60);
        const polygonNumber = Matter.Common.random(3, 6);

        const body = Matter.Bodies.polygon(x, y, polygonNumber, s, {
          mass: s / 20,
          friction: 0,
          frictionAir: 0.02,
          angle: Math.round(Math.random() * 360),
          render: {
            fillStyle: "#222222",
            strokeStyle: "#000000",
            lineWidth: 2,
          },
        });

        Matter.World.add(world, body);

        const r = Matter.Common.random(0, 1);
        
        const circle1 = Matter.Bodies.circle(x, y, Matter.Common.random(2, 8), {
          mass: 0.1,
          friction: 0,
          frictionAir: 0.01,
          render: {
            fillStyle: r > 0.3 ? "#27292d" : "#444444",
            strokeStyle: "#000000",
            lineWidth: 2,
          },
        });

        Matter.World.add(world, circle1);

        const circle2 = Matter.Bodies.circle(x, y, Matter.Common.random(2, 20), {
          mass: 6,
          friction: 0,
          frictionAir: 0,
          render: {
            fillStyle: r > 0.3 ? "#334443" : "#222222",
            strokeStyle: "#111111",
            lineWidth: 4,
          },
        });

        Matter.World.add(world, circle2);

        const circle3 = Matter.Bodies.circle(x, y, Matter.Common.random(2, 30), {
          mass: 0.2,
          friction: 0.6,
          frictionAir: 0.8,
          render: {
            fillStyle: "#191919",
            strokeStyle: "#111111",
            lineWidth: 3,
          },
        });

        Matter.World.add(world, circle3);
      }

      // Add mouse control
      const mouse = Matter.Mouse.create(render.canvas);

      Matter.Events.on(engine, "afterUpdate", function () {
        if (!mouse.position.x) return;
        Matter.Body.translate(attractiveBody, {
          x: (mouse.position.x - attractiveBody.position.x) * 0.12,
          y: (mouse.position.y - attractiveBody.position.y) * 0.12,
        });
      });

      // Handle resize
      const handleResize = () => {
        render.canvas.width = window.innerWidth;
        render.canvas.height = window.innerHeight;
      };

      let resizeTimeout: NodeJS.Timeout;
      const debouncedResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 250);
      };

      window.addEventListener("resize", debouncedResize);

      // Start simulation
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);

      return () => {
        window.removeEventListener("resize", debouncedResize);
      };
    };

    initMatter();

    return () => {
      if (render) {
        Matter.Render.stop(render);
        Matter.Runner.stop(runner);
        Matter.Engine.clear(engine);
      }
    };
  }, []);

  return <div ref={canvasRef} className="absolute inset-0 hidden md:block" id="wrapper-canvas" />;
}
