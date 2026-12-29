# Score & Code

React와 Vite로 만든 포트폴리오 사이트입니다.

## 실행

```sh
cd app
npm install
npm run dev
```

`npm run start`로도 개발 서버를 실행할 수 있습니다. 명령은 `app/`에서 실행합니다. 배포용 파일은 `npm run build`로 생성하며, 결과물은 `app/dist/`에 저장됩니다. `npm run preview`로 빌드 결과를 확인할 수 있습니다.

## 소스 구조

아래 경로는 `app/` 기준입니다.

- `src/pages/`: 화면별 구성
- `src/components/`: 여러 화면에서 사용하는 컴포넌트
- `src/hooks/`: 화면 크기 판별, 스크롤, 장바구니 등 공통 동작
- `src/data/projects.json`: 작품 번호, 이름, 분류, 이미지 목록
- `src/data/projectDetails.js`: 상세 페이지 설명, 이미지 배치와 목차
- `src/data/content.js`: 위 데이터를 화면별 목록으로 구성
- `src/assets/works/`: 작품 이미지(WebP)
- `src/styles/`: 공통(`base.css`) 및 화면별 스타일
- `src/App.jsx`: 화면 전환과 공통 상태

## 작품 수정

작품 정보는 `src/data/projects.json`에서 수정합니다. 이미지는 `src/assets/works/`에 넣고 `images[].file`에 그 폴더 기준 경로를 적습니다.

- `number`, `name`: 화면에 표시되는 번호와 이름
- `"visible": "N"`: 작품 숨기기
- `"link": "N"`: 클릭해도 상세 페이지로 이동하지 않기

로고와 배경 등 그 밖의 이미지는 `public/assets/`에 있습니다. 이메일과 인스타그램 주소는 `src/data/contact.js`에서 바꿉니다.

## Render 배포

빌드에 필요한 파일은 모두 `app/` 안에 있습니다. Static Site 기준 설정값입니다.

- Root Directory: `app`
- Build Command: `npm ci && npm run build`
- Publish Directory: `dist`

코드 형식은 `npm run format`으로 정리할 수 있습니다.

### 검색 및 공유 설정

Render Static Site의 **Environment** 설정에 아래 환경 변수를 추가한 뒤 다시 빌드합니다.

- `VITE_SITE_URL`: 배포할 사이트의 실제 주소 (예: `https://your-domain.com`). 설정하면 canonical 주소, 공유 이미지 주소, 사이트맵이 생성됩니다. 주소가 정해지기 전에는 비워 둡니다.
- `VITE_GOOGLE_SITE_VERIFICATION`: Google Search Console 인증 코드 (선택).
- `VITE_NAVER_SITE_VERIFICATION`: 네이버 서치어드바이저 인증 코드 (선택).

해시 기반 페이지는 별도 주소로 수집되지 않으므로 사이트맵에는 홈 주소만 포함됩니다.
