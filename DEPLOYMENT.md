# TenantHub - Vercel Deployment Guide

## 🚀 Quick Deployment

### Prerequisites
- Vercel account (sign up at https://vercel.com)
- MongoDB Atlas account (for production database)
- Git repository (GitHub, GitLab, or Bitbucket)

---

## 📦 Step 1: Prepare Your Code

### 1.1 Push to Git Repository
```bash
cd c:\Users\Neha Rao\Downloads\tenantHub
git init
git add .
git commit -m "Initial commit - TenantHub application"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

---

## 🗄️ Step 2: Setup MongoDB Atlas (Production Database)

### 2.1 Create MongoDB Atlas Cluster
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up / Login
3. Create a **FREE** cluster (M0 Sandbox)
4. Choose a cloud provider and region
5. Click "Create Cluster"

### 2.2 Create Database User
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username and password (save these!)
4. Set permissions to "Read and write to any database"

### 2.3 Whitelist IP Addresses
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirm

### 2.4 Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database password
5. Replace `<dbname>` with `tenantHub`

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tenantHub?retryWrites=true&w=majority
```

---

## 🔧 Step 3: Deploy Backend to Vercel

### 3.1 Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### 3.2 Deploy Backend via Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your Git repository
4. **Root Directory:** Set to `backend`
5. **Framework Preset:** Other
6. **Build Command:** Leave empty
7. **Output Directory:** Leave empty

### 3.3 Configure Environment Variables

In Vercel project settings, add these environment variables:

```
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tenantHub?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
NODE_ENV=production
```

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3.4 Deploy
- Click "Deploy"
- Wait for deployment to complete
- Copy your backend URL (e.g., `https://your-backend.vercel.app`)

---

## 🎨 Step 4: Deploy Frontend to Vercel

### 4.1 Deploy Frontend via Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your Git repository (same repo, different project)
4. **Root Directory:** Set to `frontend`
5. **Framework Preset:** Vite
6. **Build Command:** `npm run build`
7. **Output Directory:** `dist`

### 4.2 Configure Environment Variables

In Vercel project settings, add:

```
VITE_API_URL=https://your-backend.vercel.app/api
```

**Important:** Replace `your-backend.vercel.app` with your actual backend URL from Step 3.4

### 4.3 Deploy
- Click "Deploy"
- Wait for deployment to complete
- Your app is live! 🎉

---

## ⚙️ Step 5: Update Backend CORS

After deploying frontend, update backend CORS to allow your frontend domain:

### 5.1 Update `backend/index.js`

Find the CORS configuration and update:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend.vercel.app'  // Add your frontend URL
  ],
  credentials: true
}));
```

### 5.2 Redeploy Backend
- Push changes to Git
- Vercel will auto-deploy

---

## 🔄 Alternative: Deploy Both as Monorepo

### Option A: Single Vercel Project

Create `vercel.json` in root:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/index.js",
      "use": "@vercel/node"
    },
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "backend/index.js"
    },
    {
      "src": "/(.*)",
      "dest": "frontend/$1"
    }
  ]
}
```

---

## 🧪 Step 6: Test Your Deployment

### 6.1 Test Backend
```bash
curl https://your-backend.vercel.app/api/auth/login
```

Should return: `{"message": "Server error."}`  (expected without credentials)

### 6.2 Test Frontend
1. Visit `https://your-frontend.vercel.app`
2. Register a new account
3. Login
4. Create a complaint
5. Verify real-time updates work

---

## 🚨 Important Notes

### Socket.IO Considerations

**⚠️ Vercel Limitation:** Vercel serverless functions don't support persistent WebSocket connections.

**Solutions:**

**Option 1: Use Polling (Quick Fix)**
Update `frontend/src/socket.js`:
```javascript
const socket = io(import.meta.env.VITE_API_URL.replace('/api', ''), {
  transports: ['polling']  // Use polling instead of WebSocket
});
```

**Option 2: Deploy Backend Elsewhere**
For full Socket.IO support, deploy backend to:
- **Render.com** (Free tier available)
- **Railway.app** (Free tier available)
- **Heroku** (Paid)
- **DigitalOcean App Platform**

### Environment Variables

**Never commit `.env` files!**

Add to `.gitignore`:
```
.env
.env.local
.env.production
```

---

## 📝 Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelist configured (0.0.0.0/0)
- [ ] Connection string obtained
- [ ] Code pushed to Git repository
- [ ] Backend deployed to Vercel
- [ ] Backend environment variables set
- [ ] Backend URL copied
- [ ] Frontend deployed to Vercel
- [ ] Frontend environment variable set (VITE_API_URL)
- [ ] CORS updated in backend
- [ ] Backend redeployed
- [ ] Application tested
- [ ] Real-time features tested

---

## 🔧 Troubleshooting

### Issue: "Cannot connect to database"
- Check MongoDB Atlas IP whitelist
- Verify connection string is correct
- Ensure password doesn't contain special characters (URL encode if needed)

### Issue: "CORS error"
- Add frontend URL to CORS origins in backend
- Redeploy backend after changes

### Issue: "Real-time updates not working"
- Socket.IO doesn't work on Vercel serverless
- Use polling transport or deploy backend to Render/Railway

### Issue: "Environment variables not working"
- Ensure variables are set in Vercel dashboard
- Redeploy after adding variables
- Check variable names match exactly

---

## 🎯 Production URLs

After deployment, you'll have:

**Frontend:** `https://tenant-hub-frontend.vercel.app`
**Backend:** `https://tenant-hub-backend.vercel.app`

**Update these in:**
- Frontend `.env`: `VITE_API_URL`
- Backend CORS: `origin` array

---

## 🚀 Continuous Deployment

Vercel automatically redeploys when you push to Git:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Vercel auto-deploys! ✨
```

---

## 📊 Monitoring

### Vercel Dashboard
- View deployment logs
- Monitor performance
- Check error rates
- View analytics

### MongoDB Atlas
- Monitor database usage
- View connection metrics
- Set up alerts

---

## ✅ Success!

Your TenantHub application is now live on Vercel! 🎉

**Share your app:**
- Frontend URL: Share with users
- Backend API: Keep private, only for frontend

**Next Steps:**
- Set up custom domain (optional)
- Enable analytics
- Monitor performance
- Add more features!
