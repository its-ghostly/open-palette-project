# Open Palette Project

Youth-run nonprofit website for the Palette Project — turning volunteer artwork into postcards that spread art and joy.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Configure forms

Edit [`src/config/forms.ts`](src/config/forms.ts):

- `boardPosition`, `volunteer`, `submitPostcards`, `startChapter` — paste Google Form URLs
- `contactEndpoint` — optional Formspree endpoint (`https://formspree.io/f/xxxxxx`); otherwise the contact form opens a mailto draft

Org details live in [`src/config/site.ts`](src/config/site.ts).
