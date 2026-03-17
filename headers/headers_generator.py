import subprocess
import json
import os

class HeadersGenerator:
    def __init__(self):
        self.headers_dir = os.path.dirname(os.path.abspath(__file__))
    
    def run_js(self, js_args):
        """执行JS文件并返回输出"""
        # 处理参数
        if isinstance(js_args, str):
            js_args = [js_args]
        
        # 构建完整路径
        js_path = os.path.join(self.headers_dir, js_args[0])
        
        # 构建命令
        cmd = ['node', js_path] + js_args[1:]
        
        try:
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                check=True
            )
            return result.stdout.strip()
        except subprocess.CalledProcessError as e:
            print(f"执行{js_args[0]}失败: {e.stderr}")
            return None
    
    def generate_headers(self, api_path, request_data):
        """按照指定顺序生成所有头信息"""
        # 1. 执行search_id.js
        search_id = self.run_js('search_id.js')
        if not search_id:
            return None
        
        # 2. 执行x_traceid.js
        traceid_output = self.run_js('x_traceid.js')
        if not traceid_output:
            return None
        
        # 解析x_traceid.js的输出，获取两个traceid
        traceid_lines = traceid_output.split('\n')
        x_b3_traceid = traceid_lines[0] if len(traceid_lines) > 0 else None
        x_xray_traceid = traceid_lines[1] if len(traceid_lines) > 1 else None
        
        if not x_b3_traceid or not x_xray_traceid:
            print("获取traceid失败")
            return None
        
        # 3. 执行X_S.js
        # 将API路径和请求数据传递给X_S.js
        import json
        x_s = self.run_js(['X_S.js', api_path, json.dumps(request_data)])
        if not x_s:
            return None
        
        # 4. 执行X_S_Common.js
        x_s_common = self.run_js('X_S_Common.js')
        if not x_s_common:
            return None
        
        # 构建headers字典
        headers = {
            'search_id': search_id,
            'x-b3-traceid': x_b3_traceid,
            'x-xray-traceid': x_xray_traceid,
            'x-s': x_s,
            'x-s-common': x_s_common,
            'x-t': str(int(self.run_js('get_timestamp.js') if os.path.exists(os.path.join(self.headers_dir, 'get_timestamp.js')) else self.get_timestamp()))
        }
        
        return headers
    
    def get_timestamp(self):
        """获取当前时间戳"""
        import time
        return int(time.time() * 1000)

if __name__ == '__main__':
    generator = HeadersGenerator()
    headers = generator.generate_headers('/api/sns/web/v1/search/notes', {'keyword': '美女', 'page': 1})
    print(headers)
