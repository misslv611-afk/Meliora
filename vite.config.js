import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  css: {
    // Figma exports use slash-delimited custom-property tokens in arbitrary Tailwind values.
    // Preserve the generated CSS until those token names are normalized.
    minify: false,
  },
});
