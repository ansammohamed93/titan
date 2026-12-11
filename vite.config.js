import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pages serves docs/ at /titan/, so the base has to match the repo name.
export default defineConfig({
  base: "/titan/",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});
