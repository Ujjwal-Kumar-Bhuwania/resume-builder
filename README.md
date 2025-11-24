# Pro Resume Builder

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-59%2F59%20passing-brightgreen.svg)](tests/test-validation.html)
[![Status](https://img.shields.io/badge/status-production%20ready-brightgreen.svg)](PROJECT_SUMMARY.md)

A comprehensive, professional resume builder with ATS optimization, multiple templates, import/export, and cover letter generation. Build, analyze, and export professional resumes in minutes.

**🚀 [Quick Start](QUICK_START.md)** | **📖 [User Guide](docs/USER_GUIDE.md)** | **🧪 [Run Tests](tests/test-validation.html)** | **📚 [Full Documentation](INDEX.md)**

## 🚀 Features

### Templates (5 Professional Designs)
- **Classic** - Traditional, balanced layout
- **Minimal** - Clean, two-column design
- **Modern Sidebar** - Left sidebar with contact/skills
- **ATS** - Optimized for Applicant Tracking Systems
- **Timeline** - Chronological vertical timeline

### ATS Analyzer
- Paste Job Description (JD) to analyze resume fit
- Role-specific keyword packs (Frontend, Backend, Full-Stack, Data/ML, DevOps)
- Weighted scoring (Required vs Preferred keywords)
- Real-time score breakdown (Keywords, Skills, Sections, Formatting, Length)
- One-click "Add missing keywords to Skills"
- AI-powered summary suggestions

### Import Existing Resume
- Drag-and-drop or click to upload (.pdf, .docx, .txt)
- Client-side text extraction (pdf.js, mammoth.js)
- Smart parsing with confidence scoring
- Checkbox-based guided selection (choose which sections to import)
- Merge or Replace modes
- Analyze uploaded resume against JD before importing

### Cover Letter Generator
- Generate from resume + JD
- Customizable company and role
- Export as PDF

### Core Features
- Live preview while you type
- Dynamic form sections (Experience, Education, Projects, Skills, Certifications)
- Accent color themes (Blue, Green, Rose, Amber)
- Save/Load to localStorage
- Export/Import JSON
- Export PDF (A4 format)
- Example data for each template

## 🎯 Getting Started

### Quick Start
1. **Run locally** (recommended):
   ```bash
   cd test-project
   python3 -m http.server 8000
   ```
   Then open: `http://localhost:8000`

2. **Or double-click** `index.html` (may have limited functionality)

### First Steps
1. **Try Examples**: Use the "Examples" dropdown to load sample data
2. **Choose Template**: Select from Classic, Minimal, Modern, ATS, or Timeline
3. **Fill Form**: Enter your details in the left column
4. **Live Preview**: Watch the right column update in real-time
5. **Export**: Click "Export PDF" when ready

## 📖 Usage Guide

### Building Your Resume
1. **Basics**: Fill in name, title, contact info, summary, and links
2. **Experience**: Click "+ Add" to add work history with bullet points
3. **Education**: Add degrees and certifications
4. **Projects**: Showcase your portfolio projects
5. **Skills**: List technical and soft skills with proficiency levels
6. **Certifications**: Add professional certifications

### ATS Optimization Workflow
1. **Paste JD**: Copy the job description into "ATS Analyzer"
2. **Select Role Pack**: Choose your role (Frontend, Backend, etc.) for keyword boost
3. **Analyze**: Click "Analyze ATS Fit" to see your score
4. **Review**: Check matched/missing keywords and suggestions
5. **Optimize**: Click "Add missing keywords to Skills" or manually update
6. **Suggest Summary**: Click "Suggest Summary" for AI-generated summary
7. **Re-analyze**: Run analysis again until you reach 80%+ score

### Import Existing Resume
1. **Upload**: Drag .pdf/.docx/.txt or click the drop zone
2. **Extract**: Click "Extract Text" to see raw content
3. **Preview**: Click "Preview Parsed" to see detected sections with confidence score
4. **Select**: Check/uncheck sections you want to import
5. **Apply**: Click "Apply Selected" (or "Apply Auto-Fill" for all)
6. **Mode**: Choose "Merge" (add to existing) or "Replace" (overwrite)

### Cover Letter
1. **Enter Details**: Company name and role title
2. **Generate**: Click "Generate from Resume + JD"
3. **Edit**: Customize the draft as needed
4. **Export**: Click "Export CL as PDF"

## 🎨 Customization

### Role Packs (Edit in `scripts/app.js`)
```javascript
const ROLE_PACKS = {
  frontend: ['react', 'typescript', 'javascript', ...],
  backend: ['node', 'express', 'sql', ...],
  // Add your own!
}
```

### Skill Synonyms
```javascript
const synonyms = new Map([
  ['js', 'JavaScript'],
  ['ts', 'TypeScript'],
  // Add more mappings
]);
```

## 🛠️ Technical Stack
- **Frontend**: Vanilla JavaScript, Tailwind CSS (CDN)
- **PDF Export**: html2pdf.js
- **PDF Import**: pdf.js
- **DOCX Import**: mammoth.js
- **Icons**: Font Awesome
- **Storage**: localStorage (client-side only, no backend)

## Data Model

`state` is stored in the browser and exported as JSON with the shape:

```json
{
  "template": "classic | minimal",
  "accent": "accent-blue | accent-emerald | accent-rose | accent-amber",
  "basics": {
    "fullName": "",
    "title": "",
    "email": "",
    "phone": "",
    "location": "",
    "summary": "",
    "links": [{ "label": "", "url": "" }]
  },
  "experience": [{
    "company": "",
    "role": "",
    "start": "",
    "end": "",
    "location": "",
    "bullets": ["..."]
  }],
  "education": [{
    "school": "",
    "degree": "",
    "start": "",
    "end": "",
    "details": ""
  }],
  "projects": [{
    "name": "",
    "role": "",
    "link": "",
    "bullets": ["..."]
  }],
  "skills": [{ "name": "", "level": "Beginner|Intermediate|Advanced|Expert" }],
  "certifications": [{ "name": "", "issuer": "", "year": "" }]
}
```

## Files

- `index.html` — UI layout, form fields, and preview container
- `scripts/app.js` — App logic (state, dynamic lists, rendering, import/export, PDF)
- `README.md` — This file

## Customize

- Add new templates:
  - Extend the render functions in `scripts/app.js` (`renderClassic()`, `renderMinimal()`).
  - Add a new `<option>` in the `#templateSelect` in `index.html`.
- Modify styles:
  - Tailwind is loaded via CDN; extend `tailwind.config` inline in `index.html`.
- Add new sections:
  - Add form fields and a `<template>` block in `index.html`.
  - Update state shape and list rebuilders in `scripts/app.js`.

## Notes

- PDF export works best on desktop browsers.
- This app relies on internet connectivity for Tailwind and FontAwesome CDNs. If you need offline usage, switch to local builds of CSS and icons.
