// Suppress hydration warnings caused by browser extensions
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError = console.error;
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Hydration failed') ||
        args[0].includes('hydrated') ||
        args[0].includes('bis_skin_checked'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
}

export {};
