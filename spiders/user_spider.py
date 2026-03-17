import json
import os
import random
from playwright.sync_api import sync_playwright

def run_combined_spider(keyword):
    # 存储捕获的网络请求
    user_posted_requests = []
    notes_requests = []
    user_info = None

    # cookies文件路径
    cookies_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "login", "cookies.json")

    # 保存目录
    SAVE_DIR = os.path.join("./user_notes", keyword)

    # 确保保存目录存在
    if not os.path.exists(SAVE_DIR):
        os.makedirs(SAVE_DIR, exist_ok=True)

    # 加载cookies的函数
    def load_cookies(context):
        if os.path.exists(cookies_file):
            with open(cookies_file, "r", encoding="utf-8") as f:
                cookies = json.load(f)
            context.add_cookies(cookies)
        else:
            print(f"cookies文件不存在: {cookies_file}")

    # 网络请求监听函数
    def handle_response(response):
        # 捕获notes请求
        if "notes" in response.url and response.request.resource_type == "xhr":
            try:
                notes_requests.append({
                    "url": response.url,
                    "status": response.status,
                    "body": response.text() if response.status == 200 else None
                })
            except Exception as e:
                # 捕获可能的错误，如浏览器已关闭
                pass
        # 捕获user_posted请求
        elif "user_posted" in response.url:
            user_posted_requests.append({
                "url": response.url,
                "status": response.status,
                "headers": dict(response.headers),
                "body": response.text() if response.status == 200 else None
            })

    # 保存响应到文件
    def save_response_to_file(response_data, index):
        # 生成文件名
        filename = os.path.join(SAVE_DIR, f"{keyword}_{index}.json")
        # 准备保存的数据
        save_data = {
            "url": response_data["url"],
            "status": response_data["status"],
            "headers": response_data["headers"]
        }
        # 如果有响应体，添加到保存数据中
        if response_data["body"]:
            try:
                # 尝试解析为JSON
                save_data["body"] = json.loads(response_data["body"])
            except json.JSONDecodeError:
                # 如果不是JSON，直接保存
                save_data["body"] = response_data["body"]
        # 保存到文件
        with open(filename, "w", encoding="utf-8") as f:
            json.dump(save_data, f, ensure_ascii=False, indent=2)

    with sync_playwright() as p:
        # 启动Chromium浏览器
        browser = p.chromium.launch(
            headless=False,  # 非无头模式，方便查看
            slow_mo=0,  # 取消放慢操作
            args=[
                "--disable-extensions",
                "--disable-gpu",
                "--no-sandbox",
                "--disable-dev-shm-usage"
            ]  # 优化启动参数
        )

        # 创建新的浏览器上下文
        context = browser.new_context()

        # 加载cookies
        load_cookies(context)

        # 创建新页面
        page = context.new_page()

        # 监听网络响应
        page.on("response", handle_response)

        try:
            # 1. 首先访问搜索页面，获取用户的user_id和xsec_token
            search_url = f"https://www..com/search_result/?keyword={keyword}&source=web_explore_feed&type=51"
            page.goto(search_url, wait_until="networkidle")
            # 等待适当的时间，确保所有notes请求完成
            page.wait_for_timeout(1500)

            # 解析notes响应，获取用户信息
            for req in notes_requests:
                if req["body"]:
                    try:
                        json_data = json.loads(req["body"])
                        # 遍历items，查找nickname为keyword的用户
                        if "data" in json_data and "items" in json_data["data"]:
                            items = json_data["data"]["items"]
                            for item in items:
                                if "note_card" in item and "user" in item["note_card"]:
                                    user = item["note_card"]["user"]
                                    if "nickname" in user and user["nickname"] == keyword:
                                        user_id = user.get("user_id", "未找到")
                                        xsec_token = user.get("xsec_token", "未找到")
                                        user_info = {"user_id": user_id, "xsec_token": xsec_token}
                                        # 找到后就退出循环，避免重复输出
                                        break
                                if user_info:
                                    break
                            if user_info:
                                break
                    except json.JSONDecodeError:
                        print("Failed to parse JSON response")

            # 2. 如果找到用户信息，访问用户页面获取user_posted数据
            if user_info and user_info["user_id"] != "未找到" and user_info["xsec_token"] != "未找到":
                user_url = f"https://www..com/user/profile/{user_info['user_id']}?xsec_token={user_info['xsec_token']}&xsec_source=pc_search"
                page.goto(user_url, wait_until="networkidle")

                # 初始页面高度
                last_height = page.evaluate("document.body.scrollHeight")
                # 连续未变化次数（防止单次加载延迟导致提前退出）
                no_change_count = 0
                # 最大连续未变化次数阈值
                max_no_change = 3
                # 累计滑动距离（核心新增：记录总滚动像素）
                total_scroll_distance = 0
                # 滑动距离上限
                max_scroll_distance = 10000

                while True:
                    # 1. 先判断累计滑动距离是否超过阈值，超过则直接停止
                    if total_scroll_distance >= max_scroll_distance:
                        break

                    # 2. 更小的随机滚动步长，实现缓慢滚动（100-400像素）
                    scroll_step = random.randint(400, 800)
                    # 累加本次滚动步长到总距离
                    total_scroll_distance += scroll_step

                    # 3. 使用平滑滚动代替瞬间滚动
                    page.evaluate(f"""
                        // 平滑滚动指定距离
                        window.scrollBy({{
                            top: {scroll_step},
                            left: 0,
                            behavior: 'smooth' // 关键：平滑滚动，模拟真人操作
                        }});
                    """)

                    # 4. 随机等待时间（更贴近真人的等待间隔：1-3秒）
                    wait_time = random.uniform(0.3, 0.8)  # 使用浮点数，等待更细腻
                    page.wait_for_timeout(int(wait_time * 1000))  # 转换为毫秒

                    # 5. 检查页面高度是否变化（原有的到底部判断）
                    new_height = page.evaluate("document.body.scrollHeight")
                    if new_height == last_height:
                        no_change_count += 1
                        # 连续多次高度未变化，判定为到底部
                        if no_change_count >= max_no_change:
                            # 最后滚动到最底部（确保完全到底）
                            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                            break
                    else:
                        # 高度变化，重置计数
                        no_change_count = 0
                        last_height = new_height
        except Exception as e:
            print(f"访问页面时出错: {e}")
        finally:
            # 关闭浏览器
            browser.close()

    # 保存响应到文件
    for i, req in enumerate(user_posted_requests):
        save_response_to_file(req, i + 1)

    # 输出共获取多少个json文件
    print(f"共获取 {len(user_posted_requests)} 个notes文件")
    return user_info

if __name__ == "__main__":
    run_combined_spider()