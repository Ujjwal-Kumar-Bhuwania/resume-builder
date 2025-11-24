# Text Formatting Troubleshooting Guide

**Date**: November 18, 2025, 7:35 PM IST

---

## 🐛 Common Issues & Solutions

### Issue 1: Font Not Changing

**Symptoms**:
- Select different font from dropdown
- Preview doesn't change
- Text looks the same

**Solutions**:

**Solution 1: Hard Refresh**
```bash
# Mac
Cmd + Shift + R

# Windows/Linux
Ctrl + Shift + R
```

**Solution 2: Check Console**
1. Press F12 to open DevTools
2. Go to Console tab
3. Look for errors or warnings
4. Should see: "Font changed to: [fontname]"

**Solution 3: Verify Elements Exist**
```javascript
// In browser console (F12):
console.log('Font select:', document.getElementById('fontSelect'));
console.log('Preview:', document.getElementById('resumePreview'));
```

**Solution 4: Check CSS Applied**
1. Right-click on resume preview
2. Select "Inspect Element"
3. Check if classes are applied: `font-system`, `font-serif`, etc.
4. Check computed styles

**Solution 5: Clear Cache**
```javascript
// In browser console:
localStorage.clear();
location.reload();
```

---

### Issue 2: Line Spacing Not Working

**Symptoms**:
- Select different spacing
- Lines don't change
- Content looks the same

**Solutions**:

**Solution 1: Load Example First**
1. Click "Examples" dropdown
2. Select "Classic Example"
3. Then try changing line spacing
4. Should see difference

**Solution 2: Check State**
```javascript
// In browser console (F12):
// Access iframe
const frame = document.getElementById('testFrame');
const win = frame ? frame.contentWindow : window;
console.log('Line spacing:', win.state?.lineSpacing);
```

**Solution 3: Verify CSS**
```css
/* Check if these classes exist in page */
.spacing-normal { line-height: 1.5 !important; }
.spacing-compact { line-height: 1.3 !important; }
.spacing-relaxed { line-height: 1.6 !important; }
.spacing-loose { line-height: 1.8 !important; }
```

---

### Issue 3: Highlighting Not Working

**Symptoms**:
- Click Highlight button
- Button doesn't turn yellow
- Can't highlight text

**Solutions**:

**Solution 1: Enable Mode**
1. Click "Highlight" button
2. Button should turn yellow
3. Text should say "Highlighting ON"
4. If not, click again

**Solution 2: Select Text Correctly**
1. Make sure highlight mode is ON (button yellow)
2. Click and drag to select text in preview area
3. Select small portions (not entire paragraphs)
4. Release mouse button

**Solution 3: Check Preview Area**
- Make sure you're selecting text in the RIGHT column (preview)
- Not in the left column (form)
- Preview area should have cursor: text when mode is ON

**Solution 4: Disable and Re-enable**
1. Click "Highlight" button to turn OFF
2. Wait 1 second
3. Click again to turn ON
4. Try selecting text again

---

## 🧪 Testing Guide

### Test 1: Font Selection

**Steps**:
1. Open `http://localhost:8000/`
2. Click "Examples" → "Classic Example"
3. Click "Font Family" dropdown
4. Select "Serif (Times)"
5. **Expected**: Text changes to Times New Roman
6. Try all 7 fonts
7. **Expected**: Each looks different

**Verification**:
- [ ] Dropdown exists in header
- [ ] Has 7 options
- [ ] Changing updates preview immediately
- [ ] Each font looks distinct
- [ ] Fonts persist after save/load

---

### Test 2: Line Spacing

**Steps**:
1. Open `http://localhost:8000/`
2. Load an example
3. Click "Line Spacing" dropdown
4. Select "Compact (1.3)"
5. **Expected**: Lines closer together
6. Select "Loose (1.8)"
7. **Expected**: Lines farther apart

**Verification**:
- [ ] Dropdown exists in header
- [ ] Has 4 options
- [ ] Changing updates preview immediately
- [ ] Compact = tighter spacing
- [ ] Loose = wider spacing
- [ ] Spacing persists after save/load

---

### Test 3: Highlighting

**Steps**:
1. Open `http://localhost:8000/`
2. Load an example
3. Click "Highlight" button
4. **Expected**: Button turns yellow, says "Highlighting ON"
5. Select text in preview (e.g., a job title)
6. **Expected**: Text gets yellow background
7. Click "Highlight" button again
8. **Expected**: Button returns to normal, says "Highlight"

**Verification**:
- [ ] Button exists in header
- [ ] Clicking toggles mode
- [ ] Button shows yellow when ON
- [ ] Selecting text highlights it
- [ ] Highlights visible in preview
- [ ] Can turn mode OFF

---

## 🔍 Diagnostic Commands

### Check Elements Exist

```javascript
// Open browser console (F12) and run:

// Check font selector
const fontSel = document.getElementById('fontSelect');
console.log('Font selector:', fontSel);
console.log('Font options:', fontSel ? fontSel.options.length : 'NOT FOUND');

// Check line spacing selector
const spacingSel = document.getElementById('lineSpacingSelect');
console.log('Spacing selector:', spacingSel);
console.log('Spacing options:', spacingSel ? spacingSel.options.length : 'NOT FOUND');

// Check highlight button
const highlightBtn = document.getElementById('btnHighlight');
console.log('Highlight button:', highlightBtn);

// Check preview
const preview = document.getElementById('resumePreview');
console.log('Preview:', preview);
console.log('Preview classes:', preview ? preview.className : 'NOT FOUND');
```

### Check State

```javascript
// Check current state (if accessible)
// Note: state is in IIFE, may not be directly accessible
console.log('Checking localStorage...');
const saved = localStorage.getItem('pro-resume-builder');
if (saved) {
  const state = JSON.parse(saved);
  console.log('Font:', state.font);
  console.log('Line spacing:', state.lineSpacing);
  console.log('Highlight mode:', state.highlightMode);
  console.log('Highlights:', state.highlights);
} else {
  console.log('No saved state found');
}
```

### Check CSS Applied

```javascript
// Check if CSS classes are applied
const preview = document.getElementById('resumePreview');
if (preview) {
  const computed = window.getComputedStyle(preview);
  console.log('Font family:', computed.fontFamily);
  console.log('Line height:', computed.lineHeight);
  console.log('Classes:', preview.className);
}
```

---

## ✅ Verification Checklist

### Before Reporting Issue

- [ ] Hard refreshed browser (Cmd+Shift+R or Ctrl+Shift+R)
- [ ] Checked browser console for errors (F12)
- [ ] Tried with example loaded
- [ ] Verified elements exist (ran diagnostic commands)
- [ ] Tested in different browser
- [ ] Cleared localStorage and tried again

### Information to Provide

If still not working, provide:
1. **Browser**: Chrome/Firefox/Safari/Edge + version
2. **OS**: Mac/Windows/Linux
3. **Console errors**: Any red errors in F12 console
4. **Element check**: Result of diagnostic commands
5. **Steps taken**: What you tried
6. **Expected vs Actual**: What should happen vs what happens

---

## 🎯 Quick Fixes

### Fix 1: Reset Everything

```javascript
// In browser console (F12):
localStorage.clear();
location.reload();
```

### Fix 2: Force Reload Scripts

```bash
# Hard refresh
Cmd + Shift + R (Mac)
Ctrl + Shift + R (Windows)

# Or clear cache in browser settings
```

### Fix 3: Check Server Running

```bash
# Terminal should show:
Serving HTTP on :: port 8000 (http://[::]:8000/) ...

# If not, restart:
python3 -m http.server 8000
```

### Fix 4: Try Different Browser

- Chrome → Firefox
- Firefox → Chrome
- Safari → Chrome

---

## 📊 Expected Behavior

### Font Selection

**When working correctly**:
1. Dropdown shows 7 fonts
2. Selecting font updates preview instantly
3. Text visibly changes (serif vs sans vs mono)
4. Console shows: "Font changed to: [fontname]"
5. Setting persists after save/reload

### Line Spacing

**When working correctly**:
1. Dropdown shows 4 spacing options
2. Selecting spacing updates preview instantly
3. Lines visibly closer/farther apart
4. Console shows: "Line spacing changed to: [spacing]"
5. Setting persists after save/reload

### Highlighting

**When working correctly**:
1. Button exists in header
2. Clicking toggles mode (button turns yellow)
3. Selecting text highlights it (yellow background)
4. Multiple highlights possible
5. Highlights persist after save/reload

---

## 🔧 Advanced Troubleshooting

### Check Event Listeners

```javascript
// In console:
const fontSel = document.getElementById('fontSelect');
if (fontSel) {
  console.log('Font selector found');
  // Try manually triggering
  fontSel.value = 'serif';
  fontSel.dispatchEvent(new Event('change'));
  console.log('Manually changed to serif');
}
```

### Check CSS Specificity

```javascript
// Check if !important is working
const preview = document.getElementById('resumePreview');
const computed = window.getComputedStyle(preview);
console.log('Computed font:', computed.fontFamily);
console.log('Computed line-height:', computed.lineHeight);
```

### Inspect Element Classes

```javascript
// Check classes on preview
const preview = document.getElementById('resumePreview');
console.log('All classes:', preview.className.split(' '));
console.log('Has font class:', /font-\w+/.test(preview.className));
console.log('Has spacing class:', /spacing-\w+/.test(preview.className));
```

---

## 📞 Still Not Working?

### Last Resort Steps

1. **Download fresh copy** of files
2. **Clear all browser data** (not just cache)
3. **Try incognito/private mode**
4. **Check file permissions** (can read index.html and app.js?)
5. **Verify Python server** running correctly
6. **Check network tab** (F12 → Network) for failed requests

### Report Issue

If nothing works, report with:
- Browser console screenshot
- Network tab screenshot
- Exact steps to reproduce
- Browser and OS version
- Result of all diagnostic commands

---

## ✅ Success Indicators

You'll know it's working when:
- ✅ Font dropdown changes text appearance
- ✅ Spacing dropdown changes line spacing
- ✅ Highlight button turns yellow when clicked
- ✅ Selected text gets highlighted
- ✅ Console shows change messages
- ✅ Settings persist after reload

---

**Most issues are resolved with a hard refresh (Cmd+Shift+R or Ctrl+Shift+R)!**
