# KrishiKoboch — future backend handoff

The competition edition deliberately contains no external API transport, real GPS or connected backend. The original service files and return shapes remain so integration can happen after competition permission.

## Architecture

- `App.jsx`: navigation, active farm state, language, and shared demo weather.
- `data/districts.js`: 64 bilingual local district reference points; approximate coordinates, not farm GPS.
- `data/locations.js`, `data/weatherLocations.js`: original 25 locally bundled upazilas.
- `services/locationService.js`, `hooks/useLocations.js`: local directory only. Future reviewed full directory can use the existing row shape and normalization helpers.
- `services/weatherService.js`, `hooks/useFarmWeather.js`: local fictional weather returning `{isDemo, current, hours, days}`. Replace the provider only after approval and retain the normalized UI contract.
- `services/apiClient.js`: local in-memory mock; no HTTP transport.
- `services/farmService.js`: reserved local create/get farm operations.
- `services/marketService.js`: `listHarvests`, `saveHarvest`, `deleteHarvest` use localStorage.
- `services/buyerService.js`: `listBuyerOffers()` returns `{items, localUnavailable}`; each item extends the harvest shape with `source` and `farmer: {id, name, nameBn}`. Currently merges six fictional farmer offers with same-device harvests. After competition approval replace the service body with authenticated/authorized backend reads returning public farmer profiles and offer data. Local listings currently have an anonymous local farmer label; no identity verification, remote synchronization or purchase flow.
- `pages/BuyerMarketplace.jsx`, `components/buyer/BuyerListingCard.jsx`, `utils/buyerFilters.js`, `data/buyerData.js`, `styles/buyer.css`: independent buyer page, listing component, filter logic, fixture data and scoped styles. App navigation exposes the buyer page directly from home without farm setup.
- `utils/`: domain logic independent of React. All current weather-based decisions are demonstrations.

## Future integration (not implemented)

Once competition rules permit, a real backend can be connected through these service boundaries. Suggested future modules: verified authentication, farm records, reviewed locations and weather, harvest listings, traceability logs and buyer accounts. Add server-side validation, authentication, authorization, privacy protections and maintained agronomic reference data. Keep credentials on the server. No backend configuration is necessary for this edition.

Do not use fictional weather, sample locations, sample scores or conditional dosage arithmetic as real agricultural recommendations or certification. Obtain expert review before deployment.
