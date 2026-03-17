const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Cookie存储路径
const COOKIE_PATH = path.join(__dirname, '../login/cookies.json');

class XiaoHongShuSearch {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  // 启动浏览器
  async launchBrowser() {
    this.browser = await chromium.launch({
      headless: false,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-blink-features=AutomationControlled'
      ]
    });
    return this.browser;
  }

  // 创建新页面并加载cookies
  async createPageWithCookies() {
    if (!this.browser) {
      await this.launchBrowser();
    }

    // 创建新的context并设置userAgent
    const context = await this.browser.newContext({
      userAgent: ''
    });

    // 加载cookies
    if (fs.existsSync(COOKIE_PATH)) {
      try {
        const cookies = JSON.parse(fs.readFileSync(COOKIE_PATH, 'utf8'));
        await context.addCookies(cookies);
      } catch (error) {
        console.error('Error loading cookies:', error);
      }
    }

    this.page = await context.newPage();
    return this.page;
  }

  // 访问搜索结果页面
  async search(keyword = '美女') {
    if (!this.page) {
      await this.createPageWithCookies();
    }

    // 访问搜索结果页面，使用传入的关键词
    const encodedKeyword = encodeURIComponent(encodeURIComponent(keyword));
    const url = `https://www..com/search_result?keyword=${encodedKeyword}&source=web_explore_feed`;

    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // 等待js文件加载完成
    await this.page.waitForFunction(() => typeof window.mnsv2 === 'function');
    
    // 等待localStorage.getItem("b1")不为null
    await this.page.waitForFunction(() => localStorage.getItem("b1") !== null);
    
    // 添加延迟，确保页面完全初始化
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // 执行 window.mnsv2(f, c, s) 并获取相关值
  async executeMnsv2(f, c, s, keyword = '美女') {
    if (!this.page) {
      await this.search(keyword);
    }

    try {
      // 在浏览器中执行 window.mnsv2(f, c, s) 并获取相关值
      const { result, _dsl, b1, dsllt } = await this.page.evaluate(({f, c, s}) => {
        if (typeof window.mnsv2 === 'function') {
          const result = window.mnsv2(f, c, s);
          const _dsl = window._dsl || '';
          const b1 = localStorage.getItem("b1") || '';
          const dsllt = localStorage.getItem("dsllt") || '';
          return { result, _dsl, b1, dsllt };
        } else {
          throw new Error('window.mnsv2 函数未定义');
        }
      }, {f, c, s});
      
      // 保存获取的值到json文件
      const data = {
        _dsl,
        b1,
        dsllt
      };
      fs.writeFileSync(path.join(__dirname, 'dsl_data.json'), JSON.stringify(data, null, 2));
      
      return result;
    } catch (error) {
      console.error('执行 window.mnsv2 时出现错误:', error);
      throw error;
    }
  }

  // 关闭浏览器
  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

// 包装成符合 window.mnsv2(f, c, s) 调用方式的函数
async function mnsv2(f, c, s, keyword = '美女') {
  const searcher = new XiaoHongShuSearch();
  
  try {
    // 执行 window.mnsv2(f, c, s)
    const result = await searcher.executeMnsv2(f, c, s, keyword);
    return result;
  } catch (error) {
    console.error('执行时出现错误:', error);
    throw error;
  } finally {
    // 关闭浏览器
    await searcher.close();
  }
}

// 导出函数
module.exports = {
  mnsv2
};