# Contributing to Resume Builder

Thank you for your interest in contributing! This document provides guidelines and best practices.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)

---

## 🤝 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

---

## 🚀 Getting Started

### Prerequisites

- Python 3.6+ (for local server)
- Modern web browser
- Text editor (VS Code recommended)
- Git

### Setup

```bash
# Clone repository
git clone <repository-url>
cd test-project

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Start development server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

---

## 📁 Project Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed structure.

### Key Directories

```
src/js/          # JavaScript source code
tests/           # Test files
docs/            # Technical documentation
guides/          # User guides
bin/             # Executable scripts
assets/          # Static assets
```

### Where to Add Files

| Type | Location |
|------|----------|
| JavaScript | `src/js/` |
| Tests | `tests/` |
| Documentation | `docs/` or `guides/` |
| Scripts | `bin/` |
| Assets | `assets/` |

---

## 🔄 Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Changes

- Follow coding standards
- Add tests for new features
- Update documentation
- Test thoroughly

### 3. Test Your Changes

```bash
# Run automated tests
./bin/run_tests.sh

# Manual testing
open http://localhost:8000
```

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add new feature"
# or
git commit -m "fix: resolve bug"
```

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
# Then create Pull Request on GitHub
```

---

## 💻 Coding Standards

### JavaScript

**Style**:
- Use 2 spaces for indentation
- Use camelCase for variables and functions
- Use PascalCase for classes
- Use UPPER_CASE for constants

**Example**:
```javascript
// Good
const MAX_ITEMS = 10;
function calculateScore(items) {
  return items.length * 2;
}

// Bad
const max_items = 10;
function CalculateScore(items) {
    return items.length*2;
}
```

**Best Practices**:
- Use `const` and `let`, avoid `var`
- Add comments for complex logic
- Keep functions small and focused
- Use meaningful variable names
- Handle errors gracefully

### HTML

**Style**:
- Use 2 spaces for indentation
- Use lowercase for tags and attributes
- Use double quotes for attributes
- Close all tags properly

**Example**:
```html
<!-- Good -->
<div class="container">
  <h1 id="title">Hello</h1>
</div>

<!-- Bad -->
<DIV class='container'>
<H1 id=title>Hello
</DIV>
```

### CSS

**Style**:
- Use 2 spaces for indentation
- Use kebab-case for class names
- Group related properties
- Use shorthand when possible

**Example**:
```css
/* Good */
.my-component {
  display: flex;
  margin: 10px 20px;
  background-color: #fff;
}

/* Bad */
.myComponent{
    display:flex;
    margin-top:10px;
    margin-bottom:10px;
    margin-left:20px;
    margin-right:20px;
}
```

---

## 🧪 Testing

### Running Tests

```bash
# Run all automated tests
./bin/run_tests.sh

# Or manually
open http://localhost:8000/tests/test-validation.html
```

### Writing Tests

Add tests to `tests/test-validation.html`:

```javascript
{
  category: 'My Feature',
  tests: [
    {
      name: 'Feature works correctly',
      test: () => {
        // Test logic
        return true; // or false
      }
    }
  ]
}
```

### Test Checklist

- [ ] All automated tests pass
- [ ] Manual testing completed
- [ ] Tested in multiple browsers
- [ ] Tested edge cases
- [ ] No console errors

---

## 📝 Documentation

### Update Documentation

When adding features:

1. **Update README.md** - Add to features list
2. **Update USER_GUIDE.md** - Add usage instructions
3. **Update CHANGELOG.md** - Add to changelog
4. **Add inline comments** - Explain complex code

### Documentation Style

- Use clear, concise language
- Include code examples
- Add screenshots if helpful
- Keep formatting consistent

---

## 🔀 Submitting Changes

### Pull Request Process

1. **Create PR** with clear title
2. **Describe changes** in PR description
3. **Link issues** if applicable
4. **Request review** from maintainers
5. **Address feedback** promptly
6. **Merge** when approved

### PR Title Format

```
feat: add new template
fix: resolve PDF export issue
docs: update installation guide
test: add validation tests
refactor: improve code structure
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
- [ ] Automated tests pass
- [ ] Manual testing completed
- [ ] Tested in multiple browsers

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No breaking changes
```

---

## 🐛 Reporting Bugs

### Bug Report Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- Browser: Chrome 120
- OS: macOS 14
- Version: 1.0.0

**Additional Context**
Any other information
```

---

## 💡 Feature Requests

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why is this feature needed?

**Proposed Solution**
How should it work?

**Alternatives Considered**
Other approaches you've thought of

**Additional Context**
Any other information
```

---

## 🎯 Development Tips

### Quick Commands

```bash
# Start server
python3 -m http.server 8000

# Run tests
./bin/run_tests.sh

# Share with ngrok
./bin/start-ngrok.sh

# Check file structure
ls -R src/ tests/ docs/
```

### Debugging

1. **Use browser DevTools** (F12)
2. **Check console** for errors
3. **Use console.log()** for debugging
4. **Test in multiple browsers**
5. **Check network tab** for requests

### Common Issues

**Server won't start**:
```bash
# Kill existing server
lsof -ti:8000 | xargs kill -9
# Start again
python3 -m http.server 8000
```

**Tests failing**:
```bash
# Hard refresh browser
Cmd+Shift+R (Mac)
Ctrl+Shift+R (Windows)
```

**Changes not showing**:
```bash
# Clear browser cache
# Or use incognito mode
```

---

## 📚 Resources

### Documentation
- [README.md](README.md) - Project overview
- [QUICK_START.md](QUICK_START.md) - Quick start
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - File structure
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - Architecture

### External Resources
- [Tailwind CSS](https://tailwindcss.com/docs)
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## ✅ Checklist for Contributors

Before submitting:

- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] No console errors
- [ ] Tested in multiple browsers
- [ ] PR description is complete
- [ ] Ready for review

---

## 🙏 Thank You!

Thank you for contributing to Resume Builder! Your contributions help make this project better for everyone.

**Questions?** Open an issue or reach out to maintainers.

---

**Happy Coding!** 🚀
