import json
import os
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET

HOST = "xzkero.com"
KEY = "ccf654c615da6ea5e4f1ab913a203488"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
ROOT = os.path.dirname(os.path.abspath(__file__))

def load_urls():
    tree = ET.parse(os.path.join(ROOT, "sitemap.xml"))
    urls = []
    for el in tree.iter():
        if el.tag == "{http://www.sitemaps.org/schemas/sitemap/0.9}loc" and el.text:
            u = el.text.strip()
            if u.startswith(f"https://{HOST}/") and u not in urls:
                urls.append(u)
    return urls

def main():
    urls = load_urls()
    payload = {
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=data,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print(f"IndexNow HTTP {resp.status} | submitted={len(urls)} URLs")
            body = resp.read().decode("utf-8", errors="ignore").strip()
            if body:
                print("Body:", body)
    except urllib.error.HTTPError as e:
        print(f"IndexNow HTTP ERROR {e.code}: {e.reason}")
        print(e.read().decode("utf-8", errors="ignore"))
        raise

if __name__ == "__main__":
    main()
