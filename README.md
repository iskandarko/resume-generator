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

# Windows (using Chocolatey - https://chocolatey.org/install)
choco install -y pandoc weasyprint
npm run setup

# Windows (alternative using Scoop - https://scoop.sh/)
scoop install pandoc weasyprint
npm run setup
```

> **Note for Windows:** If you encounter any issues with WeasyPrint, you may need to install the [Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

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

Edit the company files to customize content and/or styling. Next time you run `npm run build:company google` it will generate a PDF with an updated version of this resume

### Other Commands

```bash
node generate.js list    # List all company versions
npm run clean            # Clean output directory
```
