import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ASSETS_DIR = 'public/assets';

// Target max dimensions for different image types
const TARGETS = {
  // Angkatan cover photos (displayed at ~270px wide in grid)
  angkatanCover: { width: 600, quality: 75 },
  // Angkatan slide photos (displayed at ~full width, 16:9 aspect ratio)
  angkatanSlide: { width: 1200, quality: 75 },
  // Kampus logos (displayed small, ~80-120px)
  kampusLogo: { width: 300, quality: 80 },
  // Hero background
  heroBg: { width: 1920, quality: 80 },
};

// Files to optimize with their target config
const FILES_TO_OPTIMIZE = [
  // Angkatan cover photos (in public/assets/angkatan/)
  { file: 'angkatan/1.webp', target: 'angkatanCover' },
  { file: 'angkatan/2.webp', target: 'angkatanCover' },
  { file: 'angkatan/3.webp', target: 'angkatanCover' },
  { file: 'angkatan/4.webp', target: 'angkatanCover' }, // placeholder, skip
  
  // Angkatan 1 slides (in public/assets/angkatan1/)
  { file: 'angkatan1/1.webp', target: 'angkatanSlide' },
  { file: 'angkatan1/2.webp', target: 'angkatanSlide' },
  { file: 'angkatan1/3.webp', target: 'angkatanSlide' },
  { file: 'angkatan1/4.webp', target: 'angkatanSlide' },
  
  // Angkatan 2 slides (in public/assets/angkatan2/)
  { file: 'angkatan2/1.webp', target: 'angkatanSlide' },
  { file: 'angkatan2/2.webp', target: 'angkatanSlide' },
  { file: 'angkatan2/3.webp', target: 'angkatanSlide' },
  { file: 'angkatan2/4.webp', target: 'angkatanSlide' },
  
  // Angkatan 3 slides (in public/assets/angkatan3/)
  { file: 'angkatan3/1.webp', target: 'angkatanSlide' },
  { file: 'angkatan3/2.webp', target: 'angkatanSlide' },
  { file: 'angkatan3/3.webp', target: 'angkatanSlide' },
  { file: 'angkatan3/4.webp', target: 'angkatanSlide' },
  
  // Angkatan 4 slides (placeholder, skip)
  // { file: 'angkatan4/1.webp', target: 'angkatanSlide' },
  // { file: 'angkatan4/2.webp', target: 'angkatanSlide' },
  // { file: 'angkatan4/3.webp', target: 'angkatanSlide' },
  // { file: 'angkatan4/4.webp', target: 'angkatanSlide' },
  
  // Kampus logos (in public/assets/kampus/)
  { file: 'kampus/UINP.png', target: 'kampusLogo' },
  { file: 'kampus/UB.png', target: 'kampusLogo' },
  { file: 'kampus/IPB.png', target: 'kampusLogo' },
  { file: 'kampus/POLIBATAM.png', target: 'kampusLogo' },
  { file: 'kampus/UT.png', target: 'kampusLogo' },
  { file: 'kampus/UNSIL.png', target: 'kampusLogo' },
  { file: 'kampus/UNSOED.png', target: 'kampusLogo' },
  { file: 'kampus/UNTIRTA.png', target: 'kampusLogo' },
  { file: 'kampus/UNPAD.png', target: 'kampusLogo' },
  { file: 'kampus/UNILA.png', target: 'kampusLogo' },
  { file: 'kampus/ISBI.png', target: 'kampusLogo' },
  { file: 'kampus/POLINDRA.png', target: 'kampusLogo' },
  
  // Hero background
  { file: 'depan/hero-bg.webp', target: 'heroBg' },
];

async function optimizeImage(inputPath, outputPath, target) {
  const config = TARGETS[target];
  if (!config) {
    console.log(`  ⚠️  Unknown target: ${target}`);
    return null;
  }

  try {
    const statsBefore = fs.statSync(inputPath);
    const sizeBeforeKB = Math.round(statsBefore.size / 1024);

    // Check if it's a placeholder (very small)
    if (sizeBeforeKB < 10) {
      console.log(`  ⏭️  Skipping placeholder: ${path.basename(inputPath)} (${sizeBeforeKB} KB)`);
      return { skipped: true, reason: 'placeholder' };
    }

    // Write to temp file first, then replace
    const tempPath = inputPath + '.tmp';
    await sharp(inputPath)
      .resize({ width: config.width, withoutEnlargement: true })
      .webp({ quality: config.quality, effort: 6 })
      .toFile(tempPath);

    const statsAfter = fs.statSync(tempPath);
    const sizeAfterKB = Math.round(statsAfter.size / 1024);
    const reduction = Math.round((1 - statsAfter.size / statsBefore.size) * 100);

    // Replace original with optimized
    fs.renameSync(tempPath, inputPath);

    console.log(`  ✅ ${path.basename(inputPath)}: ${sizeBeforeKB} KB → ${sizeAfterKB} KB (-${reduction}%)`);
    
    return { 
      before: sizeBeforeKB, 
      after: sizeAfterKB, 
      reduction,
      inputPath,
      outputPath
    };
  } catch (error) {
    console.error(`  ❌ Error optimizing ${inputPath}:`, error.message);
    return { error: error.message };
  }
}

async function main() {
  console.log('🚀 Starting image optimization...\n');
  
  let totalBefore = 0;
  let totalAfter = 0;
  let optimized = 0;
  let skipped = 0;
  let errors = 0;

  for (const { file, target } of FILES_TO_OPTIMIZE) {
    const inputPath = path.join(ASSETS_DIR, file);
    const outputPath = inputPath; // Overwrite in place

    if (!fs.existsSync(inputPath)) {
      console.log(`  ⚠️  File not found: ${file}`);
      continue;
    }

    const result = await optimizeImage(inputPath, outputPath, target);
    
    if (result) {
      if (result.skipped) {
        skipped++;
      } else if (result.error) {
        errors++;
      } else {
        totalBefore += result.before;
        totalAfter += result.after;
        optimized++;
      }
    }
  }

  console.log('\n📊 Optimization Summary:');
  console.log(`   Files optimized: ${optimized}`);
  console.log(`   Files skipped (placeholders): ${skipped}`);
  console.log(`   Errors: ${errors}`);
  console.log(`   Total size before: ${Math.round(totalBefore / 1024)} MB (${totalBefore} KB)`);
  console.log(`   Total size after:  ${Math.round(totalAfter / 1024)} MB (${totalAfter} KB)`);
  console.log(`   Total reduction:   ${Math.round((1 - totalAfter / totalBefore) * 100)}% (${Math.round((totalBefore - totalAfter) / 1024)} MB saved)`);
}

main().catch(console.error);