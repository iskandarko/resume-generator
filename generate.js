#!/usr/bin/env node

require('dotenv').config();
const { program } = require('commander');
const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');
const chalk = require('chalk');

// Configuration
const CONFIG = {
  sourceFile: 'core_src/core.md',
  outputDir: 'output',
  stylesDir: 'styles',
  customDir: 'custom_src',
  defaultStyle: 'resume.css'
};

const USER_NAME = process.env.USER_NAME || '';

// Ensure required directories exist
async function setupDirectories() {
  await fs.ensureDir(CONFIG.outputDir);
  await fs.ensureDir(CONFIG.customDir);
}

// Check if required tools are installed
function checkRequiredTools() {
  try {
    execSync('pandoc --version', { stdio: 'pipe' });
    execSync('weasyprint --version', { stdio: 'pipe' });
    return { pandoc: true, weasyprint: true };
  } catch (error) {
    try {
      execSync('pandoc --version', { stdio: 'pipe' });
      return { pandoc: true, weasyprint: false };
    } catch (e) {
      return { pandoc: false, weasyprint: false };
    }
  }
}

// Generate PDF using Pandoc
async function generatePDF(inputFile, outputFile, cssFile, company = null, type = 'resume') {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const finalOutputFile = company 
    ? `${CONFIG.outputDir}/${USER_NAME ? USER_NAME + '-' : ''}${company}-${type}-${timestamp}.pdf`
    : `${CONFIG.outputDir}/${USER_NAME ? USER_NAME + '-' : ''}${type}-${timestamp}.pdf`;

  console.log(chalk.blue(`📄 Generating ${type} PDF: ${finalOutputFile}`));

  try {
    const pageTitle = type === 'cover-letter' ? 'Cover Letter' : 'Resume';
    const pandocCommand = [
      'pandoc',
      inputFile,
      '-o', finalOutputFile,
      '--pdf-engine=weasyprint',
      '--css', cssFile,
      '--standalone',
      '--self-contained',
      '--metadata', `pagetitle="${pageTitle}"`
    ].join(' ');

    execSync(pandocCommand, { stdio: 'inherit' });
    
    // Also create a latest version without timestamp
    const latestFile = company 
      ? `${CONFIG.outputDir}/${USER_NAME ? USER_NAME + '-' : ''}${company}-${type}.pdf`
      : `${CONFIG.outputDir}/${USER_NAME ? USER_NAME + '-' : ''}${type}.pdf`;

    await fs.copy(finalOutputFile, latestFile);
    
    console.log(chalk.green(`✅ ${pageTitle} PDF generated successfully!`));
    console.log(chalk.gray(`   📁 ${finalOutputFile}`));
    console.log(chalk.gray(`   📁 ${latestFile}`));
    
    return { timestamped: finalOutputFile, latest: latestFile };
  } catch (error) {
    console.error(chalk.red(`❌ Error generating ${type} PDF:`), error.message);
    throw error;
  }
}

// Create company-specific resume and cover letter
async function createCompanyFiles(company) {
  const customDir = path.join(CONFIG.customDir, company);
  const customMarkdown = path.join(customDir, `${company}-resume.md`);
  const customCoverLetter = path.join(customDir, `${company}-cover-letter.md`);
  const customCSS = path.join(customDir, `${company}-styles.css`);
  
  await fs.ensureDir(customDir);
  
  // Copy base files if they don't exist
  if (!await fs.pathExists(customMarkdown)) {
    await fs.copy(CONFIG.sourceFile, customMarkdown);
    console.log(chalk.yellow(`📝 Created company-specific resume: ${customMarkdown}`));
    console.log(chalk.gray(`   You can now customize this file for ${company}`));
  }
  
  if (!await fs.pathExists(customCoverLetter)) {
    // Create a basic cover letter template if it doesn't exist
    const coverLetterTemplate = `# Cover Letter for ${company}\n\nDear Hiring Team,\n\n[Your cover letter content here]\n\nSincerely,\n[Your Name]`;
    await fs.writeFile(customCoverLetter, coverLetterTemplate);
    console.log(chalk.yellow(`📝 Created company-specific cover letter template: ${customCoverLetter}`));
    console.log(chalk.gray(`   You can now customize this file for ${company}`));
  }
  
  if (!await fs.pathExists(customCSS)) {
    await fs.copy(path.join(CONFIG.stylesDir, CONFIG.defaultStyle), customCSS);
    console.log(chalk.yellow(`🎨 Created company-specific styles: ${customCSS}`));
    console.log(chalk.gray(`   You can customize the styling for ${company}`));
  }
  
  return { 
    resumeMarkdown: customMarkdown, 
    coverLetterMarkdown: customCoverLetter,
    css: customCSS 
  };
}

// List available company versions
async function listCompanyVersions() {
  const customDirs = await fs.readdir(CONFIG.customDir).catch(() => []);
  const companies = customDirs.filter(dir => 
    fs.statSync(path.join(CONFIG.customDir, dir)).isDirectory()
  );
  
  if (companies.length === 0) {
    console.log(chalk.yellow('📁 No company-specific versions found.'));
    console.log(chalk.gray('   Use --company <name> to create one.'));
    return;
  }
  
  console.log(chalk.blue('📁 Available company versions:'));
  companies.forEach(company => {
    console.log(chalk.gray(`   • ${company}`));
  });
}

// Main execution
async function main() {
  program
    .name('resume-generator')
    .description('Generate beautiful PDF resumes from Markdown')
    .version('1.0.0');

  program
    .command('build')
    .description('Generate PDF from core resume')
    .action(async () => {
      try {
        await setupDirectories();
        
        const tools = checkRequiredTools();
        if (!tools.pandoc || !tools.weasyprint) {
          console.error(chalk.red('❌ Required tools are missing. Please install:'));
          if (!tools.pandoc) console.error(chalk.gray('   macOS: brew install pandoc'));
          if (!tools.weasyprint) console.error(chalk.gray('   macOS: brew install weasyprint'));
          process.exit(1);
        }
        
        if (!await fs.pathExists(CONFIG.sourceFile)) {
          console.error(chalk.red(`❌ Source file not found: ${CONFIG.sourceFile}`));
          process.exit(1);
        }
        
        const cssFile = path.join(CONFIG.stylesDir, CONFIG.defaultStyle);
        if (!await fs.pathExists(cssFile)) {
          console.error(chalk.red(`❌ CSS file not found: ${cssFile}`));
          process.exit(1);
        }
        
        await generatePDF(CONFIG.sourceFile, null, cssFile);
      } catch (error) {
        console.error(chalk.red('❌ Build failed:'), error.message);
        process.exit(1);
      }
    });

  program
    .command('company')
    .description('Generate company-specific PDF')
    .argument('<name>', 'Company name')
    .action(async (company) => {
      try {
        await setupDirectories();
        
        const tools = checkRequiredTools();
        if (!tools.pandoc || !tools.weasyprint) {
          console.error(chalk.red('❌ Required tools are missing. Please install:'));
          if (!tools.pandoc) console.error(chalk.gray('   macOS: brew install pandoc'));
          if (!tools.weasyprint) console.error(chalk.gray('   macOS: brew install weasyprint'));
          process.exit(1);
        }
        
        const files = await createCompanyFiles(company);
        
        // Generate resume PDF
        await generatePDF(files.resumeMarkdown, null, files.css, company, 'resume');
        
        // Generate cover letter PDF if it exists and has content
        if (await fs.pathExists(files.coverLetterMarkdown)) {
          const coverLetterContent = await fs.readFile(files.coverLetterMarkdown, 'utf8');
          // Only generate if it's not just the template
          if (!coverLetterContent.includes('[Your cover letter content here]')) {
            await generatePDF(files.coverLetterMarkdown, null, files.css, company, 'cover-letter');
          } else {
            console.log(chalk.yellow(`📝 Cover letter template found. Customize ${files.coverLetterMarkdown} and run again to generate PDF.`));
          }
        }
      } catch (error) {
        console.error(chalk.red('❌ Company build failed:'), error.message);
        process.exit(1);
      }
    });

  program
    .command('list')
    .description('List available company versions')
    .action(listCompanyVersions);

  program
    .command('clean')
    .description('Clean output directory')
    .action(async () => {
      try {
        await fs.emptyDir(CONFIG.outputDir);
        console.log(chalk.green('🧹 Output directory cleaned!'));
      } catch (error) {
        console.error(chalk.red('❌ Clean failed:'), error.message);
      }
    });

  await program.parseAsync();
}

if (require.main === module) {
  main().catch(error => {
    console.error(chalk.red('❌ Fatal error:'), error);
    process.exit(1);
  });
}

module.exports = { generatePDF, createCompanyFiles };
