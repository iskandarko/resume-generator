# Resume Generation Workflow

A powerful, automated system to generate beautiful PDF resumes from Markdown with company-specific customizations.

## 🚀 Features

- **Single Source of Truth**: Keep your resume in `core.md` as the master version
- **Beautiful PDF Output**: Professional styling with modern typography
- **Company Customization**: Create tailored versions for different companies
- **Easy Regeneration**: One-command PDF generation with timestamps
- **Version Control**: All files are Git-friendly markdown and CSS
- **Responsive Design**: Optimized for both screen and print

## 📋 Prerequisites

1. **Node.js** (v16 or higher)
2. **Pandoc** - Document converter
3. **WeasyPrint** - Modern CSS-to-PDF renderer

### Installation (macOS)

```bash
# Install Pandoc and WeasyPrint
brew install pandoc
brew install weasyprint

# Install Node dependencies
npm run setup
```

### Installation (Other Platforms)

- **Ubuntu/Debian**: `sudo apt install pandoc weasyprint`
- **Windows**: Download [Pandoc](https://pandoc.org/installing.html) and install WeasyPrint via pip: `pip install weasyprint`

## 🗂️ Project Structure

```
resume/
├── core_src/
│   └── core.md           # Your master resume (source of truth)
├── package.json           # Node.js dependencies
├── generate.js            # Main generation script
├── styles/
│   └── resume.css        # Default PDF styling
├── custom_src/           # Company-specific customizations
│   ├── google/
│   │   ├── google-resume.md
│   │   └── google-styles.css
│   └── microsoft/
│       ├── microsoft-resume.md
│       └── microsoft-styles.css
└── output/               # Generated PDFs
    ├── resume-latest.pdf
    ├── google-resume-latest.pdf
    └── [timestamped versions...]
```

## ⚡ Quick Start

### 1. Generate Basic Resume

```bash
# Generate PDF from core_src/core.md
npm run build
# OR
node generate.js build
```

This creates:
- `output/resume-[timestamp].pdf`
- `output/resume-latest.pdf`

### 2. Create Company-Specific Version

```bash
# Create customized version for a specific company
npm run build:company google
# OR 
node generate.js company google
```

This will:
1. Create `custom_src/google/google-resume.md` (copy of core_src/core.md)
2. Create `custom_src/google/google-styles.css` (copy of default styles)
3. Generate `output/google-resume-latest.pdf`

Now you can customize the markdown and styles for Google specifically!

### 3. List Company Versions

```bash
node generate.js list
```

### 4. Clean Output Directory

```bash
npm run clean
# OR
node generate.js clean
```

## 🎨 Customization

### Editing Content

1. **Master resume**: Edit `core_src/core.md`
2. **Company-specific**: Edit `custom_src/[company]/[company]-resume.md`

### Styling

1. **Default styles**: Edit `styles/resume.css`
2. **Company-specific**: Edit `custom/[company]/[company]-styles.css`

### CSS Variables

You can easily customize colors by editing CSS variables:

```css
:root {
  --primary-color: #2563eb;      /* Links, accents */
  --secondary-color: #64748b;    /* Dates, subtitles */
  --text-color: #1e293b;         /* Main text */
  --accent-color: #0f172a;       /* Headers, bold text */
  --border-color: #e2e8f0;       /* Section dividers */
}
```

## 📝 Workflow Examples

### Daily Usage

```bash
# Edit your resume
vim core_src/core.md

# Generate updated PDF
npm run build

# Quick check
open output/resume-latest.pdf
```

### Applying to Companies

```bash
# Create Google-specific version
node generate.js company google

# Customize for Google
vim custom_src/google/google-resume.md
vim custom_src/google/google-styles.css

# Generate Google PDF
node generate.js company google

# View result
open output/google-resume-latest.pdf
```

### Managing Multiple Applications

```bash
# Create versions for different companies
node generate.js company startup-x
node generate.js company enterprise-corp
node generate.js company agency-y

# List all versions
node generate.js list

# Generate all at once (if needed)
for company in startup-x enterprise-corp agency-y; do
  node generate.js company $company
done
```

## 🎯 Best Practices

### Content Strategy

1. **Keep core.md comprehensive** - Include all your experience
2. **Customize for companies** by:
   - Reordering sections to match job requirements
   - Highlighting relevant skills
   - Adjusting summary/objective
   - Adding/removing specific projects

### Version Control

1. **Commit core_src/core.md changes** regularly
2. **Track company customizations** in separate commits
3. **Use descriptive commit messages**:
   ```bash
   git add core_src/core.md && git commit -m "Add new React project experience"
   git add custom_src/google/ && git commit -m "Customize for Google SWE application"
   ```

### File Organization

1. **Use consistent naming**: `company-name` (lowercase, hyphenated)
2. **Document customizations** in company folders
3. **Keep output/ in .gitignore** (PDFs are generated artifacts)

## 🔧 Advanced Configuration

### Custom PDF Settings

Edit the Pandoc command in `generate.js`:

```javascript
const pandocCommand = [
  'pandoc',
  inputFile,
  '-o', finalOutputFile,
  '--pdf-engine=weasyprint',
  '--css', cssFile,
  '--standalone',
  '--self-contained',
  '--metadata', 'pagetitle="Resume"'
  // WeasyPrint handles margins through CSS
].join(' ');
```

### Alternative PDF Engines

You can use different PDF engines:

```bash
# Using LaTeX (requires LaTeX installation)
pandoc core.md -o resume.pdf --pdf-engine=pdflatex

# Using Chrome/Chromium (requires puppeteer)
pandoc core.md -o resume.pdf --pdf-engine=chrome
```

## 🐛 Troubleshooting

### Common Issues

1. **"pandoc: command not found"**
   - Install Pandoc: `brew install pandoc`

2. **"weasyprint: command not found"**
   - Install WeasyPrint: `brew install weasyprint`

3. **PDF styling looks off**
   - Check CSS file path in generate.js
   - Verify CSS syntax with web inspector

4. **Fonts not rendering**
   - Ensure Google Fonts are accessible
   - Add fallback fonts in CSS

### Debug Mode

Add `--verbose` flag to see Pandoc output:

```javascript
execSync(pandocCommand, { stdio: 'inherit' });
```

## 📄 License

MIT License - Feel free to customize for your needs!

## 🤝 Contributing

This is a personal workflow, but you're welcome to:
1. Fork for your own use
2. Suggest improvements via issues
3. Share your customizations

---

**Happy job hunting! 🎯**
