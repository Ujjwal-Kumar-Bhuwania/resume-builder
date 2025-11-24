# Contributing Guide

Thank you for considering contributing to Pro Resume Builder! This document provides guidelines and instructions for contributing.

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [How to Contribute](#how-to-contribute)
4. [Development Setup](#development-setup)
5. [Coding Standards](#coding-standards)
6. [Testing Guidelines](#testing-guidelines)
7. [Documentation](#documentation)
8. [Pull Request Process](#pull-request-process)

---

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Positive behavior includes**:
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards others

**Unacceptable behavior includes**:
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

---

## Getting Started

### Prerequisites

- Basic knowledge of HTML, CSS, JavaScript
- Familiarity with Git and GitHub
- A modern web browser
- Python 3 (for local server)

### First Time Contributors

1. **Find an issue** labeled `good first issue`
2. **Comment** on the issue to claim it
3. **Fork** the repository
4. **Create** a branch
5. **Make** your changes
6. **Submit** a pull request

---

## How to Contribute

### Types of Contributions

#### 🐛 Bug Reports

**Before submitting**:
- Check if the bug is already reported
- Test on latest version
- Gather reproduction steps

**Include**:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser and OS information
- Console errors (F12)

**Template**:
```markdown
**Bug Description**
A clear description of the bug.

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen.

**Actual Behavior**
What actually happens.

**Environment**
- Browser: Chrome 90
- OS: macOS 12
- Version: 1.0.0

**Screenshots**
If applicable.

**Console Errors**
Any errors from browser console.
```

#### ✨ Feature Requests

**Before submitting**:
- Check if feature is already requested
- Review roadmap
- Consider if it fits project scope

**Include**:
- Clear use case
- Proposed solution
- Alternative solutions considered
- Benefits to users

**Template**:
```markdown
**Feature Description**
Clear description of the feature.

**Use Case**
Why is this feature needed?

**Proposed Solution**
How should it work?

**Alternatives**
Other ways to solve this.

**Benefits**
Who benefits and how?
```

#### 📝 Documentation

**Areas to improve**:
- Fix typos or unclear explanations
- Add missing documentation
- Improve examples
- Translate to other languages

#### 🎨 Design

**Contributions welcome**:
- New templates
- UI improvements
- Icon designs
- Color schemes

#### 💻 Code

**Areas to contribute**:
- Bug fixes
- New features
- Performance improvements
- Code refactoring
- Test coverage

---

## Development Setup

### 1. Fork and Clone

```bash
# Fork on GitHub, then:
git clone https://github.com/YOUR_USERNAME/test-project.git
cd test-project
```

### 2. Create Branch

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Or bug fix branch
git checkout -b fix/bug-description
```

### 3. Start Development Server

```bash
python3 -m http.server 8000
```

### 4. Make Changes

Edit files in your favorite editor.

### 5. Test Changes

```bash
# Open in browser
open http://localhost:8000/

# Run tests
open http://localhost:8000/tests/test-validation.html
```

### 6. Commit Changes

```bash
git add .
git commit -m "feat: add new template"
```

### 7. Push and Create PR

```bash
git push origin feature/your-feature-name
# Then create PR on GitHub
```

---

## Coding Standards

### JavaScript Style

**General**:
- Use ES6+ features
- No semicolons (consistent with existing code)
- 2 spaces for indentation
- Single quotes for strings
- Descriptive variable names

**Functions**:
```javascript
// Good
function calculateScore(resume, jobDescription) {
  const keywords = extractKeywords(jobDescription)
  return computeMatch(resume, keywords)
}

// Avoid
function calc(r, jd) {
  var k = extract(jd)
  return match(r, k)
}
```

**Naming Conventions**:
- Functions: `camelCase` (e.g., `renderClassic`)
- Variables: `camelCase` (e.g., `resumePreview`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `ROLE_PACKS`)
- DOM elements: Prefix with type (e.g., `fldFullName`, `btnSave`)

**Comments**:
```javascript
// Section headers
// ============

// Explain complex logic
function complexFunction() {
  // Why we do this (not what we do)
  const result = doSomething()
  return result
}
```

### HTML Style

**Structure**:
- Semantic HTML5 elements
- Proper nesting and indentation
- Descriptive IDs and classes
- Accessibility attributes

**Example**:
```html
<section class="bg-white rounded-xl border">
  <div class="p-4 border-b">
    <h2 class="font-semibold">Section Title</h2>
  </div>
  <div class="p-4">
    <label for="inputId" class="block text-sm mb-1">Label</label>
    <input id="inputId" type="text" class="w-full px-3 py-2 rounded border" />
  </div>
</section>
```

### CSS Style

**Tailwind CSS**:
- Use utility classes
- Follow mobile-first approach
- Use consistent spacing scale
- Leverage Tailwind's color palette

**Custom CSS** (avoid if possible):
- Only when Tailwind insufficient
- Use BEM naming if needed
- Keep specificity low

---

## Testing Guidelines

### Manual Testing

**Before submitting PR**:
1. Test in multiple browsers (Chrome, Firefox, Safari)
2. Test all affected features
3. Check console for errors
4. Verify no regressions

### Automated Testing

**Run tests**:
```bash
open http://localhost:8000/tests/test-validation.html
```

**Expected**:
- All tests pass (or explain why some fail)
- No new test failures
- Add tests for new features

### Test Checklist

- [ ] Feature works as expected
- [ ] No console errors
- [ ] No visual regressions
- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Mobile responsive (if applicable)
- [ ] Accessibility maintained
- [ ] Tests pass

---

## Documentation

### When to Update Docs

**Always update docs when**:
- Adding new feature
- Changing existing behavior
- Fixing significant bug
- Changing API

### Documentation Files

- **README.md**: Project overview
- **USER_GUIDE.md**: User instructions
- **API_REFERENCE.md**: Code documentation
- **ARCHITECTURE.md**: Technical design
- **CHANGELOG.md**: Version history

### Documentation Style

**Clear and concise**:
- Use simple language
- Include examples
- Add screenshots when helpful
- Keep up to date

**Example**:
```markdown
### Feature Name

Brief description of what it does.

**How to use**:
1. Step one
2. Step two
3. Step three

**Example**:
\`\`\`javascript
// Code example
const result = doSomething()
\`\`\`

**Tips**:
- Helpful tip one
- Helpful tip two
```

---

## Pull Request Process

### Before Submitting

1. **Test thoroughly**
2. **Update documentation**
3. **Follow coding standards**
4. **Write clear commit messages**
5. **Rebase on latest main**

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

**Examples**:
```
feat: add timeline template

Added new timeline template for chronological resume view.
Includes vertical timeline with dots and date-focused layout.

Closes #123
```

```
fix: resolve PDF export issue on Safari

Fixed bug where PDF export failed on Safari due to
missing polyfill for Blob constructor.

Fixes #456
```

### PR Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari
- [ ] All tests pass
- [ ] No console errors

## Screenshots
If applicable.

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
- [ ] Added tests (if applicable)

## Related Issues
Closes #issue_number
```

### Review Process

1. **Automated checks** run (if configured)
2. **Maintainer reviews** code
3. **Feedback** provided (if needed)
4. **Revisions** made (if requested)
5. **Approval** given
6. **Merge** to main branch

### After Merge

- Your contribution is live!
- You'll be added to contributors list
- Thank you! 🎉

---

## Recognition

### Contributors

All contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

### Types of Recognition

- **Code contributors**: Listed with GitHub profile
- **Documentation contributors**: Listed with contributions
- **Bug reporters**: Credited in changelog
- **Feature requesters**: Credited when implemented

---

## Questions?

- **General questions**: Open a discussion on GitHub
- **Bug reports**: Open an issue
- **Feature requests**: Open an issue
- **Security issues**: Email privately (don't open public issue)

---

## Resources

### Learning Resources

- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Git Tutorial](https://git-scm.com/docs/gittutorial)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

### Project Resources

- [Architecture](ARCHITECTURE.md)
- [API Reference](API_REFERENCE.md)
- [User Guide](USER_GUIDE.md)
- [Roadmap](ROADMAP.md)

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Pro Resume Builder!** 🙏
