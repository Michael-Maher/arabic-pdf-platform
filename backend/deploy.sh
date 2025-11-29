#!/bin/bash

# Arabic PDF Platform Backend Deployment Script
# Supports Railway, Fly.io, and Render deployments

echo "🚀 Arabic PDF Platform Backend Deployment"
echo "=========================================="

# Check if we're in the backend directory
if [ ! -f "main.py" ]; then
    echo "❌ Please run this script from the backend directory"
    exit 1
fi

echo "Select deployment platform:"
echo "1) Railway (Recommended)"
echo "2) Fly.io"
echo "3) Render"
echo "4) Build Docker image locally"
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo "🚂 Deploying to Railway..."

        # Check if Railway CLI is installed
        if ! command -v railway &> /dev/null; then
            echo "📦 Installing Railway CLI..."
            npm install -g @railway/cli
        fi

        echo "🔐 Please login to Railway..."
        railway login

        echo "🚀 Creating and deploying project..."
        railway project new arabic-pdf-backend
        railway up

        echo "✅ Deployment complete!"
        echo "🔗 Your API will be available at the Railway-provided URL"
        ;;

    2)
        echo "🪰 Deploying to Fly.io..."

        # Check if Fly CLI is installed
        if ! command -v fly &> /dev/null; then
            echo "📦 Installing Fly CLI..."
            curl -L https://fly.io/install.sh | sh
        fi

        echo "🔐 Please login to Fly.io..."
        fly auth login

        echo "🚀 Launching application..."
        fly launch --name arabic-pdf-backend --region fra

        echo "✅ Deployment complete!"
        echo "🔗 Your API will be available at: https://arabic-pdf-backend.fly.dev"
        ;;

    3)
        echo "🎨 Deploying to Render..."
        echo "📋 Manual steps for Render deployment:"
        echo "1. Go to https://render.com"
        echo "2. Connect your GitHub repository"
        echo "3. Create new Web Service"
        echo "4. Use these settings:"
        echo "   - Environment: Python"
        echo "   - Build Command: pip install -r requirements.txt"
        echo "   - Start Command: uvicorn main:app --host 0.0.0.0 --port \$PORT"
        echo "   - Instance Type: Starter (Free)"
        echo "5. Deploy!"
        ;;

    4)
        echo "🐳 Building Docker image locally..."

        # Build Docker image
        docker build -t arabic-pdf-backend .

        echo "🚀 Running container locally..."
        docker run -p 8000:8000 arabic-pdf-backend

        echo "✅ Container started!"
        echo "🔗 API available at: http://localhost:8000"
        ;;

    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo ""
echo "📚 API Documentation will be available at: [your-url]/docs"
echo "🔍 Health check endpoint: [your-url]/"
echo ""
echo "🔧 Next steps:"
echo "1. Test the API endpoints"
echo "2. Update frontend NEXT_PUBLIC_API_URL"
echo "3. Redeploy frontend with new backend URL"