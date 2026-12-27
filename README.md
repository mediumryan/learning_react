# 🌐 Web Learning

> 🔗 **Live Demo**: [https://ryan-react-2ace0.web.app/](https://ryan-react-2ace0.web.app/)

웹 개발 입문자부터 React 기초까지 단계별로 학습할 수 있는 **한국어 / 일본어 다국어 지원 웹 학습 플랫폼**입니다.

---

## 📚 커리큘럼 구성

### 1. Beginner - Web Basic (HTML / CSS / JS)
> 총 **4개 섹션 · 28개 유닛** (약 183분)

| 섹션 | 주제 | 주요 내용 |
| :---: | :--- | :--- |
| **Section 1** | Web & HTML Basics | 웹의 동작 원리, HTML 기본 구조, 자주 쓰는 태그, 퀴즈 |
| **Section 2** | CSS Basics & Layout | CSS 문법, 선택자, 박스 모델, Flexbox, 퀴즈 |
| **Section 3** | JavaScript Basics | 변수(`const`/`let`), 데이터 타입, 조건문·반복문, 함수, 퀴즈 |
| **Section 4** | DOM & Events | DOM 구조, 요소 선택·조작, `addEventListener`, React 연결 브릿지 |

### 2. Intermediate - React
> 총 **9개 섹션 · 69개 유닛** (약 553분)

| 섹션 | 주제 |
| :---: | :--- |
| **Section 1** | What is React? (SPA, Vite 프로젝트 생성) |
| **Section 2** | Components & JSX |
| **Section 3** | State (`useState`) |
| **Section 4** | Props & 구조 분해 할당 |
| **Section 5** | Events & 화살표 함수 |
| **Section 6** | Form & 제어 컴포넌트 |
| **Section 7** | Array & Object (`map`, 불변성, Spread) |
| **Section 8** | Todo List Project |
| **Section 9** | Deployment (`gh-pages`) |

### 3. Advanced
- 추후 심화 커리큘럼 추가 예정 (`준비중`)

---

## ✨ 주요 기능

- **다중 코스 전환**: 홈 화면 및 설정에서 `Beginner (Web Basic)` ↔ `Intermediate (React)` 코스를 자유롭게 전환
- **다국어 지원 (KO / JA)**: `react-i18next`를 활용한 UI 및 강의 콘텐츠 한/일 전환
- **마크다운 강의 & 퀴즈**: 코드 신택스 하이라이팅, 인라인 코드·볼드 렌더링, 객관식/주관식 퀴즈 및 해설 제공
- **학습 진도 & 게이미피케이션**: 코스별 진도율, 섹션별 진행률, 경험치(EXP) 및 등급 시스템
- **커뮤니티 & 관리 기능**: 학습 결과물 공유 커뮤니티, 공지사항, 유저 관리(Firebase Auth / Firestore / Storage)

---

## 🛠 기술 스택

- **Frontend**: React 19, TypeScript, Vite
- **Styling & UI**: Tailwind CSS v4, Radix UI (`shadcn/ui`), Lucide Icons, Framer Motion
- **State & Routing**: Jotai, TanStack Query, React Router v7
- **i18n**: i18next, react-i18next
- **Markdown**: react-markdown, remark-gfm, react-syntax-highlighter
- **Backend / Hosting**: Firebase (Authentication, Firestore, Storage, Hosting)

---

## 🚀 시작하기

### 1. 패키지 설치
```bash
npm install
```

### 2. 환경변수 설정
프로젝트 루트에 `.env` 파일을 생성하고 Firebase 웹 앱 설정값을 입력합니다.

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

### 3. 실행 및 배포 스크립트
```bash
# 로컬 개발 서버 실행
npm run dev

# 타입 체크 및 프로덕션 빌드
npm run build

# ESLint 검사
npm run lint

# 빌드 후 Firebase Hosting 배포
npm run deploy
```

---

## 📁 주요 디렉토리 구조

```text
src/
├── components/      # UI 컴포넌트 (Contents, Home, Community, Settings, Users 등)
├── data/
│   ├── courses/     # 코스별 강의 데이터 (webBasicKoData, webBasicJaData, reactData)
│   └── ...          # 상태 atom 및 데이터 모델 (contentData, userData, quizData 등)
├── hooks/           # 커스텀 훅
├── lib/             # Firebase 초기화, Firestore 유틸, 헬퍼 함수
├── routes/          # 페이지 라우트 컴포넌트
├── style/           # 공통 스타일 상수
└── i18n.ts          # 한국어 / 일본어 UI 번역 리소스
```
