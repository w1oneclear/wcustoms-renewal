# 월간 뉴스레터 페이지 생성: tools/newsletters.json → newsletter-YYYY-MM.html, newsletter-data.js, sitemap.xml
# 사용: python3 tools/newsletter.py && node tools/prerender.mjs   (저장소 루트에서)
# 표지는 newsletter/cover-YYYY-MM.webp 로 먼저 넣어 둡니다.
# PDF는 저장소에 넣지 않습니다. 신청 폼이 FORM_API(tools/apps-script/newsletter.gs 웹 앱)를 거쳐 회사 드라이브의 PDF를 메일로 보냅니다.
import json, os, re
from html import escape as e
S = 'https://wcustoms.com/'
MON = 'January February March April May June July August September October November December'.split()
FORM_API = 'https://script.google.com/macros/s/AKfycbz0hU_BpVFdDSECRuZgz_EPVwBQUXmpJBtRSdztO8esLA8FRvkf78bch-_naNjZ0j_M/exec'  # 웹 앱 주소. 비어 있으면 신청 폼 대신 저장소의 PDF 링크를 보여 줍니다.
N = sorted(json.load(open('tools/newsletters.json', encoding='utf-8')), key=lambda n: n['id'], reverse=True)
news = open('news.html', encoding='utf-8').read()
ver = lambda f: re.search(re.escape(f) + r'\?v=[\w]+', news).group(0)
naver = re.search(r'<meta name="naver-site-verification"[^>]*>', news).group(0)

FORM = """  <section class="nf" id="get">
   <h2 data-k="f_t">PDF 전체를 메일로 받아 보세요</h2>
   <p data-k="f_d">아래 정보를 남겨 주시면 {name} PDF를 바로 보내드립니다.</p>
   <form class="fm" id="nf" data-api="{api}" data-issue="{id}" novalidate>
    <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="f"><span data-k="f_co">회사명 *</span><input type="text" name="co" required maxlength="100" autocomplete="organization"></label>
    <label class="f"><span data-k="f_nm">성함 *</span><input type="text" name="nm" required maxlength="50" autocomplete="name"></label>
    <label class="f full"><span data-k="f_em">이메일 *</span><input type="email" name="em" required maxlength="200" autocomplete="email"></label>
    <div class="agree full"><b data-k="f_a">개인정보 수집·이용 동의</b><p data-k="f_ad">수집 항목: 회사명, 성함, 이메일 · 이용 목적: 뉴스레터 PDF 발송과 신청 내역 관리 · 보유 기간: 신청일부터 1년(아래 수신에 동의하시면 동의 철회 시까지). 동의를 거부할 수 있으나 PDF를 보내드릴 수 없습니다. 자세한 내용은 <a href="privacy.html" target="_blank">개인정보처리방침</a>을 확인해 주세요.</p>
     <label><input type="checkbox" name="ag" required> <span data-k="f_ac">위 내용에 동의합니다 (필수)</span></label>
     <hr>
     <label><input type="checkbox" name="ad"> <span data-k="f_ma">매월 뉴스레터와 관세·통상 소식(광고성 정보)을 이메일로 받겠습니다 (선택)</span></label>
     <p data-k="f_md">동의하지 않아도 PDF는 받으실 수 있으며, 언제든 수신을 거부할 수 있습니다.</p></div>
    <div class="full"><button class="btn p" type="submit" data-k="f_b">PDF 받기</button></div>
   </form>
   <div id="nres" aria-live="polite"></div>
  </section>
"""
FORM_EN = dict(f_t='Get the full PDF by email', f_d='Leave your details and we will email you this issue right away. The PDF is in Korean.', f_co='Company *', f_nm='Name *', f_em='Email *', f_a='Consent to collect and use personal data',
               f_ad='Items: company, name, email · Purpose: sending the newsletter PDF and managing requests · Retention: one year from your request (or, if you opt in below, until you withdraw). You may decline, but we will then be unable to send the PDF. See our <a href="privacy.html" target="_blank">privacy policy</a>.',
               f_ac='I agree (required)', f_ma='Email me the monthly newsletter and customs and trade updates, which may include advertising (optional)', f_md='You can get the PDF without opting in, and you can unsubscribe at any time.', f_b='Get the PDF')
FORM_JA = dict(f_t='PDF全文をメールでお届けします', f_d='下記をご入力いただくと、今号のPDFをすぐにお送りします。PDFは韓国語です。', f_co='会社名 *', f_nm='お名前 *', f_em='メールアドレス *', f_a='個人情報の収集・利用への同意',
               f_ad='収集項目:会社名、お名前、メールアドレス · 利用目的:ニュースレターPDFの送信とお申込み履歴の管理 · 保有期間:お申込み日から1年(下記の受信に同意された場合は撤回まで)。同意を拒否できますが、その場合PDFをお送りできません。詳しくは<a href="privacy.html" target="_blank">個人情報保護方針</a>をご確認ください。',
               f_ac='上記に同意します(必須)', f_ma='毎月のニュースレターと関税・通商のお知らせ(広告を含む)をメールで受け取ります(任意)', f_md='同意されなくてもPDFはお受け取りいただけます。いつでも配信を停止できます。', f_b='PDFを受け取る')

def page(i, n):
    name = f"{n['year']}년 {n['month']}월호"
    title = f'{name} 관세·통상 뉴스레터 · 관세법인 더블유'
    url = f"{S}newsletter-{n['id']}.html"
    pdf = f"newsletter/w-newsletter-{n['id']}.pdf"
    cover = f"newsletter/cover-{n['id']}.webp"
    assert os.path.exists(cover), cover
    # 공개 저장소에 PDF가 있으면 신청 없이 받을 수 있으므로 막습니다.
    assert os.path.exists(pdf) != bool(FORM_API), f'{pdf}: FORM_API가 있으면 PDF를 빼고, 없으면 넣어야 합니다'
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': ['LegalService', 'Organization'], '@id': S + '#org', 'name': '관세법인 더블유', 'url': S},
        {'@type': 'Article', '@id': url, 'url': url, 'headline': f'{name} 관세·통상 뉴스레터', 'description': n['desc'], 'image': S + cover,
         'datePublished': n['id'], 'inLanguage': 'ko-KR', 'author': {'@id': S + '#org'}, 'publisher': {'@id': S + '#org'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': '홈', 'item': S},
            {'@type': 'ListItem', 'position': 2, 'name': '관세통상 뉴스레터', 'item': S + 'notices.html#news'},
            {'@type': 'ListItem', 'position': 3, 'name': name, 'item': url}]}]}
    key = ''.join(f'<li><h3>{e(t)}</h3><p>{e(d)}</p></li>' for t, d in n['key'])
    sec = ''.join(f'<article><small>{e(l)}</small><div><h3>{e(t)}</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in b)
                  + f'</ul></div><span class="pg">p.{p}</span></article>' for l, t, p, b in n['sec'])
    link = lambda m, k, ko: f'<a href="newsletter-{m["id"]}.html"><span data-k="{k}">{ko}</span> {m["year"]}.{m["month"]:02d}</a>'
    nav = (link(N[i + 1], 'prev', '이전 호') if i + 1 < len(N) else '<span></span>') + (link(N[i - 1], 'next', '다음 호') if i else '<span></span>')
    if FORM_API:
        btns, form, js = '<a class="btn p" href="#get" data-k="pdf">PDF 메일로 받기</a>', FORM.format(api=e(FORM_API), id=n['id'], name=name), '<script src="newsletter-form.js?v=1"></script>\n'
        cov = 'href="#get"'
    else:
        btns, form, js = f'<a class="btn p" href="{pdf}" target="_blank" rel="noopener"><span data-k="pdf0">PDF 전체 보기</span>&nbsp;({os.path.getsize(pdf) / 1e6:.1f}MB)</a>', '', ''
        cov = f'href="{pdf}" target="_blank" rel="noopener"'
    en, ja = f"{MON[n['month'] - 1]} {n['year']}", f"{n['year']}年{n['month']}月号"
    P = {'en': dict(cr0='Home', cr1='Newsletter', h1=f'W Customs Insight<br>{en}', hl='Our monthly customs and trade newsletter. This issue is published in Korean.', k='Key points', c='In this issue', pdf='Get the PDF by email', pdf0='View full PDF', **FORM_EN, prev='Previous', next='Next', all='All newsletters', c_t='Let W help with your customs and trade questions', c_d='Our licensed customs attorneys advise you directly.', c_b='Contact us'),
         'ja': dict(cr0='ホーム', cr1='ニュースレター', h1=f'W Customs Insight<br>{ja}', hl='毎月発行する関税・通商ニュースレターです。本文は韓国語です。', k='今号の要点', c='今号の内容', pdf='PDFをメールで受け取る', pdf0='PDF全文を見る', **FORM_JA, prev='前の号', next='次の号', all='ニュースレター一覧', c_t='関税通商のお悩みはWにご相談ください', c_d='担当関税士が直接ご相談に応じます。', c_b='ご相談お申込み')}
    return f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
{naver}
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<title>{title}</title>
<meta name="description" content="{e(n['desc'])}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="관세법인 더블유">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{e(n['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{S}media/og.jpg">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap">
<link rel="stylesheet" href="{ver('site.css')}">
<link rel="stylesheet" href="newsletter.css?v=2">
<script type="application/ld+json" id="ld-w">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header id="hd"></header>
<main id="top">
<section class="sh"><div class="wrap">
 <p class="crumb"><a href="index.html" data-k="cr0">홈</a> / <a href="notices.html#news" data-k="cr1">관세통상 뉴스레터</a></p>
 <h1 data-k="h1">W Customs Insight<br>{name}</h1>
 <p class="lead" data-k="hl">매월 발행하는 관세·통상 뉴스레터입니다.</p>
</div></section>
<section class="band"><div class="wrap nl">
 <aside><a {cov}><img src="{cover}" width="760" height="1075" alt="{name} 뉴스레터 표지"></a>{btns}</aside>
 <div lang="ko">
  <h2 data-k="k">이번 호 핵심 요약</h2>
  <ol class="nlk">{key}</ol>
  <h2 data-k="c">이번 호 내용</h2>
  <div class="nlc">{sec}</div>
{form}  <p class="nln">발행 당시 기준의 일반 정보이며 특정 사안에 대한 법률·관세 자문이 아닙니다. 이후 바뀐 내용은 <a href="notices.html">관세통상 중요공고</a>에서 확인하시고, 구체적인 사안은 전문가와 상담하시기 바랍니다. 무단 전재 및 재배포를 금합니다.</p>
  <nav class="nlp" aria-label="Newsletter">{nav}<a class="all" href="notices.html#news" data-k="all">뉴스레터 목록</a></nav>
 </div>
</div></section>
<section class="band cta2"><div class="wrap">
 <div><h2 data-k="c_t">관세통상 고민, W와 함께 풀어 보세요</h2><p data-k="c_d">담당 관세사가 직접 상담해 드립니다.</p></div>
 <a class="btn" href="contact.html" data-k="c_b">상담 신청</a>
</div></section>
</main>
<footer id="ft"></footer>
<script>
window.PAGE={json.dumps(P, ensure_ascii=False)};
</script>
<script src="{ver('common.js')}"></script>
{js}</body>
</html>
'''

for i, n in enumerate(N):
    open(f"newsletter-{n['id']}.html", 'w', encoding='utf-8').write(page(i, n))
data = [{'d': n['id'], 'u': f"newsletter-{n['id']}.html", 'img': f"newsletter/cover-{n['id']}.webp",
         't': {'ko': f"[월간관세통상] {n['year']}년 {n['month']}월호", 'en': f"[Monthly] {MON[n['month'] - 1]} {n['year']}", 'ja': f"[月刊関税通商] {n['year']}年{n['month']}月号"}} for n in N]
open('newsletter-data.js', 'w', encoding='utf-8').write('// tools/newsletter.py가 만드는 파일입니다. 직접 고치지 마세요.\nwindow.NEWSLETTERS=' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
sm = re.sub(r'  <url><loc>[^<]*newsletter-[^\n]*\n', '', open('sitemap.xml', encoding='utf-8').read())
sm = sm.replace('</urlset>', ''.join(f"  <url><loc>{S}newsletter-{n['id']}.html</loc></url>\n" for n in N) + '</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
print(len(N), 'issues')
