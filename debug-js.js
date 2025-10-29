const webdriver = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');

(async function debugJS() {
  let driver;
  try {
    // Try Chrome first
    try {
      driver = await new webdriver.Builder()
        .forBrowser('chrome')
        .setChromeOptions(new chrome.Options().addArguments('--headless'))
        .build();
    } catch (e) {
      console.log('Chrome failed, trying Firefox:', e);
      driver = await new webdriver.Builder()
        .forBrowser('firefox')
        .setFirefoxOptions(new firefox.Options().addArguments('--headless'))
        .build();
    }

    await driver.get('http://localhost:5173');
    
    // Get console logs
    const logs = await driver.manage().logs().get('browser');
    console.log('\nBrowser console logs:');
    logs.forEach(log => console.log(`[${log.level}] ${log.message}`));

    // Check script loading
    const scripts = await driver.executeScript(function() {
      return Array.from(document.scripts).map(s => ({
        src: s.src,
        type: s.type,
        async: s.async,
        defer: s.defer
      }));
    });
    console.log('\nLoaded scripts:', scripts);

    // Get document ready state and any errors
    const readyState = await driver.executeScript('return document.readyState');
    console.log('\nDocument ready state:', readyState);
    
    const errors = await driver.executeScript(function() {
      return window.__errors || [];
    });
    if (errors.length) console.log('Captured errors:', errors);

  } catch (e) {
    console.error('Debug script error:', e);
  } finally {
    if (driver) await driver.quit();
  }
})();