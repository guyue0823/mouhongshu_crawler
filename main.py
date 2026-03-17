import os
from spiders.note_spider import run_note_spider
from spiders.user_spider import run_combined_spider

def main():
    print("1. 运行笔记搜索爬虫")
    print("2. 运行用户笔记爬虫")
    
    choice = input("请选择操作 (1-2): ")
    
    if choice == "1":
        keyword = input("请输入搜索关键词 : ")
        
        print(f"开始运行笔记搜索爬虫，关键词: {keyword}")
        run_note_spider(keyword=keyword)
        
    elif choice == "2":
        nick_name = input("请输入用户名 : ")
        print(f"开始运行用户笔记爬虫，用户名: {nick_name}")
        run_combined_spider(keyword=nick_name)

    else:
        print("无效选择，请重新输入")
        main()

if __name__ == "__main__":
    main()
