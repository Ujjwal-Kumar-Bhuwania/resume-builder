#!/bin/bash

# Resume Builder - ngrok Launcher (India Region)
# Optimized for users in India

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Resume Builder - ngrok (India Region)${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo -e "${YELLOW}⚠️  ngrok is not installed${NC}"
    echo ""
    echo "Install ngrok:"
    echo "  Mac: brew install ngrok/ngrok/ngrok"
    echo "  Or visit: https://ngrok.com/download"
    echo ""
    exit 1
fi

echo -e "${GREEN}✅ ngrok found${NC}"
echo -e "${BLUE}🇮🇳 Using India region for better performance${NC}"
echo ""

# Navigate to project directory
PROJECT_DIR="/Users/ujjwal.kumarbhuwania1@onetrust.com/test-project"
cd "$PROJECT_DIR"

# Check if virtual environment exists
if [ -d "venv" ]; then
    echo -e "${BLUE}📦 Activating virtual environment...${NC}"
    source venv/bin/activate
    echo -e "${GREEN}✅ Virtual environment activated${NC}"
else
    echo -e "${YELLOW}⚠️  Virtual environment not found${NC}"
    echo -e "${YELLOW}   Running without venv${NC}"
fi
echo ""

# Start local server in background
echo -e "${BLUE}🚀 Starting local server on port 8000...${NC}"
python3 -m http.server 8000 > /dev/null 2>&1 &
SERVER_PID=$!
echo -e "${GREEN}✅ Server started (PID: $SERVER_PID)${NC}"
echo ""

# Wait for server to start
sleep 2

# Check if server is running
if ! lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}❌ Server failed to start${NC}"
    exit 1
fi

echo -e "${BLUE}🌐 Starting ngrok tunnel (India region)...${NC}"
echo -e "${YELLOW}📋 Your public URL will appear below${NC}"
echo -e "${YELLOW}📋 Share this URL with anyone!${NC}"
echo ""
echo -e "${BLUE}========================================${NC}"
echo ""

# Cleanup function
cleanup() {
    echo ""
    echo ""
    echo -e "${YELLOW}🛑 Stopping services...${NC}"
    kill $SERVER_PID 2>/dev/null || true
    if [ -d "venv" ]; then
        deactivate 2>/dev/null || true
    fi
    echo -e "${GREEN}✅ Cleanup complete${NC}"
    echo ""
    echo -e "${BLUE}Thank you for using Resume Builder!${NC}"
    exit 0
}

# Set trap for cleanup
trap cleanup INT TERM

# Start ngrok with India region
ngrok http 8000 --region=in

# If ngrok exits, cleanup
cleanup
