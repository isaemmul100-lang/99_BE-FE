# API 명세

이 문서는 [`openapi.json`](./openapi.json)에 정의된 내용만 정리한다.

- OpenAPI 버전: `3.1.0`
- API 버전: `1.0.0`
- 서버 URL: `http://localhost:8080`
- 모든 엔드포인트에는 `200` 응답만 정의되어 있다.
- `components.securitySchemes`, 전역 `security`, 엔드포인트별 `security`가 정의되어 있지 않다. 따라서 각 엔드포인트의 인증 필요 여부와 인증 방식은 **확인 필요**이다.
- 객체 스키마에 `required` 목록이 정의되어 있지 않으므로, 객체 내부 필드의 필수 여부는 **확인 필요**이다.
- 응답 미디어 타입은 `*/*`로 정의되어 있다.

## 실행 서버 확인 결과

2026-12-01에 `http://localhost:8080`의 읽기 API를 직접 확인했다.

- `GET /api/categories`, `GET /api/posts`, `GET /api/posts/{postId}`, 댓글 목록, 퀴즈 목록은 `200`으로 응답했다.
- 게시글과 댓글 목록 응답은 명세의 `data.items`, `page`, `size`, `totalElements` 구조와 일치한다.
- 게시글의 `page`, `size`, `categoryId`는 실제 요청에 반영된다. 페이지는 0부터 시작한다.
- 게시글의 `sort`는 `createdAt,asc`, `createdAt,desc`, `id,asc`, `id,desc`를 보내도 모두 최신순으로 반환되어 현재 실행 서버에서 무시된다.
- 댓글도 `sort=createdAt,desc`가 반영되지 않고 확인한 데이터에서는 오래된 항목부터 반환되었다.
- 응답 헤더는 `Content-Type: application/json`이며 `charset`은 명시되지 않았지만 원문 JSON은 UTF-8로 전달된다.

## 게시글

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `GET` | `/api/posts` | 없음 | `pageable` (필수, 객체)<br>· `page`: integer(int32), 최소 `0`<br>· `size`: integer(int32), 최소 `1`<br>· `sort`: string 배열<br><br>`categoryId` (선택): integer(int64) | 없음 | `status`: integer(int32)<br>`message`: string<br>`data.items[]`:<br>· `id`: integer(int64)<br>· `authorName`: string<br>· `categoryId`: integer(int64)<br>· `categoryName`: string<br>· `title`: string<br>· `createdAt`: string(date-time)<br>`data.page`: integer(int32)<br>`data.size`: integer(int32)<br>`data.totalElements`: integer(int64) | 확인 필요 |
| `POST` | `/api/posts` | 없음 | 없음 | 필수<br>· `title`: string<br>· `content`: string<br>· `categoryId`: integer(int64)<br>· `authorId`: integer(int64)<br>· `referenceUrl`: string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.title`: string<br>`data.content`: string<br>`data.author.id`: integer(int64)<br>`data.author.nickname`: string<br>`data.category.id`: integer(int64)<br>`data.category.name`: string<br>`data.referenceUrl`: string<br>`data.createdAt`: string(date-time)<br>`data.updatedAt`: string(date-time) | 확인 필요 |
| `GET` | `/api/posts/{postId}` | `postId` (필수): integer(int64) | 없음 | 없음 | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.title`: string<br>`data.content`: string<br>`data.author.id`: integer(int64)<br>`data.author.nickname`: string<br>`data.category.id`: integer(int64)<br>`data.category.name`: string<br>`data.referenceUrl`: string<br>`data.createdAt`: string(date-time)<br>`data.updatedAt`: string(date-time) | 확인 필요 |
| `PATCH` | `/api/posts/{postId}` | `postId` (필수): integer(int64) | 없음 | 필수<br>· `title`: string<br>· `content`: string<br>· `categoryId`: integer(int64)<br>· `referenceUrl`: string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.title`: string<br>`data.content`: string<br>`data.author.id`: integer(int64)<br>`data.author.nickname`: string<br>`data.category.id`: integer(int64)<br>`data.category.name`: string<br>`data.referenceUrl`: string<br>`data.createdAt`: string(date-time)<br>`data.updatedAt`: string(date-time) | 확인 필요 |
| `DELETE` | `/api/posts/{postId}` | `postId` (필수): integer(int64) | 없음 | 없음 | 응답 본문 없음 | 확인 필요 |

## 게시글 요약

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `POST` | `/api/posts/{postId}/summary` | `postId` (필수): integer(int64) | 없음 | 없음 | `status`: integer(int32)<br>`message`: string<br>`data.postId`: integer(int64)<br>`data.title`: string<br>`data.summary`: string | 확인 필요 |

## 댓글

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `GET` | `/api/posts/{postId}/comments` | `postId` (필수): integer(int64) | `pageable` (필수, 객체)<br>· `page`: integer(int32), 최소 `0`<br>· `size`: integer(int32), 최소 `1`<br>· `sort`: string 배열 | 없음 | `status`: integer(int32)<br>`message`: string<br>`data.items[]`:<br>· `id`: integer(int64)<br>· `postId`: integer(int64)<br>· `body`: string<br>· `author.id`: integer(int64)<br>· `author.nickname`: string<br>· `createdAt`: string(date-time)<br>· `updatedAt`: string(date-time)<br>`data.page`: integer(int32)<br>`data.size`: integer(int32)<br>`data.totalElements`: integer(int64) | 확인 필요 |
| `POST` | `/api/posts/{postId}/comments` | `postId` (필수): integer(int64) | 없음 | 필수<br>· `authorId`: integer(int64)<br>· `body`: string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.postId`: integer(int64)<br>`data.body`: string<br>`data.author.id`: integer(int64)<br>`data.author.nickname`: string<br>`data.createdAt`: string(date-time)<br>`data.updatedAt`: string(date-time) | 확인 필요 |
| `PATCH` | `/api/comments/{commentId}` | `commentId` (필수): integer(int64) | 없음 | 필수<br>string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.postId`: integer(int64)<br>`data.body`: string<br>`data.author.id`: integer(int64)<br>`data.author.nickname`: string<br>`data.createdAt`: string(date-time)<br>`data.updatedAt`: string(date-time) | 확인 필요 |
| `DELETE` | `/api/comments/{commentId}` | `commentId` (필수): integer(int64) | 없음 | 없음 | 응답 본문 없음 | 확인 필요 |

## 퀴즈

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `GET` | `/api/posts/{postId}/quizzes` | `postId` (필수): integer(int64) | 없음 | 없음 | `status`: integer(int32)<br>`message`: string<br>`data[]`:<br>· `id`: integer(int64)<br>· `postId`: integer(int64)<br>· `question`: string<br>· `answer`: string<br>· `createdAt`: string(date-time) | 확인 필요 |
| `POST` | `/api/posts/{postId}/quizzes` | `postId` (필수): integer(int64) | 없음 | integer(int32)<br>본문 필수 여부: 확인 필요 | `status`: integer(int32)<br>`message`: string<br>`data[]`:<br>· `id`: integer(int64)<br>· `postId`: integer(int64)<br>· `question`: string<br>· `answer`: string<br>· `createdAt`: string(date-time) | 확인 필요 |
| `POST` | `/api/quizzes/{quizId}/grade` | `quizId` (필수): integer(int64) | 없음 | 필수<br>string | `status`: integer(int32)<br>`message`: string<br>`data.quizId`: integer(int64)<br>`data.correct`: boolean<br>`data.feedback`: string<br>`data.answer`: string<br>`data.gradeBy`: string | 확인 필요 |

## 회원

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `POST` | `/api/members` | 없음 | 없음 | 필수<br>· `email`: string<br>· `nickname`: string<br>· `password`: string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.email`: string<br>`data.nickname`: string<br>`data.joinedAt`: string(date-time)<br>`data.withdrawnAt`: string(date-time) | 확인 필요 |

## 인증

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `POST` | `/api/auth/login` | 없음 | 없음 | 필수<br>· `email`: string<br>· `password`: string | `status`: integer(int32)<br>`message`: string<br>`data.id`: integer(int64)<br>`data.email`: string<br>`data.nickname`: string<br>`data.joinedAt`: string(date-time)<br>`data.withdrawnAt`: string(date-time) | 확인 필요 |

로그인 응답에는 토큰이나 쿠키 관련 필드가 정의되어 있지 않다. 인증 정보가 다른 방식으로 전달되는지는 **확인 필요**이다.

## 카테고리

| 메서드 | 경로 | 경로 파라미터 | 쿼리 파라미터 | 요청 본문 | `200` 응답 필드 | 인증 |
| --- | --- | --- | --- | --- | --- | --- |
| `GET` | `/api/categories` | 없음 | 없음 | 없음 | `status`: integer(int32)<br>`message`: string<br>`data[]`:<br>· `id`: integer(int64)<br>· `name`: string | 확인 필요 |

## 목록 응답과 페이징

페이징 응답은 게시글 목록과 댓글 목록에서 사용된다. 두 응답 모두 다음 필드 구조를 가진다.

| 위치 | 필드 | 타입/제약 |
| --- | --- | --- |
| 공통 응답 | `status` | integer(int32) |
| 공통 응답 | `message` | string |
| `data` | `items` | 배열. 게시글 목록은 `PostListItemResponseDTO`, 댓글 목록은 `CommentResponseDTO` 배열 |
| `data` | `page` | integer(int32) |
| `data` | `size` | integer(int32) |
| `data` | `totalElements` | integer(int64) |

| 확인 항목 | OpenAPI 정의 |
| --- | --- |
| 요청 `page` | integer(int32), 최솟값 `0` |
| 0부터 시작하는지 | 최솟값은 `0`이지만 첫 페이지가 0이라는 설명과 기본값은 없음 — **확인 필요** |
| 요청 `size` | integer(int32), 최솟값 `1` |
| 요청 `sort` | string 배열 |
| 쿼리 직렬화 방식 | `pageable` 객체로 정의되어 있으나 `style`과 `explode`가 없음 — **확인 필요** |
| 응답 `totalPages` | 정의되어 있지 않음 |
| 응답 `first`, `last`, `hasNext` | 정의되어 있지 않음 |

## 에러 응답

`openapi.json`에는 `4xx`, `5xx`, `default` 응답과 공통 에러 스키마가 정의되어 있지 않다. 에러 상태 코드와 응답 필드는 **확인 필요**이다.
