# Resume Generator

Generate beautiful PDF resumes from Markdown with company-specific customizations. Built with **Pandoc** (Markdown to PDF conversion), **WeasyPrint** (CSS-based PDF rendering), and Node.js utilities including **Commander** (CLI parsing), **Chalk** (terminal styling), **dotenv** (environment variables), and **fs-extra** (file operations).

## Setup

### Prerequisites

```bash
# macOS
brew install pandoc weasyprint
npm run setup

# Ubuntu/Debian
sudo apt install pandoc weasyprint
npm run setup
```

### Environment Variables

```bash
cp .env.example .env
# Edit .env with your name (e.g., USER_NAME=john)
```

## Usage

### Generate Resume

```bash
# Generate from core_src/core.md
npm run build
```

Creates: `output/resume-latest.pdf`

### Company-Specific Version

```bash
# Create and build for a company
npm run build:company google
```

This will:
1. Copy `core_src/core.md` → `custom_src/google/google-resume.md`
2. Copy default styles → `custom_src/google/google-styles.css`
3. Generate `output/google-resume-latest.pdf`

Edit the company files to customize content and styling.

### Other Commands

```bash
node generate.js list    # List all company versions
npm run clean            # Clean output directory
```

## Troubleshooting

- **"pandoc: command not found"**: Install with `brew install pandoc`
- **"weasyprint: command not found"**: Install with `brew install weasyprint`
- **Styling issues**: Check CSS file paths and syntax
