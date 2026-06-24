# Vercel Deployment Guide

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/eng-amro.git
git push -u origin main
```

## 2. Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Keep default framework preset (Next.js)

## 3. Environment Variables

Add these in **Vercel Dashboard → Project → Settings → Environment Variables**:

| Name | Value | Notes |
|------|-------|-------|
| `DATABASE_URL` | `postgresql://...` | Pooled Neon connection string (use -pooler hostname) |
| `DIRECT_URL` | `postgresql://...` | Direct connection for Prisma migrations |
| `ADMIN_PASSWORD` | `your-password` | Plain text — hashed at boot |
| `NEXTAUTH_SECRET` | `openssl rand -hex 32` | JWT signing key |
| `NEXTAUTH_URL` | `https://your-domain.vercel.app` | Must match your Vercel domain |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | `your-cloud-name` | (Optional) For image uploads |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | `your-upload-preset` | (Optional) For image uploads |

## 4. Update Neon Database

After connecting your Neon database, run Prisma migrations:

```bash
# Locally, after configuring .env with production DB URL
npx prisma db push
```

Or use a **Vercel Post-Deploy Hook** to run migrations automatically.

## 5. Deploy

Vercel auto-deploys on every push to `main`. For a manual deploy:

```bash
npx vercel --prod
```

## 6. Custom Domain (Optional)

1. Go to **Vercel Dashboard → Project → Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXTAUTH_URL` env var to match

## 7. Verify

- [ ] Homepage loads with 3D background
- [ ] `/admin/login` accepts master password
- [ ] Admin dashboard renders stats correctly
- [ ] Projects CRUD works end-to-end
- [ ] Contact form submits and appears in admin
- [ ] No console errors in browser
- [ ] SSL/HTTPS is active

## Troubleshooting

### "Failed to load Prisma config"
Ensure `DATABASE_URL` and `DIRECT_URL` are set in Vercel env vars.

### "Authentication failed"
Verify `ADMIN_PASSWORD` is correctly set in Vercel env vars.

### "Cannot reach database server"
Neon free tier databases pause after inactivity. Wake it via Neon dashboard or
add a keep-alive cron job.

### Images not loading
Check Cloudinary env vars and ensure the upload preset allows unsigned uploads.

## Production Checklist

- [ ] Environment variables configured in Vercel
- [ ] Custom domain set up (if applicable)
- [ ] SSL certificate active
- [ ] Prisma schema pushed to production database
- [ ] Admin login tested
- [ ] Images upload and display correctly
- [ ] Contact form sends and stores messages
- [ ] 3D keyboard background renders without errors
- [ ] Lighthouse score verified (> 90 recommended)
- [ ] Mobile responsive tested
