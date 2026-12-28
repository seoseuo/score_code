import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL(".", import.meta.url)),
        fileURLToPath(new URL("../projects.json", import.meta.url)),
        fileURLToPath(new URL("../ScoreAndCode_webp", import.meta.url)),
      ],
    },
  },
});
