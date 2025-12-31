# WtyBill - Static Website Project

A simple TypeScript + Vite counter application ready for deployment.

## Quick Start

### Development
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Deployment

This project is configured for easy deployment to **Netlify** (no GCP needed for static sites).

**See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment instructions.**

### Quick Deploy Steps:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Option A: Drag `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Option B: Connect your Git repository at [netlify.com](https://netlify.com)

3. **Connect Squarespace Domain**:
   - In Netlify: Add custom domain
   - In Squarespace: Update DNS records with Netlify's values

## Project Structure
```
wtybill/
├── src/
│   ├── main.ts          # Main application logic
│   └── vite-env.d.ts    # TypeScript declarations
├── public/              # Static assets
│   ├── style.css
│   ├── fonts/
│   └── *.svg
├── index.html           # Entry HTML file
├── netlify.toml         # Netlify deployment config
├── package.json
└── tsconfig.json
```

## Technologies Used
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Vanilla JS** - No framework dependencies

## Why No GCP?
For static sites without backend:
- ✅ **Use**: Netlify, Vercel, GitHub Pages (free, optimized for static content)
- ❌ **Skip**: GCP, AWS, Azure (overkill for static sites, unnecessary cost)

## License
MIT

