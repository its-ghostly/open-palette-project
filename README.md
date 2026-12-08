# Open Palette Project

Youth-run nonprofit website — volunteer artwork into postcards that spread art and joy.

## Local development

```bash
npm install
npm run dev
```

## Live links

- Repo: https://github.com/its-ghostly/open-palette-project
- Temporary GitHub Pages URL redirects to the custom domain once DNS is connected
- Custom domain: https://openpaletteproject.com (after Wix DNS is updated)

## Connect Wix domain → GitHub Pages

In Wix: **Domains** → `openpaletteproject.com` → **Manage DNS records** (or DNS settings).

### 1. Apex domain (`openpaletteproject.com`)

Add these **A** records (remove conflicting Wix A/CNAME records for `@` / root if Wix asks):

| Type | Host / Name | Value |
|------|-------------|-------|
| A | `@` (or blank / root) | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

### 2. Optional `www`

| Type | Host / Name | Value |
|------|-------------|-------|
| CNAME | `www` | `its-ghostly.github.io` |

DNS can take a few minutes to a few hours. After it resolves, in GitHub → repo → **Settings → Pages**, enforce HTTPS when the certificate becomes available.

## Configure forms

Edit `src/config/forms.ts` for Google Form URLs and optional Formspree contact endpoint.
