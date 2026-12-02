# Montage

기술 게시글을 작성하고, 댓글과 AI 요약 및 게시글 기반 퀴즈를 통해 복습할 수 있는 학습 게시판 프론트엔드입니다.

## 주요 기능

- 게시글 목록 조회, 카테고리 필터, 테이블·그리드 보기
- 로그인 회원의 게시글 작성
- 게시글 상세 조회와 Markdown 본문 표시
- 게시글 작성자만 게시글 수정·삭제
- 댓글 작성, 최신순 조회, 작성자 본인 댓글 수정·삭제
- 게시글 기반 AI 요약 생성
- 게시글별 퀴즈 생성·풀이·채점
- 퀴즈가 있는 게시글 모음, 카테고리·제목 검색, 게시글별 퀴즈 진입
- 회원가입과 로그인
- 미구현 메뉴용 공통 준비 중 화면

## 화면과 라우트

| 주소 | 설명 |
| --- | --- |
| `/posts` | 게시글 목록 |
| `/posts/new` | 로그인 회원용 새 게시글 작성 |
| `/posts/:postId` | 게시글 상세, AI 요약, 댓글 |
| `/posts/:postId/edit` | 게시글 작성자용 게시글 수정 |
| `/posts/:postId/quizzes` | 게시글 연계 퀴즈 생성·풀이·채점 |
| `/quizzes` | 퀴즈가 등록된 게시글 목록과 검색 |
| `/login` | 로그인 |
| `/register` | 회원가입 |
| `/profile` | 로그인 회원 프로필, 작성 게시글·댓글 |
| `/coming-soon/:feature` | 아직 구현되지 않은 기능 안내 |

자세한 화면 구성과 API 연결은 [`docs/SCREENS.md`](docs/SCREENS.md)를 참고하세요.

## API 연동

프론트엔드는 Vite 개발 서버의 `/api` 프록시를 통해 `http://localhost:8080` 백엔드와 통신합니다.

- 게시글: `/api/posts`
- 카테고리: `/api/categories`
- 댓글: `/api/posts/{postId}/comments`, `/api/comments/{commentId}`
- 퀴즈: `/api/posts/{postId}/quizzes`, `/api/quizzes/{quizId}/grade`
- 회원가입: `/api/members`
- 로그인: `/api/auth/login`

전체 명세는 [`docs/API.md`](docs/API.md)와 [`docs/openapi.json`](docs/openapi.json)에 있습니다.

## 인증 동작

로그인 성공 시 회원 정보를 현재 브라우저 앱 세션의 React 상태에 반영해 헤더와 작성 권한에 사용합니다. 현재는 HWT/JWT 또는 회원 정보를 LocalStorage에 저장하지 않습니다. 따라서 새로고침하면 로그인 상태가 초기화됩니다.

게시글·댓글의 수정과 삭제는 현재 로그인 회원 ID와 작성자 ID가 일치할 때만 화면에서 허용합니다. 최종 권한 검증은 백엔드에서도 수행되어야 합니다.

## 기술 스택

- React 19
- React Router
- Axios
- Vite
- CSS Modules
- Montage 디자인 토큰 (`design/montage.tokens.json` → `src/tokens.css`)

## 개발 환경 실행

```bash
npm install
npm run dev
```

개발 서버는 기본적으로 `http://localhost:5173`에서 실행됩니다. 백엔드는 `http://localhost:8080`에서 실행되어야 합니다.

## 검증 명령

```bash
npm run lint
npm run build
```

디자인 토큰을 변경한 경우에는 다음 명령으로 생성 파일을 갱신합니다.

```bash
npm run tokens
```

## 프로젝트 구조

```text
src/
  api/             # 백엔드 API 모듈
  auth/            # 현재 세션 인증 상태
  components/      # 공통 셸과 화면 컴포넌트
  pages/           # 라우트별 화면
  App.jsx          # 라우팅
  index.css        # 전역 스타일과 타이포그래피
  tokens.css       # 디자인 토큰 생성 결과
docs/
  API.md
  SCREENS.md
  PLAN.md
design/
  montage.tokens.json
  stitch/
```
