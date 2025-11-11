const puppeteer = require('puppeteer');

async function renderWebsite() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set user agent to mimic a real browser
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
  
  // Navigate to the website
  await page.goto('https://www.askstarla.com/');
  
  // Wait for the page to load completely
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Get the full HTML content
  const html = await page.content();
  
  // Save the HTML to a file
  const fs = require('fs');
  fs.writeFileSync('rendered_askstarla.html', html);
  
  console.log('Website rendered and saved to rendered_askstarla.html');
  
  await browser.close();
}

renderWebsite();