# Complete Setup Guide - Best Practices

**Version**: 1.1.0  
**Last Updated**: November 18, 2025, 7:50 PM IST

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Python Virtual Environment Setup](#python-virtual-environment-setup)
3. [Project Setup](#project-setup)
4. [Running Locally](#running-locally)
5. [Testing](#testing)
6. [Best Practices](#best-practices)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

- **Python 3.8+** (3.9 or higher recommended)
- **Git** (for version control)
- **Modern Web Browser** (Chrome, Firefox, Safari, or Edge)
- **Text Editor/IDE** (VS Code, Sublime, or similar)

### Check Installations

```bash
# Check Python version
python3 --version
# Should show: Python 3.8.x or higher

# Check pip
pip3 --version
# Should show: pip 20.x or higher

# Check Git
git --version
# Should show: git version 2.x or higher
```

---

## Python Virtual Environment Setup

### Why Use Virtual Environment?

✅ **Isolates project dependencies**  
✅ **Prevents conflicts with system Python**  
✅ **Makes project portable**  
✅ **Easy to recreate environment**  
✅ **Best practice for Python projects**

### Step 1: Navigate to Project Directory

```bash
cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project
```

### Step 2: Create Virtual Environment

**Method 1: Using venv (Recommended)**

```bash
# Create virtual environment
python3 -m venv venv

# This creates a 'venv' directory with:
# - Python interpreter
# - pip
# - Isolated package space
```

**Method 2: Using virtualenv**

```bash
# Install virtualenv if not installed
pip3 install virtualenv

# Create virtual environment
virtualenv venv
```

### Step 3: Activate Virtual Environment

**On macOS/Linux**:
```bash
source venv/bin/activate

# Your prompt should change to:
(venv) username@machine:~/test-project$
```

**On Windows**:
```bash
# Command Prompt
venv\Scripts\activate.bat

# PowerShell
venv\Scripts\Activate.ps1

# Git Bash
source venv/Scripts/activate
```

**Verification**:
```bash
# Check Python is from venv
which python3
# Should show: /path/to/test-project/venv/bin/python3

# Check pip is from venv
which pip3
# Should show: /path/to/test-project/venv/bin/pip3
```

### Step 4: Upgrade pip (Best Practice)

```bash
pip3 install --upgrade pip

# Verify
pip3 --version
```

### Step 5: Deactivate (When Done)

```bash
# To exit virtual environment
deactivate

# Prompt returns to normal
```

---

## Project Setup

### Step 1: Verify Project Structure

```bash
# List files
ls -la

# Should see:
# - index.html
# - scripts/
# - docs/
# - guides/
# - tests/
# - etc.
```

### Step 2: Create .gitignore (Best Practice)

```bash
# Create .gitignore file
cat > .gitignore << 'EOF'
# Python
venv/
__pycache__/
*.py[cod]
*.so
.Python

# Virtual Environment
env/
ENV/
.venv

# IDE
.vscode/
.idea/
*.swp
*~

# OS
.DS_Store
Thumbs.db

# Logs
*.log

# Temporary files
*.tmp
.cache/

# Build
dist/
build/
EOF
```

### Step 3: Initialize Git (if not already)

```bash
# Check if git initialized
git status

# If not initialized:
git init

# Add files
git add .

# Initial commit
git commit -m "Initial commit: Pro Resume Builder v1.1.0"
```

---

## Running Locally

### Method 1: Using Virtual Environment (Recommended)

```bash
# Step 1: Activate virtual environment
source venv/bin/activate

# Step 2: Start server
python3 -m http.server 8000

# Step 3: Open browser
# Navigate to: http://localhost:8000/

# Step 4: Stop server (when done)
# Press Ctrl+C

# Step 5: Deactivate venv
deactivate
```

### Method 2: Direct Python Server

```bash
# Without virtual environment
python3 -m http.server 8000

# Open: http://localhost:8000/
```

### Method 3: Using npm (Alternative)

```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000

# Open: http://localhost:8000/
```

### Verify Server Running

```bash
# In another terminal, check:
curl http://localhost:8000/

# Should return HTML content

# Or check in browser:
# http://localhost:8000/ - Should show app
```

---

## Testing

### Step 1: Automated Tests

```bash
# Ensure server is running
python3 -m http.server 8000

# In browser, open:
http://localhost:8000/tests/test-validation.html

# Expected results:
# - 42 total tests
# - 39+ tests passing
# - 0-3 tests may fail (external libraries)
```

### Step 2: Manual Testing Checklist

```bash
# 1. Open main app
open http://localhost:8000/
# Or visit in browser

# 2. Test basic functionality
# - Load example
# - Edit fields
# - Change template
# - Change accent color

# 3. Test new features
# - Change font
# - Change line spacing
# - Enable highlighting
# - Highlight text

# 4. Test save/load
# - Click Save
# - Refresh page
# - Click Load
# - Data should restore

# 5. Test export
# - Click Export PDF
# - PDF should download
# - Click Export JSON
# - JSON should download
```

### Step 3: Browser Testing

**Test in multiple browsers**:

```bash
# Chrome
open -a "Google Chrome" http://localhost:8000/

# Firefox
open -a "Firefox" http://localhost:8000/

# Safari
open -a "Safari" http://localhost:8000/
```

### Step 4: Console Testing

```javascript
// Open browser console (F12) and run:

// Check elements exist
console.log('Font select:', document.getElementById('fontSelect'));
console.log('Spacing select:', document.getElementById('lineSpacingSelect'));
console.log('Highlight button:', document.getElementById('btnHighlight'));

// Check state (from localStorage)
const saved = localStorage.getItem('pro-resume-builder');
console.log('Saved state:', JSON.parse(saved));

// Test font change
const fontSel = document.getElementById('fontSelect');
fontSel.value = 'serif';
fontSel.dispatchEvent(new Event('change'));
console.log('Font changed to serif');
```

---

## Best Practices

### Development Workflow

```bash
# 1. Start work session
cd /path/to/test-project
source venv/bin/activate
git pull origin main  # If using remote repo

# 2. Create feature branch
git checkout -b feature/new-feature

# 3. Start development server
python3 -m http.server 8000 &
# & runs in background

# 4. Make changes
# Edit files in your IDE

# 5. Test changes
# Open http://localhost:8000/
# Run tests: http://localhost:8000/tests/test-validation.html

# 6. Commit changes
git add .
git commit -m "feat: add new feature"

# 7. Stop server
kill %1  # Kills background job

# 8. Deactivate venv
deactivate
```

### Code Organization

✅ **Keep files organized**:
```
test-project/
├── index.html          # Main app
├── scripts/            # JavaScript
├── docs/               # Documentation
├── guides/             # User guides
├── tests/              # Test files
├── status/             # Status docs
└── venv/               # Virtual environment (gitignored)
```

✅ **Use meaningful names**:
- Files: `kebab-case.html`
- Functions: `camelCase()`
- Constants: `UPPER_SNAKE_CASE`
- Classes: `PascalCase`

✅ **Comment your code**:
```javascript
// What this section does
function complexFunction() {
  // Why we do this (not what)
  const result = doSomething();
  return result;
}
```

### Version Control

✅ **Commit often**:
```bash
# Small, focused commits
git commit -m "feat: add font selector"
git commit -m "fix: resolve spacing issue"
git commit -m "docs: update README"
```

✅ **Use conventional commits**:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance

✅ **Branch strategy**:
```bash
main          # Production-ready code
├── develop   # Integration branch
├── feature/* # Feature branches
└── hotfix/*  # Urgent fixes
```

### Testing

✅ **Test before committing**:
```bash
# Run automated tests
open http://localhost:8000/tests/test-validation.html

# Manual testing
# - Test all features
# - Check console for errors
# - Test in multiple browsers
```

✅ **Write tests for new features**:
```javascript
// Add to test-validation.html
{
  name: 'New feature works',
  test: () => {
    return !!getAppElement('newFeature');
  }
}
```

### Documentation

✅ **Update docs with changes**:
- README.md - Project overview
- CHANGELOG.md - Version history
- Feature docs - New features
- API docs - Code changes

✅ **Keep docs current**:
```bash
# After adding feature
git add docs/NEW_FEATURE.md
git commit -m "docs: add new feature documentation"
```

### Security

✅ **Never commit sensitive data**:
```bash
# Add to .gitignore
.env
secrets.json
*.key
*.pem
```

✅ **Use environment variables**:
```javascript
// Instead of hardcoding
const API_KEY = process.env.API_KEY;
```

✅ **Sanitize user input**:
```javascript
// Always escape HTML
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[m]);
}
```

### Performance

✅ **Minimize file sizes**:
```bash
# Minify JavaScript (for production)
# Use tools like uglify-js, terser

# Optimize images
# Use tools like imageoptim, tinypng
```

✅ **Use CDN for libraries**:
```html
<!-- Load from CDN, not local -->
<script src="https://cdn.jsdelivr.net/..."></script>
```

✅ **Lazy load when possible**:
```javascript
// Load heavy libraries only when needed
if (needsPDF) {
  loadPDFLibrary();
}
```

---

## Troubleshooting

### Virtual Environment Issues

**Issue**: `venv` command not found
```bash
# Solution: Use python3 -m venv
python3 -m venv venv
```

**Issue**: Activation script not found
```bash
# Check if venv created successfully
ls venv/bin/

# Should see: activate, python3, pip3
```

**Issue**: Wrong Python version in venv
```bash
# Recreate with specific version
python3.9 -m venv venv
```

### Server Issues

**Issue**: Port 8000 already in use
```bash
# Find process using port
lsof -i :8000

# Kill process
kill -9 <PID>

# Or use different port
python3 -m http.server 8001
```

**Issue**: Permission denied
```bash
# Check file permissions
ls -la index.html

# Fix if needed
chmod 644 index.html
chmod 755 scripts/
```

### Testing Issues

**Issue**: Tests not loading
```bash
# Check server running
curl http://localhost:8000/

# Check file exists
ls tests/test-validation.html

# Hard refresh browser
Cmd+Shift+R (Mac)
Ctrl+Shift+R (Windows)
```

**Issue**: Tests failing
```bash
# Check console for errors
# F12 → Console tab

# Verify iframe path
# Should be: ../index.html

# Clear cache
localStorage.clear();
location.reload();
```

---

## Quick Reference

### Daily Workflow

```bash
# Morning: Start work
cd ~/test-project
source venv/bin/activate
python3 -m http.server 8000 &

# Work: Make changes
# Edit files, test, commit

# Evening: End work
kill %1
deactivate
git push origin main
```

### Common Commands

```bash
# Activate venv
source venv/bin/activate

# Start server
python3 -m http.server 8000

# Run tests
open http://localhost:8000/tests/test-validation.html

# Check status
git status

# Commit changes
git add .
git commit -m "message"

# Deactivate venv
deactivate
```

---

## Checklist

### Initial Setup
- [ ] Python 3.8+ installed
- [ ] Git installed
- [ ] Project cloned/downloaded
- [ ] Virtual environment created
- [ ] .gitignore created
- [ ] Git initialized

### Before Each Work Session
- [ ] Navigate to project directory
- [ ] Activate virtual environment
- [ ] Pull latest changes (if using remote)
- [ ] Start development server

### Before Each Commit
- [ ] Run automated tests
- [ ] Manual testing completed
- [ ] Console has no errors
- [ ] Documentation updated
- [ ] Code follows best practices

### After Each Work Session
- [ ] Stop development server
- [ ] Commit changes
- [ ] Push to remote (if applicable)
- [ ] Deactivate virtual environment

---

## Additional Resources

### Learning Resources
- [Python venv documentation](https://docs.python.org/3/library/venv.html)
- [Git best practices](https://git-scm.com/book/en/v2)
- [JavaScript best practices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### Project Documentation
- [QUICK_START.md](QUICK_START.md) - Quick start guide
- [docs/INSTALLATION.md](docs/INSTALLATION.md) - Installation guide
- [docs/USER_GUIDE.md](docs/USER_GUIDE.md) - User manual
- [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) - Contribution guide

---

**Follow these best practices for a smooth development experience!** 🚀
