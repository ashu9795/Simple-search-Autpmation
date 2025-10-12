const { Builder, By } = require('selenium-webdriver');

(async function() {
  const driver = await new Builder().forBrowser('chrome').build();
  
  try {
    await driver.get('https://ashu9795.netlify.app/');
    console.log('Open Portfolio');

    const githubProfile = await driver.findElement(By.xpath('//*[@id="root"]/div/div[1]/div[2]/ul/li[4]'));
    await githubProfile.click();
    console.log('Clicked on Github Profile');

    const Repositories = await driver.findElement(By.xpath('/html/body/div[1]/div[4]/main/div[1]/div/div/div[2]/div/nav/a[2]'));
    await Repositories.click();
    console.log('Clicked on Repositories');
    
 
    
  
    
  } catch (error) {
    console.log('Error:', error.message);
  }
})();