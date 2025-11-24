#!/bin/bash

# Pro Resume Builder - Test Runner Script
# This script sets up environment and runs all tests

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Pro Resume Builder - Test Runner${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if Python 3 is installed
echo -e "${YELLOW}Checking Python installation...${NC}"
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}Error: Python 3 is not installed${NC}"
    echo "Please install Python 3.8 or higher"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
echo -e "${GREEN}✓ Python ${PYTHON_VERSION} found${NC}"
echo ""

# Check if virtual environment exists
echo -e "${YELLOW}Checking virtual environment...${NC}"
if [ ! -d "venv" ]; then
    echo -e "${YELLOW}Virtual environment not found. Creating...${NC}"
    python3 -m venv venv
    echo -e "${GREEN}✓ Virtual environment created${NC}"
else
    echo -e "${GREEN}✓ Virtual environment exists${NC}"
fi
echo ""

# Activate virtual environment
echo -e "${YELLOW}Activating virtual environment...${NC}"
source venv/bin/activate
echo -e "${GREEN}✓ Virtual environment activated${NC}"
echo ""

# Check if server is already running
echo -e "${YELLOW}Checking if server is running on port 8000...${NC}"
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}⚠ Server already running on port 8000${NC}"
    echo -e "${YELLOW}Using existing server...${NC}"
    SERVER_STARTED=false
else
    echo -e "${YELLOW}Starting development server...${NC}"
    python3 -m http.server 8000 > /dev/null 2>&1 &
    SERVER_PID=$!
    SERVER_STARTED=true
    
    # Wait for server to start
    sleep 2
    
    if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${GREEN}✓ Server started on http://localhost:8000/${NC}"
    else
        echo -e "${RED}Error: Failed to start server${NC}"
        exit 1
    fi
fi
echo ""

# Check if server is accessible
echo -e "${YELLOW}Verifying server accessibility...${NC}"
if curl -s http://localhost:8000/ > /dev/null; then
    echo -e "${GREEN}✓ Server is accessible${NC}"
else
    echo -e "${RED}Error: Server is not accessible${NC}"
    if [ "$SERVER_STARTED" = true ]; then
        kill $SERVER_PID 2>/dev/null
    fi
    exit 1
fi
echo ""

# Run file structure checks
echo -e "${BLUE}Checking project structure...${NC}"

ALL_FILES_EXIST=true
for file in "index.html" "src/js/app.js" "tests/test-validation.html"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $file${NC}"
    else
        echo -e "${RED}✗ $file (missing)${NC}"
        ALL_FILES_EXIST=false
    fi
done

if [ "$ALL_FILES_EXIST" = false ]; then
    echo -e "${RED}Error: Required files are missing${NC}"
    if [ "$SERVER_STARTED" = true ]; then
        kill $SERVER_PID 2>/dev/null
    fi
    exit 1
fi
echo ""

# Display test information
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Test Information${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${GREEN}Automated Tests:
  URL: http://localhost:8000/tests/test-validation.html
  Expected: 59 tests, 56+ passing (95%+)"
echo ""
echo -e "${GREEN}Main Application:${NC}"
echo "  URL: http://localhost:8000/"
echo ""
echo -e "${GREEN}Manual Testing:${NC}"
echo "  1. Load an example"
echo "  2. Test all features"
echo "  3. Check console for errors (F12)"
echo "  4. Test in multiple browsers"
echo ""

# Open tests in default browser (macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo -e "${YELLOW}Opening tests in browser...${NC}"
    open "http://localhost:8000/tests/test-validation.html"
    echo -e "${GREEN}✓ Browser opened${NC}"
    echo ""
fi

# Display instructions
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Next Steps${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo "1. Check the browser for test results"
echo "2. All tests should pass (or mostly pass)"
echo "3. Click 'Open Main App' to test the application"
echo "4. When done, press Ctrl+C to stop this script"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop the server and exit${NC}"
echo ""

# Wait for user to stop
if [ "$SERVER_STARTED" = true ]; then
    trap "echo ''; echo -e '${YELLOW}Stopping server...${NC}'; kill $SERVER_PID 2>/dev/null; echo -e '${GREEN}✓ Server stopped${NC}'; deactivate; echo -e '${GREEN}✓ Virtual environment deactivated${NC}'; echo ''; echo -e '${GREEN}Tests complete!${NC}'; exit 0" INT
    wait $SERVER_PID
else
    echo -e "${YELLOW}Note: Server was already running. Not stopping it.${NC}"
    echo -e "${YELLOW}Deactivate venv manually with: deactivate${NC}"
fi
