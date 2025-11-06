const { Builder, By, Key, until } = require('selenium-webdriver');

(async function () {
  const driver = await new Builder().forBrowser('chrome').build();
  const TIMEOUT = 10000;

  try {
    console.log('[1] Starting test — building driver');

    console.log('[2] Navigating to portfolio: https://ashu9795.netlify.app/');
    await driver.get('https://ashu9795.netlify.app/');
    console.log('[2] Navigation complete');

    console.log('[3] Locating GitHub profile element (xpath)');
    const githubXpath = '//*[@id="root"]/div/div[1]/div[2]/ul/li[4]';
    await driver.wait(until.elementLocated(By.xpath(githubXpath)), TIMEOUT);
    const githubProfile = await driver.findElement(By.xpath(githubXpath));
    console.log('[3] GitHub profile element located');

    console.log('[4] Opening GitHub profile in a new tab (Ctrl+Enter)');
    await githubProfile.sendKeys(Key.CONTROL, Key.RETURN);
    console.log('[4] Sent Ctrl+Enter to element');

    console.log('[5] Waiting briefly for new tab to open');
    await driver.sleep(1000);

    console.log('[6] Getting all window handles');
    const tabs = await driver.getAllWindowHandles();
    console.log('[6] Window handles:', tabs);

    if (tabs.length < 2) {
      throw new Error('New tab was not opened. Found handles: ' + tabs.length);
    }

    console.log('[7] Switching to new tab (index 1)');
    await driver.switchTo().window(tabs[1]);
    console.log('[7] Switched to new tab');

    console.log('[8] Waiting for Repositories link on GitHub to be present');
    const repoXpath = '/html/body/div[1]/div[4]/main/div[1]/div/div/div[2]/div/nav/a[2]';
    await driver.wait(until.elementLocated(By.xpath(repoXpath)), TIMEOUT);
    const Repositories = await driver.findElement(By.xpath(repoXpath));
    console.log('[8] Repositories element located');

    console.log('[9] Clicking Repositories');
    await Repositories.click();
    console.log('[9] Clicked Repositories successfully');

    console.log('[10] Test completed successfully');
  } catch (error) {
    console.error('[ERROR] Step failed:', error && error.message ? error.message : error);
    console.error(error);
  } finally {
    console.log('[FINALLY] Quitting driver');
    await driver.quit();
    console.log('[FINALLY] Driver quit');
  }
})();
