# Resume Builder - Quick Start Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Setup Virtual Environment (First Time Only)
```bash
cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate  # Mac/Linux
# OR
venv\Scripts\activate     # Windows
```

### Step 2: Start Server
```bash
# Make sure venv is activated (you should see (venv) in prompt)
python3 -m http.server 8000

# Server starts on: http://localhost:8000/
```

### Step 3: Run Validation
Open: **http://localhost:8000/tests/test-validation.html**
- Wait for tests (auto-runs in 2-3 seconds)
- Should see: ✅ 42 tests, 39+ passing
- Click "Open Main App"

### Step 4: Build Resume
Open: **http://localhost:8000/**
- Click "Examples" → "Classic Example"
- Edit fields (watch preview update)
- Try new features: Font, Line Spacing, Highlighting
- Click "+ Add" to add more items
- Click "Export PDF" when done

---

## 🔄 Daily Workflow

```bash
# 1. Navigate and activate
cd /path/to/test-project
source venv/bin/activate

# 2. Start server
python3 -m http.server 8000

# 3. Work on project
# Open http://localhost:8000/ in browser

# 4. Stop server (when done)
# Press Ctrl+C

# 5. Deactivate venv
deactivate
```

---

## 🌐 Share with ngrok (Optional)

### Quick Start with ngrok

```bash
# 1. Install ngrok (one-time)
brew install ngrok/ngrok/ngrok

# 2. Sign up and add token (one-time)
# Visit: https://dashboard.ngrok.com/signup
ngrok config add-authtoken YOUR_TOKEN

# 3. Run the script
./start-ngrok.sh

# 4. Copy the public URL (e.g., https://abc123.ngrok-free.app)
# 5. Share with anyone!
```

### For India Region (Better Performance)

```bash
./start-ngrok-india.sh
```

**Benefits**:
- ✅ Share with recruiters/clients
- ✅ Access from phone/tablet
- ✅ Test on different networks
- ✅ No deployment needed

**See**: [NGROK_SETUP.md](NGROK_SETUP.md) for complete guide

---

## 📝 Quick Actions

| Action | How To |
|--------|--------|
| **Load Example** | Examples dropdown → Select any |
| **Add Item** | Click "+ Add" in any section |
| **Remove Item** | Click "Remove" button on item |
| **Change Template** | Template dropdown → Select |
| **Change Colors** | Accent dropdown → Select |
| **Save Progress** | Click "Save" button |
| **Export PDF** | Click "Export PDF" button |
| **Import Resume** | Drag file → Extract → Apply |
| **ATS Analysis** | Paste JD → Analyze |
| **Cover Letter** | Enter details → Generate |

---

## ✅ What Works

- ✅ All 5 templates (Classic, Minimal, Modern, ATS, Timeline)
- ✅ All 5 examples (Software, Designer, Data, DevOps, Product)
- ✅ Add/Remove buttons for all sections
- ✅ Live preview updates
- ✅ PDF export
- ✅ ATS analyzer
- ✅ Resume import
- ✅ Cover letter generator

---

## 🧪 Test It

**Quick Test** (30 seconds):
1. Open http://localhost:8000/
2. Click "Examples" → "Classic Example"
3. See "Alex Chen" data populate
4. Click "+ Add" in Skills
5. New skill field appears ✅

**Full Test** (2 minutes):
1. Run http://localhost:8000/test-validation.html
2. Wait for tests
3. See 100% pass rate ✅
4. Click "Open Resume Builder"

---

## 📚 Documentation

- **FINAL_STATUS.md** - Complete status and features
- **README.md** - Full documentation
- **SAMPLE_EXAMPLES.md** - Example details
- **VERIFICATION_CHECKLIST.md** - Detailed testing
- **QUICKFIX.md** - Troubleshooting

---

## 🎯 Common Tasks

### Build From Scratch
1. Fill "Basics" section
2. Click "+ Add" in each section
3. Fill in details
4. Export PDF

### Use Example as Template
1. Load example (Examples dropdown)
2. Edit name, email, etc.
3. Modify experience/skills
4. Export PDF

### Import Existing Resume
1. Scroll to "Import Existing Resume"
2. Drag PDF/DOCX file
3. Click "Extract Text"
4. Click "Preview Parsed"
5. Click "Apply Auto-Fill"
6. Edit as needed

### Optimize for ATS
1. Paste job description
2. Select role pack
3. Click "Analyze ATS Fit"
4. Review score
5. Click "Add missing keywords"
6. Re-analyze

---

## 🐛 Troubleshooting

**Issue**: Nothing works
**Fix**: Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)

**Issue**: Examples don't load
**Fix**: Check console (F12) for errors

**Issue**: Add buttons don't work
**Fix**: Verify app.js loaded (check Network tab)

**Issue**: Preview is blank
**Fix**: Check if templates render, look for JS errors

---

## 🎉 You're Ready!

Your resume builder is **fully functional** with:
- ✅ 5 professional templates
- ✅ 5 detailed role-specific examples
- ✅ Complete form functionality
- ✅ ATS optimization
- ✅ Resume import
- ✅ Cover letter generation

**Start building**: http://localhost:8000/

---

*Need help? Check FINAL_STATUS.md for complete details*
