# User Guide - Pro Resume Builder

**Version**: 1.0.0  
**Last Updated**: November 18, 2025

---

## 📖 Table of Contents

1. [Getting Started](#getting-started)
2. [Interface Overview](#interface-overview)
3. [Building Your Resume](#building-your-resume)
4. [Using Templates](#using-templates)
5. [Using Examples](#using-examples)
6. [ATS Optimization](#ats-optimization)
7. [Importing Resumes](#importing-resumes)
8. [Cover Letter Generator](#cover-letter-generator)
9. [Exporting](#exporting)
10. [Tips & Best Practices](#tips--best-practices)
11. [FAQ](#faq)

---

## Getting Started

### First Time Users

1. **Open the app**: `http://localhost:8000/`
2. **Try an example**: Click "Examples" → "Classic Example"
3. **See the preview**: Right side shows formatted resume
4. **Edit fields**: Type in any field, preview updates instantly
5. **Export**: Click "Export PDF" when done

### Quick Actions

| Action | How To |
|--------|--------|
| Load example | Examples dropdown → Select |
| Add experience | Scroll to Experience → Click "+ Add" |
| Change template | Template dropdown → Select |
| Change colors | Accent dropdown → Select |
| Save progress | Click "Save" button |
| Export PDF | Click "Export PDF" |

---

## Interface Overview

### Layout

```
┌─────────────────────────────────────────────────────┐
│  Header: Examples | Template | Accent | Actions     │
├──────────────────┬──────────────────────────────────┤
│                  │                                  │
│  Left Column:    │  Right Column:                   │
│  Form Sections   │  Live Preview                    │
│                  │                                  │
│  • Basics        │  [Your Resume Preview]           │
│  • Links         │                                  │
│  • Experience    │  Updates as you type             │
│  • Education     │                                  │
│  • Projects      │                                  │
│  • Skills        │                                  │
│  • Certifications│                                  │
│  • ATS Analyzer  │                                  │
│  • Import Resume │                                  │
│  • Cover Letter  │                                  │
│                  │                                  │
└──────────────────┴──────────────────────────────────┘
```

### Header Controls

- **Examples**: Load pre-filled sample resumes
- **Template**: Choose from 5 professional designs
- **Accent**: Select color theme (Blue, Green, Rose, Amber)
- **Save**: Save to browser localStorage
- **Load**: Restore saved data
- **Export JSON**: Download as JSON file
- **Export PDF**: Download as PDF

---

## Building Your Resume

### Section 1: Basics

**Fields**:
- Full Name (required)
- Title/Role (required)
- Email
- Phone
- Location
- Summary (professional summary/objective)

**Tips**:
- Use your full legal name
- Title should match your target role
- Summary: 2-3 sentences, highlight key strengths

**Example**:
```
Full Name: Alex Chen
Title: Senior Software Engineer
Summary: Full-stack engineer with 8+ years building scalable 
web applications. Specialized in React, Node.js, and cloud 
architecture.
```

### Section 2: Links

**Add social/professional links**:
- LinkedIn profile
- GitHub profile
- Personal website
- Portfolio

**How to add**:
1. Click "+ Add" button
2. Enter label (e.g., "LinkedIn")
3. Enter URL (full URL with https://)
4. Click "+ Add" again for more links

**Tips**:
- Use professional URLs only
- Verify links work before exporting
- Remove if you don't have any

### Section 3: Experience

**Fields per entry**:
- Company name
- Role/Title
- Start date (e.g., "Jan 2021")
- End date (e.g., "Present" or "Dec 2023")
- Location (e.g., "San Francisco, CA" or "Remote")
- Bullets (one per line)

**How to add**:
1. Click "+ Add" in Experience section
2. Fill in company, role, dates
3. Add bullet points (one per line)
4. Use action verbs and quantify results

**Bullet Point Formula**:
```
[Action Verb] + [What You Did] + [Result/Impact]

Examples:
✅ Led migration to microservices, reducing deployment time by 70%
✅ Implemented caching strategy, improving API response from 800ms to 120ms
✅ Mentored 5 junior engineers, reducing production bugs by 40%
```

**Action Verbs**:
- Led, Managed, Directed, Coordinated
- Developed, Built, Created, Designed
- Improved, Optimized, Enhanced, Increased
- Reduced, Decreased, Minimized, Eliminated

### Section 4: Education

**Fields per entry**:
- School name
- Degree (e.g., "B.S. in Computer Science")
- Start year
- End year
- Details (GPA, honors, coursework)

**Tips**:
- List most recent first
- Include GPA if 3.5+
- Mention relevant coursework
- Include honors/awards

**Example**:
```
School: University of California, Berkeley
Degree: B.S. in Computer Science
Years: 2012 - 2016
Details: GPA: 3.8/4.0 | Dean's List | Relevant Coursework: 
Data Structures, Algorithms, Machine Learning
```

### Section 5: Projects

**Fields per entry**:
- Project name
- Your role
- Link (GitHub, demo, etc.)
- Bullets (description, tech used, impact)

**Tips**:
- Include 2-3 impressive projects
- Highlight technologies used
- Mention metrics (users, stars, downloads)
- Link to live demo or code

**Example**:
```
Name: OpenSource Task Manager
Role: Creator & Maintainer
Link: https://github.com/username/task-manager
Bullets:
- Built full-stack app with React, Node.js, PostgreSQL
- Gained 2.5K+ GitHub stars and 50+ contributors
- Implemented real-time sync and offline mode
```

### Section 6: Skills

**Fields per entry**:
- Skill name
- Proficiency level (Beginner/Intermediate/Advanced/Expert)

**How to organize**:
- Group by category (Languages, Frameworks, Tools, etc.)
- List most relevant first
- Be honest about proficiency

**Example**:
```
JavaScript - Expert
TypeScript - Expert
React - Expert
Node.js - Advanced
Python - Advanced
AWS - Advanced
Docker - Advanced
```

### Section 7: Certifications

**Fields per entry**:
- Certification name
- Issuing organization
- Year obtained

**Tips**:
- Include relevant certifications only
- Recent certifications (last 3-5 years)
- Industry-recognized certifications

**Example**:
```
AWS Certified Solutions Architect
Amazon Web Services
2023
```

---

## Using Templates

### Available Templates

1. **Classic** - Traditional single-column
   - Best for: General use, all industries
   - Features: Clean, professional, ATS-friendly

2. **Minimal** - Two-column with sidebar
   - Best for: Creative roles, designers
   - Features: Modern, compact, visual

3. **Modern Sidebar** - Colored sidebar
   - Best for: Tech roles, modern companies
   - Features: Eye-catching, skill bars, colorful

4. **ATS** - Plain text, parser-friendly
   - Best for: Online applications
   - Features: Simple, no formatting, ATS-optimized

5. **Timeline** - Chronological timeline
   - Best for: Career progression, leadership
   - Features: Visual timeline, date-focused

### Switching Templates

1. Click "Template" dropdown in header
2. Select desired template
3. Preview updates instantly
4. All your data is preserved

### Choosing the Right Template

**For job applications**: Use ATS template  
**For LinkedIn/portfolio**: Use Modern or Minimal  
**For general use**: Use Classic  
**For leadership roles**: Use Timeline  
**For creative roles**: Use Minimal or Modern

---

## Using Examples

### Available Examples

1. **Classic Example** - Software Engineer (Alex Chen)
2. **Minimal Example** - UX/UI Designer (Maya Patel)
3. **Modern Example** - Data Scientist (Priya Sharma)
4. **ATS Example** - DevOps Engineer (Sam Rodriguez)
5. **Timeline Example** - Product Manager (Jordan Taylor)

### Loading an Example

1. Click "Examples" dropdown
2. Select an example
3. Form populates with sample data
4. Preview shows formatted resume
5. Edit any field to customize

### Using Examples as Templates

1. Load example closest to your role
2. Replace name, contact info
3. Edit experience with your actual work
4. Modify skills to match yours
5. Export when done

---

## ATS Optimization

### What is ATS?

**Applicant Tracking System** - Software that scans resumes before humans see them.

### How to Optimize

**Step 1: Paste Job Description**
1. Scroll to "ATS Analyzer" section
2. Copy full job description
3. Paste into textarea

**Step 2: Select Role Pack**
1. Choose role: Frontend, Backend, Full-Stack, Data/ML, DevOps
2. Adds relevant keywords automatically

**Step 3: Analyze**
1. Click "Analyze ATS Fit"
2. See score and breakdown
3. Review matched/missing keywords

**Step 4: Improve**
1. Click "Add missing keywords to Skills"
2. Or manually add to experience bullets
3. Re-analyze until 80%+ score

### ATS Score Breakdown

- **Keywords (60%)**: Match between resume and JD
- **Skills (20%)**: Relevant skills present
- **Sections (15%)**: All sections complete
- **Formatting (10%)**: Clean, parseable format
- **Length (5%)**: Appropriate length (1-2 pages)

### Tips for High ATS Score

✅ Use exact keywords from JD  
✅ Include technical skills  
✅ Use standard section headers  
✅ Avoid tables, images, columns (use ATS template)  
✅ Use standard fonts  
✅ Include relevant certifications  

---

## Importing Resumes

### Supported Formats

- PDF (.pdf)
- Word Document (.docx)
- Text File (.txt)

### How to Import

**Step 1: Upload File**
1. Scroll to "Import Existing Resume"
2. Drag file to drop zone OR click to browse
3. Select file

**Step 2: Extract Text**
1. Click "Extract Text" button
2. Wait for processing
3. See extracted text in textarea

**Step 3: Preview Parsed Data**
1. Click "Preview Parsed" button
2. See detected sections with checkboxes
3. Review confidence score

**Step 4: Select Sections**
1. Check sections you want to import
2. Uncheck sections to skip
3. Choose "Merge" or "Replace" mode

**Step 5: Apply**
1. Click "Apply Selected" button
2. Form populates with selected data
3. Edit as needed

### Import Modes

**Merge Mode**:
- Adds to existing data
- Keeps current entries
- Appends new entries
- Good for: Combining multiple resumes

**Replace Mode**:
- Overwrites all data
- Clears existing entries
- Uses only imported data
- Good for: Starting fresh

### Tips for Better Import

✅ Use well-formatted source files  
✅ Clean PDFs work best  
✅ Check parsed data before applying  
✅ Edit after import for accuracy  
✅ Use Merge mode to preserve work  

---

## Cover Letter Generator

### How to Generate

**Step 1: Fill Resume**
1. Complete your resume first
2. Ensure experience and skills are filled

**Step 2: Enter Details**
1. Scroll to "Cover Letter" section
2. Enter company name
3. Enter role title

**Step 3: Paste JD (Optional)**
1. Paste job description in ATS section
2. Helps generate targeted letter

**Step 4: Generate**
1. Click "Generate from Resume + JD"
2. Wait for generation
3. See draft in textarea

**Step 5: Customize**
1. Edit generated text
2. Add personal touches
3. Adjust tone as needed

**Step 6: Export**
1. Click "Export CL as PDF"
2. PDF downloads

### Cover Letter Structure

Generated letter includes:
- Your contact info
- Company and role
- Opening paragraph (interest)
- Body paragraphs (qualifications)
- Closing paragraph (call to action)
- Signature

### Tips for Great Cover Letters

✅ Customize for each application  
✅ Match tone to company culture  
✅ Highlight relevant experience  
✅ Show enthusiasm  
✅ Keep to 1 page  
✅ Proofread carefully  

---

## Exporting

### Export as PDF

**How to**:
1. Click "Export PDF" button in header
2. PDF generates and downloads
3. File name: `YourName.pdf`

**Features**:
- A4 size (standard)
- High quality (300 DPI)
- Embedded fonts
- Print-ready

**Tips**:
- Preview before exporting
- Check all sections visible
- Verify formatting correct
- Test print on paper

### Export as JSON

**How to**:
1. Click "Export JSON" button
2. JSON file downloads
3. File name: `resume.json`

**Use cases**:
- Backup your data
- Transfer to another device
- Version control
- Share with others

**To import JSON**:
1. Right-click "Load" button
2. Select JSON file
3. Data loads into form

### Save to LocalStorage

**How to**:
1. Click "Save" button
2. Data saved to browser
3. Persists across sessions

**Features**:
- Auto-saves on changes
- Survives browser restart
- Device-specific
- No account needed

**To load saved data**:
1. Click "Load" button
2. Last saved state restores

---

## Tips & Best Practices

### Content Tips

✅ **Quantify achievements**: Use numbers, percentages, dollar amounts  
✅ **Use action verbs**: Led, Built, Improved, Reduced  
✅ **Be specific**: Name technologies, tools, methodologies  
✅ **Show impact**: How did your work help the company?  
✅ **Tailor to job**: Match keywords from job description  
✅ **Proofread**: Zero typos, perfect grammar  

### Formatting Tips

✅ **Consistent dates**: Use same format throughout  
✅ **Reverse chronological**: Most recent first  
✅ **One page**: For <10 years experience  
✅ **Two pages max**: For senior roles  
✅ **White space**: Don't cram too much  
✅ **Professional font**: Stick to template defaults  

### ATS Tips

✅ **Use standard headers**: Experience, Education, Skills  
✅ **Avoid graphics**: No images, charts, tables  
✅ **Simple formatting**: Use ATS template  
✅ **Include keywords**: From job description  
✅ **Spell out acronyms**: First time (e.g., "Machine Learning (ML)")  

### Common Mistakes to Avoid

❌ Typos and grammatical errors  
❌ Unprofessional email address  
❌ Missing contact information  
❌ Vague descriptions  
❌ Irrelevant information  
❌ Inconsistent formatting  
❌ Too long (>2 pages)  
❌ Generic, not tailored  

---

## FAQ

### General

**Q: Is my data safe?**  
A: Yes! All data stays in your browser. Nothing is sent to any server.

**Q: Do I need an account?**  
A: No! The app works without any login or registration.

**Q: Can I use offline?**  
A: Partially. Basic editing works, but PDF export and import need internet for libraries.

**Q: Is it free?**  
A: Yes! Completely free and open source.

### Features

**Q: How many resumes can I create?**  
A: One at a time. Export as JSON to save multiple versions.

**Q: Can I print directly?**  
A: Use "Export PDF" then print the PDF for best results.

**Q: Can I share my resume?**  
A: Export as PDF or JSON and share the file.

**Q: Does it work on mobile?**  
A: Yes, but desktop is recommended for best experience.

### Technical

**Q: Which browsers are supported?**  
A: Chrome, Firefox, Safari, Edge (latest versions).

**Q: Why won't PDF export work?**  
A: Check internet connection. html2pdf library needs to load from CDN.

**Q: Can I customize templates?**  
A: Templates are fixed, but you can choose colors and content.

**Q: Where is my data stored?**  
A: In your browser's localStorage (on your device only).

### Troubleshooting

**Q: Examples don't load?**  
A: Hard refresh (Cmd+Shift+R or Ctrl+Shift+R).

**Q: Preview is blank?**  
A: Check browser console (F12) for errors. Verify app.js loaded.

**Q: Import doesn't work?**  
A: Ensure file is PDF/DOCX/TXT. Check file size (<10MB).

**Q: Lost my data?**  
A: Check if you saved (click "Save"). Data is device-specific.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Cmd/Ctrl + S | Save (browser may intercept) |
| Cmd/Ctrl + P | Print (use Export PDF instead) |
| Tab | Navigate between fields |
| Shift + Tab | Navigate backwards |

---

## Getting Help

1. Check this User Guide
2. Review [Troubleshooting Guide](../guides/TROUBLESHOOTING.md)
3. Run [Validation Tests](../tests/test-validation.html)
4. Check [FAQ](#faq) above

---

## Next Steps

- ✅ Build your resume
- ✅ Try all templates
- ✅ Optimize for ATS
- ✅ Generate cover letter
- ✅ Export and apply!

---

**Happy resume building!** 🎉
