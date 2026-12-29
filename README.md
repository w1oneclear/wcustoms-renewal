# 관세법인 더블유 홈페이지 리뉴얼 시안

정적 HTML 사이트입니다. GitHub Pages로 https://wcustoms.com 에 게시합니다.

- `index.html` 메인 (AI 사전진단 포함)
- `solution.html` 통합솔루션 · `services.html` 5대 서비스 · `oneclear.html` W1 OneClear · `company.html` 회사소개·전문가
- `site.css`, `common.js` 서브페이지 공통 스타일·헤더·푸터·다국어(국/영/일)

## 월간 뉴스레터

호별 페이지에는 요약과 목차만 공개하고, PDF는 신청한 분께 메일로 보냅니다. **PDF는 이 저장소에 넣지 않습니다**(공개 저장소라 누구나 받을 수 있습니다).

1. 완성본 PDF를 회사 구글 드라이브(aeo@wcustoms.com)의 `홈페이지 뉴스레터 PDF` 폴더에 올립니다. 파일 이름에 `2027-01` 또는 `2027년 1월`이 들어 있어야 합니다. 같은 호를 다시 올리면 최신 파일을 보냅니다.
2. 표지 `newsletter/cover-YYYY-MM.webp`를 넣고 `tools/newsletters.json`에 그 호의 요약을 추가합니다. 거래처 정보나 동의받지 않은 외부 원고·연락처가 없는지 먼저 확인합니다.
3. `python3 tools/newsletter.py && node tools/prerender.mjs`를 실행하면 호별 페이지, 목록, 메인, 사이트맵이 함께 바뀝니다.
4. 페이지를 게시하기 전에 1번이 끝났는지 확인합니다. 웹 앱 주소를 브라우저로 열면 발송 준비가 된 호가 표시됩니다.

- 신청 폼 `newsletter-form.js` → 웹 앱 `tools/apps-script/newsletter.gs`(시트 기록, PDF 첨부 발송). 웹 앱 주소는 `tools/newsletter.py`의 `FORM_API`이며, 비어 있으면 저장소의 PDF 링크를 보여 줍니다.
- PDF를 늦게 올려 못 보낸 신청은 시트 메뉴 [뉴스레터] > [미발송 다시 보내기]로 보냅니다.
- 수집 항목이나 보유 기간을 바꾸면 신청 폼의 동의 문구와 `privacy.html`을 함께 고칩니다.

## 안내 도우미 위니
- 모든 페이지 오른쪽 아래의 위니는 `winnie.js` 한 파일입니다. 메뉴 항목은 `MENU`·`SVC`, 위니가 먼저 건네는 말은 `TIP`(주요 서비스 페이지는 `SEC`), 그림은 `HELLO`(인사 포즈)·`IDEA`(전구 포즈)에서 고칩니다.
- 새 페이지에는 `<head>`에 `winnie.js`를 `defer`로 넣습니다. 고친 뒤에는 각 HTML의 `?v=` 값을 올립니다.

## 검색 노출(SEO·GEO)

- 화면 본문은 JS가 그리지만, 네이버·AI 수집기는 JS를 거의 실행하지 않습니다. 그래서 `tools/prerender.mjs`가 국문 렌더링 결과를 각 HTML의 빈 컨테이너에 `<!--pre:id-->`로 미리 넣어 둡니다. PR마다 `.github/workflows/prerender.yml`이 자동 실행합니다. 직접 돌리려면 `node tools/prerender.mjs`.
- 구조화 데이터(JSON-LD)는 `tools/seo_jsonld.py`에서 관리합니다(거점·서비스·전문가 정보가 바뀌면 이 파일도 수정).
- `llms.txt`: AI 검색용 회사 요약.

## 관세청 고시환율

- 메인 요약과 `notices.html#fx` 전체 표는 `fx.js`가 웹 앱 `tools/apps-script/fxrates.gs`(회사 구글 계정)에서 받아 그립니다. 적용기간이 지난 환율은 표시하지 않습니다.
- 웹 앱이 매일 공공데이터포털 '관세청_관세환율정보(GW)'를 확인합니다. 인증키는 웹 앱의 스크립트 속성 `CUSTOMS_FX_KEY`에만 두고 저장소에 적지 않습니다.
- GitHub Actions 서버에서는 공공데이터포털에 접속되지 않습니다(2026-12-24 확인).

## 항만·공항 날씨

- 메인 화면 고시환율 아래의 부산·인천·평택·광양항, 인천공항 날씨는 같은 웹 앱(`fxrates.gs`)이 매시간 '기상청_단기예보 조회서비스'에서 받아 환율 응답의 `wx`에 담고, `wx.js`가 그립니다. 3시간 넘게 지난 값은 표시하지 않습니다.
- 강풍 표시는 풍속 14m/s부터, 강풍·눈·비 예상은 12시간 뒤까지입니다. 기상특보 자체를 보여 주는 것은 아닙니다.
- `index.html?wx=wind`(sun, rain, snow)로 예시 화면을 볼 수 있습니다.
