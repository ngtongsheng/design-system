import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // For an app whose content policy allows no `data:` URLs.
  build: { assetsInlineLimit: 0 },
});
