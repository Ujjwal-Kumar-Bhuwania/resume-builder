#!/bin/bash

# Test Verification Script
# Checks that all tests are properly configured

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Test Verification${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Navigate to project root
cd "$(dirname "$0")/.."

# Check if test file exists
if [ ! -f "tests/test-validation.html" ]; then
    echo -e "${RED}❌ Test file not found${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Test file exists${NC}"

# Count test categories
CATEGORIES=$(grep -c "category:" tests/test-validation.html || echo "0")
echo -e "${BLUE}📊 Test categories: ${CATEGORIES}${NC}"

# Count individual tests
TESTS=$(grep -c "name:" tests/test-validation.html || echo "0")
echo -e "${BLUE}📊 Total tests: ${TESTS}${NC}"

# Check for required elements
echo ""
echo -e "${BLUE}Checking test structure...${NC}"

# Check for getAppElement function
if grep -q "function getAppElement" tests/test-validation.html; then
    echo -e "${GREEN}✓ getAppElement function defined${NC}"
else
    echo -e "${RED}❌ getAppElement function missing${NC}"
fi

# Check for getAppElements function
if grep -q "function getAppElements" tests/test-validation.html; then
    echo -e "${GREEN}✓ getAppElements function defined${NC}"
else
    echo -e "${RED}❌ getAppElements function missing${NC}"
fi

# Check for runAllTests function
if grep -q "function runAllTests" tests/test-validation.html; then
    echo -e "${GREEN}✓ runAllTests function defined${NC}"
else
    echo -e "${RED}❌ runAllTests function missing${NC}"
fi

# Check for iframe
if grep -q "id=\"appFrame\"" tests/test-validation.html; then
    echo -e "${GREEN}✓ App iframe configured${NC}"
else
    echo -e "${RED}❌ App iframe missing${NC}"
fi

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Test verification complete${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo "Expected: ${TESTS} tests across ${CATEGORIES} categories"
echo "Run: ./bin/run_tests.sh to execute tests"
