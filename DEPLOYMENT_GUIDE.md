# 🚀 Arabic PDF Platform - Complete Deployment Guide

## 📋 Current Status
- ✅ **Frontend:** Deployed on Vercel at https://arabic-pdf-platform-32b6p306t-michaelmmorkos-8299s-projects.vercel.app
- ⏳ **Backend:** Ready for deployment (choose option below)

## 🎯 Backend Deployment Options

### Option 1: Railway (Recommended) 🚂

1. **Open Terminal in Backend Directory:**
```bash
cd backend
```

2. **Login to Railway:**
```bash
npx @railway/cli login
# This will open a browser window to authenticate
```

3. **Deploy:**
```bash
npx @railway/cli up
# Follow the prompts to create a new project
```

4. **Your backend will be live at:** `https://[project-name].railway.app`

---

### Option 2: Fly.io 🪰

1. **Install Fly CLI:**
```bash
curl -L https://fly.io/install.sh | sh
```

2. **Login and Deploy:**
```bash
fly auth login
fly launch --name arabic-pdf-backend --region fra
```

3. **Your backend will be live at:** `https://arabic-pdf-backend.fly.dev`

---

### Option 3: Render (No CLI Required) 🎨

1. **Go to:** https://render.com
2. **Connect GitHub Repository**
3. **Create Web Service** with:
   - **Environment:** Python
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Auto-Deploy:** Yes

---

### Option 4: Docker (Local Testing) 🐳

```bash
cd backend
docker build -t arabic-pdf-backend .
docker run -p 8000:8000 arabic-pdf-backend
```

**API available at:** http://localhost:8000

---

## 🔗 Connect Backend to Frontend

After deploying backend, update frontend:

1. **Get your backend URL** (e.g., `https://your-app.railway.app`)

2. **Update Frontend Environment:**
```bash
cd ..  # Back to main directory

# Create/update .env.production
echo "NEXT_PUBLIC_API_URL=https://YOUR_BACKEND_URL/api" > .env.production
echo "NEXT_PUBLIC_DEMO_MODE=false" >> .env.production
```

3. **Redeploy Frontend:**
```bash
npx vercel --prod
```

---

## 🧪 Test Your Deployment

### Backend Health Check:
```bash
curl https://YOUR_BACKEND_URL/
# Should return: {"status":"healthy","service":"Arabic PDF Platform API"}
```

### Test PDF Conversion:
1. Go to your frontend URL
2. Navigate to PDF to Word tool
3. Upload a PDF file
4. Conversion should work with real LibreOffice processing!

---

## 🎯 What Each Service Provides

### Railway
- ✅ **Free Tier:** $5/month credit
- ✅ **Easy Deploy:** One command deployment
- ✅ **Auto-scaling:** Handles traffic spikes
- ✅ **Built-in Monitoring**

### Fly.io
- ✅ **Free Tier:** 256MB RAM free
- ✅ **Global CDN:** Fast worldwide
- ✅ **Docker Native:** Uses your Dockerfile
- ✅ **Edge Locations**

### Render
- ✅ **Free Tier:** 750 hours/month
- ✅ **No CLI Required:** Web-based deployment
- ✅ **GitHub Integration:** Auto-deploy on push
- ✅ **Easy Setup**

---

## 🔧 Features Your Backend Includes

- **LibreOffice Integration:** Real PDF to DOCX conversion with Arabic support
- **Advanced OCR:** Tesseract with Arabic language pack
- **File Processing:** Background job queue system
- **Arabic Support:** Proper RTL text handling and Arabic fonts
- **API Documentation:** Available at `/docs` endpoint
- **Health Monitoring:** Built-in health checks
- **Security:** File validation and cleanup

---

## 🚀 Complete Platform Architecture

```
Frontend (Vercel)     →     Backend (Railway/Fly/Render)
├── Next.js                ├── FastAPI + Python
├── Arabic RTL UI          ├── LibreOffice Headless
├── File Upload            ├── Tesseract OCR
├── Progress Tracking      ├── Job Queue System
└── Download Results       └── File Processing
```

---

## 🎉 Final Steps

1. **Choose a deployment platform** above
2. **Deploy the backend** using the provided commands
3. **Update frontend** with backend URL
4. **Test the complete system**
5. **Your Arabic PDF Platform is LIVE!** 🌟

---

## 📞 Support

If you encounter issues:
- Check API health at `YOUR_BACKEND_URL/`
- View API docs at `YOUR_BACKEND_URL/docs`
- Monitor logs in your chosen platform's dashboard

**Your complete Arabic PDF processing platform is ready for production!** 🚀