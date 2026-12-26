import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Figma exports contain slash-delimited custom-property tokens that Lightning CSS
    // cannot parse during minification. Keep the generated CSS unchanged for now.
    cssMinify: false,
  },
});
