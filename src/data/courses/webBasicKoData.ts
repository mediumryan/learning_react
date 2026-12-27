import type { Content } from "./types";

export const webBasicKoData: Content[] = [
  // Section 1: Web & HTML Basics
  {
    id: "web-s1-intro",
    section: 1,
    order: 0,
    title: "Intro",
    type: 0,
    exp: 5,
    time: 3,
    content: `# 🌐 Web의 세계로 오신 것을 환영합니다

안녕하세요 👋  
_**Web Learning - Web Basic**_ 코스에 오신 것을 환영합니다.

이 코스는 웹 개발을 처음 시작하는 분들이 **HTML**, **CSS**, **JavaScript**의 핵심 원리를 익히고, 스스로 간단한 웹 페이지를 만들고 움직일 수 있게 되는 것을 목표로 합니다.

---

### 📊 커리큘럼 로드맵(Curriculum Volume)

이 코스는 총 **4개의 섹션**, **28개의 유닛**으로 구성되어 있으며, 전체 러닝타임 약 **183분(3시간 3분)**의 핵심 압축 과정입니다.

| 섹션 | 주제(유닛 수) | 소요 시간(min) |
| :---: | :--- | :---: |
| 01 | Web & HTML Basics (7) | 42 |
| 02 | CSS Basics & Layout (7) | 48 |
| 03 | JavaScript Basics (7) | 46 |
| 04 | DOM & Events (7) | 47 |
| **Total** | **4개 섹션(28개 유닛)** | **183** |

---

### 🧠 수강 전 준비물

별도의 복잡한 설치 없이 아래 두 가지만 준비해 주세요.

> 📌 **준비 사항**
> 1. 코드 에디터: **VS Code** (Visual Studio Code)
> 2. 웹 브라우저: **Google Chrome** (개발자 도구 활용)

---

### 🎯 강의 컨셉

> 1. 웹의 3대 기술(**HTML · CSS · JavaScript**)이 각각 어떤 역할을 하는지 명확히 구분합니다.
> 2. 모든 태그와 문법을 외우기보다, **실무에서 자주 쓰는 핵심 개념** 위주로 학습합니다.

> 🖼️ **[이미지 추가 예정]** 여기에 \`HTML + CSS + JS 역할 비교\` 또는 \`코스 목표\` 이미지를 넣어주세요.

자, 그럼 시작해 볼까요?
`,
  },
  {
    id: "web-s1-how-web-works",
    section: 1,
    order: 1,
    title: "웹의 동작 원리",
    type: 0,
    exp: 10,
    time: 8,
    content: `# 🧭 웹은 어떻게 동작할까요?

우리가 매일 접속하는 네이버, 유튜브, 구글 같은 웹사이트는 어떻게 화면에 나타나는 것일까요?

웹의 동작은 크게 **요청(Request)**과 **응답(Response)**으로 이루어집니다.

1. 사용자가 브라우저(Chrome 등)에 주소를 입력합니다.
2. 브라우저는 서버에게 해당 웹 페이지를 보내달라고 **요청**합니다.
3. 서버는 HTML, CSS, JavaScript 파일을 브라우저에 **응답**으로 내려줍니다.
4. 브라우저는 받은 파일을 해석하여 우리가 보는 화면으로 그려줍니다.

> 🖼️ **[이미지 추가 예정]** 여기에 \`브라우저와 서버의 요청/응답 흐름도\` 이미지를 넣어주세요.

---

### 🧩 웹을 이루는 3가지 핵심 기술

웹 페이지는 흔히 **집**이나 **사람**에 비유할 수 있습니다.

| 기술 | 역할 | 비유 |
| :--- | :--- | :--- |
| **HTML** | 웹 페이지의 구조와 내용을 정의 | 건물의 뼈대 🦴 |
| **CSS** | 색상, 크기, 배치 등 디자인을 담당 | 인테리어와 옷 🎨 |
| **JavaScript** | 클릭, 입력 등 동적인 기능을 담당 | 전기·수도·움직임 ⚡ |

HTML만으로도 화면을 띄울 수는 있지만, CSS가 없으면 투박한 문서처럼 보이고 JavaScript가 없으면 사용자와 상호작용하기 어렵습니다.
`,
  },
  {
    id: "web-s1-html-structure",
    section: 1,
    order: 2,
    title: "HTML 기본 구조",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🦴 HTML의 기본 구조

**HTML(HyperText Markup Language)**은 **태그(Tag)**를 사용해 웹 페이지의 구조를 작성하는 언어입니다.

---

### 📄 기본 HTML 문서 형태

VS Code에서 \`index.html\` 파일을 만들고 \`!\`를 입력한 뒤 \`Enter\`(또는 \`Tab\`)를 누르면 아래와 같은 기본 뼈대가 자동으로 생성됩니다.

\`\`\`html
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>나의 첫 웹 페이지</title>
  </head>
  <body>
    <h1>안녕하세요!</h1>
    <p>HTML 학습을 시작했습니다.</p>
  </body>
</html>
\`\`\`

---

### 🔍 각 태그가 하는 일

- \`<!DOCTYPE html>\`: 이 문서가 최신 **HTML5** 표준으로 작성되었음을 브라우저에 알려줍니다.
- \`<html>\`: HTML 문서 전체를 감싸는 최상위 태그입니다.
- \`<head>\`: 화면에 직접 보이지는 않지만, 페이지 제목(\`<title>\`), 문자 인코딩, CSS 연결 등 **문서의 설정 정보**가 들어갑니다.
- \`<body>\`: 실제 브라우저 화면에 표시되는 **모든 콘텐츠**가 들어가는 영역입니다.

> 💡 **Tip**  
> HTML 태그는 대부분 \`<열린태그>내용</닫힌태그>\`처럼 짝을 이루어 작성합니다.  
> 단, \`<img>\`, \`<input>\`, \`<br>\`처럼 내용이 필요 없는 태그는 닫힌 태그 없이 단독으로 사용합니다.
`,
  },
  {
    id: "web-s1-html-tags",
    section: 1,
    order: 3,
    title: "자주 쓰는 HTML 태그",
    type: 0,
    exp: 15,
    time: 12,
    content: `# 🏷️ 실무에서 자주 쓰는 HTML 태그

HTML에는 수십 개의 태그가 있지만, 처음에는 아래의 핵심 태그들만 알아도 충분합니다.

---

### 1️⃣ 제목과 본문 (\`h1 ~ h6\`, \`p\`)

\`\`\`html
<h1>가장 큰 제목</h1>
<h2>중간 제목</h2>
<p>본문 문단을 작성할 때 사용합니다.</p>
\`\`\`

---

### 2️⃣ 링크와 이미지 (\`a\`, \`img\`)

\`\`\`html
<!-- 다른 페이지로 이동 -->
<a href="https://www.google.com" target="_blank">구글로 이동</a>

<!-- 이미지 표시 (src: 경로, alt: 대체 텍스트) -->
<img src="profile.png" alt="프로필 이미지" />
\`\`\`

- \`href\`: 이동할 주소를 지정하는 **속성(Attribute)**입니다.
- \`target="_blank"\`: 새 탭에서 링크를 열어줍니다.

---

### 3️⃣ 목록 (\`ul\`, \`ol\`, \`li\`)

\`\`\`html
<ul>
  <li>HTML 배우기</li>
  <li>CSS 배우기</li>
</ul>
\`\`\`

- \`ul\`: 순서 없는 목록(글머리 기호)
- \`ol\`: 순서 있는 목록(1, 2, 3...)
- \`li\`: 목록 안의 각 항목

---

### 4️⃣ 영역 나누기 (\`div\`, \`span\`)

- \`<div>\`: 화면의 큰 블록 영역을 나눌 때 사용합니다. (한 줄 전체를 차지)
- \`<span>\`: 문장 안의 특정 텍스트만 감쌀 때 사용합니다. (내용 크기만큼만 차지)

---

### 5️⃣ 사용자 입력과 버튼 (\`input\`, \`button\`)

\`\`\`html
<input type="text" placeholder="이름을 입력해 주세요" />
<button type="button">확인</button>
\`\`\`
`,
  },
  {
    id: "web-s1-quiz-1",
    section: 1,
    order: 4,
    title: "Quiz1-1",
    type: 1,
    exp: 10,
    time: 2,
    question: "웹 페이지에서 화면의 구조와 뼈대를 정의하는 언어는 무엇인가요?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    correctAnswerIndex: 1,
    explanation:
      "HTML은 웹 페이지의 구조와 콘텐츠를 정의하는 마크업 언어이며, CSS는 디자인, JavaScript는 동적인 동작을 담당합니다.",
  },
  {
    id: "web-s1-quiz-2",
    section: 1,
    order: 5,
    title: "Quiz1-2",
    type: 2,
    exp: 10,
    time: 2,
    question:
      "HTML의 <a> 태그에서 클릭 시 이동할 링크 주소를 지정하는 속성 이름은 무엇인가요?",
    correctAnswer: "href",
    explanation:
      '<a href="https://...">처럼 href 속성에 이동할 URL을 지정합니다.',
  },
  {
    id: "web-s1-recap",
    section: 1,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 1 핵심 정리

이번 섹션에서는 웹이 동작하는 기본 원리와 HTML의 핵심 구조를 학습했습니다.

> ✅ **오늘 배운 핵심**
> 1. 브라우저는 서버에 **요청**하고 HTML/CSS/JS **응답**을 받아 화면을 그립니다.
> 2. HTML 문서는 \`<head>\`(설정)와 \`<body>\`(화면 내용)로 나뉩니다.
> 3. \`h1\`, \`p\`, \`a\`, \`img\`, \`ul/li\`, \`div\`, \`button\`, \`input\` 등 자주 쓰는 태그를 익혔습니다.

---

### 🚀 다음 섹션 미리보기

뼈대를 세웠으니 이제 예쁘게 꾸며줄 차례입니다!  
다음 섹션 **CSS Basics & Layout**에서는 색상, 여백, 그리고 화면 배치를 자유롭게 다루는 방법을 배워보겠습니다.
`,
  },

  // Section 2: CSS Basics & Layout
  {
    id: "web-s2-what-is-css",
    section: 2,
    order: 0,
    title: "CSS란 무엇인가?",
    type: 0,
    exp: 10,
    time: 7,
    content: `# 🎨 CSS란 무엇인가?

**CSS(Cascading Style Sheets)**는 HTML로 만든 뼈대에 색상, 글꼴, 크기, 배치 등 **디자인을 입히는 스타일 언어**입니다.

---

### 🔗 HTML에 CSS를 연결하는 3가지 방법

실무에서는 관리가 쉬운 **외부 스타일시트(\`<link>\`)** 방식을 가장 많이 사용합니다.

\`\`\`html
<head>
  <link rel="stylesheet" href="style.css" />
</head>
\`\`\`

---

### ✍️ CSS 기본 문법

CSS는 **"누구를(선택자)"**, **"어떻게(속성: 값)"** 꾸밀지 작성합니다.

\`\`\`css
h1 {
  color: #2563eb;
  font-size: 24px;
}
\`\`\`

- \`h1\`: 스타일을 적용할 대상(**선택자**, Selector)
- \`color\`, \`font-size\`: 바꾸고 싶은 스타일 항목(**속성**, Property)
- \`#2563eb\`, \`24px\`: 적용할 스타일 수치(**값**, Value)
`,
  },
  {
    id: "web-s2-selectors",
    section: 2,
    order: 1,
    title: "선택자(Selectors)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🎯 CSS 선택자(Selectors)

원하는 HTML 요소만 정확히 골라 스타일을 적용하려면 **선택자**를 잘 사용해야 합니다.

---

### 1️⃣ 태그 선택자
해당 태그 모두에 적용됩니다.

\`\`\`css
p {
  color: gray;
}
\`\`\`

### 2️⃣ 클래스 선택자 (\`.\`) — 가장 많이 사용!
HTML에서 \`class="card"\`처럼 이름을 붙이고, CSS에서는 점(\`.\`)을 찍어 선택합니다. 여러 요소에 반복해서 사용할 수 있습니다.

\`\`\`html
<div class="card">카드 1</div>
<div class="card">카드 2</div>
\`\`\`

\`\`\`css
.card {
  background-color: white;
  border-radius: 8px;
}
\`\`\`

### 3️⃣ 아이디 선택자 (\`#\`)
HTML에서 \`id="header"\`처럼 고유한 이름을 붙이고, CSS에서는 샵(\`#\`)으로 선택합니다. 한 페이지에서 딱 하나만 존재해야 합니다.

\`\`\`css
#header {
  height: 64px;
}
\`\`\`

> 📌 **우선순위 기억하기**  
> 같은 속성이 겹칠 때는 **아이디(\`#\`) > 클래스(\`.\`) > 태그** 순으로 힘이 셉니다.
`,
  },
  {
    id: "web-s2-box-model",
    section: 2,
    order: 2,
    title: "박스 모델(Box Model)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 📦 박스 모델(Box Model)

브라우저는 HTML의 모든 요소를 사각형의 **박스(Box)**로 취급합니다.  
각 박스는 안쪽부터 바깥쪽으로 4개의 영역으로 구성됩니다.

> 🖼️ **[이미지 추가 예정]** 여기에 \`CSS Box Model (Content, Padding, Border, Margin)\` 다이어그램을 넣어주세요.

1. **Content**: 텍스트나 이미지가 들어가는 실제 내용 영역
2. **Padding**: 내용과 테두리 사이의 **안쪽 여백**
3. **Border**: 박스를 감싸는 **테두리선**
4. **Margin**: 박스 바깥쪽, 다른 요소와의 **바깥 여백**

---

### 📐 실무 필수 설정: \`box-sizing: border-box\`

기본 설정(\`content-box\`)에서는 \`width: 200px\`에 \`padding: 20px\`을 주면 전체 너비가 240px로 늘어납니다.  
아래처럼 설정하면 테두리와 패딩을 포함한 전체 크기가 딱 200px로 유지되어 레이아웃 계산이 훨씬 편해집니다.

\`\`\`css
* {
  box-sizing: border-box;
}

.box {
  width: 200px;
  padding: 20px;
  border: 1px solid #ddd;
  margin: 16px;
}
\`\`\`
`,
  },
  {
    id: "web-s2-flexbox",
    section: 2,
    order: 3,
    title: "레이아웃의 핵심, Flexbox",
    type: 0,
    exp: 20,
    time: 12,
    content: `# 🧱 레이아웃의 핵심, Flexbox

HTML 요소들을 가로로 나란히 배치하거나, 화면 정가운데에 정렬할 때 가장 많이 사용하는 기능이 **Flexbox**입니다.

> 🖼️ **[이미지 추가 예정]** 여기에 \`Flexbox 주축(Main Axis)과 교차축(Cross Axis)\` 이미지를 넣어주세요.

---

### 🛠️ 사용 방법

정렬하고 싶은 요소들을 감싸는 **부모 요소**에 \`display: flex;\`를 선언합니다.

\`\`\`css
.container {
  display: flex;
  justify-content: space-between; /* 가로 방향 정렬 */
  align-items: center;            /* 세로 방향 정렬 */
  gap: 12px;                      /* 자식 요소 사이 간격 */
}
\`\`\`

### 자주 쓰는 정렬 옵션

- **\`justify-content\`** (가로축 정렬)
  - \`flex-start\`: 왼쪽 정렬 (기본값)
  - \`center\`: 가운데 정렬
  - \`space-between\`: 양 끝으로 벌려 배치
- **\`align-items\`** (세로축 정렬)
  - \`center\`: 세로 중앙 정렬
  - \`stretch\`: 높이를 부모에 맞춤
- **\`flex-direction: column;\`**: 가로가 아니라 **세로 방향**으로 쌓고 싶을 때 사용합니다.
`,
  },
  {
    id: "web-s2-quiz-1",
    section: 2,
    order: 4,
    title: "Quiz2-1",
    type: 1,
    exp: 10,
    time: 2,
    question:
      'HTML에서 class="btn"으로 지정한 요소를 CSS에서 선택할 때 올바른 표기법은 무엇인가요?',
    options: ["#btn", ".btn", "btn", "@btn"],
    correctAnswerIndex: 1,
    explanation:
      "클래스 선택자는 이름 앞에 점(.)을 붙여 .btn 형태로 작성합니다. #은 아이디(id) 선택자입니다.",
  },
  {
    id: "web-s2-quiz-2",
    section: 2,
    order: 5,
    title: "Quiz2-2",
    type: 2,
    exp: 10,
    time: 2,
    question:
      "CSS 박스 모델에서 내용(Content)과 테두리(Border) 사이의 '안쪽 여백'을 지정하는 속성은 무엇인가요?",
    correctAnswer: "padding",
    explanation:
      "padding은 요소의 안쪽 여백을, margin은 요소 바깥쪽 여백을 지정합니다.",
  },
  {
    id: "web-s2-recap",
    section: 2,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 2 핵심 정리

이번 섹션에서는 웹 페이지에 디자인과 레이아웃을 입히는 CSS의 핵심을 익혔습니다.

> ✅ **오늘 배운 핵심**
> 1. 선택자는 태그, **클래스(\`.\`)**, **아이디(\`#\`)**로 구분하며 클래스가 가장 많이 쓰입니다.
> 2. **박스 모델**은 Content, Padding(안쪽 여백), Border(테두리), Margin(바깥 여백)으로 구성됩니다.
> 3. **Flexbox**(\`display: flex\`)를 사용하면 가로·세로 정렬과 간격(\`gap\`)을 손쉽게 맞출 수 있습니다.

---

### 🚀 다음 섹션 미리보기

이제 구조(HTML)와 디자인(CSS)이 완성되었습니다.  
다음 섹션 **JavaScript Basics**에서는 웹 페이지에 생명을 불어넣는 프로그래밍 언어, 자바스크립트의 기초를 배워보겠습니다.
`,
  },

  // Section 3: JavaScript Basics
  {
    id: "web-s3-what-is-js",
    section: 3,
    order: 0,
    title: "JavaScript란 무엇인가?",
    type: 0,
    exp: 10,
    time: 7,
    content: `# ⚡ JavaScript란 무엇인가?

**JavaScript(JS)**는 웹 페이지가 사용자의 행동에 반응하고 데이터를 처리할 수 있게 해주는 **프로그래밍 언어**입니다.

- 버튼을 눌렀을 때 팝업창 열기
- 입력값이 비어 있는지 검사하기
- 서버에서 최신 데이터를 받아와 화면에 표시하기

---

### 🔗 HTML에 JS 연결하기

보통 \`<body>\` 태그가 끝나기 직전에 \`<script>\` 태그로 연결합니다. (HTML 요소들이 먼저 로드된 뒤 스크립트가 실행되도록 하기 위함입니다.)

\`\`\`html
<body>
  <h1>JavaScript 테스트</h1>
  <script src="app.js"></script>
</body>
\`\`\`

---

### 🖥️ 개발자 도구 콘솔로 확인하기

\`app.js\`에 아래 코드를 작성하고, 브라우저에서 \`F12\`(또는 우클릭 → 검사)를 눌러 **Console** 탭을 열어 보세요.

\`\`\`javascript
console.log("Hello, Web Learning!");
\`\`\`

> 🖼️ **[이미지 추가 예정]** 여기에 \`크롬 개발자 도구 Console 탭 실행 화면\` 이미지를 넣어주세요.
`,
  },
  {
    id: "web-s3-variables-types",
    section: 3,
    order: 1,
    title: "변수와 데이터 타입",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 📦 변수와 데이터 타입

데이터를 기억해 두고 재사용하기 위해 **변수**를 사용합니다.

---

### 1️⃣ \`const\` vs \`let\`

- **\`const\`**: 한 번 값을 넣으면 **다시 바꿀 수 없는** 상수입니다. (기본적으로 \`const\`를 사용하세요!)
- **\`let\`**: 나중에 값을 **변경해야 할 때**만 사용합니다.

\`\`\`javascript
const siteName = "Web Learning";
let count = 0;
count = 1; // 가능
\`\`\`

*(참고: 과거에 쓰이던 \`var\`는 예측하기 어려운 버그를 유발할 수 있어 현대 JS에서는 사용하지 않습니다.)*

---

### 2️⃣ 주요 데이터 타입

\`\`\`javascript
const name = "라이언";           // 문자열 (String)
const age = 25;                 // 숫자 (Number)
const isStudent = true;         // 참/거짓 (Boolean)
const skills = ["HTML", "CSS"]; // 배열 (Array)
const user = {                  // 객체 (Object)
  name: "라이언",
  role: "developer",
};
\`\`\`

- **배열(\`[]\`)**: 여러 값을 순서대로 담을 때 사용합니다.
- **객체(\`{}\`)**: 이름(\`key\`)과 값(\`value\`) 쌍으로 데이터를 묶을 때 사용합니다.
`,
  },
  {
    id: "web-s3-conditions-loops",
    section: 3,
    order: 2,
    title: "조건문과 반복문",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🔀 조건문과 반복문

프로그램의 흐름을 제어할 때 사용하는 가장 기본적인 문법입니다.

---

### 1️⃣ 조건문 (\`if / else\`)

특정 조건이 참(\`true\`)일 때만 코드를 실행합니다.

\`\`\`javascript
const score = 85;

if (score >= 80) {
  console.log("합격입니다!");
} else {
  console.log("조금 더 노력해 봅시다.");
}
\`\`\`

> 💡 **\`===\` 사용하기**  
> 두 값이 같은지 비교할 때는 \`==\` 대신 타입까지 엄격하게 비교하는 \`===\`를 사용하는 것이 안전합니다.

---

### 2️⃣ 반복문 (\`for\` / \`forEach\`)

배열에 담긴 여러 데이터를 하나씩 꺼내 처리할 때 사용합니다.

\`\`\`javascript
const fruits = ["사과", "바나나", "포도"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 배열 전용 메서드 forEach 사용
fruits.forEach((fruit) => {
  console.log(fruit);
});
\`\`\`
`,
  },
  {
    id: "web-s3-functions",
    section: 3,
    order: 3,
    title: "함수(Functions)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🧩 함수(Functions)

자주 사용하는 코드 묶음에 이름을 붙여두고, 필요할 때마다 호출해서 쓰는 기능입니다.

---

### 1️⃣ 함수 선언과 호출

\`\`\`javascript
function greet(name) {
  return \`안녕하세요, \${name}님!\`;
}

const message = greet("지민");
console.log(message); // "안녕하세요, 지민님!"
\`\`\`

- **매개변수(\`name\`)**: 함수 밖에서 전달받는 입력값입니다.
- **\`return\`**: 함수가 계산한 결과를 밖으로 돌려줍니다.

---

### 2️⃣ 화살표 함수 (Arrow Function)

현대 JavaScript와 React에서 매우 자주 쓰이는 간결한 문법입니다.

\`\`\`javascript
const add = (a, b) => {
  return a + b;
};

// 한 줄로 반환할 때는 중괄호와 return을 생략할 수 있습니다.
const multiply = (a, b) => a * b;
\`\`\`
`,
  },
  {
    id: "web-s3-quiz-1",
    section: 3,
    order: 4,
    title: "Quiz3-1",
    type: 1,
    exp: 10,
    time: 2,
    question:
      "JavaScript에서 값을 한 번 할당한 뒤 재할당할 수 없는 변수를 선언할 때 사용하는 키워드는 무엇인가요?",
    options: ["let", "const", "var", "static"],
    correctAnswerIndex: 1,
    explanation:
      "const는 재할당이 불가능한 상수를 선언할 때 사용하며, 값이 변해야 할 때만 let을 사용합니다.",
  },
  {
    id: "web-s3-quiz-2",
    section: 3,
    order: 5,
    title: "Quiz3-2",
    type: 2,
    exp: 10,
    time: 2,
    question:
      "개발자 도구의 콘솔 창에 값을 출력해서 확인할 때 사용하는 JavaScript 메서드를 작성해 주세요. (예: OOO.OOO)",
    correctAnswer: "console.log",
    explanation:
      "console.log()를 사용하면 코드 실행 중간의 값이나 메시지를 브라우저 콘솔에서 확인할 수 있습니다.",
  },
  {
    id: "web-s3-recap",
    section: 3,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 3 핵심 정리

이번 섹션에서는 JavaScript의 기본 문법과 데이터 다루는 방법을 익혔습니다.

> ✅ **오늘 배운 핵심**
> 1. 변수는 기본적으로 **\`const\`**를 사용하고, 변경이 필요할 때만 **\`let\`**을 사용합니다.
> 2. 문자열, 숫자, 불리언, 배열(\`[]\`), 객체(\`{}\`) 등 핵심 데이터 타입을 배웠습니다.
> 3. \`if / else\` 조건문, 반복문, 그리고 **함수(화살표 함수 포함)**로 코드를 재사용할 수 있습니다.

---

### 🚀 다음 섹션 미리보기

이제 HTML, CSS, JavaScript를 하나로 연결할 시간입니다!  
마지막 섹션 **DOM & Events**에서는 JavaScript 코드로 실제 HTML 화면을 바꾸고 버튼 클릭에 반응하는 방법을 배워보겠습니다.
`,
  },

  // Section 4: DOM & Events
  {
    id: "web-s4-what-is-dom",
    section: 4,
    order: 0,
    title: "DOM이란 무엇인가?",
    type: 0,
    exp: 15,
    time: 8,
    content: `# 🌳 DOM이란 무엇인가?

우리가 작성한 HTML 문서를 브라우저가 읽어들여, JavaScript가 조작할 수 있는 **객체 트리 구조**로 변환한 것을 **DOM(Document Object Model)**이라고 합니다.

> 🖼️ **[이미지 추가 예정]** 여기에 \`HTML 태그가 DOM 트리 구조로 변환되는 그림\` 이미지를 넣어주세요.

JavaScript는 브라우저가 제공하는 **\`document\`** 객체를 통해 이 DOM에 접근할 수 있습니다.  
즉, \`document\`는 JavaScript와 HTML 화면을 이어주는 다리 역할을 합니다.
`,
  },
  {
    id: "web-s4-dom-manipulation",
    section: 4,
    order: 1,
    title: "요소 선택과 조작",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🪄 HTML 요소 선택하고 바꾸기

JavaScript로 화면을 바꾸려면 먼저 **대상을 찾고(\`querySelector\`)**, 그다음 **내용이나 스타일을 변경**합니다.

---

### 1️⃣ 요소 찾기: \`document.querySelector\`

CSS 선택자 문법 그대로 HTML 요소 1개를 찾아옵니다.

\`\`\`html
<h1 id="title">원래 제목</h1>
<button class="btn">변경하기</button>
\`\`\`

\`\`\`javascript
const titleEl = document.querySelector("#title");
const btnEl = document.querySelector(".btn");
\`\`\`

---

### 2️⃣ 텍스트와 클래스 바꾸기

\`\`\`javascript
// 텍스트 내용 변경
titleEl.textContent = "새로운 제목으로 바뀌었습니다!";

// CSS 클래스 추가 / 제거 / 토글
titleEl.classList.add("highlight");
titleEl.classList.remove("highlight");
titleEl.classList.toggle("active");
\`\`\`
`,
  },
  {
    id: "web-s4-events",
    section: 4,
    order: 2,
    title: "이벤트 처리(addEventListener)",
    type: 0,
    exp: 20,
    time: 12,
    content: `# 🖱️ 이벤트 처리(addEventListener)

사용자가 버튼을 클릭하거나 키보드를 입력하는 모든 행동을 **이벤트(Event)**라고 합니다.  
\`addEventListener\`를 사용하면 특정 이벤트가 발생했을 때 원하는 함수를 실행할 수 있습니다.

---

### 🧪 미니 실습: 카운터 만들기

\`\`\`html
<p id="count">0</p>
<button id="plus-btn">+1 증가</button>
\`\`\`

\`\`\`javascript
const countEl = document.querySelector("#count");
const plusBtn = document.querySelector("#plus-btn");

let count = 0;

plusBtn.addEventListener("click", () => {
  count = count + 1;
  countEl.textContent = count;
});
\`\`\`

---

### 📝 Form 제출과 \`e.preventDefault()\`

\`<form>\`이 제출(\`submit\`)될 때 브라우저는 기본적으로 페이지를 새로고침합니다.  
이를 막고 JavaScript로 데이터를 처리하려면 \`e.preventDefault()\`를 호출합니다.

\`\`\`javascript
const form = document.querySelector("#my-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // 새로고침 방지
  console.log("폼이 제출되었습니다!");
});
\`\`\`
`,
  },
  {
    id: "web-s4-quiz-1",
    section: 4,
    order: 3,
    title: "Quiz4-1",
    type: 1,
    exp: 10,
    time: 2,
    question:
      "CSS 선택자 문법을 사용해 DOM에서 일치하는 첫 번째 HTML 요소를 가져오는 메서드는 무엇인가요?",
    options: [
      "document.getElement()",
      "document.querySelector()",
      "document.selectTag()",
      "document.findHTML()",
    ],
    correctAnswerIndex: 1,
    explanation:
      "document.querySelector()는 CSS 선택자(#id, .class, tag 등)를 사용해 일치하는 첫 번째 요소를 반환합니다.",
  },
  {
    id: "web-s4-quiz-2",
    section: 4,
    order: 4,
    title: "Quiz4-2",
    type: 2,
    exp: 10,
    time: 2,
    question:
      "DOM 요소에 'click'이나 'submit' 같은 이벤트 감시자(리스너)를 등록할 때 사용하는 메서드 이름을 작성해 주세요.",
    correctAnswer: "addEventListener",
    explanation:
      'element.addEventListener("click", () => { ... }) 형태로 이벤트를 등록합니다.',
  },
  {
    id: "web-s4-bridge-to-react",
    section: 4,
    order: 5,
    title: "왜 React로 넘어갈까요?",
    type: 0,
    exp: 15,
    time: 8,
    content: `# 🌉 왜 React 같은 프레임워크를 배울까요?

지금까지 순수 JavaScript(Vanilla JS)로 DOM을 직접 찾아 수정하는 방법을 배웠습니다.  
그런데 웹 서비스가 커지면 어떤 문제가 생길까요?

1. **DOM 조작 코드가 너무 많아집니다.**  
   화면에 요소가 수십 개만 되어도 \`querySelector\`로 일일이 찾아 \`textContent\`를 바꾸는 코드가 복잡해집니다.
2. **데이터(상태)와 화면을 맞추기 어려워집니다.**  
   데이터가 바뀔 때마다 관련된 모든 DOM 요소를 빠짐없이 수정해야 하므로 버그가 생기기 쉽습니다.

---

### 💡 React가 해결해 주는 방식

React에서는 개발자가 DOM을 직접 찾아 바꾸지 않고, **상태값(State)**만 변경하면 **React가 알아서 필요한 화면만 다시 그려줍니다.**

방금 배운 **HTML, CSS, JavaScript, 이벤트, DOM** 개념이 바로 React를 이해하는 가장 든든한 기초가 됩니다!
`,
  },
  {
    id: "web-s4-recap",
    section: 4,
    order: 6,
    title: "Web Basic 마무리",
    type: 0,
    exp: 20,
    time: 5,
    content: `# 🎉 Web Basic 코스를 마스터하셨습니다!

여러분, 정말 수고 많으셨습니다!

이제 여러분은 웹 페이지를 구성하는 **HTML(구조)**, **CSS(디자인)**, **JavaScript & DOM(동작)**의 핵심 원리를 모두 갖추었습니다.

---

### ✨ 다음 스텝 안내

- 직접 간단한 자기소개 페이지나 카운터 앱을 만들어 보고, [커뮤니티 페이지](/community)에 공유해 보세요!

> 🖼️ **[이미지 추가 예정]** 여기에 \`커뮤니티 공유 안내\` 이미지를 넣어주세요.

- 웹의 기초를 탄탄히 다지셨다면, 이제 홈 화면 또는 설정에서 코스를 **Intermediate - React**로 변경해 본격적인 모던 웹 개발의 세계로 나아가 보시기 바랍니다! 🚀
`,
  },
];
