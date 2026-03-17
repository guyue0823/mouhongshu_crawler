## 注意事项

- 本工具仅用于学习和研究目的，请勿用于商业用途
- 请遵守某红书的相关规定和robots.txt
- 一切法律责任由使用者自行承担

# 某红书数据获取工具

这是一个用于获取某红书数据的工具，支持搜索笔记和用户笔记的爬取。

## 功能特性

- 支持按关键词搜索笔记
- 支持获取用户发布的所有笔记
- 自动处理某红书的反爬机制
- 数据以JSON格式保存

## 环境要求

- Python 3.7+
- Node.js 14+
- Playwright

## 安装步骤

1. 克隆项目到本地

2. 安装Python依赖：
   ```bash
   pip install -r requirements.txt
   ```

3. 安装Playwright：
   ```bash
   playwright install
   ```

4. 安装Node.js依赖：
   ```bash
   cd headers
   npm install
   ```

## 使用方法

1. **获取Cookies**：
   - 运行 `login/get_cookie.js` 获取某红书的cookies
   - 将获取到的cookies保存到 `login/cookies.json` 文件中

2. **运行爬虫**：
   - 运行 `python main.py` 启动主程序
   - 选择要执行的操作：
     1. 运行笔记搜索爬虫
     2. 运行用户笔记爬虫

3. **查看结果**：
   - 搜索结果保存在 `search_notes` 目录中
   - 用户笔记保存在 `user_notes` 目录中

## 项目结构

```
mouhongshu_data_get/
├── headers/          # 生成请求头的相关文件
├── login/            # 登录和获取cookies的相关文件
├── spiders/          # 爬虫相关文件
├── search_notes/     # 搜索结果保存目录
├── user_notes/       # 用户笔记保存目录
├── main.py           # 主程序
└── README.md         # 项目说明
```

## 许可证

本项目采用 MIT 许可证 - 详情请参阅 LICENSE 文件
