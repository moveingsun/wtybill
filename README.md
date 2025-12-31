# wtybill

A simple counter application built with TypeScript and Vite.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deploy

This project is configured for Cloudflare Pages deployment.

### Cloudflare Pages Configuration:
- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Build output directory**: `dist`

The `wrangler.toml` file configures the deployment settings.

