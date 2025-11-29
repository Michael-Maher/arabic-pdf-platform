#!/bin/bash

echo "🚀 Uploading Arabic PDF Platform to GitHub..."

# Replace 'yourusername' with your actual GitHub username
GITHUB_USERNAME="yourusername"  # CHANGE THIS!

echo "⚠️  Please update GITHUB_USERNAME in this script first!"
echo "   Edit github_upload.sh and replace 'yourusername' with your GitHub username"
echo ""

read -p "Have you updated the username? (y/n): " updated

if [ "$updated" != "y" ]; then
    echo "❌ Please update the script first"
    exit 1
fi

echo "📁 Adding GitHub remote..."
git remote add origin https://github.com/${GITHUB_USERNAME}/arabic-pdf-platform.git

echo "📤 Pushing to GitHub..."
git push -u origin main

echo "✅ Project uploaded to GitHub!"
echo "🔗 Repository URL: https://github.com/${GITHUB_USERNAME}/arabic-pdf-platform"
echo ""
echo "🚀 Now you can:"
echo "   1. Go to Render.com"
echo "   2. Refresh the repositories list"
echo "   3. Your arabic-pdf-platform repo should appear!"
echo ""
echo "📋 Render Configuration:"
echo "   - Repository: arabic-pdf-platform"
echo "   - Branch: main"
echo "   - Root Directory: backend"
echo "   - Environment: Docker"
echo "   - Instance Type: Free"