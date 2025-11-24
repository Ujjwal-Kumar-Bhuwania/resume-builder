// Pro Resume Builder - App Script
// Handles state, dynamic form lists, live preview, templates, JSON import/export, and PDF export

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const state = {
    template: 'classic',
    accent: 'accent-blue',
    basics: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      links: [], // {label, url}
    },
    experience: [], // {company, role, start, end, location, bullets[]}
    education: [], // {school, degree, start, end, details}
    projects: [], // {name, role, link, bullets[]}
    skills: [], // {name, level}
    certifications: [], // {name, issuer, year}
  };

  // Elements
  const resumePreview = $('#resumePreview');
  const templateSelect = $('#templateSelect');
  const accentSelect = $('#accentSelect');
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

  // Helpers
  function persistToLocalStorage() {
    try {
      localStorage.setItem('pro-resume-builder', JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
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
    items.sort((a,b)=> (a.when||'').localeCompare(b.when||''));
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

  // Import helpers
  async function extractResumeText(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (ext === 'pdf') return await extractTextFromPDF(file);
    if (ext === 'docx') return await extractTextFromDOCX(file);
    // fallback for .txt or unknown
    return await file.text();
  }

  async function extractTextFromPDF(file) {
    if (!window.pdfjsLib) return await file.text();
    const buf = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((it) => ('str' in it ? it.str : '')).filter(Boolean);
      text += strings.join(' ') + '\n';
    }
    return text;
  }

  async function extractTextFromDOCX(file) {
    if (!window.mammoth) return await file.text();
    const buf = await file.arrayBuffer();
    const result = await window.mammoth.extractRawText({ arrayBuffer: buf });
    return result.value || '';
  }

  function parseResumeTextToState(text, opts = {}) {
    // Very simple heuristics: split into lines and sections by common headings
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const norm = (s) => s.toLowerCase();
    const idxOf = (name) => lines.findIndex((l) => norm(l).startsWith(name));
    const sectionAliases = {
      experience: ['experience', 'work experience', 'professional experience'],
      education: ['education', 'degrees'],
      projects: ['projects', 'personal projects'],
      skills: ['skills', 'technical skills'],
      certifications: ['certifications', 'awards'],
      summary: ['summary', 'profile', 'objective'],
    };
    const sectionLines = (key) => {
      const names = sectionAliases[key] || [key];
      const start = names.map((n) => idxOf(n)).find((i) => i >= 0);
      if (start === undefined || start < 0) return [];
      // find next header
      const headerIdxs = Object.values(sectionAliases)
        .flat()
        .map((n) => idxOf(n))
        .filter((i) => i > start)
        .sort((a, b) => a - b);
      const end = headerIdxs.length ? headerIdxs[0] : lines.length;
      return lines.slice(start + 1, end);
    };

    const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const phoneMatch = text.match(/(\+?\d[\d\s().\-]{7,}\d)/);
    const urlRegex = /https?:\/\/\S+/gi;
    const urls = (text.match(urlRegex) || []).slice(0, 6);

    const basics = {
      fullName: inferName(lines) || state.basics.fullName,
      title: inferTitle(lines) || state.basics.title,
      email: emailMatch ? emailMatch[0] : state.basics.email,
      phone: phoneMatch ? phoneMatch[0] : state.basics.phone,
      location: inferLocation(lines) || state.basics.location,
      summary: '',
      links: urls.map((u) => ({ label: inferLinkLabel(u), url: u })),
    };

    let skills = sectionLines('skills').join(' ')
      .split(/[,•\u2022;]|\s{2,}/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length < 40)
      .slice(0, 100)
      .map((name) => ({ name, level: '' }));
    skills = normalizeSkillList(skills);
    const experience = parseExperienceBlocks(sectionLines('experience'));
    const education = parseEducationBlocks(sectionLines('education'));
    const projects = parseProjectBlocks(sectionLines('projects'));
    const certifications = sectionLines('certifications').map((l) => ({ name: l.replace(/^[•\-\u2022]\s*/, ''), issuer: '', year: '' }));

    const parsed = {
      template: state.template,
      accent: state.accent,
      basics,
      skills,
      experience,
      education,
      projects,
      certifications,
    };

    if (opts.withConfidence) {
      parsed.__confidence = computeConfidence(parsed);
    }
    return parsed;
  }

  function parseExperienceBlocks(lines) {
    return (Array.isArray(lines) ? lines : []).map((block) => {
      const lines = ('' + block).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const first = lines[0] || '';
      const roleCompany = first.split(/[•@\-–—|]{1,}/); // split on bullets/dash/at/pipe
      const role = (roleCompany[0] || '').trim();
      const company = (roleCompany[1] || '').trim();
      const dateLine = lines.find((l) => /(\d{4}|present|current)/i.test(l)) || '';
      const [start, end] = (dateLine.match(/([A-Za-z]{3,}\s+\d{4}|\d{4}|present|current)/gi) || []);
      const location = inferLocation(lines) || '';
      const bullets = lines.slice(1)
        .filter((l) => /^[•\-\u2022]/.test(l) || l.length < 140)
        .map((l) => l.replace(/^[•\-\u2022]\s*/, '').trim())
        .slice(0, 8);
      return { company, role, start: start || '', end: end || '', location, bullets };
    });

  function parseEducationBlocks(lines) {
    return (Array.isArray(lines) ? lines : []).map((block) => {
      const lines = ('' + block).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const first = lines[0] || '';
      const degreeSchool = first.split(/[•\-–—]{1,}/);
      const degree = (degreeSchool[0] || '').trim();
      const school = (degreeSchool[1] || '').trim();
      const dateLine = lines.find((l) => /(\d{4})/.test(l)) || '';
      const [start, end] = (dateLine.match(/\d{4}/g) || []);
      const details = lines.slice(1).join(' ').slice(0, 300);
      return { school, degree, start: start || '', end: end || '', details };
    });
  }

  function parseProjectBlocks(lines) {
    return (Array.isArray(lines) ? lines : []).map((block) => {
      const lines = ('' + block).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const first = lines[0] || '';
      const nameRole = first.split(/[•@\-–—|]{1,}/); // split on bullets/dash/at/pipe
      const name = (nameRole[0] || '').trim();
      const role = (nameRole[1] || '').trim();
      const link = lines.find((l) => l.startsWith('http')) || '';
      const bullets = lines.slice(1)
        .filter((l) => /^[•\-\u2022]/.test(l) || l.length < 140)
        .map((l) => l.replace(/^[•\-\u2022]\s*/, '').trim())
        .slice(0, 8);
      return { name, role, link, bullets };
    });
  }

  // remove old nearest (replaced by inline sectionLines in parser)

  function inferName(lines) {
    const nameLine = lines.find((l) => l.match(/^[A-Za-z ]+$/) && l.split(' ').length > 1);
    return nameLine || '';
  }

  function inferTitle(lines) {
    const titleLine = lines.find((l) => l.match(/^[A-Za-z ]+$/) && l.split(' ').length > 2);
    return titleLine || '';
  }

  function inferLocation(lines) {
    const locationLine = lines.find((l) => l.match(/^[A-Za-z ]+, [A-Za-z ]+$/) && l.split(' ').length > 2);
    return locationLine || '';
  }

  function inferLinkLabel(url) {
    try {
      const hostname = new URL(url).hostname;
      return hostname.replace(/^www\./, '');
    } catch {
      return 'Link';
    }
  }

  function normalizeSkillList(skills) {
    const synonyms = new Map([
      ['js', 'JavaScript'], ['javascript', 'JavaScript'], ['ts', 'TypeScript'],
      ['node', 'Node.js'], ['nodejs', 'Node.js'], ['reactjs', 'React'],
      ['aws', 'AWS'], ['gcp', 'GCP'], ['azure', 'Azure'], ['postgres', 'PostgreSQL'],
      ['mysql', 'MySQL'], ['mongodb', 'MongoDB'], ['k8s', 'Kubernetes'], ['kubernetes', 'Kubernetes'],
      ['docker', 'Docker'], ['html', 'HTML'], ['css', 'CSS'], ['ci/cd', 'CI/CD']
    ]);
    const seen = new Set();
    const out = [];
    for (const s of skills) {
      const key = (s.name || '').toLowerCase();
      const canon = synonyms.get(key) || s.name;
      if (!canon) continue;
      const low = canon.toLowerCase();
      if (seen.has(low)) continue;
      seen.add(low);
      out.push({ name: canon, level: s.level || '' });
    }
    return out;
  }

  // ---------- ATS Helpers (restored) ----------
  function normalizeText(t) {
    return (t || '')
      .toLowerCase()
      .replace(/[^a-z0-9+.#\-\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeWord(w) {
    return normalizeText(w).replace(/\s+/g, '');
  }

  const STOPWORDS = new Set('a,an,the,and,or,for,to,of,in,on,at,with,by,from,as,is,are,was,were,be,being,been,that,this,these,those,over,under,into,onto,via,using,use,used,using,will,can,should,may,must,have,has,had,more,less,than,per,per,about,across,within,between,across,not,without,including,include'.split(','));

  function extractKeywords(text) {
    const tokens = text.split(/\s+/).map((t) => t.trim()).filter(Boolean);
    const outSet = new Set();
    for (const t of tokens) {
      if (t.length < 2) continue;
      if (STOPWORDS.has(t)) continue;
      outSet.add(t);
    }
    return Array.from(outSet);
  }

  function resumeToText(st) {
    const parts = [];
    const b = st.basics || {};
    parts.push(b.fullName, b.title, b.email, b.phone, b.location, b.summary);
    (b.links || []).forEach((l) => parts.push(l.label, l.url));
    (st.experience || []).forEach((e) => {
      parts.push(e.company, e.role, e.start, e.end, e.location);
      (e.bullets || []).forEach((x) => parts.push(x));
    });
    (st.projects || []).forEach((p) => {
      parts.push(p.name, p.role, p.link);
      (p.bullets || []).forEach((x) => parts.push(x));
    });
    (st.education || []).forEach((ed) => parts.push(ed.school, ed.degree, ed.start, ed.end, ed.details));
    (st.skills || []).forEach((s) => parts.push(s.name, s.level));
    (st.certifications || []).forEach((c) => parts.push(c.name, c.issuer, c.year));
    return parts.filter(Boolean).join(' ');
  }

  function normalizeKeywordSet(arr) {
    const set = new Set();
    for (const a of arr) {
      const n = normalizeWord(a);
      if (!n) continue;
      set.add(n);
    }
    return Array.from(set);
  }

  const ROLE_PACKS = {
    none: [],
    frontend: ['react', 'typescript', 'javascript', 'redux', 'vite', 'webpack', 'css', 'html', 'accessibility'],
    backend: ['node', 'nodejs', 'express', 'rest', 'microservices', 'sql', 'postgres', 'mysql', 'redis'],
    fullstack: ['react', 'node', 'typescript', 'graphql', 'rest', 'ci/cd'],
    data: ['python', 'pandas', 'numpy', 'sql', 'spark', 'ml', 'scikit', 'tensorflow'],
    devops: ['aws', 'terraform', 'kubernetes', 'docker', 'ci/cd', 'monitoring', 'prometheus', 'grafana'],
  };

  function computeJDWeights(jd, keywords, preferredLower) {
    const weights = {};
    const req = /required|must|responsibilities|you will/i;
    const pref = /preferred|nice to have|bonus|plus/i;
    for (const k of keywords) {
      const re = new RegExp(`(^|[^a-z0-9])${k}([^a-z0-9]|$)`, 'i');
      let w = 1;
      if (req.test(jd) && re.test(jd)) w = 2;
      if (pref.test(jd) && re.test(jd)) w = preferredLower ? Math.max(w, 0.5) : Math.max(w, 1);
      weights[k] = w;
    }
    return weights;
  }

  function analyzeATS(jdText, st) {
    const jd = normalizeText(jdText);
    let jdKeywords = extractKeywords(jd);
    const pack = (roleSelect?.value || 'none');
    const packWords = ROLE_PACKS[pack] || [];
    jdKeywords = normalizeKeywordSet([...jdKeywords, ...packWords]);

    const resumeText = normalizeText(resumeToText(st));
    const resumeTokens = new Set(resumeText.split(/\s+/).filter(Boolean));

    const weights = computeJDWeights(jd, jdKeywords, jdPreferredLower?.checked !== false);
    const presentKeywords = jdKeywords.filter((k) => resumeTokens.has(k));
    const missingKeywords = jdKeywords.filter((k) => !resumeTokens.has(k));
    const totalWeight = jdKeywords.reduce((s,k)=> s + (weights[k]||1), 0) || 1;
    const coveredWeight = presentKeywords.reduce((s,k)=> s + (weights[k]||1), 0);
    const keywordCoverage = coveredWeight / totalWeight;

    const resumeSkills = new Set((st.skills || []).map((s) => normalizeWord(s.name)).filter(Boolean));
    const skillMatches = jdKeywords.filter((k) => resumeSkills.has(k));
    const skillCoverage = resumeSkills.size ? skillMatches.length / Math.max(resumeSkills.size, 1) : 0;

    const sections = {
      summary: !!(st.basics?.summary && st.basics.summary.trim().length > 0),
      experience: (st.experience || []).length > 0,
      education: (st.education || []).length > 0,
      skills: (st.skills || []).length > 0,
    };
    const completeness = Object.values(sections).filter(Boolean).length / Object.keys(sections).length;

    const usingATSTemplate = st.template === 'ats';
    const bulletCount = (st.experience || []).reduce((n, e) => n + (e.bullets?.length || 0), 0) + (st.projects || []).reduce((n, p) => n + (p.bullets?.length || 0), 0);
    const hasBullets = bulletCount >= 3;
    const formattingScore = (usingATSTemplate ? 1 : 0.8) * (hasBullets ? 1 : 0.8);

    const charCount = resumeText.length;
    const lengthScore = charCount <= 8000 ? 1 : charCount <= 12000 ? 0.85 : 0.7;

    const score = Math.round((keywordCoverage * 0.6 + skillCoverage * 0.2 + completeness * 0.15 + formattingScore * 0.1 + lengthScore * 0.05) * 100);

    const suggestions = [];
    if (!usingATSTemplate) suggestions.push('Switch to the ATS template for best parser compatibility.');
    if (missingKeywords.length) suggestions.push(`Add missing keywords where relevant: ${missingKeywords.slice(0, 15).join(', ')}${missingKeywords.length > 15 ? ', ...' : ''}`);
    if (!sections.summary) suggestions.push('Add a concise Summary highlighting fit for the JD.');
    if (!sections.experience) suggestions.push('Add relevant Experience with quantifiable achievements.');
    if (!sections.skills) suggestions.push('List core Skills explicitly to improve keyword matching.');
    if (!hasBullets) suggestions.push('Use bullet points with action verbs and measurable outcomes.');
    if (lengthScore < 1) suggestions.push('Trim content to keep it within 1–2 pages and remove redundancy.');

    return {
      score,
      keywordCoverage: +(keywordCoverage * 100).toFixed(0),
      skillCoverage: +(skillCoverage * 100).toFixed(0),
      completeness: +(completeness * 100).toFixed(0),
      formatting: +(formattingScore * 100).toFixed(0),
      lengthQuality: +(lengthScore * 100).toFixed(0),
      matchedKeywords: presentKeywords,
      missingKeywords,
      sections,
      suggestions,
    };
  }

  function renderATSResult(a) {
    const sec = (title, content) => `
      <div class="mt-2">
        <div class="font-semibold text-slate-800">${title}</div>
        <div class="mt-1">${content}</div>
      </div>`;

    const chips = (arr) => arr
      .slice(0, 30)
      .map((k) => `<span class="inline-block text-xs px-2 py-1 border rounded-full mr-1 mb-1">${escapeHtml(k)}</span>`) 
      .join('');

    const breakdown = `
      <div class="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
        <div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500">Keywords</div><div class="text-lg font-semibold">${a.keywordCoverage}%</div></div>
        <div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500">Skills</div><div class="text-lg font-semibold">${a.skillCoverage}%</div></div>
        <div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500">Sections</div><div class="text-lg font-semibold">${a.completeness}%</div></div>
        <div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500">Formatting</div><div class="text-lg font-semibold">${a.formatting}%</div></div>
        <div class="p-2 bg-slate-50 rounded border"><div class="text-slate-500">Length</div><div class="text-lg font-semibold">${a.lengthQuality}%</div></div>
      </div>`;

    const suggestions = a.suggestions.length
      ? `<ul class="list-disc pl-5">${a.suggestions.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`
      : '<div class="text-slate-600">Great! Your resume aligns well with the JD.</div>';

    const addMissingBtn = a.missingKeywords.length
      ? `<button data-action="add-missing-skills" data-missing='${JSON.stringify(a.missingKeywords).replace(/'/g, '&apos;')}'
           class="mt-2 px-2 py-1 text-xs border rounded">Add missing keywords to Skills</button>`
      : '';

    return `
      <div>
        <div class="flex items-center justify-between">
          <div class="text-lg font-semibold">ATS Fit Score</div>
          <div class="text-2xl font-bold text-accent">${a.score}%</div>
        </div>
        ${breakdown}
        ${a.matchedKeywords.length ? sec('Matched Keywords', chips(a.matchedKeywords)) : ''}
        ${a.missingKeywords.length ? sec('Missing Keywords', chips(a.missingKeywords) + addMissingBtn) : ''}
        ${sec('Suggestions', suggestions)}
      </div>`;
  }

  function computeConfidence(parsed) {
    const confidence = {
      basics: 0,
      experience: 0,
      education: 0,
      projects: 0,
      skills: 0,
      certifications: 0,
    };
    if (parsed.basics.fullName && parsed.basics.title) confidence.basics = 1;
    if (parsed.experience.length > 0) confidence.experience = 1;
    if (parsed.education.length > 0) confidence.education = 1;
    if (parsed.projects.length > 0) confidence.projects = 1;
    if (parsed.skills.length > 0) confidence.skills = 1;
    if (parsed.certifications.length > 0) confidence.certifications = 1;
    return confidence;
  }

  // ------- Samples for Examples dropdown and Load sample button -------
  function loadSample(type = 'classic') {
    const base = {
      accent: 'accent-blue',
      basics: {
        fullName: 'Jordan Lee',
        title: 'Senior Software Engineer',
        email: 'jordan.lee@example.com',
        phone: '+1 (555) 987-6543',
        location: 'San Francisco, CA',
        links: [
          { label: 'LinkedIn', url: 'https://linkedin.com/in/jordanlee' },
          { label: 'GitHub', url: 'https://github.com/jordan-lee' },
          { label: 'Portfolio', url: 'https://jordan.dev' },
        ],
      },
      experience: [
        {
          company: 'TechNova Inc.',
          role: 'Senior Frontend Engineer',
          start: 'Feb 2022',
          end: 'Present',
          location: 'Remote',
          bullets: [
            'Led migration to React 18 and Vite, reducing build times by 60%.',
            'Implemented design system, improving UI consistency and dev velocity.',
            'Mentored 4 engineers and introduced performance budgets.',
          ],
        },
        {
          company: 'CloudWorks',
          role: 'Software Engineer',
          start: 'Jan 2019',
          end: 'Jan 2022',
          location: 'San Jose, CA',
          bullets: [
            'Built microservices in Node.js and Go serving 2M MAU.',
            'Deployed event-driven features using Kafka and AWS.',
          ],
        },
      ],
      education: [
        {
          school: 'University of California, Berkeley',
          degree: 'B.S. in Computer Science',
          start: '2014',
          end: '2018',
          details: 'GPA 3.7/4.0; ACM, Hackathons, Teaching Assistant.',
        },
      ],
      projects: [
        {
          name: 'OpenFinance',
          role: 'Maintainer',
          link: 'https://github.com/open-finance',
          bullets: [
            'Designed modular UI and plugin architecture.',
            'Improved Lighthouse performance score from 65 to 95.',
          ],
        },
      ],
      skills: [
        { name: 'JavaScript', level: 'Expert' },
        { name: 'React', level: 'Expert' },
        { name: 'Node.js', level: 'Advanced' },
        { name: 'TypeScript', level: 'Advanced' },
        { name: 'AWS', level: 'Intermediate' },
      ],
      certifications: [
        { name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' },
      ],
    };

    if (type === 'minimal') {
      Object.assign(state, {
        template: 'minimal',
        ...base,
        basics: {
          ...base.basics,
          summary: 'Full-stack engineer focused on DX and performance. I love turning complex problems into simple, elegant solutions.',
        },
      });
    } else if (type === 'modern') {
      Object.assign(state, {
        template: 'modern',
        accent: 'accent-emerald',
        ...base,
        basics: {
          ...base.basics,
          summary: 'Senior Engineer with 7+ years building scalable web apps. Specialized in React, Node.js, and cloud-native systems.',
        },
      });
    } else if (type === 'ats') {
      Object.assign(state, {
        template: 'ats',
        accent: 'accent-rose',
        ...base,
        basics: {
          ...base.basics,
          summary: 'Software Engineer experienced in microservices, REST APIs, and frontend engineering. Seeking roles in platform and product engineering.',
        },
        experience: base.experience.map((e) => ({ ...e, bullets: (e.bullets || []).map((b) => b.replace(/\.$/, '')) })),
      });
    } else if (type === 'timeline') {
      Object.assign(state, {
        template: 'timeline',
        accent: 'accent-amber',
        ...base,
        basics: {
          ...base.basics,
          summary: 'Timeline view highlighting role progression and education milestones.',
        },
      });
    } else {
      Object.assign(state, {
        template: 'classic',
        ...base,
        basics: {
          ...base.basics,
          summary: 'Senior Engineer with 7+ years building scalable web apps. Specialized in React, Node.js, and cloud-native systems. Passionate about performance and DX.',
        },
      });
    }
  }

  function mergeIntoState(state, parsed, mode) {
    if (mode === 'replace') {
      Object.assign(state, parsed);
    } else {
      state.basics = { ...state.basics, ...parsed.basics };
      state.experience = [...state.experience, ...parsed.experience];
      state.education = [...state.education, ...parsed.education];
      state.projects = [...state.projects, ...parsed.projects];
      state.skills = [...state.skills, ...parsed.skills];
      state.certifications = [...state.certifications, ...parsed.certifications];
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

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderBullets(items) {
    const arr = (items || []).filter(Boolean);
    if (!arr.length) return '';
    return `<ul class="list-disc pl-5 mt-2">${arr.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;
  }

  function collectParsedSelections(container, parsed) {
    const isChecked = (key) => container.querySelector(`[data-select-section="${key}"]`)?.checked ?? true;
    return {
      template: state.template,
      accent: state.accent,
      basics: isChecked('basics') ? parsed.basics : state.basics,
      skills: isChecked('skills') ? parsed.skills : [],
      experience: isChecked('experience') ? parsed.experience : [],
      education: isChecked('education') ? parsed.education : [],
      projects: isChecked('projects') ? parsed.projects : [],
      certifications: isChecked('certifications') ? parsed.certifications : [],
    };
  }

  function renderParsedPreview(parsed) {
    const basics = parsed.basics;
    const experience = parsed.experience;
    const education = parsed.education;
    const projects = parsed.projects;
    const skills = parsed.skills;
    const certifications = parsed.certifications;
    const confidence = parsed.__confidence;

    return `
      <div>
        <h2>Basics</h2>
        <ul>
          <li>Full Name: ${basics.fullName}</li>
          <li>Title: ${basics.title}</li>
          <li>Email: ${basics.email}</li>
          <li>Phone: ${basics.phone}</li>
          <li>Location: ${basics.location}</li>
        </ul>
        <h2>Experience</h2>
        <ul>
          ${experience.map((exp) => `<li>${exp.company} - ${exp.role}</li>`).join('')}
        </ul>
        <h2>Education</h2>
        <ul>
          ${education.map((ed) => `<li>${ed.school} - ${ed.degree}</li>`).join('')}
        </ul>
        <h2>Projects</h2>
        <ul>
          ${projects.map((p) => `<li>${p.name} - ${p.role}</li>`).join('')}
        </ul>
        <h2>Skills</h2>
        <ul>
          ${skills.map((s) => `<li>${s.name}</li>`).join('')}
        </ul>
        <h2>Certifications</h2>
        <ul>
          ${certifications.map((c) => `<li>${c.name}</li>`).join('')}
        </ul>
        <h2>Confidence</h2>
        <ul>
          <li>Basics: ${confidence.basics}</li>
          <li>Experience: ${confidence.experience}</li>
          <li>Education: ${confidence.education}</li>
          <li>Projects: ${confidence.projects}</li>
          <li>Skills: ${confidence.skills}</li>
          <li>Certifications: ${confidence.certifications}</li>
        </ul>
      </div>
    `;
  }

  // Bind basic fields
  function bindBasicFields() {
    fldFullName.addEventListener('input', () => {
      state.basics.fullName = fldFullName.value.trim();
      render();
      persistToLocalStorage();
    });
    fldTitle.addEventListener('input', () => {
      state.basics.title = fldTitle.value.trim();
      render();
      persistToLocalStorage();
    });
    fldEmail.addEventListener('input', () => {
      state.basics.email = fldEmail.value.trim();
      render();
      persistToLocalStorage();
    });
    fldPhone.addEventListener('input', () => {
      state.basics.phone = fldPhone.value.trim();
      render();
      persistToLocalStorage();
    });
    fldLocation.addEventListener('input', () => {
      state.basics.location = fldLocation.value.trim();
      render();
      persistToLocalStorage();
    });
    fldSummary.addEventListener('input', () => {
      state.basics.summary = fldSummary.value;
      render();
      persistToLocalStorage();
    });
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

  function removeAt(arr, idx) {
    arr.splice(idx, 1);
    persistToLocalStorage();
    render();
  }

  // Add button handlers
  function bindAddButtons() {
    $$('button[data-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const listName = btn.getAttribute('data-add');
        addListItem(listName);
      });
    });
  }

  // Template and theme
  templateSelect.addEventListener('change', () => {
    state.template = templateSelect.value;
    render();
    persistToLocalStorage();
  });

  accentSelect.addEventListener('change', () => {
    state.accent = accentSelect.value;
    render();
    persistToLocalStorage();
  });

  // Save/Load/Export/Import
  exampleSelect.addEventListener('change', () => {
    const val = exampleSelect.value;
    if (val && val !== 'none') {
      state.template = val;
      templateSelect.value = val;
      loadSample(val);
      hydrateFormFromState();
      rebuildAllLists();
      render();
      persistToLocalStorage();
      // reset selection back to placeholder
      setTimeout(() => (exampleSelect.value = 'none'), 0);
    }
  });

  btnSave.addEventListener('click', () => {
    persistToLocalStorage();
    btnSave.textContent = 'Saved';
    setTimeout(() => (btnSave.textContent = 'Save'), 1200);
  });

  btnLoad.addEventListener('click', () => {
    if (loadFromLocalStorage()) {
      hydrateFormFromState();
      rebuildAllLists();
      render();
    }
  });

  btnExportJSON.addEventListener('click', () => {
    download('resume.json', JSON.stringify(state, null, 2));
  });

  btnPDF.addEventListener('click', () => {
    const opt = {
      margin: 0,
      filename: `${(state.basics.fullName || 'resume').replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };
    const clone = resumePreview.cloneNode(true);
    // Ensure background is white
    clone.style.background = 'white';
    html2pdf().set(opt).from(clone).save();
  });

  btnSample.addEventListener('click', () => {
    // Load sample matching current template
    loadSample(state.template);
    hydrateFormFromState();
    rebuildAllLists();
    render();
    persistToLocalStorage();
  });

  fileImport.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const obj = JSON.parse(text);
      // Basic validation
      if (!obj || typeof obj !== 'object') throw new Error('Invalid JSON');
      Object.assign(state, obj);
      hydrateFormFromState();
      rebuildAllLists();
      render();
      persistToLocalStorage();
    } catch (err) {
      alert('Failed to import JSON. Please ensure it is a valid export.');
      console.error(err);
    } finally {
      fileImport.value = '';
    }
  });

  // ATS Analyzer
  btnATSAnalyze?.addEventListener('click', () => {
    const jd = (jdInput?.value || '').trim();
    if (!jd) {
      atsResult.innerHTML = '<div class="text-slate-600">Please paste a Job Description (JD) to analyze.</div>';
      return;
    }
    const analysis = analyzeATS(jd, state);
    atsResult.innerHTML = renderATSResult(analysis);
  });

  btnSuggestSummary?.addEventListener('click', () => {
    const jd = (jdInput?.value || '').trim();
    if (!jd) { alert('Paste a JD first.'); return; }
    const packs = (ROLE_PACKS[roleSelect?.value || 'none'] || []).slice(0,3).join(', ');
    const name = state.basics.fullName || 'I';
    const years = inferYearsFromExperience(state.experience);
    const focus = packs || 'relevant technologies';
    const suggestion = `${name} am a ${state.basics.title || 'software engineer'} with ${years}+ years experience. Strong in ${focus}. Proven impact through measurable outcomes and collaboration.`;
    fldSummary.value = suggestion;
    state.basics.summary = suggestion;
    render();
    persistToLocalStorage();
  });

  btnGenerateCL?.addEventListener('click', () => {
    const jd = (jdInput?.value || '').trim();
    const company = (clCompany?.value || '').trim() || 'Hiring Team';
    const role = (clRole?.value || '').trim() || (state.basics.title || 'the role');
    const name = state.basics.fullName || '';
    const years = inferYearsFromExperience(state.experience);
    const lines = [
      `Dear ${company},`,
      '',
      `I am excited to apply for the ${role}. With ${years}+ years of experience, I have delivered results in ${state.projects?.[0]?.name || 'key projects'} and ${state.experience?.[0]?.company || 'prior roles'}.`,
      `My background includes ${state.skills.slice(0,6).map(s=>s.name).join(', ')}. I am confident I can contribute to your goals.`,
      '',
      'Thank you for your time and consideration.',
      name ? `\n${name}` : ''
    ];
    clOutput.value = lines.join('\n');
  });

  btnExportCL?.addEventListener('click', () => {
    const text = (clOutput?.value || '').trim();
    if (!text) { alert('Generate or write a cover letter first.'); return; }
    const container = document.createElement('div');
    container.className = 'a4 bg-white p-8';
    container.innerText = text;
    const opt = { margin: 0, filename: `${(state.basics.fullName || 'cover_letter').replace(/\s+/g,'_')}.pdf`, image:{type:'jpeg',quality:0.98}, html2canvas:{scale:2}, jsPDF:{unit:'mm',format:'a4',orientation:'portrait'} };
    html2pdf().set(opt).from(container).save();
  });

  function inferYearsFromExperience(exps) {
    let years = 0;
    const yr = /\b(20\d{2}|19\d{2})\b/g;
    for (const e of exps || []) {
      const s = (e.start || '').match(yr);
      const en = (e.end || '').match(yr);
      if (s) {
        const sy = +s[0];
        const ey = en ? +en[0] : new Date().getFullYear();
        if (ey >= sy) years += Math.min(ey - sy, 10);
      }
    }
    return Math.max(1, Math.min(15, years || 1));
  }

  // handle actions inside ATS result (e.g., add missing keywords to skills)
  atsResult?.addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.matches('[data-action="add-missing-skills"]')) {
      const data = t.getAttribute('data-missing');
      if (!data) return;
      const keywords = JSON.parse(data);
      const additions = keywords.slice(0, 15).map((k) => ({ name: k, level: '' }));
      state.skills = normalizeSkillList([...state.skills, ...additions]);
      rebuildSkills();
      render();
      persistToLocalStorage();
    }
  });

  // Expose import via Load button secondary action
  btnLoad.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    fileImport.click();
  });

  // Hydration helpers
  function hydrateFormFromState() {
    fldFullName.value = state.basics.fullName || '';
    fldTitle.value = state.basics.title || '';
    fldEmail.value = state.basics.email || '';
    fldPhone.value = state.basics.phone || '';
    fldLocation.value = state.basics.location || '';
    fldSummary.value = state.basics.summary || '';

    templateSelect.value = state.template || 'classic';
    accentSelect.value = state.accent || 'accent-blue';
  }

  function rebuildAllLists() {
    rebuildLinks();
    rebuildExperience();
    rebuildEducation();
    rebuildProjects();
    rebuildSkills();
    rebuildCertifications();
  }

  // Rendering
  function render() {
    resumePreview.className = `a4 mx-auto bg-white ${state.accent}`;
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

  // Import Existing Resume handlers
  // Drop zone interactions
  dropZone?.addEventListener('click', () => resumeFile?.click());
  dropZone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('bg-slate-50');
  });
  dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('bg-slate-50'));
  dropZone?.addEventListener('drop', async (e) => {
    e.preventDefault();
    dropZone.classList.remove('bg-slate-50');
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      resumeFile.files = e.dataTransfer.files;
    }
  });

  btnExtractResume?.addEventListener('click', async () => {
    extractedTextEl.value = '';
    const file = resumeFile?.files?.[0];
    if (!file) {
      alert('Please choose a .pdf, .docx, or .txt file.');
      return;
    }
    try {
      const text = await extractResumeText(file);
      extractedTextEl.value = text;
      parsedSummaryEl?.classList.add('hidden');
    } catch (err) {
      console.error(err);
      alert('Failed to extract text from the file.');
    }
  });

  btnATSupl?.addEventListener('click', async () => {
    const jd = (jdInput?.value || '').trim();
    const text = (extractedTextEl?.value || '').trim();
    if (!jd || !text) {
      alert('Please paste a JD and extract resume text first.');
      return;
    }
    const tmpState = parseResumeTextToState(text);
    const analysis = analyzeATS(jd, tmpState);
    atsResult.innerHTML = renderATSResult(analysis);
  });

  btnPreviewParsed?.addEventListener('click', () => {
    const text = (extractedTextEl?.value || '').trim();
    if (!text) {
      alert('Please extract resume text first.');
      return;
    }
    const parsed = parseResumeTextToState(text, { withConfidence: true });
    lastParsed = parsed;
    parsedSummaryEl.classList.remove('hidden');
    parsedSummaryEl.innerHTML = renderParsedPreview(parsed);
    btnApplySelected?.classList.remove('hidden');
  });

  btnAutofillFromResume?.addEventListener('click', async () => {
    const text = (extractedTextEl?.value || '').trim();
    if (!text) {
      alert('Please extract resume text first.');
      return;
    }
    const mode = (autofillModeRadios().find((r) => r.checked)?.value) || 'merge';
    const parsed = parseResumeTextToState(text, { withConfidence: true });
    mergeIntoState(state, parsed, mode);
    hydrateFormFromState();
    rebuildAllLists();
    render();
    persistToLocalStorage();
  });

  // Init
  function init() {
    // If local storage has data load it, otherwise start fresh
    const hadData = loadFromLocalStorage();

    bindBasicFields();
    bindAddButtons();

    // Configure pdf.js worker if available
    try {
      if (window.pdfjsLib) {
        const v = '3.11.174';
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${v}/pdf.worker.min.js`;
      }
    } catch (e) {
      console.warn('pdf.js worker setup failed', e);
    }

    if (hadData) {
      hydrateFormFromState();
      rebuildAllLists();
      render();
    } else {
      // Start with one link/skill to hint the UI
      addListItem('links', { label: 'LinkedIn', url: '' });
      addListItem('skills', { name: 'JavaScript', level: 'Advanced' });
      render();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
