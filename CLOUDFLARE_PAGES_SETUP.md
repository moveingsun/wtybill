# Cloudflare Pages Setup Guide

## ✅ Step-by-Step Instructions

### 1. Delete the Current Cloudflare Workers Project

1. Go to your Cloudflare Dashboard: https://dash.cloudflare.com/
2. Click **"Workers & Pages"** in the left sidebar
3. Find your current `wtybill` project
4. Click on it → **Settings** → Scroll down → **Delete deployment**
5. Confirm deletion

### 2. Create a New Cloudflare Pages Project

1. Go back to **Workers & Pages**
2. Click **"Create application"**
3. **IMPORTANT**: Click the **"Pages"** tab at the top (NOT Workers!)
4. Click **"Connect to Git"**

### 3. Connect Your GitHub Repository

1. Click **"Connect GitHub"** (if not already connected)
2. Authorize Cloudflare to access your GitHub account
3. Select the repository: **`moveingsun/wtybill`**
4. Click **"Begin setup"**

### 4. Configure Build Settings

On the setup page, enter these exact settings:

- **Project name**: `wtybill` (or choose your own)
- **Production branch**: `main`
- **Framework preset**: Select **"Vite"** from the dropdown
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory (path)**: Leave empty or `/`

### 5. Deploy!

1. Click **"Save and Deploy"**
2. Wait 2-3 minutes for the build to complete
3. You'll get a URL like: `https://wtybill.pages.dev`

## 🎉 That's It!

Cloudflare Pages will:
- ✅ Automatically run `npm install`
- ✅ Build your project with `npm run build`
- ✅ Deploy the `dist` folder
- ✅ Give you a live URL
- ✅ Auto-deploy on every push to `main`

## 🌐 Connect Your Squarespace Domain (Optional)

### After deployment succeeds:

1. In your Cloudflare Pages project, go to **"Custom domains"**
2. Click **"Set up a custom domain"**
3. Enter your domain or subdomain (e.g., `bill.yourdomain.com`)
4. Cloudflare will give you DNS records to add

### In Squarespace:

1. Go to **Settings → Domains → [Your Domain] → DNS Settings**
2. Add a **CNAME record**:
   - **Host**: `bill` (or `www`, or whatever subdomain you want)
   - **Target/Points to**: Your Cloudflare Pages URL (e.g., `wtybill.pages.dev`)
   - **TTL**: Automatic

3. Wait 5-15 minutes for DNS propagation

## 🔄 Future Updates

Every time you push to GitHub:
```bash
git add .
git commit -m "Your changes"
git push
```

Cloudflare Pages will automatically rebuild and redeploy!

## Key Differences from Workers

| Feature | Cloudflare Workers | Cloudflare Pages |
|---------|-------------------|------------------|
| Purpose | Serverless functions | Static sites |
| Deployment | Uses wrangler CLI | Git-based auto-deploy |
| Config | Needs wrangler.jsonc | No config file needed |
| Best for | APIs, dynamic logic | Frontend sites like yours |

## 📝 Notes

- ✅ No `wrangler.jsonc` needed
- ✅ No deploy command needed
- ✅ Just build command + output directory
- ✅ 100% free for static sites
- ✅ Unlimited bandwidth
- ✅ Global CDN included

## Troubleshooting

**Build fails?**
- Check the build logs in Cloudflare dashboard
- Verify `npm run build` works locally

**Can't find the Pages tab?**
- Make sure you're clicking "Create application" from Workers & Pages
- The Pages tab is at the top of the creation flow (next to Workers tab)

**Domain not working?**
- Wait 10-15 minutes for DNS propagation
- Verify CNAME record in Squarespace DNS settings
- Check SSL certificate status in Cloudflare

