# Test Debugging Guide

**Date**: November 18, 2025, 9:21 PM IST  
**Status**: Troubleshooting Tests

---

## 🔍 Current Issues

### Tests Failing
Some tests are still failing after the iframe fix.

---

## ✅ Fixes Applied

### 1. Iframe ID Fixed
- Changed `testFrame` → `appFrame` (3 locations)
- Added null checks
- Fixed auto-run timing

### 2. Layout Fixed
- Hidden iframe properly (off-screen)
- Clean test page layout
- Better error messages

### 3. Error Reporting Enhanced
- Shows error messages
- Shows debug info
- Context for common errors

---

## 🧪 How to Debug

### Step 1: Open Test Page
```bash
# Start server
python3 -m http.server 8000

# Open test page
open http://localhost:8000/tests/test-validation.html
```

### Step 2: Check Console
```bash
# Open browser console
Press F12 or Cmd+Option+I

# Look for errors:
- Red errors indicate problems
- Check if app.js loaded
- Check if iframe loaded
```

### Step 3: Check Which Tests Fail
Look at the test page and note:
- Which category has failures?
- What's the error message?
- What's the debug info?

### Step 4: Common Issues

**If "Element not found" errors**:
```
Issue: App not loaded in iframe
Solution: Wait longer, check if index.html loads
```

**If "library" tests fail**:
```
Issue: External libraries loading async
Solution: This is expected, not critical
```

**If "form elements" tests fail**:
```
Issue: IDs don't match
Solution: Check index.html has correct IDs
```

---

## 🎯 Expected Test Results

### Should Pass (56 tests):
```
✅ Core Functionality (3/3)
✅ Form Elements (4/4)
✅ Templates & Preview (4/4)
✅ Save/Load Features (5/5)
✅ ATS Analyzer (5/5)
✅ Import Resume (6/6)
✅ Cover Letter (5/5)
✅ Text Formatting (5/5)
✅ Export & PDF (5/5)
✅ Save/Load & State (3/3)
✅ Edge Cases (10/10)
```

### May Fail (0-3 tests):
```
⚠️  External Libraries (0-3/3)
- html2pdf (loads from CDN)
- pdf.js (loads from CDN)
- mammoth.js (loads from CDN)
```

---

## 🔧 Quick Fixes

### Fix 1: Hard Refresh
```bash
# Clear cache and reload
Cmd + Shift + R (Mac)
Ctrl + Shift + R (Windows)
```

### Fix 2: Check Server
```bash
# Make sure server is running from project root
cd /Users/ujjwal.kumarbhuwania1@onetrust.com/test-project
python3 -m http.server 8000
```

### Fix 3: Check Files
```bash
# Verify files exist
ls index.html
ls src/js/app.js
ls tests/test-validation.html
```

### Fix 4: Check Console for Errors
```javascript
// In browser console (F12):
// Check if app loaded
console.log('App frame:', document.getElementById('appFrame'));

// Check if app.js loaded
const frame = document.getElementById('appFrame');
const doc = frame.contentDocument || frame.contentWindow.document;
console.log('App doc:', doc);
console.log('App elements:', doc.querySelectorAll('*').length);
```

---

## 📊 Test Categories

### 1. Core Functionality
Tests basic page loading and initialization.

**Common failures**:
- Page not loading
- Preview container missing
- App not initializing

**Fix**: Check if index.html loads correctly

### 2. Form Elements
Tests all input fields exist.

**Common failures**:
- Input field IDs don't match
- Elements not found

**Fix**: Check IDs in index.html match test expectations

### 3. Templates & Preview
Tests template switching and preview.

**Common failures**:
- Template selector missing
- Preview not updating

**Fix**: Check template selector exists with correct ID

### 4. Save/Load Features
Tests localStorage and state management.

**Common failures**:
- Buttons missing
- localStorage not available

**Fix**: Check button IDs, ensure localStorage enabled

### 5. ATS Analyzer
Tests ATS analysis features.

**Common failures**:
- Textarea missing
- Buttons missing

**Fix**: Check ATS section IDs

### 6. Import Resume
Tests file upload and parsing.

**Common failures**:
- File input missing
- Buttons missing

**Fix**: Check import section IDs

### 7. Cover Letter
Tests cover letter generation.

**Common failures**:
- Input fields missing
- Buttons missing

**Fix**: Check cover letter section IDs

### 8. Text Formatting
Tests font, spacing, highlighting.

**Common failures**:
- Selectors missing
- Options count wrong

**Fix**: Check formatting controls exist

### 9. Export & PDF
Tests export functionality.

**Common failures**:
- Buttons missing
- Libraries not loaded

**Fix**: Check export buttons exist

### 10. Edge Cases
Tests validation and edge cases.

**Common failures**:
- Missing IDs
- Missing attributes

**Fix**: Check all required elements exist

### 11. External Libraries
Tests external library loading.

**Expected failures**: 0-3 tests (libraries load async)

**Not critical**: These may fail initially

---

## 🐛 Debugging Checklist

### Before Running Tests
- [ ] Server running from project root
- [ ] index.html accessible at http://localhost:8000/
- [ ] src/js/app.js exists and loads
- [ ] Browser cache cleared (hard refresh)

### While Running Tests
- [ ] Console open (F12)
- [ ] No red errors in console
- [ ] Iframe loads (check network tab)
- [ ] App initializes (check console logs)

### After Tests Run
- [ ] Note which tests fail
- [ ] Read error messages
- [ ] Check debug info
- [ ] Verify expected failures only

---

## 🎯 Success Criteria

### Minimum Acceptable
- **56+ tests passing** (95%+)
- **0-3 tests failing** (external libraries only)
- **No critical errors** in console

### Ideal
- **59 tests passing** (100%)
- **0 tests failing**
- **No errors** in console

---

## 📝 Reporting Issues

### If Tests Still Fail

**Provide**:
1. Number of tests passing/failing
2. Which categories fail
3. Error messages from failed tests
4. Console errors (F12)
5. Browser and OS version

**Example**:
```
Tests: 52/59 passing
Failing: Form Elements (2), ATS Analyzer (1)
Errors: "Cannot read property 'getElementById' of null"
Browser: Chrome 120, macOS 14
```

---

## 🚀 Next Steps

1. **Hard refresh** browser
2. **Run tests** again
3. **Check console** for errors
4. **Note failures** and error messages
5. **Report** specific issues

---

**Run tests**: `./bin/run_tests.sh`  
**Test page**: `http://localhost:8000/tests/test-validation.html`
