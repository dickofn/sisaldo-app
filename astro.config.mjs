// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";

/** @param {string} label @param {Record<string, string>} translations @param {string} dir */
const section = (label, translations, dir) => ({ label, translations, items: [{ autogenerate: { directory: `panduan/${dir}` } }] });

export default defineConfig({
  site: "https://dickofn.github.io",
  base: "/sisaldo-app",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: { id: "Panduan Sisaldo", en: "Sisaldo guide" },
      description: "Sisa uang yang sebenarnya, setelah semua tagihan kartu dihitung.",
      logo: { src: "./src/assets/logo.svg" },
      favicon: "/favicon.svg",
      defaultLocale: "root",
      locales: {
        root: { label: "Bahasa Indonesia", lang: "id" },
        en: { label: "English", lang: "en" },
      },
      social: [{ icon: "email", label: "dickofn@gmail.com", href: "mailto:dickofn@gmail.com" }],
      customCss: ["./src/styles/tokens.css", "./src/styles/guide.css"],
      expressiveCode: {
        themes: ["github-light", "github-dark"],
        styleOverrides: {
          borderRadius: "8px",
          borderColor: "var(--rule)",
          codeBackground: "var(--panel)",
          frames: { shadowColor: "transparent", frameBoxShadowCssValue: "none" },
        },
        // Formulas and small drawings: nothing to copy, and a phone reads them whole.
        frames: { showCopyToClipboardButton: false },
        defaultProps: { wrap: true },
      },
      lastUpdated: false,
      credits: false,
      plugins: [starlightLinksValidator()],
      sidebar: [
        section("Mulai", { en: "Getting started" }, "mulai"),
        section("Dompet dan uang", { en: "Wallets and money" }, "uang"),
        section("Kartu", { en: "Cards" }, "kartu"),
        section("Transaksi", { en: "Transactions" }, "transaksi"),
        section("Anggaran dan kategori", { en: "Budgets and categories" }, "anggaran"),
        section("Saran dan widget", { en: "Suggestions and widget" }, "otomatis"),
        section("Cara angka dihitung", { en: "How the figures work" }, "angka"),
        section("Backup dan update", { en: "Backup and updates" }, "data"),
        section("Bantuan", { en: "Help" }, "bantuan"),
      ],
    }),
  ],
});
