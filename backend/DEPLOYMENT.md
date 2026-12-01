# Backend Deployment Guide

## Deploy to Vercel (Recommended)

### 1. Check the Vercel CLI

```bash
pnpm dlx vercel --version
```

### 2. Navigate to backend directory

```bash
cd backend
```

### 3. Deploy

```bash
pnpm dlx vercel --prod
```

### 4. Set Environment Variables

After first deployment, add these secrets:

```bash
pnpm dlx vercel env add MONGODB_URI production
# Enter your MongoDB connection string when prompted.

pnpm dlx vercel env add JWT_SECRET production
# Enter a strong, randomly generated JWT secret when prompted.
```

### 5. Redeploy

```bash
pnpm dlx vercel --prod
```

Your backend will be available at: `https://your-backend.vercel.app`

---

## Deploy to Render (Alternative)

### 1. Create a new Web Service on Render

- Go to https://render.com
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Select the `backend` directory

### 2. Configure Build Settings

- **Build Command**: `pnpm install --frozen-lockfile`
- **Start Command**: `pnpm start`
- **Environment Variables**:
  - `MONGODB_URI`: Set this to your private MongoDB connection string.
  - `JWT_SECRET`: Set this to a strong, randomly generated secret.
  - `PORT`: 5000

### 3. Deploy

Click "Create Web Service" and wait for deployment.

Your backend will be available at: `https://your-app.onrender.com`

---

## Deploy to Railway (Alternative)

### 1. Check the Railway CLI

```bash
pnpm dlx @railway/cli --version
```

### 2. Login and Deploy

```bash
cd backend
pnpm dlx @railway/cli login
pnpm dlx @railway/cli init
pnpm dlx @railway/cli up
```

### 3. Set Environment Variables

Replace these placeholders locally with your private values; do not commit real credentials.

```bash
pnpm dlx @railway/cli variables set MONGODB_URI="your_mongodb_connection_string"
pnpm dlx @railway/cli variables set JWT_SECRET="your_strong_random_secret"
```

---

## After Backend Deployment

### Update Frontend Configuration

Once your backend is deployed, update the frontend API URL:

1. Edit `frontend/src/config/api.ts`
2. Replace the production API URL with your deployed backend URL:

```typescript
export const API_BASE_URL = isDevelopment
  ? "http://localhost:5000/api"
  : "https://your-backend-url.vercel.app/api"; // Your deployed backend URL
```

3. Redeploy your frontend on Vercel

---

## Health Check

Test your deployed backend:

```bash
curl https://your-backend-url.vercel.app/
curl https://your-backend-url.vercel.app/api/health
```

Expected responses:

- `/` → `{"message": "Todo API Server is running"}`
- `/api/health` → `{"success": true, "status": "API is running", "mongodb": "connected"}`
