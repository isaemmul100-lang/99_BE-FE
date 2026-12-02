# 화면 개발 계획

## 목표와 기준

`docs/SCREENS.md`의 여섯 주소를 React로 구현하고 `docs/openapi.json`의 API만 연결한다.

구현 우선순위는 다음과 같다.

1. `design/montage.tokens.json`
2. `design/stitch/DESIGN.md`
3. `design/stitch/`의 HTML과 스크린샷

Stitch HTML은 배치와 구성만 참고한다. Tailwind 클래스와 직접 입력된 스타일 값은 복사하지 않는다. JavaScript와 CSS Module을 사용하며, 앱 의존성은 현재 설치된 `react`, `react-dom`, `react-router`, `axios`만 사용한다.

## 구현 범위

| 순서 | 주소 | 화면 |
| --- | --- | --- |
| 1 | `/posts` | 게시글 목록 |
| 2 | `/posts/new` | 게시글 신규 작성 |
| 3 | `/posts/:postId` | 게시글 상세, 댓글, AI 요약 |
| 4 | `/posts/:postId/edit` | 게시글 편집 |
| 5 | `/posts/:postId/quizzes` | 게시글 연계 퀴즈 |
| 6 | `/quizzes` | 전체 퀴즈 모음 대시보드 (`design/stitch/_5`) |
| 공통 | `/coming-soon/:feature` | 미구현 메뉴의 준비 중 안내 |

`/`은 `/posts`로 이동시킨다. Stitch에 대응 화면이 없는 로그인, 회원가입, 프로필, 카테고리 전용 화면, 약관류 기능 자체는 이번 범위에서 제외하되, 공통 헤더·푸터 메뉴는 유지하고 `/coming-soon/:feature`로 연결한다.

## 개발 전 확정할 사항

다음 항목은 구현을 시작하기 전에 처리하거나 제한 사항으로 합의해야 한다.

### 디자인 토큰

- `design/montage.tokens.json`에 간격 그룹을 추가하고 생성 스크립트에서 아래 CSS 변수로 내보낸다. `src/tokens.css`는 생성 결과만 가진다.

```text
--space-2xs: 2px
--space-xs: 4px
--space-sm: 8px
--space-md: 16px
--space-gutter: 20px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px
```

페이지 기본 여백 24px은 중복 변수를 만들지 않고 `--space-lg`를 사용한다.
- Stitch와 Montage의 모서리·색상 값이 다르면 Montage 값을 사용한다. Stitch의 시각적 재현보다 토큰 일관성을 우선한다.
- CSS 변수 이름과 실제 사용 가능 여부는 생성 결과인 `src/tokens.css`를 먼저 확인한다. 같은 목적의 변수를 임의의 다른 이름으로 만들지 않는다.
- `src/tokens.css`는 직접 수정하지 않는다. 토큰 출력 변경이 필요하면 `scripts/build-tokens.mjs`를 수정하고 `npm run tokens`로 다시 생성한다.
- 현재 생성기는 타이포그래피의 크기·행간·자간만 출력한다. 굵기까지 공통 타입 스타일에 포함할지 결정하고, 포함한다면 JSON의 `regular`, `medium`, `bold` 값을 생성기가 표현하도록 한다.

### API에 없는 기능

아래 기능은 명세가 추가되기 전에는 구현하지 않는다.

- 게시글 검색
- 오래된순 정렬: 실행 중인 백엔드는 `sort` 요청값을 무시하고 최신순으로 반환한다.
- 조회수 표시 및 조회수순 정렬
- 저장된 AI 요약 조회
- 사용자별 퀴즈 제출·채점 이력 조회
- 인증 세션에 따른 작성·수정·삭제 권한 판정

게시글 목록은 백엔드가 반환하는 최신순으로 고정하고 정렬 선택 UI를 제공하지 않는다. 댓글도 별도 정렬을 요청하지 않고 백엔드 반환 순서를 사용한다. 화면 재진입 후 퀴즈 채점 이력 복원은 지원하지 않는다. AI 요약은 사용자가 생성 버튼을 누른 뒤 현재 화면에 받은 결과만 표시한다.

### 데이터 규칙

- ID는 Stitch 예시의 `post_1042`, `usr_9942`, `cmt_101` 대신 OpenAPI의 `integer(int64)`를 사용한다.
- 댓글 수정·삭제는 Stitch 스크립트의 중첩 경로가 아니라 `PATCH/DELETE /api/comments/{commentId}`를 사용한다.
- 화면과 URL의 페이지 번호는 1부터, API의 `page`는 0부터 센다. 변환은 `src/api/` 안에서만 수행한다.
- OpenAPI에 `required`와 길이 제한이 없는 입력값은 프런트에서 새로운 서버 규칙을 만들지 않는다. 화면상 필수 표시는 제출 가능 여부를 위한 최소 빈 값 검사로만 사용한다.

## 단계별 개발 순서

### 0. 기준선 확인

- [x] 백엔드를 `http://localhost:8080`에서 실행하고 `docs/openapi.json`과 실제 응답 모양이 같은지 확인한다.
- [x] `npm run tokens`, `npm run lint`, `npm run build`의 시작 상태를 기록한다.
- [x] 위의 디자인 토큰 및 API 제한 사항을 확정한다.

완료 조건: API 응답의 실제 페이징 형태와 토큰 사용 범위가 확정되어 이후 화면에서 추측할 항목이 없다.

### 1. 앱 기반과 디자인 시스템

- [x] Vite 예제 스타일과 사용하지 않는 예제 자산을 화면에서 분리한다.
- [x] 전역 reset, 기본 글꼴, 배경과 텍스트 색을 토큰으로 설정한다.
- [x] 라우터를 구성하고 `/` → `/posts` 이동, 다섯 기능 화면과 `/coming-soon/:feature`를 연결한다.
- [x] 공통 `AppShell`을 만든다. 헤더·푸터의 구조와 배치는 게시글 목록의 `design/stitch/_4/code.html`과 `design/stitch/_4/screen.png`을 기준으로 한다.
- [x] 헤더·푸터의 미구현 메뉴는 숨기지 않고 각 기능을 식별할 수 있는 `/coming-soon/:feature` 주소로 연결한다.
- [x] 공통 타입 스타일, 포커스 표시, 버튼·입력·카드·배지의 최소 CSS Module 기반을 만든다.
- [x] 공통 로딩, 빈 상태, 오류 메시지와 찾을 수 없는 주소 화면을 만든다.

완료 조건: 모든 주소가 새로고침해도 열리고, 공통 셸과 토큰 기반 스타일만 보이며 직접 입력한 색상과 `font-size`가 없다.

### 2. API 계층

다음 구조로 화면보다 API 모듈을 먼저 만든다.

```text
src/api/
  client.js
  posts.js
  categories.js
  comments.js
  quizzes.js
```

- [x] `client.js`에 `baseURL: '/api'`인 axios 인스턴스를 만든다.
- [x] 공통 응답의 `data` 접근과 오류 변환 방식을 정한다.
- [x] 게시글 목록·상세·생성·수정·삭제·요약 요청을 구현한다.
- [x] 카테고리 조회를 구현한다.
- [x] 댓글 목록·생성·수정·삭제 요청을 구현한다.
- [x] 퀴즈 목록·생성·채점 요청을 구현한다.
- [x] 목록과 댓글 API 안에서 1 기반 화면 페이지를 0 기반 API 페이지로 변환한다.
- [x] `AbortSignal`은 화면 단위의 일회성 요청에만 전달하고, 실패한 요청을 캐시하지 않는다.

완료 조건: `.jsx` 파일에는 axios나 fetch 호출이 없고, 모든 경로·필드가 OpenAPI와 일치한다.

### 3. 게시글 목록 — `/posts`

첫 화면으로 목록을 구현해 공통 셸, URL 상태, 카테고리, 페이징을 함께 검증한다.

- [x] `GET /api/posts`로 테이블 목록을 표시한다.
- [x] `GET /api/categories`로 카테고리 필터를 구성한다.
- [x] `page`, `size`, `categoryId`를 URL 쿼리스트링에 둔다.
- [x] Stitch의 정렬 선택 UI는 제외하고 백엔드가 반환하는 최신순을 사용한다.
- [x] `totalElements`와 `size`로 전체 페이지 수와 표시 범위를 계산한다.
- [x] 행 선택 시 `/posts/:postId`, 새 글 버튼은 `/posts/new`로 이동한다.
- [x] 데스크톱 테이블과 작은 화면의 카드형 배치를 같은 데이터로 구현한다.
- [x] 로딩, 빈 목록, 개별 요청 실패, 잘못된 쿼리 값의 기본값 복구를 확인한다.

완료 조건: URL을 복사하거나 새로고침해도 같은 필터·페이지가 복원되고, Stitch 목록 화면의 정보 구조가 반응형으로 유지된다.

### 4. 공용 게시글 폼과 신규 작성 — `/posts/new`

- [x] 신규/편집에서 함께 쓸 `PostForm`을 만든다.
- [x] 카테고리, 제목, 참고 URL, 본문 필드를 구성한다.
- [x] 신규 작성 시 로그인한 회원의 `id`를 작성자 ID로 자동 전달한다.
- [x] 본문 편집/미리보기 전환과 글자 수는 클라이언트 상태로 구현한다.
- [x] Markdown 미리보기는 제목, 굵게, 기울임, 인라인·블록 코드, 인용문, 순서·비순서 목록, 링크만 직접 파싱한다.
- [x] 표, 이미지, 체크리스트, 각주와 HTML 삽입은 지원하지 않는다.
- [x] 미리보기는 `dangerouslySetInnerHTML`을 사용하지 않고 React 요소로 렌더링한다.
- [x] `POST /api/posts` 성공 시 반환된 ID의 상세 화면으로 이동한다.
- [x] 중복 제출 방지, 취소, 요청 오류 표시와 키보드 조작을 확인한다.

완료 조건: 신규 게시글을 등록하고 상세 주소로 이동할 수 있으며 폼 컴포넌트를 편집 화면에서도 재사용할 수 있다.

### 5. 게시글 상세·댓글·AI 요약 — `/posts/:postId`

- [x] `GET /api/posts/{postId}`로 카테고리, 날짜, 제목, 작성자, 본문, 참고 URL을 표시한다.
- [x] 댓글 목록을 게시글과 독립적으로 로드하고 댓글 페이지를 URL 쿼리스트링에 둔다.
- [x] 댓글 생성·수정·삭제 후 현재 페이지 데이터를 일관되게 다시 맞춘다.
- [x] `POST /api/posts/{postId}/summary`는 버튼으로만 호출하고 받은 요약을 현재 화면 상태에 표시한다.
- [x] 게시글 삭제 성공 시 `/posts`로 이동한다.
- [x] 편집과 퀴즈 버튼을 각각 `/posts/:postId/edit`, `/posts/:postId/quizzes`에 연결한다.
- [x] 본문·댓글·URL을 안전한 텍스트/링크로 렌더링하고 외부 링크 속성을 설정한다.

완료 조건: 게시글, 댓글, 요약 중 한 요청이 실패해도 나머지 영역이 가능한 범위에서 동작하며 각 오류가 해당 영역에 표시된다.

### 6. 게시글 편집 — `/posts/:postId/edit`

- [x] 상세 API로 기존 값을 불러와 `PostForm`에 채운다.
- [x] 편집 모드에서는 작성자 ID를 요청하지 않는다.
- [x] `PATCH /api/posts/{postId}` 성공 시 상세 화면으로 이동한다.
- [x] 취소, 초기 로딩 실패, 저장 실패, 저장 중 중복 제출을 처리한다.

완료 조건: 신규/편집 모드가 하나의 폼 구조와 검증 규칙을 공유하고 API 요청 본문만 명세에 맞게 달라진다.

### 7. 게시글 연계 퀴즈 — `/posts/:postId/quizzes`

가장 많은 임시 상태와 제한 사항이 있어 마지막 기능 화면으로 구현한다.

- [x] 게시글 상세 API로 원문 제목과 링크를 구성한다.
- [x] 퀴즈 목록을 불러와 문항, 생성 시각과 기준 답안을 화면 상태에 저장한다.
- [x] 생성 문항 수를 숫자로 보내 퀴즈를 생성하고 목록을 갱신한다.
- [x] 문항별 답안을 독립된 로컬 상태로 관리한다.
- [x] 채점 성공 후 현재 세션에서만 `correct`, `feedback`, `answer`, `gradeBy`를 표시한다.
- [x] 미제출·채점 중·채점 완료 상태와 현재 세션 기준 통계를 계산한다.
- [x] 재진입하면 채점 이력을 복원할 수 없음을 구현과 화면 상태에서 전제로 한다.

완료 조건: 여러 문항을 각각 입력·채점할 수 있고 한 문항의 요청 상태가 다른 문항을 막지 않는다.

### 8. 통합 품질 점검

- [x] 모든 화면을 스크린샷과 나란히 비교해 배치, 정보 우선순위, 반응형 전환을 점검한다.
- [x] Montage 토큰 우선순위 때문에 Stitch와 달라진 부분을 의도된 차이로 확인한다.
- [x] 320px 수준의 작은 화면부터 데스크톱까지 가로 스크롤과 잘림을 확인한다.
- [x] 키보드만으로 링크, 폼, 모달성 확인 동작, 페이지네이션을 사용할 수 있는지 확인한다.
- [x] 제목 구조, `label`, 오류 연결, 포커스 표시, 아이콘의 접근 가능한 이름을 점검한다.
- [x] 느린 요청, 빈 응답, 4xx/5xx, 잘못된 주소와 존재하지 않는 ID를 확인한다.
- [x] 브라우저 콘솔 오류와 React `StrictMode`의 중복 요청 문제를 확인한다.
- [x] `npm run lint`와 `npm run build`를 통과시킨다.

완료 조건: 다섯 주소의 정상·로딩·빈 상태·오류 상태를 브라우저에서 확인했고 lint와 production build가 모두 성공한다.

## 예정 파일 구조

구현하면서 역할이 실제로 필요한 경우에만 파일을 추가한다.

```text
src/
  api/
    client.js
    posts.js
    categories.js
    comments.js
    quizzes.js
  components/
    AppShell/
    PostForm/
    Pagination/
    FeedbackState/
  pages/
    PostListPage/
    PostCreatePage/
    PostDetailPage/
    PostEditPage/
    PostQuizPage/
    ComingSoonPage/
    NotFoundPage/
  App.jsx
  index.css
  tokens.css          # 생성물, 직접 수정 금지
```

컴포넌트는 처음부터 잘게 나누지 않는다. 두 화면 이상에서 실제로 재사용되거나 한 화면 안에서 독립적인 요청·상태 경계를 가질 때 분리한다.

## 단계별 검증 원칙

각 단계가 끝날 때 다음 단계로 넘어가기 전에 아래 항목을 수행한다.

1. 변경한 주소를 브라우저에서 직접 확인한다.
2. 정상 응답뿐 아니라 로딩, 빈 상태, 오류 응답을 확인한다.
3. 콘솔 오류와 불필요한 중복 요청을 확인한다.
4. `npm run lint`를 실행한다.
5. 라우팅이나 공통 기반을 변경한 단계에서는 `npm run build`도 실행한다.

최종 단계에서만 문제를 한꺼번에 고치지 않고, 목록 → 작성 → 상세 → 편집 → 퀴즈 순서로 매 단계 동작 가능한 상태를 유지한다.

## 9. 전체 퀴즈 모음 대시보드 — `/quizzes`

`design/stitch/_5/code.html`과 `screen.png`를 기준으로 공통 헤더·푸터를 유지한 전체 퀴즈 모음 화면을 추가한다. Stitch HTML의 Tailwind와 직접 지정한 값을 복사하지 않고, 기존 컴포넌트와 `src/tokens.css`의 토큰으로 구성한다.

### 선행 문서 반영

- [x] `docs/SCREENS.md`에 `_5` 화면의 주소, 구성 요소, API 연결 및 명세 외 데이터를 기록한다.
- [x] 수정된 `_5`의 통계·즉시채점 모달을 제거하고 전체 목록·게시글 필터·퀴즈 풀기 중심으로 맞춘다.
- [x] `docs/PLAN.md` 구현 범위에 `/quizzes`를 추가한다.

### API 경계와 구현 방침

- [x] 현재 OpenAPI에 전체 퀴즈 목록 API가 없음을 전제로 한다.
- [x] 기존 `GET /api/posts`와 `GET /api/posts/{postId}/quizzes`만 사용해 표시 가능한 게시글별 퀴즈 목록을 구성한다. 별도 전체 퀴즈 API를 임의로 만들지 않는다.
- [x] 화면의 채점은 기존 `POST /api/quizzes/{quizId}/grade`를 사용하고, 결과는 현재 세션 상태로만 반영한다.
- [x] API가 제공하지 않는 채점 이력·사용자별 제출 상태·평균 정답률·전체 통계는 실제 값으로 가장하지 않고, 지원 범위를 화면에서 구분한다.
- [x] 게시글 필터, 페이지 이동, 퀴즈 풀이/채점 모달을 구현하되 각 동작은 실제 API 응답 범위 안에서만 동작하게 한다.

### 개발 순서

- [x] `src/api/quizzes.js`에 전체 화면에서 사용할 게시글별 퀴즈 조회 조합 함수를 추가한다.
- [x] `QuizzesPage`와 CSS Module을 추가하고 `/quizzes` 라우트를 연결한다.
- [x] 공통 헤더의 `퀴즈 모음` 메뉴를 `/coming-soon/quizzes`에서 `/quizzes`로 변경한다.
- [x] 로딩·빈 상태·부분 실패·채점 중·채점 결과 상태를 구현한다.
- [x] 로컬 서버 응답, `npm run lint`, `npm run build`를 확인한다. 브라우저 자동 확인은 Chrome 주소 판별 실패로 보류한다.  

## 10. 회원가입·로그인 — `/register`, `/login`

`design/stitch/_6`과 `_7`을 기준으로 공통 헤더·푸터가 있는 인증 입력 화면을 추가한다. Stitch의 HTML은 배치와 상태만 참고하고 React 폼과 CSS Module로 구현한다.

### API 경계와 인증 보류 사항

- [x] 회원가입은 `POST /api/members`에 `email`, `nickname`, `password`를 전송한다.
- [x] 로그인은 `POST /api/auth/login`에 `email`, `password`를 전송한다.
- [x] 현재 OpenAPI 로그인 응답에는 HWT/JWT/쿠키 필드가 없다. 로그인 성공 후 토큰이나 사용자 정보를 LocalStorage에 저장하지 않는다.
- [x] 로그인 성공 시 `/posts`로 이동하고, 회원가입 성공 시 완료 안내를 표시한 뒤 사용자가 `/login`으로 이동하게 한다.
- [x] 서버 인증 저장 방식이 확정되면 별도 합의 후 저장 로직을 추가한다.

### 개발 순서

- [x] `src/api/auth.js`에 회원가입·로그인 API 함수를 추가한다.
- [x] 재사용 가능한 `AuthPage`와 회원가입/로그인 모드를 구현한다.
- [x] `/register`, `/login` 라우트와 공통 헤더 메뉴를 연결한다.
- [x] 입력 오류·요청 중·서버 오류·성공 이동 상태를 구현한다.
- [x] 로컬 서버 응답, `npm run lint`, `npm run build`를 확인한다.

## 11. 회원 프로필 — `/profile`

`design/stitch/_8/code.html`과 `screen.png`를 기준으로 로그인 회원의 프로필 요약과 작성 콘텐츠 화면을 추가한다.

### API 경계와 구현 방침

- [ ] 별도 회원 프로필 조회 API가 없으므로 로그인 응답의 회원 정보로 프로필 상단을 구성한다.
- [ ] 작성 게시글은 `GET /api/posts` 결과에서 현재 회원 닉네임과 작성자명이 일치하는 항목을 조합한다.
- [ ] 작성 댓글은 작성 게시글의 `GET /api/posts/{postId}/comments` 결과에서 현재 회원 닉네임과 댓글 작성자가 일치하는 항목을 조합한다.
- [ ] 화면에 내부 회원 ID·게시글 ID를 표시하지 않는다.
- [ ] 로그아웃은 현재 세션 인증 상태를 초기화하고 `/login`으로 이동한다.

### 개발 순서

- [ ] `ProfilePage`와 CSS Module을 추가한다.
- [ ] 로그인 회원만 프로필을 볼 수 있도록 `/profile` 라우트와 헤더 링크를 연결한다.
- [ ] 작성 게시글·댓글 탭과 로딩·빈 상태·오류 상태를 구현한다.
- [ ] `npm run lint`, `npm run build`를 실행한다.
