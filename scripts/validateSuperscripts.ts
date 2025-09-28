import fs from 'fs';
import path from 'path';

// Function to extract footnote references from the draft document
function extractFootnoteReferencesFromDraft(draftPath: string): Set<number> {
  const draftContent = fs.readFileSync(draftPath, 'utf-8');
  const footnoteRegex = /\[\^(\d+)\]/g;
  const matches = draftContent.match(footnoteRegex);
  
  const footnoteNumbers = new Set<number>();
  if (matches) {
    matches.forEach(match => {
      const number = parseInt(match.replace(/[\[\]^]/g, ''), 10);
      if (!isNaN(number)) {
        footnoteNumbers.add(number);
      }
    });
  }
  
  return footnoteNumbers;
}

// Function to extract superscript references from a component file
function extractSuperscriptReferencesFromComponent(componentPath: string): { numbers: Set<number>, duplicates: number[] } {
  const componentContent = fs.readFileSync(componentPath, 'utf-8');
  // Updated regex to match the actual pattern in the components
  const superscriptRegex = /<sup>\s*<a[^>]*href="#footnote-(\d+)"[^>]*>\s*(\d+)\s*<\/a>\s*<\/sup>/g;
  const matches = componentContent.match(superscriptRegex);
  
  const superscriptNumbers = new Set<number>();
  const allNumbers: number[] = [];
  const duplicates: number[] = [];
  
  if (matches) {
    matches.forEach(match => {
      const numberMatch = match.match(/href="#footnote-(\d+)"/);
      if (numberMatch && numberMatch[1]) {
        const number = parseInt(numberMatch[1], 10);
        if (!isNaN(number)) {
          if (superscriptNumbers.has(number)) {
            // This is a duplicate
            duplicates.push(number);
          } else {
            superscriptNumbers.add(number);
          }
          allNumbers.push(number);
        }
      }
    });
  }
  
  return { numbers: superscriptNumbers, duplicates };
}

// Function to extract footnoteStart value from a component file
function extractFootnoteStartFromComponent(componentPath: string): number | null {
  const componentContent = fs.readFileSync(componentPath, 'utf-8');
  // Look for footnoteStart in the HybridPage component first (more specific)
  const hybridPageFootnoteStartRegex = /<HybridPage[\s\S]*?footnoteStart\s*=\s*\{?(\d+)\}?/;
  const defaultFootnoteStartRegex = /footnoteStart\s*=\s*(\d+)/;
  
  // Try to match HybridPage footnoteStart first
  let match = componentContent.match(hybridPageFootnoteStartRegex);
  
  // If not found, try the default footnoteStart
  if (!match) {
    match = componentContent.match(defaultFootnoteStartRegex);
  }
  
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }
  
  return null;
}

// Function to get all ESG page component files
function getESGPageComponents(componentsDir: string): string[] {
  const esgPagesDir = path.join(componentsDir, 'reports', 'esg-pages');
  const files = fs.readdirSync(esgPagesDir);
  
  // Filter for ESG page components (excluding index.ts and non-TSX files)
  return files
    .filter(file => file.endsWith('.tsx') && file !== 'index.ts' && !file.includes('HybridPage'))
    .map(file => path.join(esgPagesDir, file));
}

// Main validation function
function validateSuperscripts() {
  const workspaceRoot = '/Users/mac/Documents/GitHub/deck_creator';
  const draftPath = path.join(workspaceRoot, 'Bridging The ESG Finance Gap - Demand And Supply-Side Constraints Facing Nigerian Small And Medium-Sized Enterprises  - Draft.md');
  const componentsDir = path.join(workspaceRoot, 'components');
  
  console.log('🔍 Validating superscript references...\n');
  
  // Extract footnote references from the draft
  const draftFootnotes = extractFootnoteReferencesFromDraft(draftPath);
  console.log(`📄 Found ${draftFootnotes.size} footnote references in the draft document`);
  
  // Extract superscript references from all ESG page components
  const componentFiles = getESGPageComponents(componentsDir);
  console.log(`📦 Found ${componentFiles.length} ESG page components\n`);
  
  const componentSuperscripts = new Set<number>();
  const componentSuperscriptMap = new Map<string, { numbers: Set<number>, duplicates: number[] }>();
  
  componentFiles.forEach(file => {
    const componentName = path.basename(file, '.tsx');
    const superscripts = extractSuperscriptReferencesFromComponent(file);
    componentSuperscriptMap.set(componentName, superscripts);
    
    superscripts.numbers.forEach(num => componentSuperscripts.add(num));
  });
  
  console.log(`🔗 Found ${componentSuperscripts.size} unique superscript references in components\n`);
  
  // Check for missing footnote references
  const missingFootnotes: number[] = [];
  const draftFootnotesArray = Array.from(draftFootnotes).sort((a, b) => a - b);
  draftFootnotesArray.forEach(footnote => {
    if (!componentSuperscripts.has(footnote)) {
      missingFootnotes.push(footnote);
    }
  });
  
  // Check for extra superscript references
  const extraSuperscripts: number[] = [];
  const componentSuperscriptsArray = Array.from(componentSuperscripts).sort((a, b) => a - b);
  componentSuperscriptsArray.forEach(superscript => {
    if (!draftFootnotes.has(superscript)) {
      extraSuperscripts.push(superscript);
    }
  });
  
  // Report findings
  if (missingFootnotes.length > 0) {
    console.log(`⚠️  Missing footnote references in components: ${missingFootnotes.join(', ')}`);
  } else {
    console.log('✅ All footnote references from the draft are accounted for in component superscripts');
  }
  
  if (extraSuperscripts.length > 0) {
    console.log(`⚠️  Extra superscript references in components: ${extraSuperscripts.join(', ')}`);
  } else {
    console.log('✅ No extra superscript references found in components');
  }
  
  console.log('\n--- Component-wise Analysis ---\n');
  
  // Validate each component individually
  componentFiles.forEach(file => {
    const componentName = path.basename(file, '.tsx');
    const superscriptData = componentSuperscriptMap.get(componentName) || { numbers: new Set<number>(), duplicates: [] };
    const superscripts = superscriptData.numbers;
    const duplicates = superscriptData.duplicates;
    
    // Extract footnoteStart value
    const footnoteStart = extractFootnoteStartFromComponent(file);
    
    // Check that all superscripts in this component exist in the draft
    const invalidSuperscripts: number[] = [];
    const validSuperscripts: number[] = [];
    
    superscripts.forEach(superscript => {
      if (!draftFootnotes.has(superscript)) {
        invalidSuperscripts.push(superscript);
      } else {
        validSuperscripts.push(superscript);
      }
    });
    
    // Sort valid superscripts numerically
    const sortedValidSuperscripts = validSuperscripts.sort((a, b) => a - b);
    
    console.log(`📄 Component: ${componentName}`);
    console.log(`   Valid superscripts: ${sortedValidSuperscripts.join(', ') || 'None'}`);
    
    // Display footnoteStart value if present
    if (footnoteStart !== null) {
      console.log(`   ℹ️  Component footnoteStart: ${footnoteStart}`);
    }
    
    if (duplicates.length > 0) {
      console.log(`   ⚠️  Duplicate superscripts: ${duplicates.sort((a, b) => a - b).join(', ')}`);
    }
    
    if (invalidSuperscripts.length > 0) {
      console.log(`   ⚠️  Invalid superscripts: ${invalidSuperscripts.sort((a, b) => a - b).join(', ')}`);
    } else if (duplicates.length === 0 && sortedValidSuperscripts.length > 0) {
      console.log('   ✅ All superscripts are valid');
    } else if (duplicates.length === 0 && sortedValidSuperscripts.length === 0) {
      console.log('   ✅ All superscripts are valid');
    }
    console.log('');
  });
  
  // Summary
  console.log('--- Summary ---');
  console.log(`Total footnote references in draft: ${draftFootnotes.size}`);
  console.log(`Total unique superscript references in components: ${componentSuperscripts.size}`);
  console.log(`Missing footnote references: ${missingFootnotes.length}`);
  console.log(`Extra superscript references: ${extraSuperscripts.length}`);
  
  if (missingFootnotes.length === 0 && extraSuperscripts.length === 0) {
    console.log('\n🎉 All superscript references are consistent between the draft and components!');
    return true;
  } else {
    console.log('\n❌ Inconsistencies found in superscript references.');
    return false;
  }
}

// Run the validation
const result = validateSuperscripts();
process.exit(result ? 0 : 1);