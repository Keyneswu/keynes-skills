"""检查 sources.json 里的 skill 在上游有没有更新。只报告，不改任何文件。

用法：python scripts/check-upstream.py
退出码：0 没有变化，1 有变化，2 有的没查成
"""
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def latest_blob(source):
    folder, name = source["path"].rsplit("/", 1)
    url = f"https://api.github.com/repos/{source['repo']}/contents/{folder}"
    request = urllib.request.Request(url, headers={"User-Agent": "check-upstream"})
    with urllib.request.urlopen(request, timeout=20) as response:
        files = json.load(response)
    return next((f["sha"] for f in files if f["name"] == name), None)


def check(source):
    try:
        blob = latest_blob(source)
    except Exception as error:
        return 2, f"没查成  {source['skill']}：{error}"
    if blob == source["blob"]:
        return 0, f"没变化  {source['skill']}"
    history = f"https://github.com/{source['repo']}/commits/HEAD/{source['path']}"
    state = "有更新" if blob else "上游已删除或改名"
    return 1, f"{state}  {source['skill']}\n        {history}"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    with ThreadPoolExecutor(8) as pool:
        results = list(pool.map(check, sources))
    for _, line in results:
        print(line)
    return max(code for code, _ in results)


if __name__ == "__main__":
    sys.exit(main())
