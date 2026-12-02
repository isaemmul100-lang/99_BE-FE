# 화면 명세

이 문서는 `design/stitch/`의 Google Stitch 산출물에서 **배치와 화면 구성만** 읽어 정리한 것이다. HTML의 Tailwind 클래스와 직접 입력된 스타일 값은 구현 사양으로 사용하지 않는다. API 연결은 `docs/API.md`를 기준으로 하며, 아래의 화면 주소는 Stitch의 `data-path`와 화면 문맥을 바탕으로 정한 프런트엔드 권장 라우트다.

## 산출물 목록과 화면 식별

| 파일 | 식별한 화면 | 비고 |
| --- | --- | --- |
| `design/stitch/DESIGN.md` | Stitch 디자인 토큰 원본 | 색상, 타이포그래피, 간격, 모서리 값 정의 |
| `design/stitch/_1/code.html` | 게시글 상세 | 본문, 참고 URL, 댓글, AI 요약, 수정·삭제 및 연계 퀴즈 진입 |
| `design/stitch/_1/Main (1).png` | 게시글 상세 스크린샷 | `_1/code.html`의 전체 페이지 캡처 |
| `design/stitch/_2/code.html` | 게시글 연계 퀴즈 | 퀴즈 생성, 문항 목록, 주관식 답안 제출과 AI 채점 결과 |
| `design/stitch/_2/Main (2).png` | 게시글 연계 퀴즈 스크린샷 | `_2/code.html`의 전체 페이지 캡처 |
| `design/stitch/_3/code.html` | 게시글 작성/편집 | 카테고리·작성자·제목·참고 URL·본문 입력, 편집/미리보기 전환 |
| `design/stitch/_3/Main.png` | 게시글 작성/편집 스크린샷 | `_3/code.html`의 신규 작성 모드 전체 페이지 캡처 |
| `design/stitch/_4/code.html` | 게시글 목록 | 카테고리 필터, 정렬, 테이블/카드 보기, 페이지네이션 |
| `design/stitch/_4/screen.png` | 게시글 목록 스크린샷 | `_4/code.html`의 공통 헤더·푸터와 테이블 보기를 포함한 전체 페이지 캡처 |

각 하위 폴더의 HTML과 PNG는 1:1로 대응한다. 스크린샷을 직접 확인한 결과 화면 제목, 주요 데이터, 입력 요소와 액션이 HTML 내용과 일치한다. `_3/Main.png`는 작성/편집 공용 화면 중 신규 작성 모드를, `_4/screen.png`는 공통 헤더·푸터가 적용된 목록의 테이블 보기 모드를 보여 준다.

## 공통 셸

- 공통 헤더와 푸터의 기준은 `design/stitch/_4/code.html`과 `design/stitch/_4/screen.png`이다.
- 상단 헤더: Montage 로고, 게시글 목록, 글작성, 카테고리, 퀴즈 모음, 로그인, 회원가입, 프로필 진입
- 하단 푸터: 서비스 표기, 이용약관, 개인정보처리방침, 커뮤니티 운영원칙, API 문서 링크
- 네 개 HTML에 공통으로 노출되는 링크 중 카테고리 전용 화면, 전체 퀴즈 모음, 로그인, 회원가입, 프로필, 약관류 화면은 이번 Stitch 산출물에 대응 HTML이 없다. 메뉴는 그대로 유지하고 각 기능을 `/coming-soon/:feature`의 공통 준비 중 페이지로 연결한다.
- 인증이 필요한 API와 로그인 상태 전달 방식은 `docs/API.md`에 정의되어 있지 않다. 로그인/프로필 상태 및 작성·수정·삭제 권한에 따른 버튼 노출 조건은 별도 확정이 필요하다.

## 1. 게시글 목록

- 소스: `design/stitch/_4/code.html`
- 스크린샷: `design/stitch/_4/screen.png`
- 주소: `/posts`
- 진입: 로고 또는 상단의 `게시글 목록`; 서비스 기본 진입 주소가 필요하면 `/`에서 이 주소로 리다이렉트

### 화면 구성

- 페이지 제목과 `새 글 작성` 버튼
- 전체 및 카테고리별 필터 칩
- 디자인에는 최신순, 오래된순, 조회수순 선택이 있으나 실제 구현은 백엔드 반환값인 최신순으로 고정하고 선택 UI를 제외
- 테이블/카드 보기 전환
- 게시글 수와 현재 페이지 요약
- 게시글 테이블: ID, 카테고리, 제목, 작성자, 등록일
- 카드 보기: 카테고리, ID, 제목, 작성자, 등록일
- 이전/다음, 페이지 번호, 페이지당 항목 수(10/20/50)
- 목록 필터 툴바의 게시글 검색 입력

### API 연결

| 시점/동작 | API | 화면에서 사용하는 값 |
| --- | --- | --- |
| 첫 진입, 페이지·필터 변경 | `GET /api/posts` | `pageable.page`, `pageable.size`, 선택적 `categoryId`; 응답의 `items[].id`, `authorName`, `categoryId`, `categoryName`, `title`, `createdAt`, `page`, `size`, `totalElements` |
| 카테고리 필터 구성 | `GET /api/categories` | `data[].id`, `data[].name` |
| 행/카드 선택 | API 호출 없이 `/posts/:postId`로 이동 | 선택한 `items[].id`를 `postId`로 사용 |
| 새 글 작성 | API 호출 없이 `/posts/new`로 이동 | 해당 없음 |

`totalElements`와 `size`로 전체 페이지 수와 표시 범위는 프런트에서 계산한다. API 응답에는 `totalPages`, `first`, `last`, `hasNext`가 없다.

### 화면에 있으나 API 명세에 없는 데이터/기능

- 검색어를 전달할 쿼리나 검색 API가 없어 목록 필터 툴바의 게시글 검색은 구현 범위에서 제외한다.
- 실행 중인 백엔드는 `sort` 값을 바꿔도 항상 최신순으로 반환하므로 오래된순 선택 UI는 구현하지 않는다.
- `조회수순`은 목록 응답에 조회수 필드가 없고 백엔드도 지원하지 않으므로 구현하지 않는다.
- `pageable`의 실제 쿼리 직렬화 방식과 페이지가 0부터 시작하는지는 명세상 확인이 필요하다.

## 2. 게시글 상세

- 소스: `design/stitch/_1/code.html`
- 스크린샷: `design/stitch/_1/Main (1).png`
- 주소: `/posts/:postId`
- 관련 주소: 수정 버튼은 `/posts/:postId/edit`, 연계 퀴즈 버튼은 `/posts/:postId/quizzes`

### 화면 구성

- 목록으로 돌아가는 브레드크럼
- 카테고리, 작성일, 최종 수정일
- 제목, 작성자 닉네임·식별자, 게시글 식별자
- 본문과 참고 자료 URL
- 게시글 수정·삭제, 연계 퀴즈 진입
- 댓글 수, 최신 작성일 순 댓글 목록, 페이지네이션
- 로그인 회원 정보로 댓글 작성자를 자동 설정하고 댓글 본문 입력·등록
- 각 댓글의 작성자, 작성·수정 시각, 수정·삭제 액션
- AI 핵심 요약 생성/재생성 및 요약 결과

### API 연결

| 시점/동작 | API | 화면에서 사용하는 값 |
| --- | --- | --- |
| 게시글 로드 | `GET /api/posts/{postId}` | `id`, `title`, `content`, `author.id`, `author.nickname`, `category.id`, `category.name`, `referenceUrl`, `createdAt`, `updatedAt` |
| 게시글 삭제 | `DELETE /api/posts/{postId}` | 성공 후 `/posts`로 이동 |
| 댓글 로드·페이지 이동 | `GET /api/posts/{postId}/comments?page=0&size=1000&sort=createdAt,desc` | `items[].id`, `postId`, `body`, `author.id`, `author.nickname`, `createdAt`, `updatedAt`, `totalElements`; 프론트에서 최신 작성일 순 정렬 후 페이지 표시 |
| 댓글 등록 | `POST /api/posts/{postId}/comments` | 로그인 회원의 `authorId`와 `body`; 응답의 생성된 댓글 |
| 댓글 수정 | `PATCH /api/comments/{commentId}` | 요청 본문은 문자열 `body`; 응답의 수정된 댓글 |
| 댓글 삭제 | `DELETE /api/comments/{commentId}` | 성공 후 목록에서 제거하거나 댓글 목록 재조회 |

댓글 수정·삭제 버튼과 동작은 로그인 회원의 `id`가 해당 댓글 작성자의 `id`와 일치할 때만 제공한다.
| AI 요약 생성·재생성 | `POST /api/posts/{postId}/summary` | `postId`, `title`, `summary` |

게시글 수정 자체는 이 화면이 아니라 `/posts/:postId/edit`에서 `PATCH /api/posts/{postId}`로 수행한다. Stitch HTML 스크립트 일부에 댓글 수정·삭제 경로가 `/api/posts/{postId}/comments/{commentId}` 형태로 적혀 있으나, 구현에서는 `docs/API.md`의 `/api/comments/{commentId}`를 사용한다.

### 화면에 있으나 API 명세에 없는 데이터/기능

- 현재 사용자가 게시글/댓글의 작성자인지 판정할 인증·세션 정보와 권한 규칙이 없어 수정·삭제 버튼 노출 조건을 정할 수 없다.
- 저장된 요약을 조회하는 `GET` API가 없다. 상세 진입 즉시 기존 요약을 보여 줘야 한다면 조회 API가 추가로 필요하며, 현재 명세만으로는 사용자가 생성 버튼을 누를 때 `POST`로 받은 결과만 표시할 수 있다.

## 3. 게시글 연계 퀴즈

- 소스: `design/stitch/_2/code.html`
- 스크린샷: `design/stitch/_2/Main (2).png`
- 주소: `/posts/:postId/quizzes`
- 진입: 게시글 상세의 `연계 퀴즈 풀기 / 생성`

### 화면 구성

- 게시글 목록 → 원문 게시글 → 연계 퀴즈 브레드크럼
- 원문 게시글 보기, 게시글 ID, 퀴즈 생성 시각
- 원문 제목과 퀴즈 안내
- 생성 문항 수 입력 및 퀴즈 생성
- 전체/채점 완료/대기 문항 통계
- 문항 ID, 게시글 ID, 생성일, 질문
- 답안 입력, 글자 수, 초기화, 제출 및 채점
- 채점 결과: 정오답, 채점 주체, 피드백, 기준 답안

### API 연결

| 시점/동작 | API | 화면에서 사용하는 값 |
| --- | --- | --- |
| 원문 정보 로드 | `GET /api/posts/{postId}` | 원문 제목과 게시글 ID; 원문 보기 링크 구성 |
| 퀴즈 목록 로드 | `GET /api/posts/{postId}/quizzes` | `id`, `postId`, `question`, `answer`, `createdAt` |
| 퀴즈 생성 | `POST /api/posts/{postId}/quizzes` | 요청 본문에 생성 문항 수(integer), 응답의 퀴즈 배열 |
| 답안 제출·채점 | `POST /api/quizzes/{quizId}/grade` | 요청 본문에 답안 문자열; 응답의 `quizId`, `correct`, `feedback`, `answer`, `gradeBy` |

### 화면에 있으나 API 명세에 없는 데이터/기능

- 퀴즈 목록 응답에는 사용자별 제출 답안, 제출/미제출 상태, 채점 완료 여부, 과거 `correct`, `feedback`, `gradeBy`가 없다. 따라서 화면 재진입 시 문항별 상태와 상단 통계를 복원할 수 없다.
- 채점 응답에는 제출한 사용자 답안이 포함되지 않는다. 현재 세션의 입력값은 프런트 상태로 유지할 수 있지만 재조회·이력 표시는 불가능하다.
- 문항 2·3에 보이는 별도의 답변 가이드 문구는 `question` 외 필드로 명세되어 있지 않다.
- 답안 1,000자 제한 및 생성 문항 수의 허용 범위는 API 제약으로 정의되어 있지 않다.

## 4. 게시글 작성/편집

- 소스: `design/stitch/_3/code.html`
- 스크린샷: `design/stitch/_3/Main.png`
- 신규 작성 주소: `/posts/new`
- 편집 주소: `/posts/:postId/edit`
- 한 화면을 신규/편집 모드로 재사용한다.

### 화면 구성

- 콘텐츠 관리 → 게시글 작성 및 편집 브레드크럼
- 신규 작성/수정 모드 표시
- 카테고리 선택
- 신규 작성 시 로그인한 회원 정보로 작성자 식별자를 자동 설정
- 게시글 제목과 선택적 참고 자료 URL
- 본문 편집기/미리보기 전환, 서식 도구, 글자 수
- 취소, 게시글 등록 또는 수정

### API 연결

| 모드/동작 | API | 화면에서 사용하는 값 |
| --- | --- | --- |
| 공통: 카테고리 선택지 로드 | `GET /api/categories` | `data[].id`, `data[].name` |
| 신규: 등록 | `POST /api/posts` | 요청 `title`, `content`, `categoryId`, 로그인 회원의 `authorId`, `referenceUrl`; 성공 후 응답 `id`로 `/posts/:postId` 이동 |
| 편집: 기존 값 로드 | `GET /api/posts/{postId}` | `title`, `content`, `category.id`, `referenceUrl`을 폼 초깃값으로 사용 |
| 편집: 저장 | `PATCH /api/posts/{postId}` | 요청 `title`, `content`, `categoryId`, `referenceUrl`; 성공 후 `/posts/:postId` 이동 |

본문 미리보기, 글자 수, 편집기 서식은 클라이언트 기능이며 별도 API가 필요하지 않다. 취소는 신규 화면이면 `/posts`, 편집 화면이면 `/posts/:postId`로 이동한다.

### 화면에 있으나 API 명세에 없는 데이터/기능

- 화면은 필수 입력 항목을 표시하지만 OpenAPI 객체 스키마에 `required` 목록이 없어 실제 필수 여부를 확정할 수 없다.
- 제목·본문·URL의 길이 제한과 형식 검증 규칙이 없다.
- `authorId` 타입은 API에서 integer(int64)이며 로그인 응답의 회원 `id`를 사용한다. 로그인 상태가 없으면 신규 등록을 막는다.
- 게시글 수정·삭제 링크와 동작은 로그인 회원의 `id`가 게시글 작성자의 `id`와 일치할 때만 제공한다.

## 라우트 요약

| 주소 | 화면 | 주 API |
| --- | --- | --- |
| `/posts` | 게시글 목록 | `GET /api/posts`, `GET /api/categories` |
| `/posts/new` | 게시글 신규 작성 | `GET /api/categories`, `POST /api/posts` |
| `/posts/:postId` | 게시글 상세·댓글·AI 요약 | `GET/DELETE /api/posts/{postId}`, 댓글 API, `POST /api/posts/{postId}/summary` |
| `/posts/:postId/edit` | 게시글 편집 | `GET/PATCH /api/posts/{postId}`, `GET /api/categories` |
| `/posts/:postId/quizzes` | 게시글 연계 퀴즈 | `GET/POST /api/posts/{postId}/quizzes`, `POST /api/quizzes/{quizId}/grade`, `GET /api/posts/{postId}` |
| `/quizzes` | 전체 퀴즈 모음 대시보드 | `GET /api/posts`, `GET /api/posts/{postId}/quizzes`, `POST /api/quizzes/{quizId}/grade` |
| `/profile` | 회원 프로필 | `GET /api/posts`, `GET /api/posts/{postId}/comments` |

## 6. 회원가입

- 소스: `design/stitch/_6/code.html`
- 스크린샷: `design/stitch/_6/screen.png`
- 주소: `/register`

### 화면 구성 및 API

- Montage 로고, 공통 헤더·푸터
- 이메일, 닉네임, 비밀번호 입력
- 회원가입 완료 버튼과 로그인 이동 링크
- API: `POST /api/members`; 요청 `email`, `nickname`, `password`
- 회원가입 성공 시 완료 안내와 `로그인하러 가기` 이동을 표시한다.

### 화면에 있으나 API 명세에 없는 데이터/기능

- 이메일 형식, 비밀번호 길이·복잡도, 닉네임 길이 규칙이 명세에 없다.
- 비밀번호 표시/숨김 전환은 클라이언트 기능이다.

## 7. 로그인

- 소스: `design/stitch/_7/code.html`
- 스크린샷: `design/stitch/_7/screen.png`
- 주소: `/login`

### 화면 구성 및 API

- Montage 인증 카드, 이메일·비밀번호 입력
- 로그인 버튼과 회원가입 이동 링크
- API: `POST /api/auth/login`; 요청 `email`, `password`

### 화면에 있으나 API 명세에 없는 데이터/기능

- 로그인 응답에는 HWT/JWT/쿠키 필드가 없다. 성공 후 인증 정보 저장은 보류한다.
- 이메일 형식, 비밀번호 길이 규칙과 비밀번호 표시/숨김은 클라이언트 범위다.

## 8. 회원 프로필

- 소스: `design/stitch/_8/code.html`
- 스크린샷: `design/stitch/_8/screen.png`
- 주소: `/profile`
- 진입: 로그인 후 헤더의 프로필 메뉴

### 화면 구성 및 API

- 회원 닉네임·이메일·가입일·이용 상태 요약
- 작성한 게시글과 작성한 댓글 탭
- 작성 게시글 목록에서 카테고리, 제목, 작성일, 상세 이동
- 작성 댓글 목록에서 댓글 내용과 원문 게시글 이동
- 게시글 조회: `GET /api/posts`
- 댓글 조회: `GET /api/posts/{postId}/comments`

### 화면에 있으나 API 명세에 없는 데이터/기능

- 별도 회원 프로필 조회 API가 없어 로그인 응답의 회원 정보와 게시글·댓글 목록을 프론트에서 조합한다.
- API 응답의 내부 식별자는 화면에 표시하지 않는다.

## 5. 전체 퀴즈 모음 대시보드

- 소스: `design/stitch/_5/code.html`
- 스크린샷: `design/stitch/_5/screen.png`
- 주소: `/quizzes`
- 진입: 공통 헤더의 `퀴즈 모음`

### 화면 구성

- 공통 헤더·푸터와 현재 메뉴 강조
- `퀴즈 모음` 제목, 게시글 연계 필터
- 전체 문항 수·채점 완료·미제출 연습 문항 요약 카드
- 게시글별 퀴즈 아티클 카드: 퀴즈 ID, 연계 게시글, 질문, 생성 시각, 채점 상태
- 퀴즈 풀이/채점 바로가기, 즉시 채점 연습, 원문 확인
- 목록 페이지네이션
- 퀴즈 풀기 진입 버튼
- 퀴즈가 등록된 게시글만 게시글 단위로 표시하며, 카드의 퀴즈 풀기에서 해당 게시글의 전체 퀴즈를 연다.
- 게시글 제목 또는 카테고리 이름으로 게시글을 검색한다.

### API 연결

| 동작 | API | 화면에서 사용하는 값 |
| --- | --- | --- |
| 게시글 후보 조회 | `GET /api/posts` | `data.items[].id`, `title`, `categoryName`, `totalElements` |
| 게시글별 퀴즈 조회 | `GET /api/posts/{postId}/quizzes` | `data[].id`, `postId`, `question`, `answer`, `createdAt` |
| 답안 즉시 채점 | `POST /api/quizzes/{quizId}/grade` | 요청 답안 문자열; `data.quizId`, `correct`, `feedback`, `answer`, `gradeBy` |
| 원문 확인 | `/posts/:postId` 화면 이동 | API 추가 호출 없이 상세 화면에서 처리 |

### 화면에 있으나 API 명세에 없는 데이터/기능

- 전체 퀴즈를 한 번에 반환하는 API가 없다. 화면은 명세에 있는 게시글 목록과 게시글별 퀴즈 조회를 조합한다.
- 사용자별 제출 답안, 채점 완료 여부, 채점 이력·시각, 평균 정답률, 미제출 상태는 API 응답에 없다. 따라서 실제 서버 값으로 표시하지 않고 현재 브라우저 세션에서 수행한 채점 결과만 반영한다.
- Stitch의 게시글별 문항 수, 필터별 집계, 전체 페이지 수는 조합 결과로 계산되는 클라이언트 값이다.
- Stitch에 표시된 `원문`, `퀴즈 풀이 및 채점 바로가기`의 목적지는 기존 `/posts/:postId`와 `/posts/:postId/quizzes`로 연결한다.
