# 🚀 Vercel Deployment - Company Registration Frontend

## Quick Start

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
2. **Go to [vercel.com](https://vercel.com)**
3. **Click "New Project"**
4. **Import your GitHub repository**
5. **Configure settings**:
   - Framework: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build:vercel`
   - Output Directory: `dist`
6. **Add environment variables** (see below)
7. **Click "Deploy"**

### Option 2: Deploy via Command Line

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Option 3: Use Deployment Scripts

**Windows:**
```cmd
deploy-vercel.bat
```

**Linux/Mac:**
```bash
./deploy-vercel.sh
```

## Environment Variables

Add these environment variables in Vercel dashboard:

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://api.yourapp.com/api` |
| `VITE_FIREBASE_API_KEY` | Firebase API Key | `AIzaSyC9fmw0bbm3jtF-17ZvhLE9rtvZ5G6B1IU` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | `yourapp.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID | `yourapp-12345` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | `yourapp-12345.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID | `123456789` |
| `VITE_FIREBASE_APP_ID` | Firebase App ID | `1:123456789:web:abcdef` |
| `VITE_FIREBASE_MEASUREMENT_ID` | Firebase Analytics ID | `G-XXXXXXXXXX` |
| `VITE_CLOUDINARY_CLOUD_NAME` | Cloudinary Cloud Name | `your-cloud-name` |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Cloudinary Upload Preset | `your-upload-preset` |

## Build Configuration

The project is configured with:

- **Framework**: Vite
- **Build Command**: `npm run build:vercel`
- **Output Directory**: `dist`
- **Node Version**: 18.x
- **Install Command**: `npm install`

## Features

✅ **Optimized Build**: Code splitting, minification, tree shaking  
✅ **Security Headers**: XSS protection, content type options  
✅ **Caching**: Static asset caching with long TTL  
✅ **Routing**: Client-side routing with fallback  
✅ **API Proxy**: Routes `/api/*` to your backend  
✅ **Environment Variables**: Secure environment variable handling  

## Troubleshooting

### Build Fails
- Check all dependencies are in `package.json`
- Verify Node.js version compatibility
- Review build logs in Vercel dashboard

### Environment Variables Not Working
- Ensure variables start with `VITE_`
- Check variable names match exactly
- Redeploy after adding new variables

### API Calls Failing
- Verify `VITE_API_URL` is correct
- Check CORS settings on backend
- Ensure backend is accessible from Vercel

## Support

- **Documentation**: `docs/deployment/VERCEL_DEPLOYMENT_GUIDE.md`
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Issues**: Check build logs in Vercel dashboard

---

**Ready to deploy! 🚀**
