#!/bin/bash

# Arabic PDF Platform Backend Setup Script
# Installs LibreOffice, Tesseract, and Python dependencies

echo "🚀 Setting up Arabic PDF Platform Backend..."

# Update package manager
echo "📦 Updating package manager..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    if ! command -v brew &> /dev/null; then
        echo "Installing Homebrew..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    fi
    brew update

    echo "📄 Installing LibreOffice..."
    brew install --cask libreoffice

    echo "🔍 Installing Tesseract with Arabic support..."
    brew install tesseract tesseract-lang

elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    sudo apt update

    echo "📄 Installing LibreOffice..."
    sudo apt install -y libreoffice

    echo "🔍 Installing Tesseract with Arabic support..."
    sudo apt install -y tesseract-ocr tesseract-ocr-ara tesseract-ocr-eng

    echo "🖼️ Installing image processing libraries..."
    sudo apt install -y libopencv-dev python3-opencv

else
    echo "❌ Unsupported operating system"
    exit 1
fi

# Create Python virtual environment
echo "🐍 Setting up Python environment..."
python3 -m venv venv
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install Python dependencies
echo "📚 Installing Python packages..."
pip install -r requirements.txt

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p uploads outputs temp logs

# Set up environment variables
echo "⚙️ Creating environment file..."
cat > .env << EOF
# Arabic PDF Platform Backend Configuration
DEBUG=True
ENVIRONMENT=development

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=["http://localhost:3000"]

# File Storage
UPLOAD_DIR=./uploads
OUTPUT_DIR=./outputs
TEMP_DIR=./temp
MAX_FILE_SIZE=100MB
ALLOWED_EXTENSIONS=["pdf", "png", "jpg", "jpeg", "tiff", "bmp", "gif"]

# Processing Configuration
LIBREOFFICE_TIMEOUT=120
TESSERACT_TIMEOUT=60
JOB_RETENTION_DAYS=7

# Redis Configuration (for production)
REDIS_URL=redis://localhost:6379/0

# Database Configuration (optional)
DATABASE_URL=sqlite:///./arabic_pdf_platform.db

# Logging
LOG_LEVEL=INFO
LOG_FILE=./logs/api.log
EOF

echo "✅ Backend setup complete!"
echo ""
echo "🚀 To start the backend server:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python main.py"
echo ""
echo "🔗 API will be available at: http://localhost:8000"
echo "📖 API docs at: http://localhost:8000/docs"
echo ""
echo "🧪 Test LibreOffice:"
echo "   libreoffice --version"
echo ""
echo "🔍 Test Tesseract:"
echo "   tesseract --list-langs"