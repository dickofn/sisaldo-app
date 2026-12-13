# Sisaldo site

Landing page and user guide for Sisaldo, published at <https://dickofn.github.io/sisaldo-app/>.
Indonesian at `/`, English at `/en/`. Built with Astro and Starlight, in the shape of the GasDist site.

Sisaldo is a spending and credit-card tracker for Android. Every figure stays on your own phone:
no account, no server, and no cloud unless you switch on Google Drive sync yourself.

| Task | Command |
|---|---|
| Install | `pnpm install` |
| Local preview while editing | `pnpm dev` |
| Check and build (what the deploy runs) | `pnpm build` |
| Serve the built site | `pnpm preview` |

Pushing to `main` deploys through `.github/workflows/deploy.yml`.

## Where things live

| Path | What |
|---|---|
| `src/components/Landing.astro` | The landing page, both languages (`src/pages/index.astro`, `src/pages/en/index.astro`) |
| `src/content/docs/panduan/` | Guide pages in Indonesian; `src/content/docs/en/panduan/` mirrors them in English |
| `src/components/Shot.astro` | A phone screenshot in the page's language with numbered markers |
| `src/assets/shots/{id,en}/*.png` + `manifest.json` | Screenshots and their marker boxes |
| `src/data/release.ts` | Version, size, release and test counts the pages quote |
| `public/privacy.html` | The privacy policy linked from Google Play and the OAuth consent screen. Its URL must not change. |

## Screenshots

Taken from a real build of Sisaldo v1.3.0 on an Android emulator, loaded with an invented demo
dataset through the app's own Import backup. Every name, card and amount in them is made up.
Markers are element boxes recorded at capture time, so they land in the right place in both languages.

## About this repository

Sisaldo is a personal app. The app's source is not public; this repository holds the site and the
last APK release (v1.3.0). Later versions ship through Google Play. Issues and pull requests here
will not be answered.
