const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });
    page.on('pageerror', err => {
        errors.push(err.message);
    });
    
    const filePath = 'file://' + path.resolve(__dirname, 'index.html');
    await page.goto(filePath);
    
    // Wait for game to load
    await page.waitForTimeout(2000);
    
    // Check if canvas exists
    const canvas = await page.$('#game-canvas');
    if (!canvas) {
        console.error('ERROR: Canvas not found');
        process.exit(1);
    }
    
    // Check if start button exists
    const startBtn = await page.$('#start-btn');
    if (!startBtn) {
        console.error('ERROR: Start button not found');
        process.exit(1);
    }
    
    // Click start and verify game starts
    await startBtn.click();
    await page.waitForTimeout(1000);
    
    // Check menu is hidden
    const menuHidden = await page.$eval('#menu-screen', el => el.classList.contains('hidden'));
    if (!menuHidden) {
        console.error('ERROR: Menu should be hidden after start');
        process.exit(1);
    }
    
    if (errors.length > 0) {
        console.error('Console errors found:');
        errors.forEach(e => console.error('  - ' + e));
        process.exit(1);
    }
    
    console.log('✓ Game loads successfully');
    console.log('✓ Canvas renders correctly');
    console.log('✓ Start button works');
    console.log('✓ No console errors');
    
    await browser.close();
})();