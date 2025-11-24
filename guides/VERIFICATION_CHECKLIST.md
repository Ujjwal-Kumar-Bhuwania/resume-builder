# Verification Checklist - Resume Builder

## 🔍 How to Verify Your Resume Builder is Working

Open `http://localhost:8000/` in your browser and follow this checklist:

## ✅ Basic Functionality Tests

### 1. Page Loads
- [ ] Page loads without errors
- [ ] You see "Pro Resume Builder" header
- [ ] Left column shows form sections (Basics, Experience, etc.)
- [ ] Right column shows preview area
- [ ] No JavaScript errors in console (F12 → Console tab)

### 2. Examples Dropdown (CRITICAL TEST)
- [ ] Click "Examples" dropdown in top bar
- [ ] Select "Classic Example"
- [ ] **Expected**: Form fields populate with sample data
- [ ] **Expected**: Preview on right shows formatted resume
- [ ] **Expected**: Name "Jordan Lee" appears in preview
- [ ] Try other examples: Minimal, Modern, ATS, Timeline
- [ ] Each should load different data and styling

### 3. Template Switching
- [ ] Click "Template" dropdown
- [ ] Select "Classic" → Preview updates
- [ ] Select "Minimal" → Preview updates
- [ ] Select "Modern Sidebar" → Preview updates
- [ ] Select "ATS" → Preview updates
- [ ] Select "Timeline" → Preview updates (shows timeline view)

### 4. Accent Colors
- [ ] Click "Accent" dropdown
- [ ] Select "Blue" → Accent color changes to blue
- [ ] Select "Green" → Accent color changes to green
- [ ] Select "Rose" → Accent color changes to rose
- [ ] Select "Amber" → Accent color changes to amber

### 5. Live Preview
- [ ] Type in "Full Name" field
- [ ] **Expected**: Preview updates immediately
- [ ] Type in "Title" field
- [ ] **Expected**: Preview updates immediately
- [ ] Type in "Summary" field
- [ ] **Expected**: Preview updates immediately

### 6. Save/Load
- [ ] Click "Save" button
- [ ] **Expected**: Button text changes to "Saved" briefly
- [ ] Refresh the page (F5)
- [ ] **Expected**: Your data is still there (loaded from localStorage)

### 7. Export PDF
- [ ] Click "Export PDF" button
- [ ] **Expected**: PDF file downloads
- [ ] Open the PDF
- [ ] **Expected**: Shows your resume formatted properly

### 8. Export/Import JSON
- [ ] Click "Export JSON" button
- [ ] **Expected**: `resume.json` file downloads
- [ ] Clear all data (refresh and clear form)
- [ ] Right-click "Load" button
- [ ] Select the downloaded JSON file
- [ ] **Expected**: Data loads back into form

## 🎯 Advanced Feature Tests

### 9. ATS Analyzer
- [ ] Scroll to "ATS Analyzer" section
- [ ] Paste a job description in the textarea
- [ ] Select a "Role Pack" (e.g., Frontend)
- [ ] Click "Analyze ATS Fit"
- [ ] **Expected**: Score appears in right panel
- [ ] **Expected**: Shows matched/missing keywords
- [ ] **Expected**: Shows suggestions
- [ ] Click "Add missing keywords to Skills" button
- [ ] **Expected**: Skills section updates with new keywords

### 10. Summary Suggestion
- [ ] In ATS Analyzer, paste a JD
- [ ] Select a Role Pack
- [ ] Click "Suggest Summary"
- [ ] **Expected**: Summary field populates with generated text
- [ ] **Expected**: Preview updates

### 11. Import Existing Resume
- [ ] Scroll to "Import Existing Resume" section
- [ ] Click the drop zone or drag a .pdf/.docx/.txt file
- [ ] Click "Extract Text"
- [ ] **Expected**: Extracted text appears in textarea
- [ ] Click "Preview Parsed"
- [ ] **Expected**: Shows parsed sections with checkboxes
- [ ] **Expected**: Shows confidence score
- [ ] Click "Apply Auto-Fill" or "Apply Selected"
- [ ] **Expected**: Form populates with extracted data

### 12. Cover Letter
- [ ] Scroll to "Cover Letter" section
- [ ] Enter company name (e.g., "Google")
- [ ] Enter role (e.g., "Software Engineer")
- [ ] Click "Generate from Resume + JD"
- [ ] **Expected**: Cover letter draft appears in textarea
- [ ] Click "Export CL as PDF"
- [ ] **Expected**: PDF downloads

## 🐛 Common Issues & Fixes

### Issue: Examples Don't Load
**Symptoms**: Clicking Examples dropdown does nothing
**Fix**: 
```bash
# Replace app.js with working version
cp scripts/app-complete.js scripts/app.js
# Hard refresh browser: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
```

### Issue: Preview is Blank
**Symptoms**: Right column shows nothing
**Check**:
1. Open browser console (F12)
2. Look for red error messages
3. If you see "renderClassic is not defined" → use app-complete.js

### Issue: PDF Export Fails
**Symptoms**: Clicking Export PDF does nothing
**Check**:
1. Open console (F12)
2. Look for errors about html2pdf
3. Verify internet connection (CDN libraries need to load)

### Issue: Import Resume Fails
**Symptoms**: Extract Text button does nothing
**Check**:
1. File format is .pdf, .docx, or .txt
2. File size is reasonable (<10MB)
3. Console shows no errors

## 📊 Expected Results Summary

### When Working Correctly:
✅ Examples load instantly with sample data
✅ Preview updates as you type
✅ Templates switch smoothly
✅ PDF exports successfully
✅ ATS analyzer shows scores
✅ Import extracts text from files
✅ Cover letter generates

### Console Should Show:
- No red errors
- Possibly some blue info messages (normal)
- "rebuildLinks called" etc. (normal debug messages)

## 🔧 Quick Diagnostic

Open browser console (F12) and run:
```javascript
// Check if main functions exist
console.log('render:', typeof render);
console.log('loadSample:', typeof loadSample);
console.log('renderClassic:', typeof renderClassic);
```

**Expected output**:
```
render: function
loadSample: function
renderClassic: function
```

If you see "undefined", you need to use `app-complete.js`.

## 📸 What Success Looks Like

1. **On Load**: Clean interface, no errors
2. **Select Example**: Form fills, preview shows formatted resume
3. **Type in Form**: Preview updates instantly
4. **Export PDF**: Professional-looking PDF downloads
5. **ATS Analysis**: Shows score with breakdown
6. **Import Resume**: Extracts and parses text correctly

## 🆘 If Still Not Working

1. **Clear everything**:
   ```javascript
   // In browser console:
   localStorage.clear();
   location.reload();
   ```

2. **Use working version**:
   ```bash
   cp scripts/app-complete.js scripts/app.js
   ```

3. **Check server is running**:
   - Terminal should show: "Serving HTTP on :: port 8000"
   - URL should be: `http://localhost:8000/`

4. **Try different browser**:
   - Chrome (recommended)
   - Firefox
   - Safari
   - Edge

## ✅ Verification Complete

If all checkboxes are checked, your resume builder is fully functional! 🎉

---

**Next Steps After Verification**:
1. Build your actual resume
2. Try importing your existing resume
3. Analyze against real job descriptions
4. Generate cover letters
5. Export professional PDFs
