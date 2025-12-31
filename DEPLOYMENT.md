# Deployment Guide for WtyBill Static Site

## Overview
This guide will help you deploy your static TypeScript/Vite site to Netlify and connect it to your Squarespace domain.

## Prerequisites
- A Netlify account (free tier is sufficient)
- Access to your Squarespace domain DNS settings
- Git repository (GitHub, GitLab, or Bitbucket)

---

## Option 1: Deploy via Netlify (Recommended)

### Step 1: Prepare Your Code
1. Build your project locally to test:
   ```bash
   npm install
   npm run build
   ```

2. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Click "Add new site" → "Import an existing project"
3. Connect your Git provider (GitHub)
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Click "Deploy site"

### Step 3: Connect Your Squarespace Domain
1. In Netlify, go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter your domain (e.g., `yourdomain.com`)
4. Netlify will provide DNS records to configure

5. In Squarespace:
   - Go to your domain settings
   - Navigate to "Advanced DNS Settings" or "DNS Settings"
   - Add the following records provided by Netlify:
     - **A Record**: Points to Netlify's load balancer IP
     - **CNAME Record**: `www` points to your Netlify site URL
   
6. Wait for DNS propagation (can take up to 48 hours, usually much faster)

### Step 4: Enable HTTPS
- Netlify automatically provisions SSL certificates via Let's Encrypt
- Go to "Domain settings" → "HTTPS" → "Verify DNS configuration"
- Enable "Force HTTPS" after SSL is provisioned

---

## Option 2: Manual Deploy (No Git Required)

### Using Netlify Drop
1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop your `dist` folder
4. Follow Step 3 above to connect your custom domain

### Using Netlify CLI
1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy your site:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

---

## Alternative: Vercel Deployment

If you prefer Vercel over Netlify:

1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel auto-detects Vite settings
4. Add custom domain in project settings
5. Configure DNS at Squarespace with Vercel's records

---

## DNS Configuration at Squarespace

### For Netlify:
```
Type    Name    Value
A       @       75.2.60.5 (Netlify's IP - check their docs for latest)
CNAME   www     your-site-name.netlify.app
```

### For Vercel:
```
Type    Name    Value
A       @       76.76.21.21 (Vercel's IP - check their docs for latest)
CNAME   www     cname.vercel-dns.com
```

---

## Continuous Deployment

Once connected to Git:
- Every push to `main` branch triggers automatic deployment
- Preview deployments for pull requests
- Rollback to previous deployments if needed

---

## Troubleshooting

### Build Fails
- Check Node version compatibility
- Ensure all dependencies are in `package.json`
- Run `npm install` before building

### Domain Not Resolving
- Check DNS propagation: [whatsmydns.net](https://whatsmydns.net)
- Verify DNS records match exactly
- Clear browser cache

### 404 Errors
- The `netlify.toml` file handles SPA routing
- Ensure `dist` folder is being published

---

## Cost
- **Netlify Free Tier**: 100GB bandwidth/month, unlimited sites
- **Vercel Free Tier**: 100GB bandwidth/month, unlimited sites
- **GCP**: NOT NEEDED for static sites

---

## Support Resources
- [Netlify Documentation](https://docs.netlify.com)
- [Squarespace Domain DNS](https://support.squarespace.com/hc/en-us/articles/360002101888)
- [Vite Build Guide](https://vitejs.dev/guide/build.html)

