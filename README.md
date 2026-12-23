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
| `src/components/LeftOver.astro` | The working Left over block in the landing page's first view |
| `src/components/Shot.astro` | A phone screenshot in the page's language with numbered markers |
| `src/components/Pro.astro` | Marks a Pro feature, or a limit of the free version, on a guide page |
| `src/components/GetApp.astro` | How to get the app: the closed test's steps, or one Google Play button |
| `src/data/play.ts` | **The one place to change when the app goes public:** put the Play address in `store` |
| `src/assets/shots/{id,en}/*.png` + `manifest.json` | Screenshots and their marker boxes |
| `src/data/release.ts` | Version, release and test counts, the free limit and the Pro price the pages quote |
| `src/styles/tokens.css` | The app's look, Stabilo: lime highlighter, ink on paper, Plus Jakarta Sans, light and dark |
| `public/privacy.html` | The privacy policy linked from Google Play and the OAuth consent screen. Its URL must not change. |

## Screenshots

Taken from builds of Sisaldo v1.6.0, v1.7.0 and v1.8.0 on a folded foldable emulator (1080 x 2092), with its clock on
13 December 2026, loaded with an invented demo dataset through the app's own Import backup. Every name, card and amount in them is made up.
The interest, Adjusted and Paid back entries were made in the app itself, with interest turned on on 10 December.
`dashboard-example` is the exception: it shows the example data that comes with the app (Coba data contoh), so its names and
figures differ from the other pictures.
Markers are element boxes recorded at capture time, so they land in the right place in both languages.

## About this repository

Sisaldo is a personal app. The app's source is not public; this repository holds the site only.
Sisaldo ships through Google Play. Issues and pull requests here
will not be answered.
