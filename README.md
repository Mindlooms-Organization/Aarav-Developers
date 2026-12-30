# Arav Contracts Limited — Combined 3-Website Next.js App

One single Next.js project hosting the catalog and all three website versions under one domain:

- `/` — Simple catalog page
- `/v1` — Editorial Bright (Current main build)
- `/v2` — Material Study (Material edition)
- `/v3` — Evening Classic (Previous edition)
- `/api/enquiry` — Shared enquiry endpoint

## Local Run

```bash
npm install
npm run build
npm start
```

## Deploy (Vercel)

Push this folder as its own repo (or set Vercel Root Directory to `arav threewebsite`), and deploy with the default Next.js preset.
