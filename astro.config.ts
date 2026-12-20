import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// GitHub Actions では configure-pages が公開先URLを渡す（独自ドメイン設定時も自動で追従する）。
// ローカルでは下の既定値を使う。
export default defineConfig({
  site: process.env.SITE_URL || "https://hisashi-kato-v2.github.io",
  base: process.env.BASE_PATH ?? "/hisashi-kato-v2",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
