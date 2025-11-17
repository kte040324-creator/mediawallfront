## 초기 세팅 요약

- **프레임워크**: Next.js (Pages Router, JavaScript)
- **패키지 관리자**: Yarn
- **메인 기능**: idle 상태 영상이 루프로 재생되다가, 사용자가 페이지에 인터랙션(클릭/키보드/마우스 이동/터치)을 하면 active 상태 영상으로 전환

## 폴더 구조

- **`pages/index.js`**: idle/active 영상 전환이 구현된 메인 페이지
- **`pages/_app.js`**: 전역 스타일(`styles/globals.css`)을 로드
- **`styles/Home.module.css`**: 1031×974 영상 레이아웃 및 스타일
- **`public/videos/idle.mp4`**: idle 상태 영상 파일
- **`public/videos/active.mp4`**: active 상태 영상 파일

## 영상 파일 넣는 위치

1. `public/videos` 폴더 안에 다음 이름으로 파일을 넣어주세요.
   - idle 영상: `idle.mp4`
   - active 영상: `active.mp4`
2. 해상도는 **1031×974** 기준으로 제작하면 화면이 가장 깨끗하게 맞습니다.

## 실행 방법 (Yarn 기준)

프로젝트 루트(`/Users/kimtaeeun/Desktop/mw_front`)에서:

```bash
yarn install
yarn dev
```

브라우저에서 `http://localhost:3000` 에 접속하면 idle 영상이 먼저 보이고,
마우스를 움직이거나 클릭/키보드를 입력/터치하면 active 영상으로 전환됩니다.


