# infinitumai.com

Marketing site for Infinitum AI: ARCHITECT and the Keter, Tiferet and Yesod models.

- Zero-dependency static build: `node build.mjs` renders `src/` into `public/`.
- Deployed on Vercel (`vercel.json`).
- Analytics: official Amplitude Browser SDK 2.49.2, vendored in `src/assets/vendor/`. US region, page views and sessions only. Set the **public** key as the Vercel env var `AMPLITUDE_API_KEY`; without it analytics stays off. Never put the Amplitude secret key here.
