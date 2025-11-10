import federation from "@originjs/vite-plugin-federation";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "mfe2",
      filename: "remoteEntry.js",
      exposes: {
        "./App2": "./src/App2.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 5175,
  },
  build: {
    target: "esnext",
    modulePreload: false,
    minify: false,
    cssCodeSplit: false,
  },
});
