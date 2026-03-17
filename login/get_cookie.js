const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Cookie存储路径
const COOKIE_PATH = path.join(__dirname, 'cookies.json');

class XiaoHongShuCookieGetter {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  // 启动浏览器
  async launchBrowser() {
    this.browser = await chromium.launch({
      headless: false, // 需要可视化登录
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-blink-features=AutomationControlled'
      ]
    });
    return this.browser;
  }

  // 创建新页面
  async createPage() {
    if (!this.browser) {
      await this.launchBrowser();
    }

    // 创建新的context并设置自己的userAgent
    const context = await this.browser.newContext({
      userAgent: ''
    });

    this.page = await context.newPage();
    return this.page;
  }

  // 保存cookie
  async saveCookies() {
    if (this.page) {
      const cookies = await this.page.context().cookies();
      fs.writeFileSync(COOKIE_PATH, JSON.stringify(cookies, null, 2));
      return cookies;
    }
    return null;
  }

  // 获取cookie
  async getCookies() {
    if (fs.existsSync(COOKIE_PATH)) {
      try {
        const cookies = JSON.parse(fs.readFileSync(COOKIE_PATH, 'utf8'));
        return cookies;
      } catch (error) {
        console.error('Error loading cookies:', error);
        return null;
      }
    }
    return null;
  }

  // 登录并获取cookie
  async loginAndGetCookie() {
    if (!this.page) {
      await this.createPage();
    }

    // 导航到登录页
    await this.page.goto('https://www..com/login', {
      waitUntil: 'networkidle',
      timeout: 60000
    });

    // 使用更灵活的URL匹配模式，等待登录成功
    try {
      console.log('登录时间最多为5分钟，登录后关闭浏览器即可保存cookies.json,不用等待')
      await this.page.waitForURL('**/.com/**', {
        timeout: 300000
      });
    } catch (error) {}

    // 保存cookie
    const cookies = await this.saveCookies();

    // 关闭浏览器
    await this.close();

    return cookies;
  }

  // 关闭浏览器
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
    }
  }
}

async function main() {
  const cookieGetter = new XiaoHongShuCookieGetter();
  
  try {
    console.log('开始获取cookie...');
    
    // 登录并获取cookie
    const cookies = await cookieGetter.loginAndGetCookie();
    
    if (cookies) {
      console.log('Cookie已保存到 cookies.json 文件');
    } else {
      console.log('Cookie获取失败');
    }
  } catch (error) {
    console.error('获取cookie时出现错误:', error);
  } finally {
    // 确保浏览器已关闭
    await cookieGetter.close();
  }
}

// 运行示例
main();