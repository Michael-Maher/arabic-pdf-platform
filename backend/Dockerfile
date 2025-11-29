# Arabic PDF Platform Backend - Docker Image
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install system dependencies for LibreOffice and Arabic support
RUN apt-get update && apt-get install -y \
    libreoffice \
    tesseract-ocr \
    tesseract-ocr-ara \
    tesseract-ocr-eng \
    libopencv-dev \
    python3-opencv \
    fonts-liberation \
    fonts-noto-arabic \
    fontconfig \
    locales \
    curl \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Set up Arabic locale
RUN echo "ar_SA.UTF-8 UTF-8" >> /etc/locale.gen && \
    locale-gen && \
    update-locale LANG=ar_SA.UTF-8

# Set environment variables
ENV LANG=ar_SA.UTF-8
ENV LC_ALL=ar_SA.UTF-8
ENV PYTHONUNBUFFERED=1

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create necessary directories
RUN mkdir -p uploads outputs temp logs

# Set permissions
RUN chmod +x main.py

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/ || exit 1

# Start the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]