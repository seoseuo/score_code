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
- `src/data/content.js`: 프로젝트와 굿즈 정보 및 이미지 경로
- `src/index.css`: 공통 및 화면별 스타일
- `src/styles/experience.css`: 화면별 인터랙션과 반응형 스타일
- `src/App.jsx`: 화면 전환과 공통 상태

## 이미지 추가

이미지는 `public/assets/`에 저장합니다. 프로젝트 썸네일과 굿즈 이미지 경로는 `src/data/content.js`에서 변경할 수 있습니다. 프로젝트 상세 이미지는 `public/assets/projects/01/01.jpg`처럼 프로젝트 번호 폴더에 `01.jpg`부터 `05.jpg`까지 넣습니다. 파일이 없으면 이미지 대신 이름이 표시됩니다. About 영상의 인스타그램 링크는 `src/pages/AboutPage.jsx`의 `INSTAGRAM_URL`에 설정합니다.

코드 형식은 `npm run format`으로 정리할 수 있습니다.
