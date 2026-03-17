import requests
import sys
import os
import json

# 添加项目根目录到Python路径
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from headers.headers_generator import HeadersGenerator

def load_cookies():
    cookies_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "login", "cookies.json")
    if os.path.exists(cookies_file):
        with open(cookies_file, "r", encoding="utf-8") as f:
            cookies_data = json.load(f)
            # 转换为字典格式
            cookies = {}
            for cookie in cookies_data:
                cookies[cookie.get('name')] = cookie.get('value')
            return cookies
    else:
        print(f"cookies文件不存在: {cookies_file}")
        print("请先运行get_cookie.js获取cookies并保存到login/cookies.json")
        return None

def run_note_spider(keyword='美女', page=1, page_size=20):
    cookies = load_cookies()
    if not cookies:
        return False

    # 基础headers
    base_headers = {}

    # 生成请求数据
    json_data = {
        'keyword': keyword,
        'page': page,
        'page_size': page_size,
        'sort': 'general',
        'note_type': 0,
        'ext_flags': [],
        'geo': '',
        'image_formats': [
            'jpg',
            'webp',
            'avif',
        ],
    }

    # 生成动态headers
    generator = HeadersGenerator()
    api_path = '/api/sns/web/v1/search/notes'
    dynamic_headers = generator.generate_headers(api_path, json_data)

    if dynamic_headers:
        # 合并基础headers和动态headers
        headers = {**base_headers, **dynamic_headers}
        
        # 更新search_id
        json_data['search_id'] = dynamic_headers.get('search_id', json_data.get('search_id'))
        
        # 发送请求
        response = requests.post(
            'https://edith..com/api/sns/web/v1/search/notes',
            cookies=cookies,
            headers=headers,
            json=json_data,
        )
        data=response.json()
        current_dir = os.path.dirname(os.path.abspath(__file__))
        parent_dir = os.path.dirname(current_dir)
        save_path = os.path.join(parent_dir, 'search_notes', f'{keyword}.json')
        with open(save_path,'w',encoding='utf-8') as f:
            json.dump(data,f,ensure_ascii=False,indent=4)
        print(f"{keyword}.json保存成功！")
        return True
    else:
        print("生成headers失败")
        return False

if __name__ == "__main__":
    run_note_spider()



