# 관세법인 더블유 홈페이지 리뉴얼 시안

정적 HTML 사이트입니다. GitHub Pages로 https://wcustoms.com 에 게시합니다.

- `index.html` 메인 (AI 사전진단 포함)
- `solution.html` 통합솔루션 · `services.html` 5대 서비스 · `oneclear.html` W1 OneClear · `company.html` 회사소개·전문가
- `site.css`, `common.js` 서브페이지 공통 스타일·헤더·푸터·다국어(국/영/일)

## 검색 노출(SEO·GEO)

- 화면 본문은 JS가 그리지만, 네이버·AI 수집기는 JS를 거의 실행하지 않습니다. 그래서 `tools/prerender.mjs`가 국문 렌더링 결과를 각 HTML의 빈 컨테이너에 `<!--pre:id-->`로 미리 넣어 둡니다. PR마다 `.github/workflows/prerender.yml`이 자동 실행합니다. 직접 돌리려면 `node tools/prerender.mjs`.
- 구조화 데이터(JSON-LD)는 `tools/seo_jsonld.py`에서 관리합니다(거점·서비스·전문가 정보가 바뀌면 이 파일도 수정).
- `llms.txt`: AI 검색용 회사 요약.
