# HyoWay(효웨이) 공식 홈페이지

해외에 계신 자녀가 결제하고, 한국에 계신 부모님이 돌봄을 받는 월 구독 케어 서비스 **HyoWay(효웨이)**의 공식 홈페이지입니다.

- 라이브: https://ecoceo32-coder.github.io/hyoway/ (GitHub Pages · `main` 브랜치 루트)
- 운영: 글로벌씨엔에스(Global CNS) · 대표 정주필 · 사업자등록번호 211-08-02448 · 서울특별시 서초구 강남대로 365, 1709호 (서초동) · 문의: info@hyoway.com
- 상담·사전 신청 폼: 공용 Google Apps Script 웹앱(`homepage-intake`) 접수 시트, `site: hyoway`
- 도메인 `hyoway.com` 연결 시: `CNAME` 추가·DNS·HTTPS·`info@hyoway.com` 포워딩·canonical/OG/JSON-LD URL·sitemap URL 교체

## 구조

- `index.html` — 메인 랜딩(히어로·공감·요금제·진행 방식·샘플 리포트·운영 원칙·FAQ·상담 폼·English summary)
- `privacy/index.html` — 개인정보처리방침
- `assets/css/site.css` — 스타일
- `assets/js/intake.js` — 공용 접수 헬퍼(다른 사이트와 동일 엔드포인트)
- `assets/js/site.js` — 메뉴·폼 스크립트
- `assets/img/` — 대표 이미지 4장·OG 이미지·파비콘
- `robots.txt` · `sitemap.xml` · `llms.txt`

## 수정 방법

`main` 브랜치에 커밋·푸시하면 GitHub Pages에 반영됩니다.
