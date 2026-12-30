# శ్రీ తెలుగు పంచాంగం v4.0 — Deployment

A compact Telugu Panchangam Progressive Web App (PWA). It includes the v3.0
transcribed records for 1 January–31 December 2027 and 30 December 2026, Telugu
and English transliteration search, monthly and festival views, a date-specific
share link, and offline caching. It is static: no server runtime, login,
database, analytics, or third-party API is required.

## Deploy to GitHub Pages

1. Download and extract the ZIP.
2. Sign in to https://github.com and open https://github.com/new.
3. Create a public repository named `panchangam` (or another name you prefer).
4. Upload **all contents** of the extracted `Panchangam_v4` folder to the root of
   your repository, retaining the `icons` folder. Use Add file → Upload files,
   then Commit changes. Do NOT upload only the ZIP. The repository root should
   directly contain `index.html`, `manifest.json`, `sw.js`, `icons/` and
   optionally `.nojekyll` and this README.
5. In the repository, open Settings → Pages → Build and deployment. Choose
   Deploy from a branch, select `main` (or the default branch) and `/ (root)`,
   then Save. GitHub Pages may take a few minutes.
6. Open the URL shown in the Pages settings. For a project named `panchangam`,
   it is normally `https://YOUR-GITHUB-USERNAME.github.io/panchangam/`.
   Open the link using HTTPS at least once with an internet connection.

## Install / use

- **iPhone/iPad Safari:** open the live HTTPS URL → Share → Add to Home Screen.
  If the OS offers Open as Web App, leave it enabled.
- **Android Chrome:** open URL, use the browser menu's Install app or Add to Home
  screen option when available.
- **Windows/macOS Chrome or Edge:** use the install icon/menu if the browser offers it.
- **macOS Safari:** use Add to Dock on supported OS/browser versions.
- **Firefox, Samsung Internet and other modern browsers:** use the live URL
  directly; installation and offline functionality depend on the platform.

The app will still work as a normal website even if installation is not supported.
Once the footer confirms offline readiness, the cached app can function offline;
browsers can clear cached data, so offline availability is not guaranteed forever.
Do not expect full PWA features from a local file or Files-app preview.

## Local test

Open `index.html` directly for the standalone daily/calendar/search functions.
To test all files locally, run `python3 -m http.server 8000` inside the extracted
folder and visit `http://localhost:8000` on the same device. Service workers work
with HTTPS and localhost, not arbitrary HTTP or file:// addresses.

## Data and limits

- The data was carried forward from v3.0, which was manually transcribed from
  supplied calendars and has not been independently verified.
- January–September Varjyam, some transitions, many sunrise/sunset times,
  yoga, karana and durmuhurtham entries were not transcribed in v3.0. Unavailable
  entries are clearly marked. The full original calendar photographs are not
  included. The tiny traditional emblem and decorative floral motifs remain.
- The weekday Rahukalam schedule is an explicitly labeled general reference,
  not location-specific. Do not rely on it for auspicious timing.
- Dates use IST regardless of device timezone. Date range is intentionally not
  extrapolated beyond the records provided.
- For updates, replace files in the same repository and change the cache
  version in `sw.js` if any cached assets change. The HTML is self-contained;
  future calendar years can be appended in its embedded calendar-data JSON.
  An already-open old version may need a reload/close-and-reopen.
- As with any public GitHub Pages site, everything uploaded is publicly visible.
  No private calendar images are included.

## Files

- `index.html`: Complete web application (HTML, CSS, JS and embedded calendar
  data together, no external runtime dependencies).
- `manifest.json`: App install metadata.
- `sw.js`: Offline cache.
- `icons/`: Original devotional launcher icon in installable sizes.
- `.nojekyll`: Optional GitHub Pages static hosting configuration.
