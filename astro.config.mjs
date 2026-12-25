// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://lambdalisue.com",
  // The default joins a word and a link that stand on two lines.
  compressHTML: true,
  vite: {
    build: {
      // Inlining would put font slices no page needs into the stylesheet.
      assetsInlineLimit: 0,
    },
  },
  i18n: {
    locales: ["en", "ja"],
    defaultLocale: "en",
  },
});
