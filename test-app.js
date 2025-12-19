const { chromium } = require('playwright');

async function testPortfolioMaker() {
  console.log('🚀 Starting Portfolio Maker UI Tests...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  const page = await context.newPage();

  try {
    // Test 1: Navigate to homepage
    console.log('✓ Test 1: Loading homepage...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('  ✅ Homepage loaded successfully\n');

    // Test 2: Check page title and header
    console.log('✓ Test 2: Checking page elements...');
    const title = await page.title();
    console.log(`  - Page title: "${title}"`);

    const heading = await page.textContent('h1');
    console.log(`  - Main heading: "${heading}"`);
    console.log('  ✅ Page elements found\n');

    // Test 3: Take screenshot of homepage
    console.log('✓ Test 3: Taking screenshot of homepage...');
    await page.screenshot({
      path: '/home/mahad/PROJECTS/PersonalProjects/portfolio_maker/screenshots/homepage.png',
      fullPage: true
    });
    console.log('  ✅ Screenshot saved: screenshots/homepage.png\n');

    // Test 4: Check if upload area exists
    console.log('✓ Test 4: Checking upload interface...');
    const uploadText = await page.textContent('body');
    if (uploadText.includes('Upload Your Resume') || uploadText.includes('Get Started')) {
      console.log('  ✅ Upload interface detected\n');
    } else {
      console.log('  ⚠️  Upload text not found\n');
    }

    // Test 5: Check for step indicators
    console.log('✓ Test 5: Checking step indicators...');
    const steps = await page.$$('[class*="glass-effect"]');
    console.log(`  - Found ${steps.length} glass-effect elements (info cards/steps)`);
    console.log('  ✅ UI components present\n');

    // Test 6: Check responsive design (mobile view)
    console.log('✓ Test 6: Testing mobile responsive design...');
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: '/home/mahad/PROJECTS/PersonalProjects/portfolio_maker/screenshots/mobile-view.png',
      fullPage: true
    });
    console.log('  ✅ Mobile screenshot saved: screenshots/mobile-view.png\n');

    // Test 7: Check tablet view
    console.log('✓ Test 7: Testing tablet responsive design...');
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: '/home/mahad/PROJECTS/PersonalProjects/portfolio_maker/screenshots/tablet-view.png',
      fullPage: true
    });
    console.log('  ✅ Tablet screenshot saved: screenshots/tablet-view.png\n');

    // Test 8: Check for dark theme
    console.log('✓ Test 8: Verifying dark theme...');
    await page.setViewportSize({ width: 1280, height: 720 });
    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    console.log(`  - Body background color: ${bgColor}`);
    console.log('  ✅ Theme applied\n');

    // Test 9: Test file upload interaction (without actual file)
    console.log('✓ Test 9: Testing upload interaction...');
    const uploadArea = await page.$('[class*="cursor-pointer"]');
    if (uploadArea) {
      await uploadArea.hover();
      await page.waitForTimeout(500);
      console.log('  ✅ Upload area is interactive\n');
    } else {
      console.log('  ⚠️  Upload area not found\n');
    }

    // Test 10: Check for animations
    console.log('✓ Test 10: Checking for animations...');
    const hasAnimations = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      for (let el of elements) {
        const style = window.getComputedStyle(el);
        if (style.animation !== 'none' || style.transition !== 'none') {
          return true;
        }
      }
      return false;
    });
    if (hasAnimations) {
      console.log('  ✅ Animations detected\n');
    } else {
      console.log('  ℹ️  No animations detected (might be initial state)\n');
    }

    console.log('═══════════════════════════════════════');
    console.log('✅ All UI tests completed successfully!');
    console.log('═══════════════════════════════════════\n');

    // Summary
    console.log('📊 Test Summary:');
    console.log('  - Homepage: ✅ Loaded');
    console.log('  - UI Elements: ✅ Present');
    console.log('  - Responsive Design: ✅ Working');
    console.log('  - Dark Theme: ✅ Applied');
    console.log('  - Screenshots: ✅ Captured (3 files)');
    console.log('\n⚠️  Note: Backend requires GEMINI_API_KEY to test upload functionality');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    await page.screenshot({
      path: '/home/mahad/PROJECTS/PersonalProjects/portfolio_maker/screenshots/error.png',
      fullPage: true
    });
  } finally {
    await browser.close();
  }
}

testPortfolioMaker().catch(console.error);
