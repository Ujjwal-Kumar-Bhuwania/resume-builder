# File Locations - Quick Reference

**Updated**: November 18, 2025

---

## 🔗 Important URLs

### Main Application
- **App**: `http://localhost:8000/`
- **Index**: `http://localhost:8000/index.html`

### Testing (New Locations)
- **Validation Tests**: `http://localhost:8000/tests/test-validation.html` ✅
- **Quick Tests**: `http://localhost:8000/tests/test-app.html` ✅

### Old URLs (Auto-Redirect)
- ~~`http://localhost:8000/test-validation.html`~~ → Redirects to `tests/test-validation.html`
- ~~`http://localhost:8000/test-app.html`~~ → Redirects to `tests/test-app.html`

---

## 📁 File Structure Changes

### What Changed

During documentation organization, files were moved to proper directories:

**Before**:
```
test-project/
├── test-validation.html
├── test-app.html
├── TEMPLATE_GUIDE.md
├── SAMPLE_EXAMPLES.md
└── ...
```

**After** (Organized):
```
test-project/
├── tests/
│   ├── test-validation.html  ← Moved here
│   └── test-app.html          ← Moved here
├── guides/
│   ├── TEMPLATE_GUIDE.md      ← Moved here
│   ├── SAMPLE_EXAMPLES.md     ← Moved here
│   ├── VERIFICATION_CHECKLIST.md
│   └── TROUBLESHOOTING.md
├── docs/
│   └── [7 documentation files]
└── status/
    └── [4 status files]
```

---

## ✅ Backward Compatibility

### Redirect Files Created

To maintain backward compatibility, redirect files were created at old locations:

1. **`/test-validation.html`** → Redirects to `tests/test-validation.html`
2. **`/test-app.html`** → Redirects to `tests/test-app.html`

**This means**:
- ✅ Old bookmarks still work
- ✅ Old documentation links still work
- ✅ Automatic redirect (instant)
- ✅ No broken links

---

## 🔍 Finding Files

### Quick Lookup

| File Type | Location | Example |
|-----------|----------|---------|
| **Main App** | Root | `index.html` |
| **Documentation** | `docs/` | `docs/USER_GUIDE.md` |
| **User Guides** | `guides/` | `guides/TEMPLATE_GUIDE.md` |
| **Tests** | `tests/` | `tests/test-validation.html` |
| **Status** | `status/` | `status/FINAL_STATUS.md` |
| **Scripts** | `scripts/` | `scripts/app.js` |

### All Test Files

```
tests/
├── test-validation.html    # 39 automated tests
└── test-app.html           # Quick manual tests
```

**Access**:
- `http://localhost:8000/tests/test-validation.html`
- `http://localhost:8000/tests/test-app.html`

### All Documentation

```
docs/
├── INSTALLATION.md         # Setup guide
├── USER_GUIDE.md          # User manual
├── ARCHITECTURE.md        # Technical docs
├── API_REFERENCE.md       # Code docs
├── CONTRIBUTING.md        # Contribution guide
├── CHANGELOG.md           # Version history
└── ROADMAP.md             # Future plans
```

### All Guides

```
guides/
├── TEMPLATE_GUIDE.md           # Template documentation
├── SAMPLE_EXAMPLES.md          # Example resumes
├── VERIFICATION_CHECKLIST.md   # Testing checklist
└── TROUBLESHOOTING.md          # Problem solving
```

### All Status Documents

```
status/
├── FINAL_STATUS.md        # Current status
├── PROJECT_SUMMARY.md     # Complete summary
├── TEST_STATUS.md         # Test results
└── VALIDATION_FIX.md      # Test fixes
```

---

## 🚀 Updated Quick Links

### For Users
- **Start**: [QUICK_START.md](QUICK_START.md)
- **Guide**: [docs/USER_GUIDE.md](docs/USER_GUIDE.md)
- **Templates**: [guides/TEMPLATE_GUIDE.md](guides/TEMPLATE_GUIDE.md)
- **Examples**: [guides/SAMPLE_EXAMPLES.md](guides/SAMPLE_EXAMPLES.md)

### For Developers
- **Install**: [docs/INSTALLATION.md](docs/INSTALLATION.md)
- **Architecture**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **API**: [docs/API_REFERENCE.md](docs/API_REFERENCE.md)
- **Contribute**: [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)

### For Testing
- **Run Tests**: [tests/test-validation.html](http://localhost:8000/tests/test-validation.html)
- **Quick Test**: [tests/test-app.html](http://localhost:8000/tests/test-app.html)
- **Checklist**: [guides/VERIFICATION_CHECKLIST.md](guides/VERIFICATION_CHECKLIST.md)
- **Troubleshoot**: [guides/TROUBLESHOOTING.md](guides/TROUBLESHOOTING.md)

---

## 📝 Updating Bookmarks

If you have bookmarks, update them:

### Old Bookmarks
- ❌ `http://localhost:8000/test-validation.html`
- ❌ `http://localhost:8000/test-app.html`

### New Bookmarks
- ✅ `http://localhost:8000/tests/test-validation.html`
- ✅ `http://localhost:8000/tests/test-app.html`

**Note**: Old bookmarks still work (auto-redirect), but updating is recommended.

---

## 🔧 For Developers

### Import Paths

If you reference these files in code:

**Old**:
```javascript
window.location.href = 'test-validation.html';
```

**New**:
```javascript
window.location.href = 'tests/test-validation.html';
```

### Documentation Links

When writing documentation:

**Old**:
```markdown
[Run Tests](http://localhost:8000/test-validation.html)
```

**New**:
```markdown
[Run Tests](http://localhost:8000/tests/test-validation.html)
```

---

## ✅ Verification

### Check Files Exist

```bash
# Check test files
ls tests/test-validation.html
ls tests/test-app.html

# Check redirects
ls test-validation.html
ls test-app.html

# All should exist
```

### Test Redirects

1. Open: `http://localhost:8000/test-validation.html`
2. Should auto-redirect to: `http://localhost:8000/tests/test-validation.html`
3. Tests should run normally

---

## 📊 Complete File Tree

```
test-project/
├── index.html                      # Main app
├── test-validation.html            # Redirect file
├── test-app.html                   # Redirect file
│
├── docs/                           # Documentation (7 files)
├── guides/                         # User guides (4 files)
├── tests/                          # Test files (2 files)
│   ├── test-validation.html       # ← Actual file
│   └── test-app.html              # ← Actual file
├── status/                         # Status docs (4 files)
└── scripts/                        # JavaScript (3 files)
```

---

## 🎯 Summary

### What You Need to Know

1. **Tests moved** to `tests/` directory
2. **Old URLs still work** (auto-redirect)
3. **New URLs** are cleaner and organized
4. **No functionality lost** - everything works
5. **Better organization** - professional structure

### Action Required

✅ **None!** Old URLs redirect automatically.

**Optional**: Update bookmarks to new URLs for cleaner navigation.

---

## 📞 Having Issues?

If you can't access test files:

1. **Check server running**: `http://localhost:8000/`
2. **Try new URL**: `http://localhost:8000/tests/test-validation.html`
3. **Try old URL**: `http://localhost:8000/test-validation.html` (should redirect)
4. **Hard refresh**: Cmd+Shift+R or Ctrl+Shift+R
5. **Check console**: F12 for errors

---

**All files are accessible and working!** The organization improves maintainability while maintaining backward compatibility. 🎉
