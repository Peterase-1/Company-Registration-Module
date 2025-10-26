# 🚀 Vercel Deployment Guide - Company Registration Frontend

## 📋 Prerequisites

Before deploying to Vercel, ensure you have:

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Backend API**: Your backend should be deployed and accessible
4. **Environment Variables**: All required environment variables ready

---

## 🛠️ Step-by-Step Deployment

### Step 1: Prepare Your Repository

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Ensure all files are in place**:
   - ✅ `vercel.json` - Vercel configuration
   - ✅ `package.json` - With Vercel build scripts
   - ✅ `.vercelignore` - Exclude unnecessary files
   - ✅ `vite.config.js` - Optimized for production

### Step 2: Connect to Vercel

1. **Go to Vercel Dashboard**: [vercel.com/dashboard](https://vercel.com/dashboard)
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Select the repository** containing your frontend code

### Step 3: Configure Project Settings

#### Build Settings:
- **Framework Preset**: Vite
- **Root Directory**: `frontend` (if your frontend is in a subfolder)
- **Build Command**: `npm run build:vercel`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

#### Environment Variables:
Add the following environment variables in Vercel dashboard:

```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset
```

### Step 4: Deploy

1. **Click "Deploy"**
2. **Wait for build to complete** (usually 2-5 minutes)
3. **Your app will be available** at the provided Vercel URL

---

## 🔧 Configuration Details

### Vercel Configuration (`vercel.json`)

The `vercel.json` file includes:

- **Build Configuration**: Uses Vite for building
- **Routing**: Handles client-side routing with fallback to `index.html`
- **API Proxy**: Routes `/api/*` requests to your backend
- **Security Headers**: Adds security headers for all responses
- **Caching**: Optimizes caching for static assets
- **Environment Variables**: Maps Vercel env vars to Vite env vars

### Build Optimization

The Vite configuration includes:

- **Code Splitting**: Separates vendor, MUI, router, and utility libraries
- **Tree Shaking**: Removes unused code
- **Minification**: Uses Terser for production builds
- **Source Maps**: Disabled in production for security
- **Console Removal**: Removes console.log statements in production

---

## 🌐 Environment Variables Setup

### Required Environment Variables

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

### Setting Environment Variables in Vercel

1. **Go to Project Settings** in Vercel dashboard
2. **Click "Environment Variables"**
3. **Add each variable** with its value
4. **Set environment** (Production, Preview, Development)
5. **Save changes**

---

## 🚀 Deployment Commands

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build:vercel

# Preview production build
npm run preview:prod
```

### Vercel CLI (Optional)
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## 🔍 Troubleshooting

### Common Issues

#### 1. Build Fails
**Problem**: Build process fails during deployment
**Solutions**:
- Check if all dependencies are in `package.json`
- Verify Node.js version compatibility
- Check for TypeScript errors
- Review build logs in Vercel dashboard

#### 2. Environment Variables Not Working
**Problem**: Environment variables are undefined
**Solutions**:
- Ensure variables start with `VITE_`
- Check variable names match exactly
- Redeploy after adding new variables
- Verify variables are set for correct environment

#### 3. API Calls Failing
**Problem**: Frontend can't connect to backend
**Solutions**:
- Verify `VITE_API_URL` is correct
- Check CORS settings on backend
- Ensure backend is accessible from Vercel
- Check network tab in browser dev tools

#### 4. Routing Issues
**Problem**: Direct URL access returns 404
**Solutions**:
- Verify `vercel.json` routing configuration
- Check that all routes fallback to `index.html`
- Test with different routes

### Debug Steps

1. **Check Build Logs**:
   - Go to Vercel dashboard
   - Click on your deployment
   - Review build logs for errors

2. **Test Locally**:
   ```bash
   npm run build:vercel
   npm run preview:prod
   ```

3. **Check Environment Variables**:
   - Verify all required variables are set
   - Check variable values are correct
   - Test with console.log in code

4. **Network Inspection**:
   - Open browser dev tools
   - Check Network tab for failed requests
   - Verify API endpoints are accessible

---

## 📊 Performance Optimization

### Built-in Optimizations

1. **Code Splitting**: Automatic code splitting by Vite
2. **Tree Shaking**: Unused code removal
3. **Minification**: JavaScript and CSS minification
4. **Asset Optimization**: Image and font optimization
5. **Caching**: Static asset caching with long TTL

### Additional Optimizations

1. **Image Optimization**:
   - Use WebP format for images
   - Implement lazy loading
   - Use appropriate image sizes

2. **Bundle Analysis**:
   ```bash
   npm run analyze
   ```

3. **Performance Monitoring**:
   - Use Vercel Analytics
   - Implement performance monitoring
   - Monitor Core Web Vitals

---

## 🔒 Security Considerations

### Security Headers
The `vercel.json` includes security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`

### Environment Variables
- Never commit sensitive data to repository
- Use Vercel's environment variable system
- Rotate keys regularly
- Use different keys for different environments

---

## 📈 Monitoring and Analytics

### Vercel Analytics
1. **Enable Vercel Analytics** in project settings
2. **Monitor performance metrics**
3. **Track user behavior**
4. **Set up alerts for issues**

### Error Monitoring
Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- Hotjar for user behavior analysis

---

## 🎯 Next Steps After Deployment

1. **Test all functionality** on the live site
2. **Set up custom domain** (if needed)
3. **Configure SSL certificate** (automatic with Vercel)
4. **Set up monitoring and alerts**
5. **Create staging environment** for testing
6. **Set up CI/CD pipeline** for automatic deployments

---

## 📞 Support

If you encounter issues:

1. **Check Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
2. **Review Build Logs**: In Vercel dashboard
3. **Test Locally**: Use `npm run build:vercel`
4. **Contact Support**: Through Vercel dashboard or community

---

**Last Updated**: January 2025  
**Version**: 1.0.0  
**Status**: Ready for Production ✅
