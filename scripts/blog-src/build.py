#!/usr/bin/env python3
"""Build handytoolkit.online blog pages from authored bodies.

Source of truth for the new articles: body/<slug>.en.html, body/<slug>.ko.html
Outputs:
  <out>/blog/index.html                 English index
  <out>/blog/<slug>/index.html          English article
  <out>/ko/blog/index.html              Korean index
  <out>/ko/blog/<slug>/index.html       Korean article
Run: python3 scripts/handytoolkit-blog.py <out_dir>
"""
import json, os, re, sys, html as H

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = HERE if os.path.exists(os.path.join(HERE, "posts.json")) else os.path.join(HERE, "handytoolkit-blog")
PUB = "ca-pub-4490818204529253"
SITE = "https://handytoolkit.online"

CSS = """*{box-sizing:border-box;margin:0;padding:0}body{font-family:-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;background:#0a0a0a;color:#e5e5e5;line-height:1.75;font-size:17px}header{background:#141414;border-bottom:1px solid #262626;padding:1rem 0}nav{max-width:900px;margin:0 auto;padding:0 1.5rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.6rem}.logo{color:#0ea5e9;font-weight:700;font-size:1.3rem;text-decoration:none}nav .links a{color:#cbd5e1;text-decoration:none;margin-left:1rem;font-size:.95rem}nav .links a:hover{color:#0ea5e9}main{max-width:760px;margin:0 auto;padding:3rem 1.5rem 4rem}h1{font-size:2.1rem;line-height:1.3;margin-bottom:1rem;color:#fff}h2{font-size:1.45rem;margin:2.4rem 0 .9rem;color:#0ea5e9;line-height:1.35}h3{font-size:1.12rem;margin:1.6rem 0 .5rem;color:#f1f5f9}p{margin-bottom:1.05rem;color:#d4d4d4}ul,ol{margin:0 0 1.1rem 1.35rem;color:#d4d4d4}li{margin-bottom:.45rem}a{color:#38bdf8}strong{color:#fff}code{background:#171717;border:1px solid #2a2a2a;border-radius:4px;padding:.1rem .35rem;font-size:.92em;color:#7dd3fc}pre{background:#111;border:1px solid #262626;border-radius:8px;padding:1rem;overflow-x:auto;margin:0 0 1.2rem}pre code{background:none;border:0;padding:0;color:#cbd5e1;font-size:.88rem;line-height:1.6}table{width:100%;border-collapse:collapse;margin:0 0 1.4rem;font-size:.92rem;display:block;overflow-x:auto}th,td{border:1px solid #2a2a2a;padding:.55rem .7rem;text-align:left;vertical-align:top}th{background:#171717;color:#fff;font-weight:600}blockquote{border-left:3px solid #0ea5e9;background:#111;padding:.8rem 1rem;margin:0 0 1.2rem;color:#cbd5e1}.answer{border-left:3px solid #0ea5e9;background:#111;padding:.8rem 1rem;margin:0 0 1.6rem}.answer p{margin:0;color:#f1f5f9}.cta{border:1px solid #0ea5e9;border-radius:8px;padding:1rem 1.2rem;margin:0 0 1.8rem}.cta p{margin:0}.cta a{font-weight:600}.meta{color:#8a8a8a;font-size:.9rem;margin-bottom:1.6rem}.meta a{color:#8a8a8a}.meta a:hover{color:#0ea5e9}.tags{margin-top:2.4rem;color:#777;font-size:.85rem}.related{margin-top:2.6rem;padding-top:1.4rem;border-top:1px solid #262626}.related h2{font-size:1.15rem;margin-top:0}.related ul{list-style:none;margin-left:0}.related li{margin-bottom:.6rem}.toc{background:#111;border:1px solid #262626;border-radius:8px;padding:1rem 1.2rem;margin-bottom:2rem}.toc p{font-weight:600;color:#fff;margin-bottom:.5rem}.toc ol{margin-bottom:0;font-size:.93rem}footer{background:#141414;border-top:1px solid #262626;padding:2rem 0;text-align:center;color:#8a8a8a;font-size:.88rem}footer a{display:inline-block;color:#8a8a8a;margin:0 .6rem;text-decoration:none}footer a:hover{color:#0ea5e9}.posts{list-style:none;margin-left:0}.posts li{padding:1.2rem 0;border-bottom:1px solid #262626}.posts a.t{font-size:1.1rem;font-weight:600;text-decoration:none;color:#fff;display:block;margin-bottom:.35rem}.posts a.t:hover{color:#0ea5e9}.posts p{margin-bottom:.3rem;color:#a3a3a3;font-size:.94rem}@media(max-width:640px){h1{font-size:1.6rem}h2{font-size:1.25rem}main{padding:2rem 1.1rem 3rem}}"""

GA = ('<script async src="https://www.googletagmanager.com/gtag/js?id=G-3LYD80FR0D"></script>'
      "<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-3LYD80FR0D');</script>")
IMG = (f'<meta property="og:image" content="{SITE}/og-image.png"/><meta property="og:image:width" content="1200"/>'
       f'<meta property="og:image:height" content="630"/><meta name="twitter:card" content="summary_large_image"/>'
       f'<meta name="twitter:image" content="{SITE}/og-image.png"/>')
ADS = f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={PUB}" crossorigin="anonymous"></script>'


# Tool names and one-line purpose for the call to action; order per post is "tools" in posts.json (main tool first).
TOOLS = {
    "json-formatter": {"en": ("JSON Formatter", "check syntax and pretty-print JSON"), "ko": ("JSON 포맷터", "JSON 문법 검사와 정리")},
    "jwt-decoder": {"en": ("JWT Decoder", "read a token's header, claims and expiry"), "ko": ("JWT 디코더", "토큰의 헤더·클레임·만료 확인")},
    "base64-encoder-decoder": {"en": ("Base64 Encoder/Decoder", "convert text both ways, including URL-safe"), "ko": ("Base64 인코더/디코더", "URL-safe를 포함한 양방향 텍스트 변환")},
    "password-generator": {"en": ("Password Generator", "create random passwords and see their entropy"), "ko": ("비밀번호 생성기", "무작위 비밀번호 생성과 엔트로피 확인")},
    "uuid-generator": {"en": ("UUID Generator", "create v4 and v7 IDs in bulk"), "ko": ("UUID 생성기", "v4·v7 식별자 여러 개 한 번에 생성")},
    "hash-generator": {"en": ("Hash Generator", "calculate SHA-256, SHA-512 and MD5"), "ko": ("해시 생성기", "SHA-256·SHA-512·MD5 계산")},
}


def cta(post, lang):
    (name, does), url = TOOLS[post["tools"][0]][lang], f'/{lang}/tools/{post["tools"][0]}/'
    lead = "Try it now:" if lang == "en" else "바로 써 보기:"
    return f'<div class="cta"><p>{lead} <a href="{url}">{H.escape(name)}</a> — {H.escape(does)}</p></div>'


def tool_links(post, lang):
    return "".join(f'<li><a href="/{lang}/tools/{s}/">{H.escape(TOOLS[s][lang][0])}</a> — {H.escape(TOOLS[s][lang][1])}</li>' for s in post["tools"])


def localize(body, lang):
    """Bodies link to /ko/tools/...; English articles must open the English tool."""
    return body.replace('href="/ko/tools/', 'href="/en/tools/') if lang == "en" else body


def faq_ld(body, path):
    """FAQPage data from the visible FAQ section, so the two can never differ."""
    m = re.search(r"<h2[^>]*>(?:FAQ|자주 묻는 질문)</h2>(.*)", body, re.S)
    qa = re.findall(r"<h3>(.*?)</h3>\s*<p>(.*?)</p>", m.group(1), re.S) if m else []
    if not qa:
        raise SystemExit("no FAQ section in " + path)
    txt = lambda s: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", s))).strip()
    return {"@context": "https://schema.org", "@type": "FAQPage", "@id": SITE + path + "#faq", "mainEntity": [
        {"@type": "Question", "name": txt(q), "acceptedAnswer": {"@type": "Answer", "text": txt(a)}} for q, a in qa]}


def load():
    meta = json.load(open(os.path.join(SRC, "posts.json"), encoding="utf-8"))
    for p in meta["posts"]:
        for lang in ("en", "ko"):
            f = os.path.join(SRC, "body", f'{p["slug"]}.{lang}.html')
            p.setdefault("body", {})[lang] = open(f, encoding="utf-8").read()
    return meta


def nav(lang):
    if lang == "ko":
        return ('<header><nav><a href="/ko/" class="logo">HandyToolkit</a><div class="links">'
                '<a href="/ko/">홈</a><a href="/ko/tools/">도구</a><a href="/ko/blog/">블로그</a>'
                '<a href="/about/">소개</a></div></nav></header>')
    return ('<header><nav><a href="/en/" class="logo">HandyToolkit</a><div class="links">'
            '<a href="/en/">Home</a><a href="/en/tools/">Tools</a><a href="/blog/">Blog</a>'
            '<a href="/about/">About</a></div></nav></header>')


def footer(lang):
    if lang == "ko":
        return ('<footer><a href="/ko/">홈</a><a href="/ko/tools/">도구</a><a href="/ko/blog/">블로그</a>'
                '<a href="/ko/privacy/">개인정보 처리방침</a><a href="/ko/terms/">이용약관</a>'
                '<a href="/ko/contact/">문의</a><a href="/ko/methodology/">계산 기준과 한계</a><a href="/about/">소개</a><br/><br/>© 2026 handytoolkit.online</footer>')
    return ('<footer><a href="/en/">Home</a><a href="/en/tools/">Tools</a><a href="/blog/">Blog</a>'
            '<a href="/ko/privacy/">Privacy</a><a href="/ko/terms/">Terms</a>'
            '<a href="/ko/contact/">Contact</a><a href="/ko/methodology/">Methods (Korean)</a><a href="/about/">About</a><br/><br/>© 2026 handytoolkit.online</footer>')


def article(post, lang, allposts):
    other = "ko" if lang == "en" else "en"
    path = f'/blog/{post["slug"]}/' if lang == "en" else f'/ko/blog/{post["slug"]}/'
    alt = f'/ko/blog/{post["slug"]}/' if lang == "en" else f'/blog/{post["slug"]}/'
    t = post["title"] if lang == "en" else post["title_ko"]
    d = post["desc"] if lang == "en" else post["desc_ko"]
    kw = ", ".join(post["keywords"])
    blogpath = "/blog/" if lang == "en" else "/ko/blog/"
    ld = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": t, "description": d, "image": SITE + "/og-image.png", "inLanguage": "en" if lang == "en" else "ko",
        "author": {"@type": "Organization", "name": "HandyToolkit", "url": SITE + "/about/"},
        "publisher": {"@type": "Organization", "name": "HandyToolkit"},
        "datePublished": post["date"], "dateModified": post["updated"],
        "mainEntityOfPage": {"@type": "WebPage", "@id": SITE + path},
        "keywords": kw,
    }
    crumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + ("/en/" if lang == "en" else "/ko/")},
        {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + blogpath},
        {"@type": "ListItem", "position": 3, "name": t, "item": SITE + path}]}
    rel = [p for p in allposts if p["slug"] != post["slug"]]
    rel_html = "".join(f'<li><a href="{("/blog/" if lang=="en" else "/ko/blog/")}{p["slug"]}/">'
                       f'{p["title"] if lang=="en" else p["title_ko"]}</a></li>' for p in rel)
    back = "Back to the blog" if lang == "en" else "블로그 목록"
    read = f'{post["read"]} min read' if lang == "en" else f'{post["read_ko"]}분 읽기'
    altlabel = "한국어로 읽기" if lang == "en" else "Read in English"
    byline = f'Published {post["date"]} · Updated {post["updated"]} · HandyToolkit' if lang == "en" \
        else f'발행 {post["date"]} · 최종 수정 {post["updated"]} · HandyToolkit'
    return f"""<!DOCTYPE html><html lang="{ 'en' if lang=='en' else 'ko'}"><head><meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>{H.escape(post["seo_title"] if lang == "en" else post["seo_title_ko"])}</title>
<meta name="description" content="{H.escape(d)}"/>
<meta name="keywords" content="{H.escape(kw)}"/>
<meta name="robots" content="index,follow,max-image-preview:large"/>
<meta name="google-adsense-account" content="{PUB}"/>
<link rel="canonical" href="{SITE}{path}"/>
<link rel="alternate" hreflang="{'en' if lang=='en' else 'ko'}" href="{SITE}{path}"/>
<link rel="alternate" hreflang="{'ko' if lang=='en' else 'en'}" href="{SITE}{alt}"/>
<link rel="alternate" hreflang="x-default" href="{SITE}/blog/{post["slug"]}/"/>
<meta property="og:type" content="article"/>
<meta property="og:title" content="{H.escape(t)}"/>
<meta property="og:description" content="{H.escape(d)}"/>
<meta property="og:url" content="{SITE}{path}"/>
<meta property="og:site_name" content="HandyToolkit"/>
<meta property="article:published_time" content="{post['date']}"/>
<meta property="article:modified_time" content="{post['updated']}"/>
{IMG}
<script type="application/ld+json">{json.dumps(faq_ld(post["body"][lang], path), ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(crumb, ensure_ascii=False)}</script>
{GA}
{ADS}
<style>{CSS}</style></head><body>
{nav(lang)}
<main>
<p class="meta"><a href="{"/en/" if lang=="en" else "/ko/"}">{"Home" if lang=="en" else "홈"}</a> › <a href="{blogpath}">{'Blog' if lang=='en' else '블로그'}</a> › {H.escape(t)}</p>
<h1>{H.escape(t)}</h1>
<p class="meta">{byline} · {read} · <a href="{alt}">{altlabel}</a></p>
<div class="answer"><p><strong>{"Short answer:" if lang=="en" else "한 줄 답변:"}</strong> {H.escape(post["answer"] if lang=="en" else post["answer_ko"])}</p></div>
{cta(post, lang)}
{localize(post["body"][lang], lang)}
<p class="tags">Tags: {H.escape(kw)}</p>
<div class="related"><h2>{'Tools used in this guide' if lang=='en' else '이 글에서 쓰는 도구'}</h2><ul>{tool_links(post, lang)}</ul></div>
<div class="related"><h2>{'Keep reading' if lang=='en' else '함께 읽기'}</h2><ul>{rel_html}</ul>
<p style="margin-top:1rem"><a href="{blogpath}">← {back}</a></p></div>
</main>
{footer(lang)}
</body></html>"""


def index(meta, lang):
    posts = sorted(meta["posts"], key=lambda p: p["date"], reverse=True)
    blogpath = "/blog/" if lang == "en" else "/ko/blog/"
    title = "HandyToolkit Blog — practical guides to everyday dev tools" if lang == "en" else "HandyToolkit 블로그 — 도구를 제대로 쓰는 법"
    desc = ("Long-form, hands-on guides for the tools on HandyToolkit: passwords, JSON, JWTs, Base64 and IDs. "
            "Every article explains the failure modes, not just the clicks." if lang == "en"
            else "HandyToolkit 도구를 제대로 쓰기 위한 실전 가이드. 비밀번호, JSON, JWT, Base64, 고유 ID를 실패 사례와 함께 설명합니다.")
    items = []
    for p in posts:
        t = p["title"] if lang == "en" else p["title_ko"]
        d = p["desc"] if lang == "en" else p["desc_ko"]
        r = p["read"] if lang == "en" else p["read_ko"]
        items.append(f'<li><a class="t" href="{blogpath}{p["slug"]}/">{H.escape(t)}</a>'
                     f'<p>{H.escape(d)}</p><p>{p["date"]} · {"%d min read" % r if lang=="en" else "%d분 읽기" % r}</p></li>')
    alt = "/ko/blog/" if lang == "en" else "/blog/"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "@id": SITE + blogpath + "#page", "url": SITE + blogpath, "name": title, "description": desc, "inLanguage": lang,
         "mainEntity": {"@type": "ItemList", "itemListElement": [
             {"@type": "ListItem", "position": i + 1, "url": f'{SITE}{blogpath}{p["slug"]}/', "name": p["title"] if lang == "en" else p["title_ko"]} for i, p in enumerate(posts)]}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home" if lang == "en" else "홈", "item": f"{SITE}/{lang}/"},
            {"@type": "ListItem", "position": 2, "name": "Blog" if lang == "en" else "블로그", "item": SITE + blogpath}]}]}
    return f"""<!DOCTYPE html><html lang="{'en' if lang=='en' else 'ko'}"><head><meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>{H.escape(title)}</title><meta name="description" content="{H.escape(desc)}"/>
<meta name="robots" content="index,follow,max-image-preview:large"/>
<meta name="google-adsense-account" content="{PUB}"/>
<link rel="canonical" href="{SITE}{blogpath}"/>
<link rel="alternate" hreflang="{'en' if lang=='en' else 'ko'}" href="{SITE}{blogpath}"/>
<link rel="alternate" hreflang="{'ko' if lang=='en' else 'en'}" href="{SITE}{alt}"/>
<link rel="alternate" hreflang="x-default" href="{SITE}/blog/"/>
<meta property="og:type" content="website"/><meta property="og:site_name" content="HandyToolkit"/>
<meta property="og:title" content="{H.escape(title)}"/><meta property="og:description" content="{H.escape(desc)}"/><meta property="og:url" content="{SITE}{blogpath}"/>
{IMG}
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
{GA}
{ADS}
<style>{CSS}</style></head><body>
{nav(lang)}
<main><h1>{'HandyToolkit Blog' if lang=='en' else 'HandyToolkit 블로그'}</h1>
<p class="meta">{H.escape(desc)} <a href="{alt}">{'한국어로 읽기' if lang=='en' else 'Read in English'}</a></p>
<ul class="posts">{''.join(items)}</ul>
<p style="margin-top:2rem"><a href="/{lang}/tools/">→ {'Browse all free tools' if lang=='en' else '전체 무료 도구 보기'}</a></p>
</main>
{footer(lang)}
</body></html>"""


def main():
    out = sys.argv[1]
    meta = load()
    for lang in ("en", "ko"):
        base = os.path.join(out, "blog" if lang == "en" else "ko/blog")
        os.makedirs(base, exist_ok=True)
        open(os.path.join(base, "index.html"), "w", encoding="utf-8").write(index(meta, lang))
        for p in meta["posts"]:
            d = os.path.join(base, p["slug"])
            os.makedirs(d, exist_ok=True)
            open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(article(p, lang, meta["posts"]))
            body = re.sub(r"<[^>]+>", " ", p["body"][lang])
            words = len(body.split()) if lang == "en" else len(re.sub(r"\s+", "", body))
            print(f"{lang} {p['slug']}: {'words' if lang=='en' else 'chars'}={words}")
    print("done ->", out)


if __name__ == "__main__":
    main()
