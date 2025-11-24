# Installation Guide

## 📦 Prerequisites

### Required
- **Web Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **Python 3**: For local server (or any HTTP server)
- **Internet Connection**: For CDN libraries (Tailwind CSS, html2pdf, etc.)

### Optional
- **Git**: For cloning repository
- **Node.js**: Alternative server option

---

## 🚀 Installation Methods

### Method 1: Quick Start (Recommended)

**Step 1: Download/Clone**
```bash
# If using Git
git clone <repository-url>
cd test-project

# Or download ZIP and extract
```

**Step 2: Start Server**
```bash
# Using Python (recommended)
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000

# Or using Node.js
npx serve . -p 8000
```

**Step 3: Open Browser**
```
Navigate to: http://localhost:8000/
```

**Done!** ✅ The app should load.

---

### Method 2: Double-Click (Limited)

**Warning**: Some features may not work due to CORS restrictions.

1. Navigate to project folder
2. Double-click `index.html`
3. Opens in default browser

**Limitations**:
- ❌ Import features may not work
- ❌ Some external libraries may fail
- ✅ Basic editing works
- ✅ Preview works

**Recommendation**: Use Method 1 with a proper server.

---

### Method 3: Using VS Code Live Server

If you have VS Code:

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Opens at `http://127.0.0.1:5500/`

---

## 🔧 Configuration

### No Configuration Required!

The app works out of the box with:
- ✅ Default settings
- ✅ CDN libraries
- ✅ LocalStorage for data
- ✅ No backend needed

### Optional: Custom Port

```bash
# Use different port
python3 -m http.server 3000
# Then open: http://localhost:3000/
```

---

## 📁 File Structure

After installation, you should have:

```
test-project/
├── index.html              # Main app (required)
├── scripts/
│   └── app.js             # Main logic (required)
├── docs/                  # Documentation
├── guides/                # User guides
├── tests/                 # Test files
└── status/                # Status docs
```

**Minimum Required**:
- `index.html`
- `scripts/app.js`

---

## ✅ Verification

### Step 1: Check Server Running

Terminal should show:
```
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
```

### Step 2: Open Browser

Navigate to: `http://localhost:8000/`

### Step 3: Verify Page Loads

You should see:
- ✅ "Pro Resume Builder" header
- ✅ Form fields on left
- ✅ Preview area on right
- ✅ No error messages

### Step 4: Run Tests

Open: `http://localhost:8000/tests/test-validation.html`

Should show:
- ✅ 36+ tests passed
- ✅ Score 90%+

---

## 🐛 Troubleshooting Installation

### Issue: Port Already in Use

**Error**: `OSError: [Errno 48] Address already in use`

**Solution**:
```bash
# Use different port
python3 -m http.server 8001

# Or kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

### Issue: Python Not Found

**Error**: `python3: command not found`

**Solution**:
```bash
# Check Python version
python --version

# If Python 2.x, use:
python -m SimpleHTTPServer 8000

# Or install Python 3:
# Mac: brew install python3
# Ubuntu: sudo apt install python3
# Windows: Download from python.org
```

### Issue: Page Shows Directory Listing

**Problem**: Seeing file list instead of app

**Solution**:
- Ensure `index.html` exists in root folder
- Check file name is exactly `index.html` (case-sensitive)
- Restart server

### Issue: Blank Page

**Problem**: Page loads but shows nothing

**Solution**:
1. Open browser console (F12)
2. Check for errors
3. Verify `scripts/app.js` exists
4. Hard refresh: Cmd+Shift+R or Ctrl+Shift+R

### Issue: External Libraries Not Loading

**Problem**: PDF export or import doesn't work

**Solution**:
1. Check internet connection
2. Verify CDN accessible:
   ```bash
   curl -I https://cdn.tailwindcss.com
   # Should return: HTTP/2 200
   ```
3. Check browser console for 404 errors
4. Wait longer for libraries to load

---

## 🌐 Network Requirements

### Required Connections

The app needs to access these CDNs:

1. **Tailwind CSS**
   - `https://cdn.tailwindcss.com`
   - For styling

2. **html2pdf.js**
   - `https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/`
   - For PDF export

3. **pdf.js**
   - `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/`
   - For PDF import

4. **mammoth.js**
   - `https://cdnjs.cloudflare.com/ajax/libs/mammoth/`
   - For DOCX import

5. **Font Awesome**
   - `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/`
   - For icons

### Offline Mode

**Limited functionality without internet**:
- ❌ No styling (Tailwind CSS)
- ❌ No PDF export
- ❌ No file import
- ✅ Basic HTML structure works

**To use offline**: Download libraries locally (advanced).

---

## 🔒 Security Considerations

### Safe to Use

- ✅ **No backend**: All processing client-side
- ✅ **No data sent**: Nothing leaves your browser
- ✅ **No tracking**: No analytics or cookies
- ✅ **LocalStorage only**: Data stays on your machine

### Privacy

- Your resume data is stored in browser's localStorage
- No data is sent to any server
- No accounts or login required
- You control your data completely

---

## 📊 System Requirements

### Minimum

- **Browser**: Any modern browser (2020+)
- **RAM**: 512 MB available
- **Storage**: 10 MB for app + your data
- **Screen**: 1024x768 or larger

### Recommended

- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **RAM**: 2 GB available
- **Storage**: 50 MB
- **Screen**: 1920x1080 or larger
- **Internet**: 5 Mbps for CDN libraries

---

## 🚀 Next Steps

After installation:

1. ✅ **Verify**: Run tests at `/tests/test-validation.html`
2. ✅ **Learn**: Read [User Guide](USER_GUIDE.md)
3. ✅ **Try**: Load an example resume
4. ✅ **Build**: Create your own resume

---

## 📞 Getting Help

If installation fails:

1. Check [Troubleshooting Guide](../guides/TROUBLESHOOTING.md)
2. Verify all files present
3. Check browser console for errors
4. Try different browser
5. Try different port

---

## ✅ Installation Checklist

- [ ] Downloaded/cloned project
- [ ] Python 3 installed
- [ ] Server started on port 8000
- [ ] Browser opened to localhost:8000
- [ ] Page loads without errors
- [ ] Tests pass (90%+)
- [ ] Ready to use!

---

**Installation complete!** Proceed to [User Guide](USER_GUIDE.md) to learn how to use the app.
