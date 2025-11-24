# API Reference

**Version**: 1.0.0  
**Last Updated**: November 18, 2025

---

## 📚 Overview

This document describes the internal JavaScript API of the Pro Resume Builder. All functions are encapsulated in an IIFE (Immediately Invoked Function Expression) and are not exposed globally.

---

## 🗂️ Table of Contents

1. [State Management](#state-management)
2. [Rendering Functions](#rendering-functions)
3. [Form Management](#form-management)
4. [Data Processing](#data-processing)
5. [Import/Export](#importexport)
6. [ATS Analysis](#ats-analysis)
7. [Utility Functions](#utility-functions)

---

## State Management

### State Object

```javascript
const state = {
  template: String,      // 'classic' | 'minimal' | 'modern' | 'ats' | 'timeline'
  accent: String,        // 'accent-blue' | 'accent-emerald' | 'accent-rose' | 'accent-amber'
  basics: Object,        // Basic information
  experience: Array,     // Work experience entries
  education: Array,      // Education entries
  projects: Array,       // Project entries
  skills: Array,         // Skill entries
  certifications: Array  // Certification entries
}
```

### persistToLocalStorage()

Saves current state to browser's localStorage.

```javascript
function persistToLocalStorage()
```

**Parameters**: None  
**Returns**: void  
**Side Effects**: Writes to localStorage  
**Called**: After every state change

**Example**:
```javascript
state.basics.fullName = 'John Doe';
persistToLocalStorage();
```

### loadFromLocalStorage()

Loads state from localStorage.

```javascript
function loadFromLocalStorage(): boolean
```

**Parameters**: None  
**Returns**: `true` if data loaded, `false` if no data or error  
**Side Effects**: Updates state object

**Example**:
```javascript
if (loadFromLocalStorage()) {
  console.log('Data restored');
}
```

---

## Rendering Functions

### render()

Main render function that dispatches to specific template renderers.

```javascript
function render(): void
```

**Parameters**: None  
**Returns**: void  
**Side Effects**: Updates `resumePreview` innerHTML  
**Called**: After every state change

**Flow**:
1. Sets preview container classes
2. Switches on `state.template`
3. Calls appropriate template renderer
4. Sets innerHTML of preview

### renderClassic()

Renders resume in Classic template style.

```javascript
function renderClassic(): string
```

**Parameters**: None  
**Returns**: HTML string  
**Template**: Single-column, traditional layout

**Sections Rendered**:
- Header (name, title, contact)
- Summary
- Experience (with bullets)
- Projects (with bullets)
- Education
- Skills (as chips)
- Certifications

### renderMinimal()

Renders resume in Minimal template style.

```javascript
function renderMinimal(): string
```

**Parameters**: None  
**Returns**: HTML string  
**Template**: Two-column with sidebar

**Layout**:
- Left sidebar (1/3): Contact, Skills, Education
- Right main (2/3): Summary, Experience, Projects

### renderModern()

Renders resume in Modern Sidebar template style.

```javascript
function renderModern(): string
```

**Parameters**: None  
**Returns**: HTML string  
**Template**: Colored sidebar with skill bars

**Features**:
- Colored sidebar (accent color)
- White text on sidebar
- Skill progress bars
- Visual proficiency levels

### renderATS()

Renders resume in ATS-optimized template style.

```javascript
function renderATS(): string
```

**Parameters**: None  
**Returns**: HTML string  
**Template**: Plain text, parser-friendly

**Features**:
- No columns or complex layout
- Simple bullet points
- Uppercase section headers
- Comma-separated skills

### renderTimeline()

Renders resume in Timeline template style.

```javascript
function renderTimeline(): string
```

**Parameters**: None  
**Returns**: HTML string  
**Template**: Chronological vertical timeline

**Features**:
- Combines experience and education
- Sorts by date
- Visual timeline with dots
- Date-focused layout

---

## Form Management

### bindBasicFields()

Binds event listeners to basic input fields.

```javascript
function bindBasicFields(): void
```

**Parameters**: None  
**Returns**: void  
**Binds**: fullName, title, email, phone, location, summary

**Behavior**: On input, updates state, renders, and persists

### bindAddButtons()

Binds click handlers to all "+ Add" buttons.

```javascript
function bindAddButtons(): void
```

**Parameters**: None  
**Returns**: void  
**Selector**: `button[data-add]`

**Behavior**: Reads `data-add` attribute and calls `addListItem()`

### rebuildLinks()

Rebuilds the links list from state.

```javascript
function rebuildLinks(): void
```

**Parameters**: None  
**Returns**: void  
**Side Effects**: Clears and rebuilds `linksList` DOM

**Behavior**:
1. Clears container
2. Iterates `state.basics.links`
3. Clones template
4. Binds events
5. Appends to container

### rebuildExperience()

Rebuilds the experience list from state.

```javascript
function rebuildExperience(): void
```

**Parameters**: None  
**Returns**: void  
**Side Effects**: Clears and rebuilds `experienceList` DOM

**Fields per entry**: company, role, start, end, location, bullets

### rebuildEducation()

Rebuilds the education list from state.

```javascript
function rebuildEducation(): void
```

**Parameters**: None  
**Returns**: void  
**Fields per entry**: school, degree, start, end, details

### rebuildProjects()

Rebuilds the projects list from state.

```javascript
function rebuildProjects(): void
```

**Parameters**: None  
**Returns**: void  
**Fields per entry**: name, role, link, bullets

### rebuildSkills()

Rebuilds the skills list from state.

```javascript
function rebuildSkills(): void
```

**Parameters**: None  
**Returns**: void  
**Fields per entry**: name, level

### rebuildCertifications()

Rebuilds the certifications list from state.

```javascript
function rebuildCertifications(): void
```

**Parameters**: None  
**Returns**: void  
**Fields per entry**: name, issuer, year

### rebuildAllLists()

Rebuilds all dynamic lists.

```javascript
function rebuildAllLists(): void
```

**Parameters**: None  
**Returns**: void  
**Calls**: All rebuild functions

### addListItem(listName, data)

Adds a new item to a dynamic list.

```javascript
function addListItem(listName: string, data?: object): void
```

**Parameters**:
- `listName`: 'links' | 'experience' | 'education' | 'projects' | 'skills' | 'certifications'
- `data`: Optional initial data

**Returns**: void  
**Side Effects**: Updates state, rebuilds list, renders, persists

**Example**:
```javascript
addListItem('skills', {name: 'React', level: 'Expert'});
```

---

## Data Processing

### loadSample(type)

Loads sample resume data for a specific template.

```javascript
function loadSample(type?: string): void
```

**Parameters**:
- `type`: 'classic' | 'minimal' | 'modern' | 'ats' | 'timeline' (default: 'classic')

**Returns**: void  
**Side Effects**: Replaces entire state with sample data

**Sample Data**:
- `classic`: Software Engineer (Alex Chen)
- `minimal`: UX/UI Designer (Maya Patel)
- `modern`: Data Scientist (Priya Sharma)
- `ats`: DevOps Engineer (Sam Rodriguez)
- `timeline`: Product Manager (Jordan Taylor)

### hydrateFormFromState()

Populates form fields from current state.

```javascript
function hydrateFormFromState(): void
```

**Parameters**: None  
**Returns**: void  
**Side Effects**: Sets values of all basic input fields

**Called**: After loading data from localStorage or JSON

---

## Import/Export

### download(filename, content, type)

Triggers browser download of a file.

```javascript
function download(filename: string, content: string, type?: string): void
```

**Parameters**:
- `filename`: Name of file to download
- `content`: File content
- `type`: MIME type (default: 'application/json')

**Returns**: void  
**Side Effects**: Triggers browser download

**Example**:
```javascript
download('resume.json', JSON.stringify(state, null, 2));
```

### extractResumeText(file)

Extracts text from uploaded resume file.

```javascript
async function extractResumeText(file: File): Promise<string>
```

**Parameters**:
- `file`: File object (PDF, DOCX, or TXT)

**Returns**: Promise<string> - Extracted text  
**Throws**: Error if unsupported format or extraction fails

**Supported Formats**:
- PDF: Uses pdf.js
- DOCX: Uses mammoth.js
- TXT: Direct read

### parseResumeTextToState(text)

Parses extracted text into structured resume data.

```javascript
function parseResumeTextToState(text: string): object
```

**Parameters**:
- `text`: Raw resume text

**Returns**: Object with parsed data and confidence scores

**Structure**:
```javascript
{
  basics: {fullName, title, email, phone, location, summary, links},
  experience: [{company, role, start, end, location, bullets}],
  education: [{school, degree, start, end, details}],
  projects: [{name, role, link, bullets}],
  skills: [{name, level}],
  certifications: [{name, issuer, year}],
  confidence: {basics, experience, education, projects, skills, certifications}
}
```

**Parsing Heuristics**:
- Email: Regex pattern matching
- Phone: Various formats (US, international)
- Dates: Multiple formats (Jan 2020, 01/2020, 2020-01, etc.)
- Sections: Header detection (Experience, Education, etc.)
- Bullets: Lines starting with •, -, *, or indented

---

## ATS Analysis

### analyzeATS(jdText, state)

Analyzes resume against job description.

```javascript
function analyzeATS(jdText: string, state: object): object
```

**Parameters**:
- `jdText`: Job description text
- `state`: Current resume state

**Returns**: Analysis object

**Structure**:
```javascript
{
  score: number,              // 0-100
  breakdown: {
    keywordCoverage: number,  // 0-60
    skillsMatch: number,      // 0-20
    sectionCompleteness: number, // 0-15
    formatting: number,       // 0-10
    length: number           // 0-5
  },
  matched: string[],          // Matched keywords
  missing: string[],          // Missing keywords
  suggestions: string[]       // Improvement suggestions
}
```

**Scoring**:
- Keywords: 60% (most important)
- Skills: 20%
- Sections: 15%
- Formatting: 10%
- Length: 5%

### extractKeywords(text)

Extracts keywords from text.

```javascript
function extractKeywords(text: string): string[]
```

**Parameters**:
- `text`: Text to analyze

**Returns**: Array of keywords (lowercase, deduplicated)

**Process**:
1. Normalize text (lowercase, remove punctuation)
2. Tokenize (split on whitespace)
3. Filter stopwords
4. Filter short words (<3 chars)
5. Deduplicate

### normalizeKeywordSet(keywords)

Normalizes and deduplicates keywords.

```javascript
function normalizeKeywordSet(keywords: string[]): string[]
```

**Parameters**:
- `keywords`: Array of keywords

**Returns**: Normalized array

**Process**:
1. Lowercase all
2. Apply synonyms (JS → JavaScript, etc.)
3. Remove duplicates
4. Sort alphabetically

---

## Utility Functions

### escapeHtml(str)

Escapes HTML special characters to prevent XSS.

```javascript
function escapeHtml(str: string): string
```

**Parameters**:
- `str`: String to escape

**Returns**: Escaped string

**Escapes**:
- `&` → `&amp;`
- `<` → `&lt;`
- `>` → `&gt;`
- `"` → `&quot;`
- `'` → `&#039;`

**Example**:
```javascript
escapeHtml('<script>alert("xss")</script>');
// Returns: '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
```

### renderBullets(items)

Renders array of bullet points as HTML list.

```javascript
function renderBullets(items: string[]): string
```

**Parameters**:
- `items`: Array of bullet point strings

**Returns**: HTML string (`<ul>` with `<li>` items)

**Example**:
```javascript
renderBullets(['First point', 'Second point']);
// Returns: '<ul class="list-disc pl-5 mt-2"><li>First point</li><li>Second point</li></ul>'
```

### splitLines(val)

Splits textarea value into array of non-empty lines.

```javascript
function splitLines(val: string): string[]
```

**Parameters**:
- `val`: Textarea value

**Returns**: Array of trimmed, non-empty lines

**Example**:
```javascript
splitLines('Line 1\n\nLine 2\n  \nLine 3');
// Returns: ['Line 1', 'Line 2', 'Line 3']
```

### $(selector, root)

Shorthand for `querySelector`.

```javascript
function $(selector: string, root?: Element): Element | null
```

**Parameters**:
- `selector`: CSS selector
- `root`: Root element (default: document)

**Returns**: First matching element or null

### $$(selector, root)

Shorthand for `querySelectorAll` returning array.

```javascript
function $$(selector: string, root?: Element): Element[]
```

**Parameters**:
- `selector`: CSS selector
- `root`: Root element (default: document)

**Returns**: Array of matching elements

---

## Constants

### ROLE_PACKS

Predefined keyword sets for different roles.

```javascript
const ROLE_PACKS = {
  none: [],
  frontend: ['react', 'typescript', 'javascript', ...],
  backend: ['node', 'express', 'sql', ...],
  fullstack: ['react', 'node', 'typescript', ...],
  data: ['python', 'pandas', 'tensorflow', ...],
  devops: ['kubernetes', 'docker', 'terraform', ...]
}
```

**Usage**: Boost ATS score with role-specific keywords

---

## Event Handlers

### Template Selection

```javascript
templateSelect.addEventListener('change', () => {
  state.template = templateSelect.value;
  render();
  persistToLocalStorage();
});
```

### Accent Selection

```javascript
accentSelect.addEventListener('change', () => {
  state.accent = accentSelect.value;
  render();
  persistToLocalStorage();
});
```

### Example Selection

```javascript
exampleSelect.addEventListener('change', () => {
  const val = exampleSelect.value;
  if (val && val !== 'none') {
    state.template = val;
    loadSample(val);
    hydrateFormFromState();
    rebuildAllLists();
    render();
    persistToLocalStorage();
  }
});
```

### Export PDF

```javascript
btnPDF.addEventListener('click', () => {
  const opt = {
    margin: 0,
    filename: `${state.basics.fullName || 'resume'}.pdf`,
    image: {type: 'jpeg', quality: 0.98},
    html2canvas: {scale: 2, useCORS: true},
    jsPDF: {unit: 'mm', format: 'a4', orientation: 'portrait'}
  };
  html2pdf().set(opt).from(resumePreview).save();
});
```

---

## Initialization

### init()

Initializes the application.

```javascript
function init(): void
```

**Called**: On `DOMContentLoaded` event

**Process**:
1. Load data from localStorage (if exists)
2. Bind basic field listeners
3. Bind add button listeners
4. Hydrate form from state
5. Rebuild all dynamic lists
6. Render preview

---

## Error Handling

### LocalStorage Errors

```javascript
try {
  localStorage.setItem('key', 'value');
} catch (e) {
  console.warn('LocalStorage save failed', e);
  // Gracefully degrade - app still works
}
```

### File Processing Errors

```javascript
try {
  const text = await extractResumeText(file);
} catch (e) {
  alert('Failed to extract text: ' + e.message);
  return;
}
```

### Parsing Errors

```javascript
try {
  const data = JSON.parse(jsonString);
} catch (e) {
  alert('Invalid JSON file');
  return;
}
```

---

## Performance Notes

- **Render frequency**: On every state change (acceptable for small data)
- **LocalStorage**: Synchronous but fast (<10ms)
- **DOM operations**: Efficient (innerHTML for full updates, cloning for lists)
- **No memory leaks**: Proper event cleanup on rebuild

---

## Browser Compatibility

- **Modern browsers only**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **ES6+ features**: Arrow functions, template literals, destructuring
- **No polyfills**: Assumes modern browser support

---

## Security Notes

- **XSS Prevention**: All user input escaped via `escapeHtml()`
- **No eval()**: No dynamic code execution
- **No innerHTML with user data**: Only with escaped data
- **CSP Compatible**: No inline scripts in HTML

---

**For implementation details, see [Architecture Documentation](ARCHITECTURE.md)**
