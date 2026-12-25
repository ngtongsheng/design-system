import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site under the repo name.
  base: "/design-system/",
  plugins: [react()],
});
