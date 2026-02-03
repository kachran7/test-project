#!/usr/bin/env node

/**
 * V0 Design Import Script
 *
 * This script helps import V0.dev designs into your project structure.
 * It handles component extraction, import mapping, and file organization.
 *
 * Usage:
 *   node scripts/import-v0-design.js path/to/v0-export.zip
 *   node scripts/import-v0-design.js --url https://v0.dev/chat/...
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration
const CONFIG = {
  componentsDir: 'src/components',
  uiDir: 'src/components/ui',
  tempDir: '.v0-import-temp',
  importMap: {
    '@/components/ui': '@/components/ui',
    '@/lib/utils': '@/lib/utils',
  }
};

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}[INFO]${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}[SUCCESS]${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}[WARNING]${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}[ERROR]${colors.reset} ${msg}`),
};

/**
 * Extract zip file to temp directory
 */
function extractZip(zipPath) {
  log.info(`Extracting ${zipPath}...`);

  if (!fs.existsSync(zipPath)) {
    log.error(`File not found: ${zipPath}`);
    process.exit(1);
  }

  // Create temp directory
  if (fs.existsSync(CONFIG.tempDir)) {
    fs.rmSync(CONFIG.tempDir, { recursive: true });
  }
  fs.mkdirSync(CONFIG.tempDir, { recursive: true });

  // Extract using unzip command
  try {
    execSync(`unzip -q "${zipPath}" -d "${CONFIG.tempDir}"`, { stdio: 'inherit' });
    log.success('Extraction complete');
  } catch (error) {
    log.error('Failed to extract zip file. Make sure unzip is installed.');
    process.exit(1);
  }
}

/**
 * Find all component files in extracted directory
 */
function findComponents(dir) {
  const components = [];

  function walkDir(currentDir) {
    const files = fs.readdirSync(currentDir);

    for (const file of files) {
      const filePath = path.join(currentDir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
        components.push(filePath);
      }
    }
  }

  walkDir(dir);
  return components;
}

/**
 * Parse component file and extract metadata
 */
function parseComponent(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath);

  // Extract component name from file or export
  const exportMatch = content.match(/export\s+(?:default\s+)?(?:function|const)\s+(\w+)/);
  const componentName = exportMatch ? exportMatch[1] : fileName.replace(/\.[jt]sx?$/, '');

  // Find imports
  const imports = [];
  const importRegex = /import\s+(?:{[^}]+}|\w+)\s+from\s+['"]([^'"]+)['"]/g;
  let match;

  while ((match = importRegex.exec(content)) !== null) {
    imports.push(match[1]);
  }

  // Determine component category
  let category = 'components';
  if (fileName.toLowerCase().includes('button') ||
      fileName.toLowerCase().includes('input') ||
      fileName.toLowerCase().includes('card')) {
    category = 'ui';
  } else if (fileName.toLowerCase().includes('dashboard') ||
             fileName.toLowerCase().includes('sidebar')) {
    category = 'dashboard';
  } else if (fileName.toLowerCase().includes('hero') ||
             fileName.toLowerCase().includes('landing') ||
             fileName.toLowerCase().includes('pricing')) {
    category = 'landing';
  }

  return {
    filePath,
    fileName,
    componentName,
    imports,
    category,
    content,
  };
}

/**
 * Transform imports to match project structure
 */
function transformImports(content) {
  let transformed = content;

  // Replace common V0 import patterns
  for (const [from, to] of Object.entries(CONFIG.importMap)) {
    const regex = new RegExp(`from\\s+['"]${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`, 'g');
    transformed = transformed.replace(regex, `from '${to}'`);
  }

  // Fix relative imports
  transformed = transformed.replace(
    /from\s+['"]\.\.\/components\/ui/g,
    `from '@/components/ui`
  );

  return transformed;
}

/**
 * Copy component to appropriate directory
 */
function copyComponent(component) {
  const targetDir = path.join(CONFIG.componentsDir, component.category);

  // Ensure directory exists
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const targetPath = path.join(targetDir, component.fileName);

  // Transform and write
  const transformedContent = transformImports(component.content);
  fs.writeFileSync(targetPath, transformedContent);

  log.success(`Copied ${component.componentName} to ${targetPath}`);

  return targetPath;
}

/**
 * Generate index file for exported components
 */
function generateIndex(components) {
  const byCategory = {};

  for (const comp of components) {
    if (!byCategory[comp.category]) {
      byCategory[comp.category] = [];
    }
    byCategory[comp.category].push(comp);
  }

  for (const [category, comps] of Object.entries(byCategory)) {
    const indexPath = path.join(CONFIG.componentsDir, category, 'index.ts');
    const exports = comps.map(c =>
      `export { ${c.componentName} } from './${c.fileName.replace(/\.[jt]sx?$/, '')}';`
    ).join('\n');

    fs.writeFileSync(indexPath, exports + '\n');
    log.info(`Generated index for ${category} components`);
  }
}

/**
 * Cleanup temp files
 */
function cleanup() {
  if (fs.existsSync(CONFIG.tempDir)) {
    fs.rmSync(CONFIG.tempDir, { recursive: true });
    log.info('Cleaned up temp files');
  }
}

/**
 * Main import function
 */
async function importV0Design(input) {
  console.log('\n' + '='.repeat(50));
  console.log('  V0 Design Import Tool');
  console.log('='.repeat(50) + '\n');

  try {
    // Handle URL input (future feature)
    if (input.startsWith('http')) {
      log.warn('URL import not yet implemented. Please download the zip file manually.');
      log.info('Steps:');
      log.info('  1. Open the V0 design in your browser');
      log.info('  2. Click "Download" or export as zip');
      log.info('  3. Run: node scripts/import-v0-design.js path/to/download.zip');
      process.exit(0);
    }

    // Extract zip
    extractZip(input);

    // Find and parse components
    const componentFiles = findComponents(CONFIG.tempDir);
    log.info(`Found ${componentFiles.length} component files`);

    if (componentFiles.length === 0) {
      log.warn('No components found in the zip file');
      cleanup();
      process.exit(0);
    }

    const components = componentFiles.map(parseComponent);

    // Show what will be imported
    console.log('\nComponents to import:');
    for (const comp of components) {
      console.log(`  - ${comp.componentName} (${comp.category})`);
    }
    console.log('');

    // Copy components
    for (const comp of components) {
      copyComponent(comp);
    }

    // Generate index files
    generateIndex(components);

    // Cleanup
    cleanup();

    console.log('\n' + '='.repeat(50));
    log.success('Import complete!');
    console.log('='.repeat(50) + '\n');

    log.info('Next steps:');
    log.info('  1. Review imported components');
    log.info('  2. Install any missing dependencies');
    log.info('  3. Update imports in your pages');
    console.log('');

  } catch (error) {
    log.error(`Import failed: ${error.message}`);
    cleanup();
    process.exit(1);
  }
}

// CLI handling
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
  console.log(`
V0 Design Import Tool

Usage:
  node scripts/import-v0-design.js <zip-file>
  node scripts/import-v0-design.js --url <v0-url>

Arguments:
  <zip-file>    Path to exported V0 design zip file
  --url <url>   V0 design URL (coming soon)

Examples:
  node scripts/import-v0-design.js ./downloads/v0-design.zip
  node scripts/import-v0-design.js --url https://v0.dev/chat/abc123

Options:
  -h, --help    Show this help message
`);
  process.exit(0);
}

const input = args[0] === '--url' ? args[1] : args[0];

if (!input) {
  log.error('Please provide a zip file path or URL');
  process.exit(1);
}

importV0Design(input);
