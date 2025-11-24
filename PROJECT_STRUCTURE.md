
# Project Structure

This document describes the standardized project structure following best practices.

---

## 📁 Directory Structure

```
test-project/
├── README.md                       # Project overview
├── LICENSE                         # MIT License
├── .gitignore                      # Git ignore rules
├── .editorconfig                   # Editor configuration
├── index.html                      # Main application entry point
│
├── src/                            # Source code
│   ├── js/                         # JavaScript files
│   │   └── app.js                  # Main application logic
│   └── css/                        # Custom CSS (if needed)
│
├── assets/                         # Static assets
│   └── images/                     # Images and icons
│
├── bin/                            # Executable scripts
│   ├── run_tests.sh                # Test runner
│   ├── start-ngrok.sh              # ngrok launcher
│   └── start-ngrok-india.sh        # ngrok India region
│
├── tests/                          # Test files
│   ├── test-validation.html        # Automated test suite
│   └── test-app.html               # App testing page
│
├── docs/                           # Detailed documentation
│   ├── USER_GUIDE.md               # User documentation
│   ├── ARCHITECTURE.md             # System architecture
│   ├── API_REFERENCE.md            # API documentation
│   ├── INSTALLATION.md             # Installation guide
│   ├── CHANGELOG.md                # Version history
│   ├── ROADMAP.md                  # Future plans
│   └── CONTRIBUTING.md             # Contribution guidelines
│
├── guides/                         # How-to guides
│   ├── TEMPLATE_GUIDE.md           # Template documentation
│   ├── SAMPLE_EXAMPLES.md          # Example resumes
│   ├── TROUBLESHOOTING.md          # Problem solving
│   └── VERIFICATION_CHECKLIST.md   # QA checklist
│
├── archive/                        # Archived files
│   ├── old-docs/                   # Old documentation
│   └── backups/                    # Backup files
│
├── venv/                           # Python virtual environment (gitignored)
│
└── Root Documentation Files
    ├── INDEX.md                    # Documentation index
    ├── QUICK_START.md              # Quick start guide
    ├── SETUP_GUIDE.md              # Setup instructions
    ├── NEW_FEATURES.md             # Latest features
    ├── EDGE_CASES_COMPLETE.md      # Edge case handling
    ├── SINGLE_PAGE_OPTIMIZATION.md # PDF optimization
    ├── NGROK_SETUP.md              # ngrok configuration
    ├── RIGOROUS_TESTING_GUIDE.md   # Testing guide
    └── PROJECT_STRUCTURE.md        # This file
```

---

## 📂 Directory Descriptions

### `/src` - Source Code
**Purpose**: All application source code  
**Contents**:
- `js/` - JavaScript files
- `css/` - Custom CSS files (Tailwind via CDN)

**Best Practice**: Keep source code separate from documentation and assets

### `/assets` - Static Assets
**Purpose**: Images, fonts, icons, and other static files  
**Contents**:
- `images/` - Image files
- Future: `fonts/`, `icons/`

**Best Practice**: Organize by asset type

### `/bin` - Executable Scripts
**Purpose**: Shell scripts and executables  
**Contents**:
- `run_tests.sh` - Test automation
- `start-ngrok.sh` - Development tools
- Future: `deploy.sh`, `build.sh`

**Best Practice**: All scripts in one place, executable permissions set

### `/tests` - Test Files
**Purpose**: All testing-related files  
**Contents**:
- `test-validation.html` - Automated tests
- `test-app.html` - Manual testing
- Future: Unit tests, integration tests

**Best Practice**: Separate tests from source code

### `/docs` - Technical Documentation
**Purpose**: Detailed technical documentation  
**Contents**:
- Architecture, API reference
- Installation, changelog
- Contributing guidelines

**Best Practice**: Comprehensive docs in dedicated directory

### `/guides` - User Guides
**Purpose**: How-to guides and tutorials  
**Contents**:
- Template guides
- Troubleshooting
- Examples

**Best Practice**: User-facing guides separate from technical docs

### `/archive` - Archived Files
**Purpose**: Old/deprecated files for reference  
**Contents**:
- Old documentation
- Backup files
- Deprecated code

**Best Practice**: Keep for reference, don't delete history

---

## 📄 Root Level Files

### Essential Files
- `README.md` - Project overview (start here)
- `LICENSE` - MIT License
- `index.html` - Application entry point
- `.gitignore` - Git ignore rules
- `.editorconfig` - Editor configuration

### Documentation Files
- `INDEX.md` - Documentation navigation
- `QUICK_START.md` - Quick start guide
- `SETUP_GUIDE.md` - Setup instructions
- `NEW_FEATURES.md` - Feature documentation
- `NGROK_SETUP.md` - ngrok guide
- `RIGOROUS_TESTING_GUIDE.md` - Testing guide
- `EDGE_CASES_COMPLETE.md` - Edge cases
- `SINGLE_PAGE_OPTIMIZATION.md` - PDF optimization
- `PROJECT_STRUCTURE.md` - This file

**Best Practice**: Keep root level clean, only essential files

---

## 🎯 File Naming Conventions

### Documentation
- **UPPERCASE.md** - Important root-level docs
- **lowercase.md** - Subdirectory docs
- Use hyphens for multi-word: `user-guide.md`

### Code
- **camelCase.js** - JavaScript files: `app.js`, `utils.js`
- **kebab-case.html** - HTML files: `index.html`, `test-validation.html`
- **kebab-case.css** - CSS files: `main.css`, `custom-styles.css`

### Scripts
- **snake_case.sh** - Shell scripts: `run_tests.sh`, `start_server.sh`
- Make executable: `chmod +x bin/*.sh`

### Directories
- **lowercase** - All directories: `src/`, `docs/`, `tests/`
- No spaces or special characters

---

## 🔧 Configuration Files

### `.gitignore`
**Purpose**: Specify files Git should ignore  
**Contents**:
```
venv/
node_modules/
*.pyc
__pycache__/
.DS_Store
*.log
```

### `.editorconfig`
**Purpose**: Maintain consistent coding styles  
**Contents**:
- Indent style (spaces)
- Indent size (2)
- Charset (UTF-8)
- Line endings (LF)

### Future Configurations
- `package.json` - If using npm
- `requirements.txt` - Python dependencies
- `.eslintrc` - JavaScript linting
- `.prettierrc` - Code formatting

---

## 📊 File Organization Principles

### 1. Separation of Concerns
- Source code in `/src`
- Tests in `/tests`
- Documentation in `/docs` and `/guides`
- Scripts in `/bin`
- Assets in `/assets`

### 2. Clear Naming
- Descriptive file names
- Consistent conventions
- No ambiguous names

### 3. Logical Grouping
- Related files together
- Clear directory purposes
- Easy to navigate

### 4. Scalability
- Structure supports growth
- Easy to add new features
- Clear where new files go

### 5. Standard Conventions
- Follows industry best practices
- Familiar to other developers
- Easy onboarding

---

## 🚀 Quick Reference

### Where to put...

| File Type | Location | Example |
|-----------|----------|---------|
| JavaScript | `/src/js/` | `app.js`, `utils.js` |
| CSS | `/src/css/` | `custom.css` |
| Images | `/assets/images/` | `logo.png` |
| Tests | `/tests/` | `test-validation.html` |
| Scripts | `/bin/` | `run_tests.sh` |
| User docs | `/guides/` | `TEMPLATE_GUIDE.md` |
| Tech docs | `/docs/` | `ARCHITECTURE.md` |
| Root docs | `/` | `README.md`, `QUICK_START.md` |
| Old files | `/archive/` | Anything deprecated |

---

## ✅ Benefits of This Structure

**Organization**:
- ✅ Clear separation of concerns
- ✅ Easy to find files
- ✅ Logical grouping

**Maintainability**:
- ✅ Easy to update
- ✅ Clear where to add new files
- ✅ Scalable structure

**Collaboration**:
- ✅ Standard conventions
- ✅ Easy for new developers
- ✅ Self-documenting

**Best Practices**:
- ✅ Industry standard
- ✅ Git-friendly
- ✅ Editor-friendly

---

## 🔄 Migration Notes

### Changes Made

**Before**:
```
test-project/
├── scripts/app.js
├── start-ngrok.sh (root)
├── run_tests.sh (root)
└── test-validation.html (root)
```

**After**:
```
test-project/
├── src/js/app.js
├── bin/start-ngrok.sh
├── bin/run_tests.sh
└── tests/test-validation.html
```

### Updated References

1. **index.html**: Updated script path
   ```html
   <!-- Before -->
   <script src="scripts/app.js"></script>
   
   <!-- After -->
   <script src="src/js/app.js"></script>
   ```

2. **Scripts**: Moved to `/bin` directory
   ```bash
   # Before
   ./run_tests.sh
   
   # After
   ./bin/run_tests.sh
   ```

3. **Tests**: Moved to `/tests` directory
   ```
   # Before
   test-validation.html (root)
   
   # After
   tests/test-validation.html
   ```

---

## 📝 Maintenance

### Adding New Files

**JavaScript**:
```bash
# Add to src/js/
touch src/js/new-feature.js
```

**Tests**:
```bash
# Add to tests/
touch tests/test-new-feature.html
```

**Documentation**:
```bash
# User guide
touch guides/new-guide.md

# Technical doc
touch docs/new-doc.md
```

**Scripts**:
```bash
# Add to bin/
touch bin/new-script.sh
chmod +x bin/new-script.sh
```

### Archiving Old Files

```bash
# Move to archive
mv old-file.md archive/
mv old-script.sh archive/
```

---

## 🎯 Summary

**Structure**: Standardized, scalable, maintainable  
**Organization**: Clear separation of concerns  
**Conventions**: Industry best practices  
**Benefits**: Easy to navigate, collaborate, and maintain  

**Result**: Professional, well-organized project structure! 📁

---

**See also**: [INDEX.md](INDEX.md) for documentation navigation
