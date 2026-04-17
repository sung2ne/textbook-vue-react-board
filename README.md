# 소설처럼 읽는 Vue vs React

> iBetter Books 교재: https://text.ibetter.kr/vue-react

Express 백엔드 API를 공유하면서 같은 기능을 Vue 3와 React로 각각 구현하여 두 프레임워크를 직접 비교하는 실습 중심 교재입니다. 각 챕터별 브랜치를 제공하므로, 원하는 시점의 완성된 코드를 바로 받아 실행할 수 있습니다.

## 프로젝트 구조

```
textbook-vue-react-board/
├── backend/         # Express + SQLite 백엔드 API (공통)
├── frontend-vue/    # Vue 3 + Pinia + Vue Router 프론트엔드
└── frontend-react/  # React 18 + React Router 프론트엔드
```

## 기술 스택

### 백엔드 (공통)

| 항목 | 버전 |
|------|------|
| Node.js | 18 이상 |
| Express | 4.x |
| SQLite3 | - |
| jsonwebtoken | - |
| bcrypt | - |

### Vue 프론트엔드

| 항목 | 버전 |
|------|------|
| Vue | 3.4.x |
| Vite | 5.x |
| Pinia | 2.1.x |
| Vue Router | 4.2.x |
| axios | - |
| Bootstrap | 5.x |

### React 프론트엔드

| 항목 | 버전 |
|------|------|
| React | 18.2.x |
| Vite | 5.x |
| React Router DOM | 6.x |
| axios | - |
| Bootstrap | 5.x |

## 저장소 사용법

### 저장소 클론

```bash
git clone https://github.com/sung2ne/textbook-vue-react-board.git
cd textbook-vue-react-board
```

### 원하는 챕터로 이동

각 브랜치에는 해당 챕터까지의 코드가 누적 적용되어 있습니다.

```bash
# PART 04의 02장까지 완성된 코드 (Vue 게시글 목록)
git checkout part04/chapter-02

# PART 06의 05장까지 완성된 코드 (API 인터셉터)
git checkout part06/chapter-05
```

### 프로젝트 실행

```bash
# 백엔드 실행
cd backend
npm install
npm run dev
# http://localhost:3000

# Vue 프론트엔드 실행 (새 터미널)
cd frontend-vue
npm install
npm run dev
# http://localhost:5173

# React 프론트엔드 실행 (새 터미널)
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

## 활용 팁

**교재를 따라가며 직접 코딩하는 것을 추천합니다.** 저장소의 코드는 다음 상황에서 활용하세요.

- 코드가 정상 동작하지 않을 때 비교 대상으로 활용
- 특정 챕터부터 학습을 시작하고 싶을 때 해당 브랜치에서 출발
- 전체 프로젝트 구조를 한눈에 파악하고 싶을 때 참고

> PART 01은 백엔드 공통 API를 구성합니다. PART 02부터 Vue와 React 프론트엔드가 병렬로 구현됩니다.
