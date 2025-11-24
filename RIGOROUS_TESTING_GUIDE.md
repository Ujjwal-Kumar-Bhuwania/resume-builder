# Rigorous Testing Guide

**Version**: 1.1.0  
**Last Updated**: November 18, 2025

---

## PDF Export Testing

### Test 1: Basic PDF Export
1. Open http://localhost:8000/
2. Click "Examples" → "Classic Example"
3. Click "Export PDF" button
4. Expected: Button shows "Generating PDF..."
5. Expected: PDF downloads within 3-5 seconds
6. Expected: Button returns to "Export PDF"

### Test 2: PDF with All Templates
Test each template:
- Classic → Export PDF
- Minimal → Export PDF
- Modern → Export PDF
- ATS → Export PDF
- Timeline → Export PDF

### Test 3: PDF with Different Fonts
Test all 7 fonts export correctly

### Test 4: PDF Error Handling
- Click Export immediately (library not loaded)
- Should show alert
- Wait and try again
- Should work

---

## Automated Tests

Run: http://localhost:8000/tests/test-validation.html

Expected: 57 tests, 54+ passing

---

## Manual Testing Checklist

### Basic Features
- [ ] Form inputs update preview
- [ ] Add/remove dynamic items
- [ ] Template switching works
- [ ] Accent colors work
- [ ] Font selection works
- [ ] Line spacing works
- [ ] Highlighting works

### Save/Load
- [ ] Save button works
- [ ] Load button works
- [ ] Data persists after refresh

### Export
- [ ] PDF export works
- [ ] JSON export works

### Advanced Features
- [ ] ATS analyzer works
- [ ] Resume import works
- [ ] Cover letter generator works

---

## Browser Testing

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari

---

## Edge Cases

- [ ] Empty data
- [ ] Maximum data
- [ ] Special characters
- [ ] Long text
- [ ] Rapid clicking

---

**Run all tests before committing!**
