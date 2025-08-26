# Junk Removal Website - Deployment Guide

This website can be deployed to **any hosting provider** because it generates static HTML files. Here are instructions for popular options:

## Prerequisites

1. **Sanity CMS Setup**: Your content is managed through Sanity CMS
2. **Environment Variables**: Make sure these are set:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

## Build Commands

### For Static Hosting (GoDaddy, Bluehost, etc.)
```bash
# Build static files
npm run build

# The 'out' folder contains your website files
# Upload the entire 'out' folder to your web host
```

### For Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### For Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run deploy:netlify
```

## Deployment Options

### Option 1: Traditional Web Hosting (GoDaddy, Bluehost, HostGator)

1. Run `npm run build`
2. Upload the `out/` folder contents to your web host's public folder
3. Your website is live!

**Pros**: Cheap ($3-10/month), familiar to customers
**Cons**: Manual updates when content changes

### Option 2: Vercel (Recommended)

1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard  
3. Automatic deployments on every content change

**Pros**: Automatic deployments, global CDN, free tier
**Cons**: Customer needs GitHub account

### Option 3: Netlify

Similar to Vercel, with drag-and-drop deployment option.

**Pros**: Easy drag-and-drop deployment, good free tier
**Cons**: Less features than Vercel

## Content Management

Business owners access their CMS at: `https://your-project.sanity.studio`

When they update content, you can:
1. **Manual**: Run build and re-upload files
2. **Automatic**: Set up webhooks to rebuild on content changes

## Custom Domains

All hosting providers support custom domains:
- GoDaddy: Point domain to hosting folder
- Vercel: Add domain in project settings  
- Netlify: Add domain in site settings

## Support

For technical support, contact [your-email@domain.com]

---

## File Structure After Build

```
out/
├── index.html              (Homepage)
├── business/
│   └── [slug]/
│       └── index.html      (Business pages)
├── _next/                  (Assets)
├── images/                 (Images)
└── ...                     (Other static files)
```

Upload everything in the `out/` folder to your web host.