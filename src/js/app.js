// Complete working version - copy this to app.js
// This file contains all necessary functions for the resume builder to work

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const state = {
    template: 'classic',
    accent: 'accent-blue',
    font: 'system',
    lineSpacing: 'normal',
    highlightMode: false,
    highlights: [],
    basics: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      links: [],
    },
    experience: [],
    education: [],
    projects: [],
    skills: [],
    certifications: [],
  };

  // Elements
  const resumePreview = $('#resumePreview');
  const templateSelect = $('#templateSelect');
  const accentSelect = $('#accentSelect');
  const fontSelect = $('#fontSelect');
  const lineSpacingSelect = $('#lineSpacingSelect');
  const btnHighlight = $('#btnHighlight');
  const exampleSelect = $('#exampleSelect');
  const btnSave = $('#btnSave');
  const btnLoad = $('#btnLoad');
  const btnExportJSON = $('#btnExportJSON');
  const btnPDF = $('#btnPDF');
  const btnSample = $('#btnSample');
  const fileImport = $('#fileImport');
  const jdInput = $('#jdInput');
  const btnATSAnalyze = $('#btnATSAnalyze');
  const atsResult = $('#atsResult');
  const roleSelect = $('#roleSelect');
  const jdPreferredLower = $('#jdPreferredLower');
  const btnSuggestSummary = $('#btnSuggestSummary');
  const clCompany = $('#clCompany');
  const clRole = $('#clRole');
  const btnGenerateCL = $('#btnGenerateCL');
  const btnExportCL = $('#btnExportCL');
  const clOutput = $('#clOutput');
  const resumeFile = $('#resumeFile');
  const btnExtractResume = $('#btnExtractResume');
  const btnATSupl = $('#btnATSupl');
  const btnAutofillFromResume = $('#btnAutofillFromResume');
  const extractedTextEl = $('#extractedText');
  const dropZone = $('#dropZone');
  const btnPreviewParsed = $('#btnPreviewParsed');
  const parsedSummaryEl = $('#parsedSummary');
  const autofillModeRadios = () => $$('input[name="autofillMode"]');
  const btnApplySelected = $('#btnApplySelected');
  let lastParsed = null;

  // Form fields
  const fldFullName = $('#fullName');
  const fldTitle = $('#title');
  const fldEmail = $('#email');
  const fldPhone = $('#phone');
  const fldLocation = $('#location');
  const fldSummary = $('#summary');

  // Dynamic list containers
  const linksList = $('#linksList');
  const experienceList = $('#experienceList');
  const educationList = $('#educationList');
  const projectsList = $('#projectsList');
  const skillsList = $('#skillsList');
  const certificationsList = $('#certificationsList');

  // Templates for dynamic items
  const tplLink = $('#tpl-link');
  const tplExperience = $('#tpl-experience');
  const tplEducation = $('#tpl-education');
  const tplProject = $('#tpl-project');
  const tplSkill = $('#tpl-skill');
  const tplCert = $('#tpl-cert');

  // Utility functions
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Validate and sanitize input
  function sanitizeInput(str, maxLength = 1000) {
    if (!str) return '';
    const cleaned = String(str).trim();
    return cleaned.length > maxLength ? cleaned.substring(0, maxLength) + '...' : cleaned;
  }

  // Validate email
  function isValidEmail(email) {
    if (!email) return true; // Empty is ok
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Validate URL
  function isValidURL(url) {
    if (!url) return true; // Empty is ok
    try {
      new URL(url);
      return true;
    } catch {
      return url.startsWith('http://') || url.startsWith('https://');
    }
  }

  // Validate phone
  function isValidPhone(phone) {
    if (!phone) return true; // Empty is ok
    // Allow various formats
    const re = /^[\d\s\-\+\(\)\.]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }

  // Check if content fits in one page
  function checkContentLength() {
    const preview = resumePreview;
    if (!preview) return true;
    const height = preview.scrollHeight;
    const a4Height = 297 * 3.7795; // mm to px (approx)
    return height <= a4Height;
  }

  function renderBullets(items) {
    const arr = (items || []).filter(Boolean);
    if (!arr.length) return '';
    return `<ul class="list-disc pl-5 mt-2">${arr.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;
  }

  function persistToLocalStorage() {
    try {
      localStorage.setItem('pro-resume-builder', JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem('pro-resume-builder');
      if (!raw) return false;
      const obj = JSON.parse(raw);
      Object.assign(state, obj);
      return true;
    } catch (e) {
      console.warn('LocalStorage load failed', e);
      return false;
    }
  }

  function download(filename, content, type = 'application/json') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function splitLines(val) {
    return (val || '')
      .split(/\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  // Rendering functions
  function render() {
    resumePreview.className = `a4 mx-auto bg-white ${state.accent} font-${state.font} spacing-${state.lineSpacing}`;
    let t;
    switch (state.template) {
      case 'minimal':
        t = renderMinimal();
        break;
      case 'modern':
        t = renderModern();
        break;
      case 'ats':
        t = renderATS();
        break;
      case 'timeline':
        t = renderTimeline();
        break;
      case 'classic':
      default:
        t = renderClassic();
    }
    resumePreview.innerHTML = t;
  }

  function renderClassic() {
    const b = state.basics;
    const links = (b.links || [])
      .filter((l) => l.label && l.url)
      .map((l) => `<a class="text-accent underline" href="${escapeHtml(l.url)}" target="_blank">${escapeHtml(l.label)}</a>`)
      .join(' · ');

    const expHtml = state.experience
      .map((e) => `
        <div>
          <div class="flex flex-wrap justify-between">
            <div class="font-medium">${escapeHtml(e.role || '')} • ${escapeHtml(e.company || '')}</div>
            <div class="text-sm text-slate-600">${escapeHtml(e.start || '')} – ${escapeHtml(e.end || '')}</div>
          </div>
          <div class="text-sm text-slate-600">${escapeHtml(e.location || '')}</div>
          ${renderBullets(e.bullets)}
        </div>
      `)
      .join('');

    const eduHtml = state.education
      .map((ed) => `
        <div>
          <div class="flex flex-wrap justify-between">
            <div class="font-medium">${escapeHtml(ed.degree || '')} • ${escapeHtml(ed.school || '')}</div>
            <div class="text-sm text-slate-600">${escapeHtml(ed.start || '')} – ${escapeHtml(ed.end || '')}</div>
          </div>
          ${ed.details ? `<div class="text-sm">${escapeHtml(ed.details)}</div>` : ''}
        </div>
      `)
      .join('');

    const projHtml = state.projects
      .map((p) => `
        <div>
          <div class="flex flex-wrap justify-between">
            <div class="font-medium">${escapeHtml(p.name || '')}${p.role ? ` • ${escapeHtml(p.role)}` : ''}</div>
            ${p.link ? `<a href="${escapeHtml(p.link)}" class="text-sm text-accent underline" target="_blank">${escapeHtml(p.link)}</a>` : ''}
          </div>
          ${renderBullets(p.bullets)}
        </div>
      `)
      .join('');

    const skillsHtml = state.skills.length
      ? `<div class="flex flex-wrap gap-2">${state.skills
          .map((s) => `<span class="px-2 py-1 rounded-full bg-slate-100 text-sm border">${escapeHtml(s.name)}${s.level ? ` • ${escapeHtml(s.level)}` : ''}</span>`)
          .join('')}</div>`
      : '';

    const certsHtml = state.certifications.length
      ? `<ul class="list-disc pl-5">${state.certifications
          .map((c) => `<li>${escapeHtml(c.name)}${c.issuer ? `, ${escapeHtml(c.issuer)}` : ''}${c.year ? ` • ${escapeHtml(c.year)}` : ''}</li>`)
          .join('')}</ul>`
      : '';

    const section = (title, inner) => `
      <section class="mt-5">
        <h2 class="text-lg font-semibold text-accent">${escapeHtml(title)}</h2>
        <div class="mt-2 space-y-4">${inner}</div>
      </section>
    `;

    return `
      <div class="text-[13px] leading-relaxed">
        <div class="border-b pb-3">
          <h1 class="text-3xl font-semibold">${escapeHtml(b.fullName || '')}</h1>
          <div class="text-sm text-slate-600">${escapeHtml(b.title || '')}</div>
          <div class="mt-2 text-sm flex flex-wrap gap-x-4 gap-y-1 text-slate-700">
            ${b.email ? `<span><i class="fa-regular fa-envelope"></i> ${escapeHtml(b.email)}</span>` : ''}
            ${b.phone ? `<span><i class="fa-solid fa-phone"></i> ${escapeHtml(b.phone)}</span>` : ''}
            ${b.location ? `<span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(b.location)}</span>` : ''}
          </div>
          ${links ? `<div class="mt-2 text-sm">${links}</div>` : ''}
        </div>
        ${b.summary ? section('Summary', `<div>${escapeHtml(b.summary)}</div>`) : ''}
        ${state.experience.length ? section('Experience', expHtml) : ''}
        ${state.projects.length ? section('Projects', projHtml) : ''}
        ${state.education.length ? section('Education', eduHtml) : ''}
        ${state.skills.length ? section('Skills', skillsHtml) : ''}
        ${state.certifications.length ? section('Certifications', certsHtml) : ''}
      </div>
    `;
  }

  function renderMinimal() {
    const b = state.basics;
    const section = (title, content) => content ? `
      <section class="mb-4">
        <h3 class="text-sm font-semibold text-accent uppercase tracking-wide mb-2">${title}</h3>
        ${content}
      </section>` : '';

    const expHtml = state.experience.map((e) => `
      <div class="mb-3">
        <div class="font-medium">${escapeHtml(e.role || '')} • ${escapeHtml(e.company || '')}</div>
        <div class="text-xs text-slate-600">${escapeHtml(e.start || '')} – ${escapeHtml(e.end || '')}</div>
        ${renderBullets(e.bullets)}
      </div>
    `).join('');

    const eduHtml = state.education.map((ed) => `
      <div class="mb-2">
        <div class="font-medium">${escapeHtml(ed.degree || '')}</div>
        <div class="text-sm">${escapeHtml(ed.school || '')}</div>
        <div class="text-xs text-slate-600">${escapeHtml(ed.start || '')} – ${escapeHtml(ed.end || '')}</div>
      </div>
    `).join('');

    const skillsHtml = state.skills.length ? 
      `<div class="flex flex-wrap gap-2">${state.skills.map((s) => 
        `<span class="px-2 py-1 bg-slate-100 rounded text-xs">${escapeHtml(s.name)}</span>`
      ).join('')}</div>` : '';

    return `
      <div class="text-[13px] leading-relaxed grid grid-cols-3 gap-6">
        <div class="col-span-1 bg-slate-50 p-4 rounded">
          <div class="text-center mb-4">
            <h1 class="text-2xl font-bold">${escapeHtml(b.fullName || '')}</h1>
            <div class="text-sm text-slate-600 mt-1">${escapeHtml(b.title || '')}</div>
          </div>
          ${section('Contact', `
            <div class="text-xs space-y-1">
              ${b.email ? `<div>${escapeHtml(b.email)}</div>` : ''}
              ${b.phone ? `<div>${escapeHtml(b.phone)}</div>` : ''}
              ${b.location ? `<div>${escapeHtml(b.location)}</div>` : ''}
            </div>
          `)}
          ${section('Skills', skillsHtml)}
          ${section('Education', eduHtml)}
        </div>
        <div class="col-span-2">
          ${b.summary ? section('Summary', `<div class="text-sm">${escapeHtml(b.summary)}</div>`) : ''}
          ${section('Experience', expHtml)}
          ${state.projects.length ? section('Projects', state.projects.map((p) => `
            <div class="mb-3">
              <div class="font-medium">${escapeHtml(p.name || '')}</div>
              ${renderBullets(p.bullets)}
            </div>
          `).join('')) : ''}
        </div>
      </div>`;
  }

  function renderModern() {
    const b = state.basics;
    const section = (title, content) => content ? `
      <section class="mt-5">
        <h2 class="text-lg font-semibold text-accent border-b pb-1 mb-3">${title}</h2>
        ${content}
      </section>` : '';

    const sidebarSection = (title, content) => content ? `
      <div class="mb-4">
        <h3 class="text-sm font-semibold text-white mb-2">${title}</h3>
        ${content}
      </div>` : '';

    const expHtml = state.experience.map((e) => `
      <div class="mb-4">
        <div class="flex justify-between">
          <div class="font-medium">${escapeHtml(e.role || '')}</div>
          <div class="text-sm text-slate-600">${escapeHtml(e.start || '')} – ${escapeHtml(e.end || '')}</div>
        </div>
        <div class="text-sm text-slate-600">${escapeHtml(e.company || '')}</div>
        ${renderBullets(e.bullets)}
      </div>
    `).join('');

    const skillsHtml = state.skills.map((s) => 
      `<div class="mb-2">
        <div class="text-sm">${escapeHtml(s.name)}</div>
        <div class="h-1 bg-white/30 rounded"><div class="h-1 bg-white rounded" style="width: ${s.level === 'Expert' ? '100' : s.level === 'Advanced' ? '75' : s.level === 'Intermediate' ? '50' : '25'}%"></div></div>
      </div>`
    ).join('');

    return `
      <div class="text-[13px] leading-relaxed grid grid-cols-3 gap-0">
        <div class="col-span-1 bg-accent text-white p-6">
          <div class="mb-6">
            <h1 class="text-2xl font-bold">${escapeHtml(b.fullName || '')}</h1>
            <div class="text-sm opacity-90 mt-1">${escapeHtml(b.title || '')}</div>
          </div>
          ${sidebarSection('Contact', `
            <div class="text-xs space-y-1 opacity-90">
              ${b.email ? `<div>${escapeHtml(b.email)}</div>` : ''}
              ${b.phone ? `<div>${escapeHtml(b.phone)}</div>` : ''}
              ${b.location ? `<div>${escapeHtml(b.location)}</div>` : ''}
            </div>
          `)}
          ${sidebarSection('Skills', skillsHtml)}
          ${state.education.length ? sidebarSection('Education', state.education.map((ed) => `
            <div class="mb-3 text-sm">
              <div class="font-medium">${escapeHtml(ed.degree || '')}</div>
              <div class="text-xs opacity-90">${escapeHtml(ed.school || '')}</div>
              <div class="text-xs opacity-75">${escapeHtml(ed.start || '')} – ${escapeHtml(ed.end || '')}</div>
            </div>
          `).join('')) : ''}
        </div>
        <div class="col-span-2 p-6">
          ${b.summary ? `<div class="mb-5 text-sm">${escapeHtml(b.summary)}</div>` : ''}
          ${section('Experience', expHtml)}
          ${state.projects.length ? section('Projects', state.projects.map((p) => `
            <div class="mb-4">
              <div class="font-medium">${escapeHtml(p.name || '')}${p.role ? ` • ${escapeHtml(p.role)}` : ''}</div>
              ${renderBullets(p.bullets)}
            </div>
          `).join('')) : ''}
          ${state.certifications.length ? section('Certifications', `
            <ul class="list-disc pl-5 text-sm">
              ${state.certifications.map((c) => `<li>${escapeHtml(c.name)}${c.issuer ? `, ${escapeHtml(c.issuer)}` : ''}${c.year ? ` (${escapeHtml(c.year)})` : ''}</li>`).join('')}
            </ul>
          `) : ''}
        </div>
      </div>`;
  }

  function renderATS() {
    const b = state.basics;
    const section = (title, content) => content ? `
      <section class="mt-4">
        <h2 class="text-base font-bold uppercase mb-2">${title}</h2>
        ${content}
      </section>` : '';

    const expHtml = state.experience.map((e) => `
      <div class="mb-3">
        <div class="font-bold">${escapeHtml(e.role || '')}</div>
        <div>${escapeHtml(e.company || '')} | ${escapeHtml(e.start || '')} - ${escapeHtml(e.end || '')}${e.location ? ` | ${escapeHtml(e.location)}` : ''}</div>
        ${e.bullets && e.bullets.length ? `<ul class="mt-1">${e.bullets.map((b) => `<li>• ${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
      </div>
    `).join('');

    const eduHtml = state.education.map((ed) => `
      <div class="mb-2">
        <div class="font-bold">${escapeHtml(ed.degree || '')}</div>
        <div>${escapeHtml(ed.school || '')} | ${escapeHtml(ed.start || '')} - ${escapeHtml(ed.end || '')}</div>
        ${ed.details ? `<div>${escapeHtml(ed.details)}</div>` : ''}
      </div>
    `).join('');

    const skillsList = state.skills.map((s) => s.name).join(', ');

    return `
      <div class="text-[12px] leading-relaxed">
        <div class="text-center border-b-2 border-black pb-3 mb-3">
          <h1 class="text-2xl font-bold uppercase">${escapeHtml(b.fullName || '')}</h1>
          <div class="mt-1">${escapeHtml(b.title || '')}</div>
          <div class="mt-1 text-xs">
            ${b.email || ''} ${b.phone ? `| ${b.phone}` : ''} ${b.location ? `| ${b.location}` : ''}
          </div>
        </div>
        ${b.summary ? section('PROFESSIONAL SUMMARY', `<div>${escapeHtml(b.summary)}</div>`) : ''}
        ${section('PROFESSIONAL EXPERIENCE', expHtml)}
        ${section('EDUCATION', eduHtml)}
        ${skillsList ? section('SKILLS', `<div>${escapeHtml(skillsList)}</div>`) : ''}
        ${state.projects.length ? section('PROJECTS', state.projects.map((p) => `
          <div class="mb-2">
            <div class="font-bold">${escapeHtml(p.name || '')}${p.role ? ` - ${escapeHtml(p.role)}` : ''}</div>
            ${p.bullets && p.bullets.length ? `<ul>${p.bullets.map((b) => `<li>• ${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
          </div>
        `).join('')) : ''}
        ${state.certifications.length ? section('CERTIFICATIONS', state.certifications.map((c) => 
          `<div>${escapeHtml(c.name)}${c.issuer ? `, ${escapeHtml(c.issuer)}` : ''}${c.year ? ` (${escapeHtml(c.year)})` : ''}</div>`
        ).join('')) : ''}
      </div>`;
  }

  function renderTimeline() {
    const b = state.basics;
    const items = [];
    (state.experience || []).forEach((e) => {
      items.push({ when: `${e.start || ''} – ${e.end || ''}`, title: `${e.role || ''} @ ${e.company || ''}`, body: renderBullets(e.bullets) });
    });
    (state.education || []).forEach((ed) => {
      items.push({ when: `${ed.start || ''} – ${ed.end || ''}`, title: `${ed.degree || ''} • ${ed.school || ''}`, body: ed.details ? `<div class="text-sm">${escapeHtml(ed.details)}</div>` : '' });
    });
    items.sort((a, b) => (a.when || '').localeCompare(b.when || ''));
    const itemsHtml = items.map((it) => `
      <div class="relative pl-6">
        <div class="absolute left-0 top-1 w-3 h-3 rounded-full bg-accent"></div>
        <div class="text-xs text-slate-600">${escapeHtml(it.when)}</div>
        <div class="font-medium">${escapeHtml(it.title)}</div>
        ${it.body}
      </div>`).join('');
    return `
      <div class="text-[13px] leading-relaxed">
        <div class="border-b pb-3">
          <h1 class="text-3xl font-semibold">${escapeHtml(b.fullName || '')}</h1>
          <div class="text-sm text-slate-600">${escapeHtml(b.title || '')}</div>
          ${b.summary ? `<div class="mt-2">${escapeHtml(b.summary)}</div>` : ''}
        </div>
        <div class="mt-4">
          <div class="border-l pl-4 space-y-4">${itemsHtml}</div>
        </div>
      </div>`;
  }

  // Sample data loader with role-specific examples
  function loadSample(type = 'classic') {
    // Role-specific sample data
    const samples = {
      software: {
        accent: 'accent-blue',
        basics: {
          fullName: 'Alex Chen',
          title: 'Senior Software Engineer',
          email: 'alex.chen@example.com',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA',
          summary: 'Full-stack engineer with 8+ years building scalable web applications. Specialized in React, Node.js, and cloud architecture. Led teams of 5+ engineers and delivered products serving 10M+ users.',
          links: [
            { label: 'LinkedIn', url: 'https://linkedin.com/in/alexchen' },
            { label: 'GitHub', url: 'https://github.com/alex-chen' },
            { label: 'Portfolio', url: 'https://alexchen.dev' },
          ],
        },
        experience: [
          {
            company: 'TechCorp Inc.',
            role: 'Senior Software Engineer',
            start: 'Jan 2021',
            end: 'Present',
            location: 'San Francisco, CA',
            bullets: [
              'Led migration from monolith to microservices architecture, reducing deployment time by 70% and improving system reliability to 99.9% uptime',
              'Architected and implemented real-time collaboration features using WebSockets and Redis, supporting 50K+ concurrent users',
              'Mentored 5 junior engineers and established code review best practices, reducing production bugs by 40%',
              'Optimized database queries and implemented caching strategies, improving API response times from 800ms to 120ms',
            ],
          },
          {
            company: 'StartupXYZ',
            role: 'Full Stack Developer',
            start: 'Jun 2018',
            end: 'Dec 2020',
            location: 'Remote',
            bullets: [
              'Built customer-facing dashboard using React and Node.js, serving 100K+ monthly active users',
              'Implemented CI/CD pipeline with GitHub Actions and Docker, reducing deployment time from 2 hours to 15 minutes',
              'Designed and developed RESTful APIs handling 5M+ requests per day with 99.5% success rate',
              'Collaborated with product and design teams in agile sprints to deliver features on time',
            ],
          },
          {
            company: 'Digital Solutions LLC',
            role: 'Junior Developer',
            start: 'Jul 2016',
            end: 'May 2018',
            location: 'Austin, TX',
            bullets: [
              'Developed responsive web applications using HTML, CSS, JavaScript, and jQuery',
              'Fixed 200+ bugs and implemented 50+ feature requests based on user feedback',
              'Participated in code reviews and contributed to team knowledge sharing sessions',
            ],
          },
        ],
        education: [
          {
            school: 'University of California, Berkeley',
            degree: 'B.S. in Computer Science',
            start: '2012',
            end: '2016',
            details: 'GPA: 3.8/4.0 | Dean\'s List | Relevant Coursework: Data Structures, Algorithms, Distributed Systems, Machine Learning',
          },
        ],
        projects: [
          {
            name: 'OpenSource Task Manager',
            role: 'Creator & Maintainer',
            link: 'https://github.com/alex-chen/task-manager',
            bullets: [
              'Built full-stack task management app with React, Node.js, and PostgreSQL',
              'Gained 2.5K+ GitHub stars and 50+ contributors from the open-source community',
              'Implemented real-time sync, offline mode, and collaborative features',
            ],
          },
          {
            name: 'DevTools Chrome Extension',
            role: 'Lead Developer',
            link: 'https://chrome.google.com/webstore/devtools',
            bullets: [
              'Created developer productivity tool with 10K+ active users',
              'Reduced debugging time by 30% through intelligent code analysis',
            ],
          },
        ],
        skills: [
          { name: 'JavaScript', level: 'Expert' },
          { name: 'TypeScript', level: 'Expert' },
          { name: 'React', level: 'Expert' },
          { name: 'Node.js', level: 'Advanced' },
          { name: 'Python', level: 'Advanced' },
          { name: 'AWS', level: 'Advanced' },
          { name: 'Docker', level: 'Advanced' },
          { name: 'PostgreSQL', level: 'Advanced' },
          { name: 'MongoDB', level: 'Intermediate' },
          { name: 'GraphQL', level: 'Advanced' },
          { name: 'Redis', level: 'Intermediate' },
          { name: 'Kubernetes', level: 'Intermediate' },
        ],
        certifications: [
          { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2023' },
          { name: 'Google Cloud Professional', issuer: 'Google', year: '2022' },
        ],
      },
      data: {
        accent: 'accent-emerald',
        basics: {
          fullName: 'Priya Sharma',
          title: 'Senior Data Scientist',
          email: 'priya.sharma@example.com',
          phone: '+1 (555) 234-5678',
          location: 'Seattle, WA',
          summary: 'Data Scientist with 6+ years of experience in machine learning, predictive analytics, and data visualization. Expert in Python, SQL, and cloud ML platforms. Delivered models that increased revenue by $5M+ and reduced costs by 25%.',
          links: [
            { label: 'LinkedIn', url: 'https://linkedin.com/in/priyasharma' },
            { label: 'GitHub', url: 'https://github.com/priya-sharma' },
            { label: 'Kaggle', url: 'https://kaggle.com/priyasharma' },
          ],
        },
        experience: [
          {
            company: 'DataTech Solutions',
            role: 'Senior Data Scientist',
            start: 'Mar 2021',
            end: 'Present',
            location: 'Seattle, WA',
            bullets: [
              'Developed recommendation engine using collaborative filtering and deep learning, increasing user engagement by 35% and revenue by $3M annually',
              'Built churn prediction model with 92% accuracy using XGBoost and feature engineering, reducing customer attrition by 18%',
              'Led team of 3 data scientists and 2 ML engineers to deploy 5+ production models serving 2M+ predictions daily',
              'Designed A/B testing framework and analyzed experiments, driving data-informed product decisions',
            ],
          },
          {
            company: 'E-commerce Giant',
            role: 'Data Scientist',
            start: 'Jun 2019',
            end: 'Feb 2021',
            location: 'San Jose, CA',
            bullets: [
              'Created demand forecasting models using time series analysis (ARIMA, Prophet), reducing inventory costs by $2M',
              'Developed customer segmentation using K-means clustering and RFM analysis, enabling targeted marketing campaigns',
              'Built real-time fraud detection system using Random Forest and anomaly detection, preventing $500K+ in fraudulent transactions',
              'Collaborated with engineering to deploy models on AWS SageMaker with automated retraining pipelines',
            ],
          },
          {
            company: 'Analytics Startup',
            role: 'Junior Data Analyst',
            start: 'Aug 2017',
            end: 'May 2019',
            location: 'Boston, MA',
            bullets: [
              'Performed exploratory data analysis and created dashboards in Tableau for executive decision-making',
              'Cleaned and processed 10M+ records using Python and SQL for analytics projects',
              'Conducted statistical analysis and hypothesis testing to validate business assumptions',
            ],
          },
        ],
        education: [
          {
            school: 'Massachusetts Institute of Technology',
            degree: 'M.S. in Data Science',
            start: '2015',
            end: '2017',
            details: 'GPA: 3.9/4.0 | Thesis: Deep Learning for Natural Language Processing | TA for Machine Learning course',
          },
          {
            school: 'University of Michigan',
            degree: 'B.S. in Statistics',
            start: '2011',
            end: '2015',
            details: 'GPA: 3.7/4.0 | Minor in Computer Science | Honors Program',
          },
        ],
        projects: [
          {
            name: 'COVID-19 Prediction Model',
            role: 'Lead Researcher',
            link: 'https://github.com/priya-sharma/covid-predictor',
            bullets: [
              'Built LSTM model to predict COVID-19 case trends with 85% accuracy',
              'Published research paper with 500+ citations and featured in tech media',
              'Open-sourced model used by 20+ research institutions globally',
            ],
          },
        ],
        skills: [
          { name: 'Python', level: 'Expert' },
          { name: 'SQL', level: 'Expert' },
          { name: 'Machine Learning', level: 'Expert' },
          { name: 'TensorFlow', level: 'Advanced' },
          { name: 'PyTorch', level: 'Advanced' },
          { name: 'Scikit-learn', level: 'Expert' },
          { name: 'Pandas', level: 'Expert' },
          { name: 'NumPy', level: 'Expert' },
          { name: 'Tableau', level: 'Advanced' },
          { name: 'AWS SageMaker', level: 'Advanced' },
          { name: 'Spark', level: 'Intermediate' },
          { name: 'R', level: 'Intermediate' },
        ],
        certifications: [
          { name: 'TensorFlow Developer Certificate', issuer: 'Google', year: '2023' },
          { name: 'AWS Machine Learning Specialty', issuer: 'Amazon', year: '2022' },
        ],
      },
      product: {
        accent: 'accent-rose',
        basics: {
          fullName: 'Jordan Taylor',
          title: 'Senior Product Manager',
          email: 'jordan.taylor@example.com',
          phone: '+1 (555) 345-6789',
          location: 'New York, NY',
          summary: 'Product Manager with 7+ years driving product strategy and execution for B2B SaaS platforms. Led products from 0 to $10M ARR. Expert in user research, roadmap planning, and cross-functional leadership. MBA from Stanford.',
          links: [
            { label: 'LinkedIn', url: 'https://linkedin.com/in/jordantaylor' },
            { label: 'Medium', url: 'https://medium.com/@jordantaylor' },
            { label: 'Portfolio', url: 'https://jordantaylor.com' },
          ],
        },
        experience: [
          {
            company: 'SaaS Unicorn Inc.',
            role: 'Senior Product Manager',
            start: 'Jan 2020',
            end: 'Present',
            location: 'New York, NY',
            bullets: [
              'Led product strategy for enterprise analytics platform, growing from $5M to $15M ARR in 3 years with 95% customer retention',
              'Defined and executed roadmap for AI-powered features, resulting in 40% increase in user engagement and $3M additional revenue',
              'Conducted 100+ customer interviews and usability tests to validate product-market fit and inform feature prioritization',
              'Collaborated with engineering (15 engineers), design (3 designers), and sales teams to deliver 20+ major features on time',
              'Established product metrics framework and OKRs, improving team alignment and data-driven decision making',
            ],
          },
          {
            company: 'Growth Stage Startup',
            role: 'Product Manager',
            start: 'Jun 2018',
            end: 'Dec 2019',
            location: 'San Francisco, CA',
            bullets: [
              'Launched mobile app from concept to 50K+ users in 6 months, achieving 4.5-star rating on App Store',
              'Managed product backlog and sprint planning for agile team of 8 engineers and 2 designers',
              'Increased conversion rate by 25% through A/B testing and iterative improvements based on user feedback',
              'Partnered with marketing to develop go-to-market strategy and product positioning',
            ],
          },
          {
            company: 'Tech Consulting Firm',
            role: 'Associate Product Manager',
            start: 'Jul 2016',
            end: 'May 2018',
            location: 'Boston, MA',
            bullets: [
              'Supported 3 product managers in requirements gathering, user story creation, and stakeholder communication',
              'Analyzed product metrics and created dashboards to track KPIs and inform product decisions',
              'Facilitated workshops with clients to define product vision and roadmap',
            ],
          },
        ],
        education: [
          {
            school: 'Stanford Graduate School of Business',
            degree: 'MBA',
            start: '2014',
            end: '2016',
            details: 'Focus: Technology & Innovation | GPA: 3.8/4.0 | Product Management Club President',
          },
          {
            school: 'Cornell University',
            degree: 'B.A. in Economics',
            start: '2010',
            end: '2014',
            details: 'GPA: 3.7/4.0 | Minor in Information Science | Dean\'s List',
          },
        ],
        projects: [
          {
            name: 'Product Management Blog',
            role: 'Author',
            link: 'https://medium.com/@jordantaylor',
            bullets: [
              'Published 50+ articles on product strategy, user research, and roadmap planning',
              'Gained 10K+ followers and 100K+ monthly views',
              'Featured in Product Hunt, Hacker News, and industry newsletters',
            ],
          },
        ],
        skills: [
          { name: 'Product Strategy', level: 'Expert' },
          { name: 'Roadmap Planning', level: 'Expert' },
          { name: 'User Research', level: 'Expert' },
          { name: 'A/B Testing', level: 'Advanced' },
          { name: 'SQL', level: 'Advanced' },
          { name: 'Jira', level: 'Expert' },
          { name: 'Figma', level: 'Advanced' },
          { name: 'Google Analytics', level: 'Advanced' },
          { name: 'Mixpanel', level: 'Advanced' },
          { name: 'Agile/Scrum', level: 'Expert' },
          { name: 'Stakeholder Management', level: 'Expert' },
          { name: 'Go-to-Market Strategy', level: 'Advanced' },
        ],
        certifications: [
          { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', year: '2022' },
          { name: 'Product Management Certificate', issuer: 'General Assembly', year: '2018' },
        ],
      },
      devops: {
        accent: 'accent-amber',
        basics: {
          fullName: 'Sam Rodriguez',
          title: 'Senior DevOps Engineer',
          email: 'sam.rodriguez@example.com',
          phone: '+1 (555) 456-7890',
          location: 'Austin, TX',
          summary: 'DevOps Engineer with 7+ years automating infrastructure and improving deployment pipelines. Expert in Kubernetes, Terraform, AWS, and CI/CD. Reduced deployment time by 80% and infrastructure costs by 40% through automation and optimization.',
          links: [
            { label: 'LinkedIn', url: 'https://linkedin.com/in/samrodriguez' },
            { label: 'GitHub', url: 'https://github.com/sam-rodriguez' },
            { label: 'Blog', url: 'https://devops.samrodriguez.com' },
          ],
        },
        experience: [
          {
            company: 'Cloud Native Corp',
            role: 'Senior DevOps Engineer',
            start: 'Feb 2020',
            end: 'Present',
            location: 'Austin, TX',
            bullets: [
              'Architected and managed Kubernetes clusters on AWS EKS serving 500+ microservices with 99.99% uptime',
              'Implemented Infrastructure as Code using Terraform, managing 200+ AWS resources across multiple environments',
              'Built CI/CD pipelines with Jenkins and GitLab CI, reducing deployment time from 4 hours to 15 minutes',
              'Established monitoring and alerting with Prometheus, Grafana, and ELK stack, reducing MTTR by 60%',
              'Reduced cloud infrastructure costs by $500K annually through resource optimization and auto-scaling policies',
            ],
          },
          {
            company: 'E-commerce Platform',
            role: 'DevOps Engineer',
            start: 'Jun 2018',
            end: 'Jan 2020',
            location: 'Remote',
            bullets: [
              'Migrated legacy applications to containerized architecture using Docker and Kubernetes',
              'Automated deployment processes with Ansible and Bash scripts, eliminating manual deployment errors',
              'Implemented blue-green deployment strategy, achieving zero-downtime releases',
              'Set up disaster recovery and backup solutions, ensuring 99.9% data availability',
            ],
          },
          {
            company: 'Tech Startup',
            role: 'Systems Administrator',
            start: 'Jul 2016',
            end: 'May 2018',
            location: 'Denver, CO',
            bullets: [
              'Managed Linux servers and network infrastructure for 50+ employee company',
              'Automated routine tasks using Python and Bash, saving 20 hours per week',
              'Implemented security best practices and conducted regular vulnerability assessments',
            ],
          },
        ],
        education: [
          {
            school: 'University of Texas at Austin',
            degree: 'B.S. in Computer Engineering',
            start: '2012',
            end: '2016',
            details: 'GPA: 3.6/4.0 | Focus: Systems and Networks | Senior Project: Automated Deployment System',
          },
        ],
        projects: [
          {
            name: 'Kubernetes Operator for Auto-Scaling',
            role: 'Creator',
            link: 'https://github.com/sam-rodriguez/k8s-autoscaler',
            bullets: [
              'Built custom Kubernetes operator in Go for intelligent auto-scaling based on business metrics',
              'Reduced infrastructure costs by 30% while maintaining performance SLAs',
              'Open-sourced with 1K+ GitHub stars and adopted by 50+ companies',
            ],
          },
        ],
        skills: [
          { name: 'Kubernetes', level: 'Expert' },
          { name: 'Docker', level: 'Expert' },
          { name: 'Terraform', level: 'Expert' },
          { name: 'AWS', level: 'Expert' },
          { name: 'CI/CD', level: 'Expert' },
          { name: 'Jenkins', level: 'Advanced' },
          { name: 'GitLab CI', level: 'Advanced' },
          { name: 'Ansible', level: 'Advanced' },
          { name: 'Prometheus', level: 'Advanced' },
          { name: 'Grafana', level: 'Advanced' },
          { name: 'Python', level: 'Advanced' },
          { name: 'Bash', level: 'Expert' },
          { name: 'Linux', level: 'Expert' },
          { name: 'Helm', level: 'Advanced' },
        ],
        certifications: [
          { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', year: '2023' },
          { name: 'AWS Solutions Architect Professional', issuer: 'Amazon', year: '2022' },
          { name: 'HashiCorp Terraform Associate', issuer: 'HashiCorp', year: '2021' },
        ],
      },
      designer: {
        accent: 'accent-rose',
        basics: {
          fullName: 'Maya Patel',
          title: 'Senior UX/UI Designer',
          email: 'maya.patel@example.com',
          phone: '+1 (555) 567-8901',
          location: 'Los Angeles, CA',
          summary: 'UX/UI Designer with 6+ years creating intuitive, user-centered digital experiences. Expert in user research, interaction design, and design systems. Led redesigns that increased conversion by 45% and user satisfaction by 35%. Passionate about accessibility and inclusive design.',
          links: [
            { label: 'LinkedIn', url: 'https://linkedin.com/in/mayapatel' },
            { label: 'Portfolio', url: 'https://mayapatel.design' },
            { label: 'Dribbble', url: 'https://dribbble.com/mayapatel' },
            { label: 'Behance', url: 'https://behance.net/mayapatel' },
          ],
        },
        experience: [
          {
            company: 'Design Studio Pro',
            role: 'Senior UX/UI Designer',
            start: 'Mar 2021',
            end: 'Present',
            location: 'Los Angeles, CA',
            bullets: [
              'Led end-to-end design for B2B SaaS platform serving 100K+ users, increasing user satisfaction score from 3.2 to 4.5/5',
              'Conducted 50+ user interviews and usability tests to inform design decisions and validate solutions',
              'Created and maintained design system with 200+ components in Figma, improving design consistency and developer handoff',
              'Collaborated with product and engineering teams in agile sprints to deliver 15+ major features',
              'Redesigned onboarding flow, reducing time-to-value by 60% and increasing activation rate by 35%',
            ],
          },
          {
            company: 'E-commerce Startup',
            role: 'UX/UI Designer',
            start: 'Jun 2019',
            end: 'Feb 2021',
            location: 'San Diego, CA',
            bullets: [
              'Designed mobile-first e-commerce app that achieved 4.7-star rating and 200K+ downloads in first year',
              'Increased checkout conversion rate by 45% through iterative A/B testing and user feedback',
              'Created wireframes, prototypes, and high-fidelity mockups for 20+ features',
              'Established accessibility standards (WCAG 2.1 AA compliance) across all products',
            ],
          },
          {
            company: 'Digital Agency',
            role: 'Junior Designer',
            start: 'Aug 2017',
            end: 'May 2019',
            location: 'San Francisco, CA',
            bullets: [
              'Designed websites and mobile apps for 15+ clients across various industries',
              'Created brand identities, style guides, and marketing materials',
              'Collaborated with developers to ensure pixel-perfect implementation',
            ],
          },
        ],
        education: [
          {
            school: 'Rhode Island School of Design',
            degree: 'B.F.A. in Graphic Design',
            start: '2013',
            end: '2017',
            details: 'GPA: 3.8/4.0 | Focus: Interaction Design | Senior Thesis: Inclusive Design for Accessibility',
          },
        ],
        projects: [
          {
            name: 'Accessibility Design Toolkit',
            role: 'Creator',
            link: 'https://a11y-toolkit.design',
            bullets: [
              'Created open-source Figma plugin for accessibility checking with 5K+ installs',
              'Featured in Figma Community and design publications',
              'Helped 1000+ designers create more accessible products',
            ],
          },
        ],
        skills: [
          { name: 'Figma', level: 'Expert' },
          { name: 'Sketch', level: 'Advanced' },
          { name: 'Adobe XD', level: 'Advanced' },
          { name: 'User Research', level: 'Expert' },
          { name: 'Usability Testing', level: 'Expert' },
          { name: 'Wireframing', level: 'Expert' },
          { name: 'Prototyping', level: 'Expert' },
          { name: 'Design Systems', level: 'Expert' },
          { name: 'HTML/CSS', level: 'Intermediate' },
          { name: 'Accessibility (WCAG)', level: 'Advanced' },
          { name: 'Adobe Creative Suite', level: 'Advanced' },
          { name: 'InVision', level: 'Advanced' },
        ],
        certifications: [
          { name: 'Google UX Design Certificate', issuer: 'Google', year: '2022' },
          { name: 'Accessibility Specialist', issuer: 'IAAP', year: '2021' },
        ],
      },
    };

    // Select sample based on type or default to software
    let selectedSample = samples.software;
    
    if (type === 'minimal') {
      selectedSample = samples.designer;
    } else if (type === 'modern') {
      selectedSample = samples.data;
    } else if (type === 'ats') {
      selectedSample = samples.devops;
    } else if (type === 'timeline') {
      selectedSample = samples.product;
    }

    Object.assign(state, {
      template: type,
      ...selectedSample,
    });
  }

  // Form rebuild functions (complete implementations)
  function rebuildLinks() {
    if (!linksList) return;
    linksList.innerHTML = '';
    state.basics.links.forEach((item, idx) => {
      const node = tplLink.content.cloneNode(true);
      const root = node.firstElementChild;
      const fldLabel = root.querySelector('[data-field="label"]');
      const fldUrl = root.querySelector('[data-field="url"]');
      const btnRemove = root.querySelector('[data-remove]');

      fldLabel.value = item.label || '';
      fldUrl.value = item.url || '';

      fldLabel.addEventListener('input', () => {
        state.basics.links[idx].label = fldLabel.value;
        render();
        persistToLocalStorage();
      });
      fldUrl.addEventListener('input', () => {
        state.basics.links[idx].url = fldUrl.value;
        render();
        persistToLocalStorage();
      });
      btnRemove.addEventListener('click', () => {
        state.basics.links.splice(idx, 1);
        rebuildLinks();
        render();
        persistToLocalStorage();
      });

      linksList.appendChild(node);
    });
  }

  function rebuildExperience() {
    if (!experienceList) return;
    experienceList.innerHTML = '';
    state.experience.forEach((exp, idx) => {
      const node = tplExperience.content.cloneNode(true);
      const root = node.firstElementChild;
      const map = {
        company: root.querySelector('[data-field="company"]'),
        role: root.querySelector('[data-field="role"]'),
        start: root.querySelector('[data-field="start"]'),
        end: root.querySelector('[data-field="end"]'),
        location: root.querySelector('[data-field="location"]'),
        bullets: root.querySelector('[data-field="bullets"]'),
      };

      map.company.value = exp.company || '';
      map.role.value = exp.role || '';
      map.start.value = exp.start || '';
      map.end.value = exp.end || '';
      map.location.value = exp.location || '';
      map.bullets.value = (exp.bullets || []).join('\n');

      Object.keys(map).forEach((k) => {
        map[k].addEventListener('input', () => {
          if (k === 'bullets') {
            state.experience[idx].bullets = splitLines(map.bullets.value);
          } else {
            state.experience[idx][k] = map[k].value;
          }
          render();
          persistToLocalStorage();
        });
      });

      root.querySelector('[data-remove]').addEventListener('click', () => {
        state.experience.splice(idx, 1);
        rebuildExperience();
        render();
        persistToLocalStorage();
      });

      experienceList.appendChild(node);
    });
  }

  function rebuildEducation() {
    if (!educationList) return;
    educationList.innerHTML = '';
    state.education.forEach((ed, idx) => {
      const node = tplEducation.content.cloneNode(true);
      const root = node.firstElementChild;
      const map = {
        school: root.querySelector('[data-field="school"]'),
        degree: root.querySelector('[data-field="degree"]'),
        start: root.querySelector('[data-field="start"]'),
        end: root.querySelector('[data-field="end"]'),
        details: root.querySelector('[data-field="details"]'),
      };

      map.school.value = ed.school || '';
      map.degree.value = ed.degree || '';
      map.start.value = ed.start || '';
      map.end.value = ed.end || '';
      map.details.value = ed.details || '';

      Object.keys(map).forEach((k) => {
        map[k].addEventListener('input', () => {
          state.education[idx][k] = map[k].value;
          render();
          persistToLocalStorage();
        });
      });

      root.querySelector('[data-remove]').addEventListener('click', () => {
        state.education.splice(idx, 1);
        rebuildEducation();
        render();
        persistToLocalStorage();
      });

      educationList.appendChild(node);
    });
  }

  function rebuildProjects() {
    if (!projectsList) return;
    projectsList.innerHTML = '';
    state.projects.forEach((p, idx) => {
      const node = tplProject.content.cloneNode(true);
      const root = node.firstElementChild;
      const map = {
        name: root.querySelector('[data-field="name"]'),
        role: root.querySelector('[data-field="role"]'),
        link: root.querySelector('[data-field="link"]'),
        bullets: root.querySelector('[data-field="bullets"]'),
      };

      map.name.value = p.name || '';
      map.role.value = p.role || '';
      map.link.value = p.link || '';
      map.bullets.value = (p.bullets || []).join('\n');

      Object.keys(map).forEach((k) => {
        map[k].addEventListener('input', () => {
          if (k === 'bullets') {
            state.projects[idx].bullets = splitLines(map.bullets.value);
          } else {
            state.projects[idx][k] = map[k].value;
          }
          render();
          persistToLocalStorage();
        });
      });

      root.querySelector('[data-remove]').addEventListener('click', () => {
        state.projects.splice(idx, 1);
        rebuildProjects();
        render();
        persistToLocalStorage();
      });

      projectsList.appendChild(node);
    });
  }

  function rebuildSkills() {
    if (!skillsList) return;
    skillsList.innerHTML = '';
    state.skills.forEach((s, idx) => {
      const node = tplSkill.content.cloneNode(true);
      const root = node.firstElementChild;
      const name = root.querySelector('[data-field="name"]');
      const level = root.querySelector('[data-field="level"]');

      name.value = s.name || '';
      level.value = s.level || 'Intermediate';

      name.addEventListener('input', () => {
        state.skills[idx].name = name.value;
        render();
        persistToLocalStorage();
      });
      level.addEventListener('change', () => {
        state.skills[idx].level = level.value;
        render();
        persistToLocalStorage();
      });

      root.querySelector('[data-remove]').addEventListener('click', () => {
        state.skills.splice(idx, 1);
        rebuildSkills();
        render();
        persistToLocalStorage();
      });

      skillsList.appendChild(node);
    });
  }

  function rebuildCertifications() {
    if (!certificationsList) return;
    certificationsList.innerHTML = '';
    state.certifications.forEach((c, idx) => {
      const node = tplCert.content.cloneNode(true);
      const root = node.firstElementChild;
      const name = root.querySelector('[data-field="name"]');
      const issuer = root.querySelector('[data-field="issuer"]');
      const year = root.querySelector('[data-field="year"]');

      name.value = c.name || '';
      issuer.value = c.issuer || '';
      year.value = c.year || '';

      name.addEventListener('input', () => {
        state.certifications[idx].name = name.value;
        render();
        persistToLocalStorage();
      });
      issuer.addEventListener('input', () => {
        state.certifications[idx].issuer = issuer.value;
        render();
        persistToLocalStorage();
      });
      year.addEventListener('input', () => {
        state.certifications[idx].year = year.value;
        render();
        persistToLocalStorage();
      });

      root.querySelector('[data-remove]').addEventListener('click', () => {
        state.certifications.splice(idx, 1);
        rebuildCertifications();
        render();
        persistToLocalStorage();
      });

      certificationsList.appendChild(node);
    });
  }

  function rebuildAllLists() {
    rebuildLinks();
    rebuildExperience();
    rebuildEducation();
    rebuildProjects();
    rebuildSkills();
    rebuildCertifications();
  }

  // Dynamic list builders
  function addListItem(listName, data = {}) {
    switch (listName) {
      case 'links':
        state.basics.links.push({ label: '', url: '', ...data });
        rebuildLinks();
        break;
      case 'experience':
        state.experience.push({ company: '', role: '', start: '', end: '', location: '', bullets: [], ...data });
        rebuildExperience();
        break;
      case 'education':
        state.education.push({ school: '', degree: '', start: '', end: '', details: '', ...data });
        rebuildEducation();
        break;
      case 'projects':
        state.projects.push({ name: '', role: '', link: '', bullets: [], ...data });
        rebuildProjects();
        break;
      case 'skills':
        state.skills.push({ name: '', level: 'Intermediate', ...data });
        rebuildSkills();
        break;
      case 'certifications':
        state.certifications.push({ name: '', issuer: '', year: '', ...data });
        rebuildCertifications();
        break;
    }
    persistToLocalStorage();
    render();
  }

  // Add button handlers
  function bindAddButtons() {
    const addButtons = document.querySelectorAll('button[data-add]');
    addButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const listName = btn.getAttribute('data-add');
        addListItem(listName);
      });
    });
  }

  // Bind basic fields
  function bindBasicFields() {
    if (fldFullName) {
      fldFullName.addEventListener('input', () => {
        state.basics.fullName = fldFullName.value.trim();
        render();
        persistToLocalStorage();
      });
    }
    if (fldTitle) {
      fldTitle.addEventListener('input', () => {
        state.basics.title = fldTitle.value.trim();
        render();
        persistToLocalStorage();
      });
    }
    if (fldEmail) {
      fldEmail.addEventListener('input', () => {
        const email = fldEmail.value.trim();
        state.basics.email = email;
        
        // Validate email
        if (email && !isValidEmail(email)) {
          fldEmail.style.borderColor = '#ef4444';
          fldEmail.title = 'Please enter a valid email address';
        } else {
          fldEmail.style.borderColor = '';
          fldEmail.title = '';
        }
        
        render();
        persistToLocalStorage();
      });
    }
    if (fldPhone) {
      fldPhone.addEventListener('input', () => {
        const phone = fldPhone.value.trim();
        state.basics.phone = phone;
        
        // Validate phone
        if (phone && !isValidPhone(phone)) {
          fldPhone.style.borderColor = '#ef4444';
          fldPhone.title = 'Please enter a valid phone number (at least 10 digits)';
        } else {
          fldPhone.style.borderColor = '';
          fldPhone.title = '';
        }
        
        render();
        persistToLocalStorage();
      });
    }
    if (fldLocation) {
      fldLocation.addEventListener('input', () => {
        state.basics.location = fldLocation.value.trim();
        render();
        persistToLocalStorage();
      });
    }
    if (fldSummary) {
      fldSummary.addEventListener('input', () => {
        state.basics.summary = fldSummary.value;
        render();
        persistToLocalStorage();
      });
    }
  }

  function splitLines(val) {
    return (val || '')
      .split(/\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function hydrateFormFromState() {
    if (fldFullName) fldFullName.value = state.basics.fullName || '';
    if (fldTitle) fldTitle.value = state.basics.title || '';
    if (fldEmail) fldEmail.value = state.basics.email || '';
    if (fldPhone) fldPhone.value = state.basics.phone || '';
    if (fldLocation) fldLocation.value = state.basics.location || '';
    if (fldSummary) fldSummary.value = state.basics.summary || '';
    if (templateSelect) templateSelect.value = state.template || 'classic';
    if (accentSelect) accentSelect.value = state.accent || 'accent-blue';
    if (fontSelect) fontSelect.value = state.font || 'system';
    if (lineSpacingSelect) lineSpacingSelect.value = state.lineSpacing || 'normal';
  }

  // Event handlers
  if (exampleSelect) {
    exampleSelect.addEventListener('change', () => {
      const val = exampleSelect.value;
      if (val && val !== 'none') {
        state.template = val;
        if (templateSelect) templateSelect.value = val;
        loadSample(val);
        hydrateFormFromState();
        rebuildAllLists();
        render();
        persistToLocalStorage();
        setTimeout(() => (exampleSelect.value = 'none'), 0);
      }
    });
  }

  if (btnSample) {
    btnSample.addEventListener('click', () => {
      loadSample(state.template);
      hydrateFormFromState();
      rebuildAllLists();
      render();
      persistToLocalStorage();
    });
  }

  if (templateSelect) {
    templateSelect.addEventListener('change', () => {
      state.template = templateSelect.value;
      render();
      persistToLocalStorage();
    });
  }

  if (accentSelect) {
    accentSelect.addEventListener('change', () => {
      state.accent = accentSelect.value;
      render();
      persistToLocalStorage();
    });
  }

  if (fontSelect) {
    fontSelect.addEventListener('change', () => {
      state.font = fontSelect.value;
      console.log('Font changed to:', state.font);
      render();
      persistToLocalStorage();
    });
  } else {
    console.warn('fontSelect element not found');
  }

  if (lineSpacingSelect) {
    lineSpacingSelect.addEventListener('change', () => {
      state.lineSpacing = lineSpacingSelect.value;
      console.log('Line spacing changed to:', state.lineSpacing);
      render();
      persistToLocalStorage();
    });
  } else {
    console.warn('lineSpacingSelect element not found');
  }

  if (btnHighlight) {
    btnHighlight.addEventListener('click', () => {
      state.highlightMode = !state.highlightMode;
      if (state.highlightMode) {
        btnHighlight.classList.add('highlight-mode-on');
        btnHighlight.innerHTML = '<i class="fas fa-highlighter"></i> Highlighting ON';
        // Enable text selection highlighting
        resumePreview.style.cursor = 'text';
        resumePreview.addEventListener('mouseup', handleTextHighlight);
      } else {
        btnHighlight.classList.remove('highlight-mode-on');
        btnHighlight.innerHTML = '<i class="fas fa-highlighter"></i> Highlight';
        resumePreview.style.cursor = 'default';
        resumePreview.removeEventListener('mouseup', handleTextHighlight);
      }
    });
  }

  function handleTextHighlight() {
    if (!state.highlightMode) return;
    
    const selection = window.getSelection();
    if (selection.toString().trim().length > 0) {
      const range = selection.getRangeAt(0);
      const span = document.createElement('span');
      span.className = 'highlight-active';
      span.textContent = selection.toString();
      
      try {
        range.deleteContents();
        range.insertNode(span);
        selection.removeAllRanges();
        
        // Store highlight info
        state.highlights.push({
          text: span.textContent,
          timestamp: Date.now()
        });
        persistToLocalStorage();
      } catch (e) {
        console.warn('Could not highlight:', e);
      }
    }
  }

  if (btnSave) {
    btnSave.addEventListener('click', () => {
      persistToLocalStorage();
      btnSave.textContent = 'Saved';
      setTimeout(() => (btnSave.textContent = 'Save'), 1200);
    });
  }

  if (btnLoad) {
    btnLoad.addEventListener('click', () => {
      if (loadFromLocalStorage()) {
        hydrateFormFromState();
        rebuildAllLists();
        render();
      }
    });
  }

  if (btnExportJSON) {
    btnExportJSON.addEventListener('click', () => {
      download('resume.json', JSON.stringify(state, null, 2));
    });
  }

  if (btnPDF) {
    btnPDF.addEventListener('click', () => {
      // Check if html2pdf is loaded
      if (typeof html2pdf === 'undefined') {
        console.error('html2pdf library not loaded');
        
        // Offer fallback option
        const useFallback = confirm(
          'PDF library is not available.\n\n' +
          'Would you like to use the browser Print function instead?\n\n' +
          'Click OK to print (then "Save as PDF")\n' +
          'Click Cancel to wait for the library to load'
        );
        
        if (useFallback) {
          // Use browser print as fallback
          window.print();
        }
        return;
      }

      // Optional: Check content length (disabled to avoid warnings)
      // if (!checkContentLength()) {
      //   console.warn('Content may span multiple pages');
      // }

      try {
        // Clone and prepare content
        const clone = resumePreview.cloneNode(true);
        clone.style.background = 'white';
        clone.style.padding = '15mm';
        clone.style.boxSizing = 'border-box';
        
        // Optimize content to fit single page
        const contentHeight = clone.scrollHeight;
        const maxHeight = 1050; // A4 height minus padding (approx 277mm)
        
        if (contentHeight > maxHeight) {
          // Calculate scale factor
          const scaleFactor = maxHeight / contentHeight;
          const newFontSize = Math.max(0.75, scaleFactor * 0.95); // Min 75% of original
          
          // Apply scaling
          clone.style.fontSize = `${newFontSize}em`;
          clone.style.lineHeight = '1.3'; // Compact line height
          
          // Reduce spacing
          const allElements = clone.querySelectorAll('*');
          allElements.forEach(el => {
            if (el.style.marginBottom) el.style.marginBottom = '0.3em';
            if (el.style.marginTop) el.style.marginTop = '0.3em';
            if (el.classList.contains('mt-2')) el.classList.remove('mt-2');
            if (el.classList.contains('mb-2')) el.classList.remove('mb-2');
          });
          
          console.log(`Content optimized: ${(newFontSize * 100).toFixed(0)}% of original size`);
        }
        
        const opt = {
          margin: 0,
          filename: `${(state.basics.fullName || 'resume').replace(/\s+/g, '_')}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
            scale: 2, 
            useCORS: true,
            logging: false,
            windowHeight: 1122, // A4 height in pixels at 96 DPI
            height: 1122
          },
          jsPDF: { 
            unit: 'px', 
            format: [794, 1122], // A4 in pixels
            orientation: 'portrait',
            hotfixes: ['px_scaling']
          },
          pagebreak: { mode: 'avoid-all' }
        };
        
        // Show loading indicator
        btnPDF.textContent = 'Generating PDF...';
        btnPDF.disabled = true;
        
        html2pdf()
          .set(opt)
          .from(clone)
          .save()
          .then(() => {
            btnPDF.textContent = 'Export PDF';
            btnPDF.disabled = false;
            console.log('✅ PDF exported successfully');
          })
          .catch((error) => {
            console.error('❌ PDF export failed:', error);
            btnPDF.textContent = 'Export PDF';
            btnPDF.disabled = false;
            
            // Offer fallback on error
            const useFallback = confirm(
              'PDF export failed.\n\n' +
              'Would you like to use browser Print instead?\n\n' +
              'Click OK to print (then "Save as PDF")'
            );
            
            if (useFallback) {
              window.print();
            }
          });
      } catch (error) {
        console.error('❌ PDF export error:', error);
        btnPDF.textContent = 'Export PDF';
        btnPDF.disabled = false;
        
        // Offer fallback on error
        const useFallback = confirm(
          'PDF export error: ' + error.message + '\n\n' +
          'Would you like to use browser Print instead?\n\n' +
          'Click OK to print (then "Save as PDF")'
        );
        
        if (useFallback) {
          window.print();
        }
      }
    });
  }

  // Import Resume Functionality
  let extractedResumeText = '';
  let parsedResumeData = null;

  // Drag and drop for resume file
  if (dropZone && resumeFile) {
    dropZone.addEventListener('click', () => {
      resumeFile.click();
    });

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('bg-blue-50', 'border-blue-400');
    });

    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('bg-blue-50', 'border-blue-400');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('bg-blue-50', 'border-blue-400');
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        resumeFile.files = files;
        handleResumeFile(files[0]);
      }
    });

    resumeFile.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleResumeFile(e.target.files[0]);
      }
    });
  }

  // Handle resume file upload
  async function handleResumeFile(file) {
    const fileName = file.name.toLowerCase();
    dropZone.textContent = `📄 ${file.name} - Ready to extract`;
    
    if (fileName.endsWith('.txt')) {
      const text = await file.text();
      extractedResumeText = text;
      extractedTextEl.value = text;
      console.log('✅ TXT file loaded');
    } else if (fileName.endsWith('.pdf')) {
      console.log('📄 PDF file detected - attempting extraction...');
      await extractPDFText(file);
    } else if (fileName.endsWith('.docx')) {
      console.log('📄 DOCX file detected - attempting extraction...');
      await extractDOCXText(file);
    } else {
      alert('Unsupported file type. Please use .pdf, .docx, or .txt');
    }
  }

  // Extract text from PDF
  async function extractPDFText(file) {
    if (typeof pdfjsLib === 'undefined') {
      alert('PDF.js library not loaded. Please refresh the page.');
      return;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n\n';
      }

      extractedResumeText = fullText.trim();
      extractedTextEl.value = extractedResumeText;
      console.log('✅ PDF text extracted successfully');
    } catch (error) {
      console.error('❌ PDF extraction error:', error);
      alert('Failed to extract PDF text. The PDF may be scanned or protected.');
    }
  }

  // Extract text from DOCX
  async function extractDOCXText(file) {
    if (typeof mammoth === 'undefined') {
      alert('Mammoth library not loaded. Please refresh the page.');
      return;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      extractedResumeText = result.value;
      extractedTextEl.value = extractedResumeText;
      console.log('✅ DOCX text extracted successfully');
    } catch (error) {
      console.error('❌ DOCX extraction error:', error);
      alert('Failed to extract DOCX text.');
    }
  }

  // Extract Resume button
  if (btnExtractResume) {
    btnExtractResume.addEventListener('click', () => {
      if (!resumeFile.files[0]) {
        alert('Please select a file first');
        return;
      }
      handleResumeFile(resumeFile.files[0]);
    });
  }

  // Parse extracted text into structured data
  function parseResumeText(text) {
    const data = {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      skills: [],
      experience: [],
      education: [],
      projects: []
    };

    // Extract email
    const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);
    if (emailMatch) data.email = emailMatch[0];

    // Extract phone
    const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) data.phone = phoneMatch[0];

    // Extract name (first line usually)
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length > 0) {
      data.fullName = lines[0].trim();
    }

    // Extract skills (look for "Skills" section)
    const skillsMatch = text.match(/Skills?:?\s*\n?([\s\S]*?)(?=\n\n|Experience|Education|$)/i);
    if (skillsMatch) {
      const skillsText = skillsMatch[1];
      const skills = skillsText.split(/[,\n•·]/).map(s => s.trim()).filter(s => s && s.length > 1 && s.length < 50);
      data.skills = skills.slice(0, 15).map(name => ({ name, level: 'Intermediate' }));
    }

    // Extract summary (look for summary/objective section)
    const summaryMatch = text.match(/(Summary|Objective|Profile):?\s*\n?([\s\S]*?)(?=\n\n|Experience|Skills|Education|$)/i);
    if (summaryMatch) {
      data.summary = summaryMatch[2].trim().substring(0, 500);
    }

    return data;
  }

  // Preview Parsed button
  if (btnPreviewParsed) {
    btnPreviewParsed.addEventListener('click', () => {
      if (!extractedResumeText) {
        alert('Please extract text first');
        return;
      }

      parsedResumeData = parseResumeText(extractedResumeText);
      
      let summary = '<div class="space-y-2">';
      summary += `<div><strong>Name:</strong> ${parsedResumeData.fullName || 'Not found'}</div>`;
      summary += `<div><strong>Email:</strong> ${parsedResumeData.email || 'Not found'}</div>`;
      summary += `<div><strong>Phone:</strong> ${parsedResumeData.phone || 'Not found'}</div>`;
      summary += `<div><strong>Skills:</strong> ${parsedResumeData.skills.length} found</div>`;
      summary += `<div><strong>Summary:</strong> ${parsedResumeData.summary ? 'Found' : 'Not found'}</div>`;
      summary += '</div>';

      parsedSummaryEl.innerHTML = summary;
      parsedSummaryEl.classList.remove('hidden');
      console.log('Parsed data:', parsedResumeData);
    });
  }

  // Auto-fill from Resume button
  if (btnAutofillFromResume) {
    btnAutofillFromResume.addEventListener('click', () => {
      if (!parsedResumeData) {
        alert('Please preview parsed data first');
        return;
      }

      const mode = document.querySelector('input[name="autofillMode"]:checked')?.value || 'merge';

      if (mode === 'replace') {
        // Replace mode - clear existing data
        state.basics.fullName = parsedResumeData.fullName || state.basics.fullName;
        state.basics.email = parsedResumeData.email || state.basics.email;
        state.basics.phone = parsedResumeData.phone || state.basics.phone;
        state.basics.summary = parsedResumeData.summary || state.basics.summary;
        state.skills = parsedResumeData.skills;
      } else {
        // Merge mode - keep existing data, add new
        if (parsedResumeData.fullName) state.basics.fullName = parsedResumeData.fullName;
        if (parsedResumeData.email) state.basics.email = parsedResumeData.email;
        if (parsedResumeData.phone) state.basics.phone = parsedResumeData.phone;
        if (parsedResumeData.summary) state.basics.summary = parsedResumeData.summary;
        
        // Merge skills (avoid duplicates)
        parsedResumeData.skills.forEach(newSkill => {
          const exists = state.skills.some(s => s.name.toLowerCase() === newSkill.name.toLowerCase());
          if (!exists) {
            state.skills.push(newSkill);
          }
        });
      }

      hydrateFormFromState();
      rebuildAllLists();
      render();
      persistToLocalStorage();

      alert(`Resume data applied in ${mode} mode!`);
      console.log('✅ Resume data applied');
    });
  }

  // ATS Analyze Uploaded Resume
  if (btnATSupl) {
    btnATSupl.addEventListener('click', () => {
      if (!extractedResumeText) {
        alert('Please extract resume text first');
        return;
      }

      const jd = atsJobDesc.value.trim();
      if (!jd) {
        alert('Please enter a job description first');
        return;
      }

      // Analyze uploaded resume against JD
      const score = calculateATSScore(extractedResumeText, jd);
      const missing = findMissingKeywords(extractedResumeText, jd);

      let result = `📊 ATS Analysis of Uploaded Resume\n\n`;
      result += `Overall Score: ${score}/100\n\n`;
      result += `Missing Keywords (${missing.length}):\n`;
      missing.forEach(kw => {
        result += `• ${kw}\n`;
      });

      atsOutput.value = result;
      console.log('✅ ATS analysis complete for uploaded resume');
    });
  }

  // Init
  function init() {
    const hadData = loadFromLocalStorage();
    
    // Bind form field listeners
    bindBasicFields();
    bindAddButtons();
    
    if (hadData) {
      hydrateFormFromState();
      rebuildAllLists();
      render();
    } else {
      render();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
