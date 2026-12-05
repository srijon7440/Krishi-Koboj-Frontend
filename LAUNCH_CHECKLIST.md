# Krishi Koboj — competition demo checklist

## Local preview

```sh
npm ci
npm test
npm run dev
```

Open the local URL. No API keys or environment variables are required. Dependencies must already be installed to run without internet.

## Showcase checks

- [ ] Home and language toggle work.
- [ ] Farm setup offers all 64 districts, with 25 bundled upazilas and district-wide selection elsewhere.
- [ ] Sample location uses local coordinates without device GPS permission.
- [ ] Dashboard displays clearly labelled fictional weather.
- [ ] Dhaka: select no symptoms for green, symptoms for amber, near harvest for red.
- [ ] Sylhet: sample rain; Chattogram: sample wind.
- [ ] Crop Doctor photo preview and catalogue stay local; arithmetic is demo-only.
- [ ] Harvest and marketplace listings remain local to the browser.
- [ ] Test `npm run lint`, `npm run build`, and `npm run preview` on the competition computer.
- [ ] After loading the application, disable external internet access and confirm the flows continue.

## Future public launch (not completed)

Use actual reviewed data only when permitted; obtain agricultural expert review, implement authentication and server-side validation, verify safety and registrations, secure user data, and confirm weather and administrative data coverage. This package is not a production agricultural or commercial tool.
