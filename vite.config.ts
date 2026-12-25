import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  // GitHub Pages serves the site under the repo name.
  base: "/design-system/",
  plugins: [react()],
  // The fixture app is tested where scripts/smoke.sh installs it; here it has no installed library.
  test: { exclude: [...configDefaults.exclude, "test/fixtures/**"] },
});
