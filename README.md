# Krishi Koboj (কৃষি কবচ) — competition frontend demo

A React + Vite agricultural assistance and buyer marketplace prototype for Bangladesh.

**This edition is frontend-only.** Weather, location selection, crop guidance, and the marketplace run on local data and browser state. No external API calls, backend, API credentials or real GPS are required. All sample weather is fictional and must not be used for real agricultural decisions.

## Run the project

From this folder, using Node.js and npm:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite. Installing dependencies may require an internet connection once; the running application does not require external data connections.

```bash
npm test
npm run lint
npm run build
npm run preview
```

## Features

- Bilingual Bangla/English home, farm setup, dashboard, Crop Doctor, harvest and marketplace.
- All 64 bundled district choices and the 25 existing bundled upazilas. For other areas select District-wide. Optional sample-location button uses local reference coordinates, not device GPS.
- Fictional current weather and three-day forecast. Dhaka and most districts use a dry scenario; Sylhet shows sample rain; Chattogram shows sample wind.
- Traffic-light demonstration using sample weather, reported symptoms and harvest timing. On a dry scenario, select no symptoms for green, symptoms for amber, or near harvest for red.
- Local Crop Doctor reference catalogue, photo preview and conditional arithmetic demonstration. No image uploads or AI diagnosis. Never use the demo as real pesticide advice.
- Harvest listings saved in browser localStorage. The separate buyer marketplace shows six fictional individual farmers, plus harvest offers saved on the same device. Includes bilingual search, crop and district filters and price/quantity sorting. No real transactions or contact.

## Project structure

The original folder and file layout is retained.

```text
src/
├── components/
│   ├── common/
│   ├── farmer/
│   ├── medicine/
│   └── buyer/
├── data/
├── hooks/
├── pages/
├── services/
├── utils/
├── styles/
├── assets/
├── App.jsx
├── index.css
└── main.jsx
```

## Local service boundaries

- `services/weatherService.js`: generates fictional current, hourly and daily weather in the existing normalized shape. `hooks/useFarmWeather.js` refreshes locally.
- `services/locationService.js`: returns bundled district and upazila data; `hooks/useLocations.js` uses the local directory.
- `services/apiClient.js`: retained compatibility filename, now only an in-memory mock for reserved farm operations. It contains no HTTP transport.
- `services/farmService.js`: reserved local farm create/get functions.
- `services/pesticideService.js`: local reference catalogue.
- `services/marketService.js`: browser-only harvest storage.
- `services/buyerService.js`: read-only buyer offers from `data/buyerData.js` and same-device harvest storage. `pages/BuyerMarketplace.jsx`, `components/buyer/BuyerListingCard.jsx`, `utils/buyerFilters.js` and `styles/buyer.css` separate presentation, filtering and styling.

External DAE reference hyperlinks are optional manual links, not data integrations. The existing source data and asset files remain bundled.

## Safety and limitations

Weather and spray screening are demonstrations, not forecasts, diagnosis, treatment recommendations, or approval to spray. Crop Doctor contains historical reference products, not verified current registrations, and the calculator demonstrates arithmetic only. Review with agricultural professionals before any real deployment. No actual GAP certification, accounts, shared orders, payments, or backend persistence.

`BACKEND_HANDOFF.md` documents future integration boundaries; none is activated in this edition. No `.env` setup is needed. `LAUNCH_CHECKLIST.md` covers the competition demo verification and future launch limitations.
