# 소설처럼 읽는 Vue vs React - 실습 코드

[위키독스 교재](https://wikidocs.net/book/18946)의 실습 코드 저장소입니다.

Express 백엔드 API를 공유하면서, 같은 기능을 Vue 3와 React로 각각 구현하여 두 프레임워크를 직접 비교합니다.

## 사용 방법

원하는 챕터의 브랜치를 체크아웃하면 해당 시점까지의 완성된 프로젝트를 받을 수 있습니다.

```bash
# 저장소 클론
git clone https://github.com/sung2ne/textbook-vue-react-board.git
cd textbook-vue-react-board

# 원하는 챕터로 이동
git checkout part04/chapter-02   # PART 04의 02장까지 완성된 코드
```

## 프로젝트 구조

```
vue-react-board/
├── backend/         # Express + SQLite 백엔드 API (공통)
├── frontend-vue/    # Vue 3 + Pinia + Vue Router 프론트엔드
└── frontend-react/  # React + React Router 프론트엔드
```

## 실행 방법

### 백엔드 실행

```bash
cd backend
npm install
npm run dev
# http://localhost:3000
```

### Vue 프론트엔드 실행

```bash
cd frontend-vue
npm install
npm run dev
# http://localhost:5173
```

### React 프론트엔드 실행

```bash
cd frontend-react
npm install
npm run dev
# http://localhost:5174
```

## 브랜치 목록

### PART 01. 백엔드 API 만들기

| 브랜치 | 내용 |
|--------|------|
| `part01/chapter-01` | 백엔드가 왜 필요한가 |
| `part01/chapter-02` | 프로젝트 생성 |
| `part01/chapter-03` | 데이터베이스 설정 |
| `part01/chapter-04` | 서버 기본 구조 |
| `part01/chapter-05` | 인증 API |
| `part01/chapter-06` | 게시글 API |
| `part01/chapter-07` | 서버 테스트 |

### PART 02. 컴포넌트 기초

| 브랜치 | 내용 |
|--------|------|
| `part02/chapter-01` | 컴포넌트란 |
| `part02/chapter-02` | Vue 프로젝트 생성 |
| `part02/chapter-03` | React 프로젝트 생성 |
| `part02/chapter-04` | Vue vs React 비교 |

### PART 03. 상태 관리

| 브랜치 | 내용 |
|--------|------|
| `part03/chapter-01` | 상태란 |
| `part03/chapter-02` | Vue 상태 관리 |
| `part03/chapter-03` | React 상태 관리 |
| `part03/chapter-04` | 실전 예제 |

### PART 04. 게시판 목록 만들기

| 브랜치 | 내용 |
|--------|------|
| `part04/chapter-01` | API 호출 준비 |
| `part04/chapter-02` | Vue 게시글 목록 |
| `part04/chapter-03` | React 게시글 목록 |
| `part04/chapter-04` | 커스텀 훅 만들기 |

### PART 05. 게시글 CRUD

| 브랜치 | 내용 |
|--------|------|
| `part05/chapter-01` | CRUD란 |
| `part05/chapter-02` | 게시글 상세 조회 |
| `part05/chapter-03` | 게시글 작성 |
| `part05/chapter-04` | 게시글 수정 |
| `part05/chapter-05` | 게시글 삭제 |

### PART 06. 회원 인증

| 브랜치 | 내용 |
|--------|------|
| `part06/chapter-01` | 인증이란 |
| `part06/chapter-02` | Vue 인증 상태 관리 |
| `part06/chapter-03` | React 인증 상태 관리 |
| `part06/chapter-04` | 전역 상태 비교 |
| `part06/chapter-05` | API 인터셉터 |

### PART 07. 회원 관리

| 브랜치 | 내용 |
|--------|------|
| `part07/chapter-01` | 회원가입 구현 |
| `part07/chapter-02` | 폼 유효성 검사 |
| `part07/chapter-03` | 프로필 페이지 |
| `part07/chapter-04` | 라우터 설정 |

### PART 08. 인증이 적용된 게시판

| 브랜치 | 내용 |
|--------|------|
| `part08/chapter-01` | 보호된 경로 |
| `part08/chapter-02` | 라우터 가드 구현 |
| `part08/chapter-03` | 작성자 권한 체크 |
| `part08/chapter-04` | 에러 처리 개선 |

### PART 09. 관리자 기능

| 브랜치 | 내용 |
|--------|------|
| `part09/chapter-01` | 역할 기반 접근 제어 |
| `part09/chapter-02` | 백엔드 관리자 API |
| `part09/chapter-03` | 관리자 라우터 가드 |
| `part09/chapter-04` | 회원 관리 페이지 |
| `part09/chapter-05` | 게시글 관리 페이지 |

## 기술 스택

- **백엔드**: Node.js, Express 4.x, SQLite3, JWT, bcrypt
- **Vue 프론트엔드**: Vue 3, Vite, Pinia, Vue Router 4, axios
- **React 프론트엔드**: React 18, Vite, React Router 6, axios
- **CSS 프레임워크**: Bootstrap 5

## 라이선스

이 저장소는 [소설처럼 읽는 Vue vs React](https://wikidocs.net/book/18946) 교재의 실습 코드입니다.
