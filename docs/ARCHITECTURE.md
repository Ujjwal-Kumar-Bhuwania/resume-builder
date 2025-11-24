# Architecture Documentation

**Version**: 1.0.0  
**Last Updated**: November 18, 2025

---

## 📐 System Architecture

### Overview

Pro Resume Builder is a **client-side single-page application (SPA)** with no backend requirements.

```
┌─────────────────────────────────────────────────┐
│                   Browser                        │
│  ┌───────────────────────────────────────────┐  │
│  │           index.html (UI)                 │  │
│  └───────────────────────────────────────────┘  │
│                      │                           │
│  ┌───────────────────────────────────────────┐  │
│  │         scripts/app.js (Logic)            │  │
│  │  • State Management                       │  │
│  │  • Event Handlers                         │  │
│  │  • Rendering Engine                       │  │
│  │  • Data Processing                        │  │
│  └───────────────────────────────────────────┘  │
│                      │                           │
│  ┌──────────┬────────┴────────┬──────────────┐  │
│  │          │                 │              │  │
│  │ LocalStorage  External CDNs   Browser APIs│  │
│  │ (Persistence) (Libraries)   (File, etc.) │  │
│  └──────────┴─────────────────┴──────────────┘  │
└─────────────────────────────────────────────────┘
```

---

## 🏗️ Application Structure

### File Organization

```
test-project/
├── index.html                  # Main HTML (UI structure)
├── scripts/
│   └── app.js                 # Main application logic
├── docs/                      # Documentation
├── guides/                    # User guides
├── tests/                     # Test files
└── status/                    # Status documents
```

### Core Components

1. **UI Layer** (`index.html`)
   - Form sections
   - Preview container
   - Control buttons
   - Templates (HTML templates)

2. **Logic Layer** (`app.js`)
   - State management
   - Event handling
   - Rendering engine
   - Data processing
   - Import/export logic

3. **Storage Layer** (Browser APIs)
   - localStorage (persistence)
   - File API (import/export)
   - Blob API (PDF generation)

4. **External Libraries** (CDN)
   - Tailwind CSS (styling)
   - html2pdf.js (PDF export)
   - pdf.js (PDF import)
   - mammoth.js (DOCX import)

---

## 🔄 Data Flow

### User Input Flow

```
User Types
    ↓
Event Listener Triggered
    ↓
Update State Object
    ↓
Persist to localStorage
    ↓
Trigger Render
    ↓
Update Preview DOM
```

### Example Loading Flow

```
User Selects Example
    ↓
Load Sample Data
    ↓
Update State
    ↓
Hydrate Form Fields
    ↓
Rebuild Dynamic Lists
    ↓
Render Preview
    ↓
Persist to localStorage
```

### Import Flow

```
User Uploads File
    ↓
Extract Text (pdf.js/mammoth.js)
    ↓
Parse Text to Structured Data
    ↓
Show Preview with Confidence
    ↓
User Selects Sections
    ↓
Merge/Replace State
    ↓
Rebuild Forms
    ↓
Render Preview
```

---

## 💾 State Management

### State Object Structure

```javascript
state = {
  template: 'classic',           // Current template
  accent: 'accent-blue',         // Color theme
  basics: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    links: [{label, url}]
  },
  experience: [{
    company, role, start, end, location,
    bullets: []
  }],
  education: [{
    school, degree, start, end, details
  }],
  projects: [{
    name, role, link, bullets: []
  }],
  skills: [{name, level}],
  certifications: [{name, issuer, year}]
}
```

### State Operations

**Read**: Direct property access
```javascript
const name = state.basics.fullName;
```

**Write**: Direct assignment + persist
```javascript
state.basics.fullName = 'John Doe';
persistToLocalStorage();
render();
```

**Add**: Array push + rebuild
```javascript
state.skills.push({name: 'React', level: 'Expert'});
rebuildSkills();
render();
persistToLocalStorage();
```

**Remove**: Array splice + rebuild
```javascript
state.skills.splice(index, 1);
rebuildSkills();
render();
persistToLocalStorage();
```

---

## 🎨 Rendering Engine

### Rendering Pipeline

```
State Change
    ↓
render() Called
    ↓
Switch on template
    ↓
Call Template Renderer
    ↓
Generate HTML String
    ↓
Set innerHTML
    ↓
Apply Accent Class
```

### Template Renderers

Each template has its own render function:

```javascript
function renderClassic() { /* ... */ }
function renderMinimal() { /* ... */ }
function renderModern() { /* ... */ }
function renderATS() { /* ... */ }
function renderTimeline() { /* ... */ }
```

### Rendering Strategy

- **Full re-render** on every change
- **No virtual DOM** (simple enough without it)
- **Template literals** for HTML generation
- **Escape HTML** to prevent XSS

---

## 🔌 Event System

### Event Binding

**Basic Fields**: Direct event listeners
```javascript
fldFullName.addEventListener('input', () => {
  state.basics.fullName = fldFullName.value.trim();
  render();
  persistToLocalStorage();
});
```

**Dynamic Lists**: Rebuild on change
```javascript
function rebuildSkills() {
  skillsList.innerHTML = '';
  state.skills.forEach((s, idx) => {
    const node = tplSkill.content.cloneNode(true);
    // ... bind events to cloned node
    skillsList.appendChild(node);
  });
}
```

**Add Buttons**: Data attribute selector
```javascript
$$('button[data-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const listName = btn.getAttribute('data-add');
    addListItem(listName);
  });
});
```

---

## 📦 Module Pattern

### IIFE Encapsulation

```javascript
(function () {
  // Private scope
  const state = { /* ... */ };
  
  function privateFunction() { /* ... */ }
  
  // No exports - all internal
  
  // Initialize on load
  document.addEventListener('DOMContentLoaded', init);
})();
```

**Benefits**:
- No global pollution
- Private variables
- Encapsulation
- Self-executing

---

## 🔄 Persistence Strategy

### LocalStorage

**Save**:
```javascript
function persistToLocalStorage() {
  try {
    localStorage.setItem('pro-resume-builder', JSON.stringify(state));
  } catch (e) {
    console.warn('Save failed', e);
  }
}
```

**Load**:
```javascript
function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem('pro-resume-builder');
    if (!raw) return false;
    const obj = JSON.parse(raw);
    Object.assign(state, obj);
    return true;
  } catch (e) {
    return false;
  }
}
```

**Trigger**: After every state change

---

## 📤 Import/Export Architecture

### Export PDF

```
User Clicks Export
    ↓
Clone Preview DOM
    ↓
Configure html2pdf Options
    ↓
Generate PDF (html2pdf.js)
    ↓
Download File
```

### Export JSON

```
User Clicks Export
    ↓
Stringify State
    ↓
Create Blob
    ↓
Create Download Link
    ↓
Trigger Download
```

### Import Resume

```
User Uploads File
    ↓
Read File (FileReader API)
    ↓
Extract Text
  ├─ PDF: pdf.js
  ├─ DOCX: mammoth.js
  └─ TXT: direct read
    ↓
Parse Text (Heuristics)
    ↓
Structure Data
    ↓
Calculate Confidence
    ↓
Show Preview
    ↓
User Confirms
    ↓
Merge/Replace State
```

---

## 🧠 ATS Analysis Engine

### Analysis Pipeline

```
User Pastes JD
    ↓
Normalize Text
    ↓
Extract Keywords
    ↓
Apply Role Pack
    ↓
Flatten Resume
    ↓
Extract Resume Tokens
    ↓
Compute Matches
    ↓
Calculate Scores
  ├─ Keyword Coverage (60%)
  ├─ Skills Match (20%)
  ├─ Section Completeness (15%)
  ├─ Formatting (10%)
  └─ Length (5%)
    ↓
Generate Report
    ↓
Render Results
```

### Scoring Algorithm

```javascript
// Keyword Coverage (60%)
const matched = jdKeywords.filter(k => resumeTokens.includes(k));
const keywordScore = (matched.length / jdKeywords.length) * 60;

// Skills Match (20%)
const skillsScore = (matchedSkills / totalSkills) * 20;

// Sections (15%)
const sectionsScore = (filledSections / totalSections) * 15;

// Formatting (10%)
const formatScore = isClean ? 10 : 5;

// Length (5%)
const lengthScore = (wordCount >= 300 && wordCount <= 1000) ? 5 : 2;

// Total
const totalScore = keywordScore + skillsScore + sectionsScore + formatScore + lengthScore;
```

---

## 🎯 Performance Considerations

### Optimization Strategies

1. **Minimal Re-renders**
   - Only render on state change
   - No unnecessary updates

2. **Efficient DOM Operations**
   - innerHTML for full updates
   - Clone templates for lists
   - No jQuery overhead

3. **Lazy Loading**
   - External libraries load async
   - No blocking scripts

4. **LocalStorage Throttling**
   - Save after each change (acceptable for small data)
   - No debouncing needed (fast operation)

5. **Memory Management**
   - No memory leaks (no dangling listeners)
   - Proper cleanup on rebuild

### Performance Metrics

- **Initial Load**: <1s (with CDN cache)
- **Render Time**: <50ms (typical resume)
- **State Update**: <10ms
- **PDF Export**: 2-5s (depends on content)
- **Import Parse**: 1-3s (depends on file size)

---

## 🔒 Security Architecture

### Security Measures

1. **XSS Prevention**
   - All user input escaped
   - `escapeHtml()` function used
   - No `eval()` or `innerHTML` with user data

2. **No Backend**
   - No server-side vulnerabilities
   - No database to hack
   - No API to exploit

3. **Client-Side Only**
   - Data never leaves browser
   - No network requests with user data
   - No tracking or analytics

4. **Content Security**
   - CDN libraries from trusted sources
   - Subresource Integrity (could add)
   - HTTPS recommended

### Threat Model

**Protected Against**:
- ✅ XSS attacks (input sanitized)
- ✅ Data breaches (no server)
- ✅ MITM (no sensitive data transmitted)
- ✅ Privacy violations (no tracking)

**Not Protected Against**:
- ⚠️ Local malware (browser-level)
- ⚠️ Physical access (device-level)
- ⚠️ Browser vulnerabilities (browser-level)

---

## 🧪 Testing Architecture

### Test Structure

```
tests/
├── test-validation.html    # Automated UI tests
└── test-app.html           # Quick manual tests
```

### Test Categories

1. **Core Functionality** (3 tests)
2. **Form Elements** (4 tests)
3. **Templates & Preview** (4 tests)
4. **Save/Load** (5 tests)
5. **ATS Analyzer** (5 tests)
6. **Import Resume** (6 tests)
7. **Cover Letter** (5 tests)
8. **External Libraries** (4 tests)

### Test Strategy

- **Automated**: Element existence, basic functionality
- **Manual**: User workflows, visual checks
- **Integration**: Full feature workflows
- **No Unit Tests**: Simple enough without them

---

## 🔮 Extensibility

### Adding New Template

1. Create render function
```javascript
function renderNewTemplate() {
  // Generate HTML from state
  return `<div>...</div>`;
}
```

2. Add to render switch
```javascript
case 'newtemplate':
  t = renderNewTemplate();
  break;
```

3. Add to HTML dropdown
```html
<option value="newtemplate">New Template</option>
```

### Adding New Section

1. Add to state structure
```javascript
state.newSection = [];
```

2. Create HTML template
```html
<template id="tpl-newsection">...</template>
```

3. Create rebuild function
```javascript
function rebuildNewSection() { /* ... */ }
```

4. Add to form HTML
```html
<div id="newSectionList"></div>
<button data-add="newSection">+ Add</button>
```

---

## 📊 Technology Stack

### Frontend
- **HTML5**: Structure
- **CSS**: Tailwind CSS (utility-first)
- **JavaScript**: ES6+ (vanilla, no framework)

### Libraries
- **html2pdf.js**: PDF generation
- **pdf.js**: PDF parsing
- **mammoth.js**: DOCX parsing
- **Font Awesome**: Icons

### Browser APIs
- **localStorage**: Data persistence
- **FileReader**: File upload
- **Blob**: File download
- **DOM**: Manipulation

### Development
- **No build process**: Direct HTML/JS
- **No transpilation**: Modern browsers only
- **No bundler**: CDN for libraries
- **No package manager**: Self-contained

---

## 🎯 Design Principles

1. **Simplicity**: No unnecessary complexity
2. **Client-Side**: No backend required
3. **Privacy**: Data stays local
4. **Performance**: Fast and responsive
5. **Accessibility**: Semantic HTML
6. **Maintainability**: Clear code structure
7. **Extensibility**: Easy to add features

---

## 📝 Code Conventions

### Naming
- **Functions**: camelCase (`renderClassic`)
- **Variables**: camelCase (`state`, `resumePreview`)
- **Constants**: UPPER_SNAKE_CASE (`ROLE_PACKS`)
- **DOM Elements**: Prefix with type (`fldFullName`, `btnSave`)

### Structure
- **IIFE**: Wrap all code
- **Sections**: Comment-separated
- **Order**: State → Utils → Render → Events → Init

### Comments
- **Section headers**: `// Section Name`
- **Complex logic**: Explain why, not what
- **Public APIs**: JSDoc style (if needed)

---

## 🔄 Future Architecture Considerations

### Potential Improvements

1. **Component System**
   - Break into smaller modules
   - Reusable components
   - Better organization

2. **State Management Library**
   - Redux/MobX for complex state
   - Time-travel debugging
   - Better undo/redo

3. **Build Process**
   - Webpack/Vite for bundling
   - TypeScript for type safety
   - Minification for production

4. **Testing Framework**
   - Jest for unit tests
   - Cypress for E2E tests
   - Better coverage

5. **Backend (Optional)**
   - User accounts
   - Cloud storage
   - Collaboration features

---

**Current architecture is intentionally simple and sufficient for the use case.**
