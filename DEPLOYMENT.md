# Deployment Guide for Thirsty Tippler Website

This guide will help you deploy your Next.js website to production.

## Pre-Deployment Checklist

### 1. Environment Variables
Make sure you have these environment variables set up:
- `RESEND_API_KEY` - For email functionality (contact & booking forms)
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - For address autocomplete (optional)

### 2. Test Your Build Locally
```bash
# Build the project
npm run build

# Test the production build locally
npm start
```

Visit `http://localhost:3000` to verify everything works.

## Deployment Options

### Option 1: Vercel (Recommended - Easiest for Next.js)

Vercel is made by the creators of Next.js and offers the best integration.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure environment variables:
     - `RESEND_API_KEY` = your Resend API key
     - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` = your Google Maps API key (if using)
   - Click "Deploy"

3. **Your site will be live!**
   - Vercel automatically provides a URL like: `thirsty-tippler.vercel.app`
   - You can add a custom domain later

#### Benefits:
- ✅ Free tier available
- ✅ Automatic deployments on git push
- ✅ SSL certificate included
- ✅ Global CDN
- ✅ Perfect Next.js integration

---

### Option 2: Netlify

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Add environment variables in Site settings
   - Deploy

---

### Option 3: Traditional Hosting (VPS/Shared Hosting)

If you have a VPS or shared hosting:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Install dependencies on server**
   ```bash
   npm install --production
   ```

3. **Run the production server**
   ```bash
   npm start
   ```

4. **Use PM2 for process management** (recommended)
   ```bash
   npm install -g pm2
   pm2 start npm --name "thirsty-tippler" -- start
   pm2 save
   pm2 startup
   ```

5. **Set up reverse proxy** (Nginx example)
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## Environment Variables Setup

### For Vercel/Netlify:

1. Go to your project settings
2. Find "Environment Variables" section
3. Add each variable:
   - `RESEND_API_KEY` = `re_your_key_here`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` = `AIza_your_key_here` (if using)

### Important Notes:
- Variables starting with `NEXT_PUBLIC_` are exposed to the browser
- `RESEND_API_KEY` should NOT have `NEXT_PUBLIC_` prefix (server-side only)
- After adding variables, redeploy your site

---

## Custom Domain Setup

### Vercel:
1. Go to Project Settings → Domains
2. Add your domain (e.g., `thirstytippler.com`)
3. Follow DNS configuration instructions
4. Vercel handles SSL automatically

### Netlify:
1. Go to Site Settings → Domain management
2. Add custom domain
3. Configure DNS as instructed
4. SSL is automatic

---

## Post-Deployment Checklist

- [ ] Test all forms (contact & booking) send emails
- [ ] Verify all images load correctly
- [ ] Check mobile responsiveness
- [ ] Test Instagram link
- [ ] Verify address autocomplete works (if using Google Maps)
- [ ] Check all pages load correctly
- [ ] Test navigation links
- [ ] Verify email addresses and phone numbers are correct

---

## Troubleshooting

### Build Errors:
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Environment Variables Not Working:
- Make sure variable names match exactly
- Redeploy after adding/changing variables
- Check variable has correct prefix (`NEXT_PUBLIC_` for client-side)

### Images Not Loading:
- Verify images are in `/public/gallery/` directory
- Check image paths in code match file names exactly
- Clear browser cache

---

## Quick Deploy Commands

```bash
# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

---

## Recommended: Vercel Deployment

For the easiest deployment experience, use Vercel:

1. **One-time setup**: Connect GitHub repo
2. **Automatic**: Every git push = new deployment
3. **Free**: Generous free tier
4. **Fast**: Global CDN included

Your site will be live in minutes! 🚀

