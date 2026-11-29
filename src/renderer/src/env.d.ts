/// <reference types="vite/client" />

interface Window {
  api: {
    health: () => Promise<string>;
  };
}
