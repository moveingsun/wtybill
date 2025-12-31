#!/bin/bash

# Deployment script for WtyBill static site

echo "🚀 Starting deployment process..."
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
  echo "⚠️  Git not initialized. Initializing now..."
  git init
  git branch -M main
  echo "✅ Git initialized"
  echo ""
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
  echo "📦 Installing dependencies..."
  npm install
  echo "✅ Dependencies installed"
  echo ""
fi

# Build the project
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build successful!"
  echo ""
  echo "📁 Built files are in the 'dist' folder"
  echo ""
  echo "Next steps:"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""
  echo "Option 1: Drag & Drop Deploy (Easiest)"
  echo "  1. Go to https://app.netlify.com/drop"
  echo "  2. Drag the 'dist' folder to the page"
  echo "  3. Configure your custom domain"
  echo ""
  echo "Option 2: Git-based Deploy"
  echo "  1. Push code to GitHub:"
  echo "     git add ."
  echo "     git commit -m 'Ready for deployment'"
  echo "     git remote add origin YOUR_REPO_URL"
  echo "     git push -u origin main"
  echo "  2. Import project on https://netlify.com"
  echo ""
  echo "Option 3: Netlify CLI"
  echo "  npm install -g netlify-cli"
  echo "  netlify login"
  echo "  netlify deploy --prod --dir=dist"
  echo ""
  echo "📖 See DEPLOYMENT.md for detailed instructions"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
else
  echo "❌ Build failed. Please check the errors above."
  exit 1
fi

