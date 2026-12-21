# 페이지별 구조화 데이터(JSON-LD) 삽입. 다시 실행하면 <script id="ld-w"> 블록만 교체됩니다.
# 사용: python3 tools/seo_jsonld.py  (저장소 루트에서)
import json, re
S = 'https://wcustoms.com/'
ORG = S + '#org'
OFFICES = [
 ('관세법인 더블유 본사(강남)', '학동로 209, 나동 4층(논현동)', '강남구', '서울특별시', '06049', '+82-2-541-5444', '+82-2-541-5441', 37.5135, 127.0335),
 ('관세법인 더블유 경인지역본부(송도)', '인천타워대로 323, 에이동 1618호(송도동, 송도센트로드)', '연수구', '인천광역시', None, '+82-32-833-5444', '+82-32-832-5444', None, None),
 ('관세법인 더블유 영남지역본부(창원)', '용동로83번안길 7, 5층 507호(사림동, 미래드림)', '창원시 의창구', '경상남도', None, '+82-55-289-5444', '+82-55-289-5441', None, None),
 ('관세법인 더블유 호남지역본부(광주)', '일곡로 48, 3층(일곡동)', '북구', '광주광역시', None, None, None, None, None),
 ('관세법인 더블유 호남지역본부(여수)', '공화남1길 33, 3층(공화동, 대원빌딩)', '여수시', '전라남도', None, None, None, None, None),
]
def addr(o):
    a = {'@type': 'PostalAddress', 'streetAddress': o[1], 'addressLocality': o[2], 'addressRegion': o[3], 'addressCountry': 'KR'}
    return a
SERVICES = [
 ('customs', '수출입 통관', '관세사가 세관 신고를 직접 주도하고 품목분류·과세가격·요건 확인까지 신고 단계에서 함께 점검하는 수출입 통관 서비스.'),
 ('audit', '관세조사·자율심사 대응', '관세조사·기업심사·자율심사 진행 상황별 시나리오를 미리 세워 대응하고 필요하면 불복까지 수행하는 서비스.'),
 ('refund', '관세환급(경정청구)', '과다 납부한 관세를 찾아 경정청구로 환급받도록 돕는 서비스. FTA 협정세율 사후 적용, 품목분류·과세가격 오류 점검 포함.'),
 ('fta', 'FTA 원산지 컨설팅', '원산지 판정, 원산지증명서 발급, 원산지인증수출자 인증, 원산지 검증 대응까지 FTA 협정 혜택을 지키고 넓히는 컨설팅.'),
 ('aeo', 'AEO 인증 컨설팅', 'AEO(수출입 안전관리 우수업체) 신규 공인, 갱신심사, 자율평가·사후관리를 지원하는 컨설팅.'),
]
org = {
 '@type': ['LegalService', 'Organization'], '@id': ORG,
 'name': '관세법인 더블유', 'legalName': '관세법인 더블유',
 'alternateName': ['W Customs Advisory, LLC', '관세법인 W', '관세법인더블유', '더블유관세법인', 'Wcustoms'],
 'url': S, 'logo': S + 'logo.png', 'image': S + 'media/og.jpg',
 'telephone': '+82-2-541-5444', 'faxNumber': '+82-2-541-5441', 'email': 'aeo@wcustoms.com',
 'description': '관세법인 더블유는 수출입 기업을 위한 관세통상 통합솔루션을 제공하는 관세청 AEO 공인 관세법인입니다. 수출입통관, 관세조사·자율심사 대응, 관세환급(경정청구), FTA 원산지 컨설팅, AEO 인증 컨설팅을 업종별 전문 관세사가 한 팀으로 수행합니다. 서울 강남 본사와 인천 송도·창원·광주·여수 지역본부를 운영합니다.',
 'address': addr(OFFICES[0]),
 'areaServed': {'@type': 'Country', 'name': 'KR'},
 'knowsLanguage': ['ko', 'en', 'ja'],
 'knowsAbout': ['수출입통관', '관세조사', '기업심사', '자율심사', '관세환급', '경정청구', 'FTA 원산지', '원산지 검증', 'AEO 인증', 'AEO 갱신심사', '관세평가', '품목분류', '특수관계자 거래 관세평가', '수출통제'],
 'hasCredential': {'@type': 'EducationalOccupationalCredential', 'name': '수출입 안전관리 우수업체(AEO) 공인 – 관세사 부문', 'identifier': 'KRAEO3317015', 'recognizedBy': {'@type': 'GovernmentOrganization', 'name': '관세청'}},
 'founder': {'@type': 'Person', 'name': '정민규'},
 'department': [{'@type': 'LegalService', 'name': o[0], 'address': addr(o), **({'telephone': o[5]} if o[5] else {}), **({'faxNumber': o[6]} if o[6] else {}), 'parentOrganization': {'@id': ORG}} for o in OFFICES[1:]],
 'hasOfferCatalog': {'@type': 'OfferCatalog', 'name': '관세통상 통합솔루션 5대 서비스', 'itemListElement': [{'@type': 'Offer', 'itemOffered': {'@id': S + 'services.html#' + k}} for k, _, _ in SERVICES]},
 'sameAs': ['https://blog.naver.com/wcustoms1', 'https://www.youtube.com/@WCUSTOMS-uj4kh'],
}
site = {'@type': 'WebSite', '@id': S + '#site', 'url': S, 'name': '관세법인 더블유', 'inLanguage': 'ko-KR', 'publisher': {'@id': ORG}}
svc = [{'@type': 'Service', '@id': S + 'services.html#' + k, 'name': n, 'serviceType': n, 'description': d, 'url': S + 'services.html#' + k, 'provider': {'@id': ORG}, 'areaServed': {'@type': 'Country', 'name': 'KR'}} for k, n, d in SERVICES]
def person(name, title, desc=None, extra=None):
    p = {'@type': 'Person', 'name': name, 'jobTitle': title, 'worksFor': {'@id': ORG}}
    if desc: p['description'] = desc
    if extra: p.update(extra)
    return p
people = [
 person('정민규', '대표관세사', '관세사. 前 삼일회계법인 국제조세팀, 前 PwC 관세법인 설립 등기이사. 現 세관 관세심사위원·특허심사위원·납세심사위원. 『관세평가』, 『FTA 실무』, 『FTA 따라하기』 저자.', {'alternateName': 'Minkyu Cheong', 'hasOccupation': {'@type': 'Occupation', 'name': '관세사'}}),
 person('제영광', '수석상임고문', '관세사. 前 부산본부세관장, 前 한국관세사회 상근부회장. 행정고시 37회.'),
 person('김두기', '명예고문', '前 국제원산지정보원장, 前 인천·광주본부세관장.'),
 person('조계환', '명예고문', '前 안산세관장, 前 용당세관장.'),
 person('심재희', '상임고문', '관세사. 前 경남서부세관장, 前 사천세관장.'),
 person('최지수', '고문', '前 중앙관세분석소장, 前 관세평가분류원 품목분류과장.'),
 person('김태윤', '전무 · 관세사'), person('유재문', '상무 · 관세사'), person('이지영', '본부장 · 관세사 (영남지역본부)'),
 person('진민형', '이사 · 관세사'), person('정시겸', '이사 · AEO 컨설턴트, ISO 심사위원'), person('윤영원', '책임 · 관세사'),
 person('권가영', '선임'), person('유승연', '선임'), person('박진근', '전문위원 · 공인회계사'), person('윤수현', '전문위원 · 국제변호사'),
]
TITLES = {'solution': '업종별 관세통상 통합솔루션', 'services': '주요 서비스', 'oneclear': 'W1 OneClear', 'company': '회사소개',
          'experts': '관세사·전문가', 'notices': '관세통상 중요공고·인사이트', 'news': 'W 소식·보도자료', 'contact': '관세 상담 신청'}
def crumb(p):
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': '홈', 'item': S},
        {'@type': 'ListItem', 'position': 2, 'name': TITLES[p], 'item': S + p + '.html'}]}
def webpage(p, typ='WebPage'):
    return {'@type': typ, '@id': S + p + '.html', 'url': S + p + '.html', 'name': TITLES[p], 'isPartOf': {'@id': S + '#site'}, 'about': {'@id': ORG}, 'inLanguage': 'ko-KR'}
REF = {'@type': ['LegalService', 'Organization'], '@id': ORG, 'name': '관세법인 더블유', 'url': S}
GRAPH = {
 'index': [org, site] + svc,
 'services': [REF, webpage('services'), crumb('services')] + svc,
 'experts': [REF, webpage('experts', 'ProfilePage'), crumb('experts')] + people,
 'company': [org, webpage('company', 'AboutPage'), crumb('company')],
 'contact': [REF, webpage('contact', 'ContactPage'), crumb('contact')],
}
for p in ['solution', 'oneclear', 'notices', 'news']:
    GRAPH[p] = [REF, webpage(p), crumb(p)]
for p, g in GRAPH.items():
    f = p + '.html'
    h = open(f, encoding='utf-8').read()
    h = re.sub(r'<script type="application/ld\+json"[^>]*>.*?</script>\n?', '', h, flags=re.S)
    block = '<script type="application/ld+json" id="ld-w">' + json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False) + '</script>\n'
    h = h.replace('</head>', block + '</head>', 1)
    open(f, 'w', encoding='utf-8').write(h)
    print(p, len(g))
