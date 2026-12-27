import type { Content } from "./types";

export const webBasicJaData: Content[] = [
  // Section 1: Web & HTML Basics
  {
    id: "web-s1-intro",
    section: 1,
    order: 0,
    title: "Intro",
    type: 0,
    exp: 5,
    time: 3,
    content: `# 🌐 Webの世界へようこそ

こんにちは 👋  
_**Web Learning - Web Basic**_ コースへようこそ。

このコースは、Web開発を初めて学ぶ方が **HTML**・**CSS**・**JavaScript** の基本原理を身につけ、自分の手でシンプルなWebページを作って動かせるようになることを目標としています。

---

### 📊 カリキュラム全体マップ(Curriculum Volume)

このコースは全 **4セクション**・**28ユニット** で構成されており、合計約 **183分（3時間3分）** のエッセンスを凝縮したカリキュラムです。

| セクション | テーマ（ユニット数） | 所要時間(min) |
| :---: | :--- | :---: |
| 01 | Web & HTML Basics (7) | 42 |
| 02 | CSS Basics & Layout (7) | 48 |
| 03 | JavaScript Basics (7) | 46 |
| 04 | DOM & Events (7) | 47 |
| **Total** | **4セクション（28ユニット）** | **183** |

---

### 🧠 受講前の準備

複雑な環境構築は不要で、次の2つだけ準備してください。

> 📌 **準備するもの**
> 1. コードエディタ: **VS Code** (Visual Studio Code)
> 2. Webブラウザ: **Google Chrome**（開発者ツールを使用）

---

### 🎯 講義のコンセプト

> 1. Webの3大技術（**HTML・CSS・JavaScript**）がそれぞれどのような役割を持つのかを明確に理解します。
> 2. すべてのタグや文法を丸暗記するのではなく、**実務でよく使う重要ポイント**を中心に学びます。

> 🖼️ **[画像追加予定]** ここに「HTML + CSS + JS の役割比較」または「コース目標」の画像を挿入してください。

それでは、始めましょう！
`,
  },
  {
    id: "web-s1-how-web-works",
    section: 1,
    order: 1,
    title: "Webの仕組み",
    type: 0,
    exp: 10,
    time: 8,
    content: `# 🧭 Webはどのように動いているのか？

私たちが毎日利用しているGoogleやYouTubeなどのWebサイトは、どのようにして画面に表示されているのでしょうか？

Webの動作は大きく **リクエスト(Request)** と **レスポンス(Response)** で成り立っています。

1. ユーザーがブラウザ（Chromeなど）にURLを入力します。
2. ブラウザはサーバーに対して該当ページのデータを送るよう **リクエスト** します。
3. サーバーはHTML・CSS・JavaScriptファイルをブラウザへ **レスポンス** として返します。
4. ブラウザは受け取ったファイルを解析し、私たちの目に見える画面として描画します。

> 🖼️ **[画像追加予定]** ここに「ブラウザとサーバーのリクエスト/レスポンスの流れ」の画像を挿入してください。

---

### 🧩 Webを構成する3つの基本技術

Webページは、よく**建物**や**人**に例えられます。

| 技術 | 役割 | 例え |
| :--- | :--- | :--- |
| **HTML** | Webページの構造と内容を定義 | 建物の骨組み 🦴 |
| **CSS** | 色・サイズ・配置などのデザインを担当 | 内装や服装 🎨 |
| **JavaScript** | クリックや入力などの動的な機能を担当 | 電気・水道・動き ⚡ |

HTMLだけでも画面を表示することはできますが、CSSがなければ質素な文書に見え、JavaScriptがなければユーザーと対話する動きを作ることが難しくなります。
`,
  },
  {
    id: "web-s1-html-structure",
    section: 1,
    order: 2,
    title: "HTMLの基本構造",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🦴 HTMLの基本構造

**HTML(HyperText Markup Language)** は、**タグ(Tag)** を使ってWebページの構造を記述する言語です。

---

### 📄 基本的なHTML文書の形

VS Codeで \`index.html\` ファイルを作成し、\`!\` を入力して \`Enter\`（または \`Tab\`）を押すと、以下のような基本テンプレートが自動生成されます。

\`\`\`html
<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>初めてのWebページ</title>
  </head>
  <body>
    <h1>こんにちは！</h1>
    <p>HTMLの学習を始めました。</p>
  </body>
</html>
\`\`\`

---

### 🔍 各タグの役割

- \`<!DOCTYPE html>\`: この文書が最新の **HTML5** 規格で書かれていることをブラウザに伝えます。
- \`<html>\`: HTML文書全体を囲む最上位のタグです。
- \`<head>\`: 画面には直接表示されませんが、ページタイトル（\`<title>\`）、文字コード、CSSの読み込みなど **文書の設定情報** が入ります。
- \`<body>\`: 実際のブラウザ画面に表示される **すべてのコンテンツ** が入る領域です。

> 💡 **Tip**  
> HTMLタグの多くは \`<開始タグ>内容</終了タグ>\` のようにペアで記述します。  
> ただし、\`<img>\`・\`<input>\`・\`<br>\` のように内容を持たないタグは終了タグなしで単独で使います。
`,
  },
  {
    id: "web-s1-html-tags",
    section: 1,
    order: 3,
    title: "よく使うHTMLタグ",
    type: 0,
    exp: 15,
    time: 12,
    content: `# 🏷️ 実務でよく使うHTMLタグ

HTMLには多くのタグがありますが、最初は以下に挙げる基本タグを押さえておけば十分です。

---

### 1️⃣ 見出しと段落（\`h1 ~ h6\`, \`p\`）

\`\`\`html
<h1>一番大きな見出し</h1>
<h2>中見出し</h2>
<p>本文の段落を書くときに使用します。</p>
\`\`\`

---

### 2️⃣ リンクと画像（\`a\`, \`img\`）

\`\`\`html
<!-- 別ページへ移動 -->
<a href="https://www.google.com" target="_blank">Googleへ移動</a>

<!-- 画像を表示（src: パス, alt: 代替テキスト） -->
<img src="profile.png" alt="プロフィール画像" />
\`\`\`

- \`href\`: 移動先のURLを指定する **属性(Attribute)** です。
- \`target="_blank"\`: 新しいタブでリンクを開きます。

---

### 3️⃣ リスト（\`ul\`, \`ol\`, \`li\`）

\`\`\`html
<ul>
  <li>HTMLを学ぶ</li>
  <li>CSSを学ぶ</li>
</ul>
\`\`\`

- \`ul\`: 順序なしリスト（箇条書き）
- \`ol\`: 順序付きリスト（1, 2, 3...）
- \`li\`: リスト内の各項目

---

### 4️⃣ 領域の分割（\`div\`, \`span\`）

- \`<div>\`: 画面の大きなブロック領域を分けるときに使います（横幅いっぱい）。
- \`<span>\`: 文章内の一部のテキストだけを囲みたいときに使います（中身の幅だけ）。

---

### 5️⃣ 入力欄とボタン（\`input\`, \`button\`）

\`\`\`html
<input type="text" placeholder="名前を入力してください" />
<button type="button">確認</button>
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
    question: "Webページにおいて画面の構造や骨組みを定義する言語は何ですか？",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    correctAnswerIndex: 1,
    explanation:
      "HTMLはWebページの構造とコンテンツを定義するマークアップ言語であり、CSSはデザイン、JavaScriptは動的な機能を担当します。",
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
      "HTMLの <a> タグでクリック時に移動するリンク先URLを指定する属性名は何ですか？",
    correctAnswer: "href",
    explanation:
      '<a href="https://..."> のように href 属性に移動先のURLを指定します。',
  },
  {
    id: "web-s1-recap",
    section: 1,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 1 まとめ

今回のセクションでは、Webが動く基本的な仕組みとHTMLの基本構造を学びました。

> ✅ **今回のポイント**
> 1. ブラウザはサーバーへ **リクエスト** し、HTML/CSS/JS の **レスポンス** を受け取って画面を描画します。
> 2. HTML文書は \`<head>\`（設定）と \`<body>\`（画面内容）に分かれます。
> 3. \`h1\`, \`p\`, \`a\`, \`img\`, \`ul/li\`, \`div\`, \`button\`, \`input\` など、よく使うタグを覚えました。

---

### 🚀 次のセクションの予告

骨組みができたので、次はデザインを整える番です！  
次のセクション **CSS Basics & Layout** では、色・余白・そしてレイアウトの配置を自在に操る方法を学びましょう。
`,
  },

  // Section 2: CSS Basics & Layout
  {
    id: "web-s2-what-is-css",
    section: 2,
    order: 0,
    title: "CSSとは何か？",
    type: 0,
    exp: 10,
    time: 7,
    content: `# 🎨 CSSとは何か？

**CSS(Cascading Style Sheets)** は、HTMLで作った骨組みに色・フォント・サイズ・配置などの **デザインを施すスタイル言語** です。

---

### 🔗 HTMLにCSSを読み込む方法

実務では管理しやすい **外部スタイルシート（\`<link>\`）** を使う方法が最も一般的です。

\`\`\`html
<head>
  <link rel="stylesheet" href="style.css" />
</head>
\`\`\`

---

### ✍️ CSSの基本構文

CSSは **「誰を（セレクタ）」**、**「どのように（プロパティ: 値）」** 装飾するかを記述します。

\`\`\`css
h1 {
  color: #2563eb;
  font-size: 24px;
}
\`\`\`

- \`h1\`: スタイルを適用する対象（**セレクタ**, Selector）
- \`color\`, \`font-size\`: 変更したいスタイル項目（**プロパティ**, Property）
- \`#2563eb\`, \`24px\`: 適用する値（**値**, Value）
`,
  },
  {
    id: "web-s2-selectors",
    section: 2,
    order: 1,
    title: "セレクタ(Selectors)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🎯 CSSセレクタ(Selectors)

狙ったHTML要素だけに正確にスタイルを適用するには、**セレクタ** の使い分けが重要です。

---

### 1️⃣ タグセレクタ
該当するすべてのタグに適用されます。

\`\`\`css
p {
  color: gray;
}
\`\`\`

### 2️⃣ クラスセレクタ（\`.\`）— 最もよく使う！
HTML側で \`class="card"\` のように名前を付け、CSS側ではドット（\`.\`）を付けて選択します。複数の要素で再利用できます。

\`\`\`html
<div class="card">カード 1</div>
<div class="card">カード 2</div>
\`\`\`

\`\`\`css
.card {
  background-color: white;
  border-radius: 8px;
}
\`\`\`

### 3️⃣ IDセレクタ（\`#\`）
HTML側で \`id="header"\` のように一意の名前を付け、CSS側ではシャープ（\`#\`）で選択します。同じIDは1ページ内に1つだけにするのがルールです。

\`\`\`css
#header {
  height: 64px;
}
\`\`\`

> 📌 **優先順位を覚えよう**  
> 同じプロパティが重複した場合は、**ID（\`#\`） > クラス（\`.\`） > タグ** の順で優先されます。
`,
  },
  {
    id: "web-s2-box-model",
    section: 2,
    order: 2,
    title: "ボックスモデル(Box Model)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 📦 ボックスモデル(Box Model)

ブラウザはHTMLのすべての要素を四角形の **箱（Box）** として扱います。  
各ボックスは内側から外側に向かって4つの領域で構成されています。

> 🖼️ **[画像追加予定]** ここに「CSS Box Model（Content, Padding, Border, Margin）」の図解を挿入してください。

1. **Content**: テキストや画像が入る実際の内容領域
2. **Padding**: 内容と枠線の間にある **内側の余白**
3. **Border**: ボックスを囲む **枠線**
4. **Margin**: ボックスの外側、他要素との **外側の余白**

---

### 📐 実務の定番設定：\`box-sizing: border-box\`

初期設定（\`content-box\`）では \`width: 200px\` に \`padding: 20px\` を足すと全体の幅が240pxに膨らみます。  
以下のように指定しておくと、枠線やパディングを含めた全体のサイズがちょうど200pxに収まり、レイアウト計算がぐっと楽になります。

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
    title: "レイアウトの基本、Flexbox",
    type: 0,
    exp: 20,
    time: 12,
    content: `# 🧱 レイアウトの基本、Flexbox

HTML要素を横に並べたり、画面の中央にぴったり配置したりするときに最もよく使うのが **Flexbox** です。

> 🖼️ **[画像追加予定]** ここに「Flexboxの主軸(Main Axis)と交差軸(Cross Axis)」の画像を挿入してください。

---

### 🛠️ 使い方

並べたい要素を囲む **親要素** に \`display: flex;\` を指定します。

\`\`\`css
.container {
  display: flex;
  justify-content: space-between; /* 横方向の配置 */
  align-items: center;            /* 縦方向の配置 */
  gap: 12px;                      /* 子要素同士の間隔 */
}
\`\`\`

### よく使う配置オプション

- **\`justify-content\`**（横軸の配置）
  - \`flex-start\`: 左寄せ（初期値）
  - \`center\`: 中央揃え
  - \`space-between\`: 両端に広げて均等配置
- **\`align-items\`**（縦軸の配置）
  - \`center\`: 縦方向の中央揃え
  - \`stretch\`: 親の高さに合わせて引き伸ばす
- **\`flex-direction: column;\`**: 横ではなく **縦方向** に並べたいときに使います。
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
      'HTMLで class="btn" と指定した要素をCSSで選択する際の正しい書き方はどれですか？',
    options: ["#btn", ".btn", "btn", "@btn"],
    correctAnswerIndex: 1,
    explanation:
      "クラスセレクタは名前の前にドット(.)を付けて .btn のように記述します。# はIDセレクタです。",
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
      "CSSのボックスモデルにおいて、内容(Content)と枠線(Border)の間の「内側の余白」を指定するプロパティ名は何ですか？",
    correctAnswer: "padding",
    explanation:
      "paddingは要素の内側の余白、marginは要素の外側の余白を指定します。",
  },
  {
    id: "web-s2-recap",
    section: 2,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 2 まとめ

今回のセクションでは、Webページにデザインとレイアウトを適用するCSSの基本を学びました。

> ✅ **今回のポイント**
> 1. セレクタはタグ・**クラス（\`.\`）**・**ID（\`#\`）**で指定し、クラスが最もよく使われます。
> 2. **ボックスモデル**は Content・Padding（内側の余白）・Border（枠線）・Margin（外側の余白）で構成されます。
> 3. **Flexbox**（\`display: flex\`）を使うと、縦横の整列や間隔（\`gap\`）を簡単に調整できます。

---

### 🚀 次のセクションの予告

構造（HTML）とデザイン（CSS）が揃いました。  
次のセクション **JavaScript Basics** では、Webページに動きを与えるプログラミング言語、JavaScriptの基礎を学びましょう。
`,
  },

  // Section 3: JavaScript Basics
  {
    id: "web-s3-what-is-js",
    section: 3,
    order: 0,
    title: "JavaScriptとは何か？",
    type: 0,
    exp: 10,
    time: 7,
    content: `# ⚡ JavaScriptとは何か？

**JavaScript(JS)** は、Webページがユーザーの操作に反応し、データを処理できるようにする **プログラミング言語** です。

- ボタンを押したときにモーダルを開く
- 入力値が空でないかチェックする
- サーバーから最新データを取得して画面に表示する

---

### 🔗 HTMLにJSを読み込む方法

通常は \`<body>\` タグの終了直前に \`<script>\` タグで読み込みます。（HTML要素が先に読み込まれてからスクリプトが実行されるようにするためです。）

\`\`\`html
<body>
  <h1>JavaScriptテスト</h1>
  <script src="app.js"></script>
</body>
\`\`\`

---

### 🖥️ 開発者ツールのコンソールで確認する

\`app.js\` に以下のコードを書き、ブラウザで \`F12\`（または右クリック → 検証）を押して **Console** タブを開いてみてください。

\`\`\`javascript
console.log("Hello, Web Learning!");
\`\`\`

> 🖼️ **[画像追加予定]** ここに「Chrome開発者ツールのConsoleタブ実行画面」の画像を挿入してください。
`,
  },
  {
    id: "web-s3-variables-types",
    section: 3,
    order: 1,
    title: "変数とデータ型",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 📦 変数とデータ型

データを保存して再利用するために **変数** を使います。

---

### 1️⃣ \`const\` と \`let\`

- **\`const\`**: 一度値を入れたら **再代入できない** 定数です。（基本は \`const\` を使いましょう！）
- **\`let\`**: 後から値を **変更する必要がある場合** にのみ使います。

\`\`\`javascript
const siteName = "Web Learning";
let count = 0;
count = 1; // OK
\`\`\`

*（補足：かつて使われていた \`var\` は予期せぬバグの原因になりやすいため、現代のJSでは使いません。）*

---

### 2️⃣ 主なデータ型

\`\`\`javascript
const name = "ライアン";           // 文字列 (String)
const age = 25;                   // 数値 (Number)
const isStudent = true;           // 真偽値 (Boolean)
const skills = ["HTML", "CSS"];   // 配列 (Array)
const user = {                    // オブジェクト (Object)
  name: "ライアン",
  role: "developer",
};
\`\`\`

- **配列（\`[]\`）**: 複数の値を順番に並べたいときに使います。
- **オブジェクト（\`{}\`）**: 名前（\`key\`）と値（\`value\`）のペアでデータをまとめたいときに使います。
`,
  },
  {
    id: "web-s3-conditions-loops",
    section: 3,
    order: 2,
    title: "条件分岐とループ",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🔀 条件分岐とループ

プログラムの処理の流れを制御するための、最も基本的な構文です。

---

### 1️⃣ 条件分岐（\`if / else\`）

特定の条件が真（\`true\`）のときだけコードを実行します。

\`\`\`javascript
const score = 85;

if (score >= 80) {
  console.log("合格です！");
} else {
  console.log("もう少し頑張りましょう。");
}
\`\`\`

> 💡 **\`===\` を使おう**  
> 2つの値が等しいかを比較する際は、\`==\` ではなく型まで厳密に比較する \`===\` を使うのが安全です。

---

### 2️⃣ 繰り返し処理（\`for\` / \`forEach\`）

配列に入った複数のデータを1つずつ取り出して処理するときに使います。

\`\`\`javascript
const fruits = ["りんご", "バナナ", "ぶどう"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 配列専用メソッド forEach を使用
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
    title: "関数(Functions)",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🧩 関数(Functions)

よく使う処理のまとまりに名前を付けておき、必要なときに呼び出して使う仕組みです。

---

### 1️⃣ 関数の定義と呼び出し

\`\`\`javascript
function greet(name) {
  return \`こんにちは、\${name}さん！\`;
}

const message = greet("太郎");
console.log(message); // "こんにちは、太郎さん！"
\`\`\`

- **引数（\`name\`）**: 関数の外から受け取る入力値です。
- **\`return\`**: 関数が計算した結果を呼び出し元へ返します。

---

### 2️⃣ アロー関数 (Arrow Function)

現代のJavaScriptやReactで非常によく使われる簡潔な書き方です。

\`\`\`javascript
const add = (a, b) => {
  return a + b;
};

// 1行で値を返す場合は、波括弧と return を省略できます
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
      "JavaScriptで一度値を代入したあと、再代入できない変数を宣言するときに使うキーワードは何ですか？",
    options: ["let", "const", "var", "static"],
    correctAnswerIndex: 1,
    explanation:
      "constは再代入できない定数を宣言するときに使い、値を書き換える必要がある場合のみletを使います。",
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
      "開発者ツールのコンソール画面に値を出力して確認するときに使うJavaScriptのメソッドを書いてください。（例: OOO.OOO）",
    correctAnswer: "console.log",
    explanation:
      "console.log() を使うことで、処理の途中の値やメッセージをブラウザのコンソールで確認できます。",
  },
  {
    id: "web-s3-recap",
    section: 3,
    order: 6,
    title: "Recap",
    type: 0,
    exp: 15,
    time: 5,
    content: `# 📝 Section 3 まとめ

今回のセクションでは、JavaScriptの基本構文とデータの扱い方を学びました。

> ✅ **今回のポイント**
> 1. 変数は基本的に **\`const\`** を使い、変更が必要なときだけ **\`let\`** を使います。
> 2. 文字列・数値・真偽値・配列（\`[]\`）・オブジェクト（\`{}\`）などの基本データ型を学びました。
> 3. \`if / else\`、ループ処理、そして **関数（アロー関数を含む）** で処理を再利用できます。

---

### 🚀 次のセクションの予告

いよいよHTML・CSS・JavaScriptの3つを結びつける時間です！  
最後のセクション **DOM & Events** では、JavaScriptのコードで実際のHTML画面を書き換えたり、ボタンのクリックに反応させたりする方法を学びましょう。
`,
  },

  // Section 4: DOM & Events
  {
    id: "web-s4-what-is-dom",
    section: 4,
    order: 0,
    title: "DOMとは何か？",
    type: 0,
    exp: 15,
    time: 8,
    content: `# 🌳 DOMとは何か？

私たちが書いたHTML文書をブラウザが読み込み、JavaScriptから操作できる **オブジェクトのツリー構造** に変換したものを **DOM(Document Object Model)** と呼びます。

> 🖼️ **[画像追加予定]** ここに「HTMLタグがDOMツリー構造に変換される図」を挿入してください。

JavaScriptは、ブラウザが用意している **\`document\`** オブジェクトを通してこのDOMにアクセスできます。  
つまり、\`document\` はJavaScriptとHTML画面をつなぐ架け橋の役割を果たします。
`,
  },
  {
    id: "web-s4-dom-manipulation",
    section: 4,
    order: 1,
    title: "要素の取得と操作",
    type: 0,
    exp: 15,
    time: 10,
    content: `# 🪄 HTML要素を取得して書き換える

JavaScriptで画面を変更するには、まず **対象を見つけ（\`querySelector\`）**、次に **中身やスタイルを変更** します。

---

### 1️⃣ 要素を取得する：\`document.querySelector\`

CSSセレクタの書き方そのままに、HTML要素を1つ取得できます。

\`\`\`html
<h1 id="title">元のタイトル</h1>
<button class="btn">変更する</button>
\`\`\`

\`\`\`javascript
const titleEl = document.querySelector("#title");
const btnEl = document.querySelector(".btn");
\`\`\`

---

### 2️⃣ テキストとクラスを変更する

\`\`\`javascript
// テキスト内容を変更
titleEl.textContent = "新しいタイトルに変わりました！";

// CSSクラスの追加 / 削除 / 切り替え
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
    title: "イベント処理(addEventListener)",
    type: 0,
    exp: 20,
    time: 12,
    content: `# 🖱️ イベント処理(addEventListener)

ユーザーがボタンをクリックしたり、キーボードで入力したりする操作はすべて **イベント(Event)** と呼ばれます。  
\`addEventListener\` を使うと、特定のイベントが起きたときに任意の関数を実行できます。

---

### 🧪 ミニ演習：カウンターを作る

\`\`\`html
<p id="count">0</p>
<button id="plus-btn">+1 増やす</button>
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

### 📝 Form送信と \`e.preventDefault()\`

\`<form>\` が送信（\`submit\`）されると、ブラウザはデフォルトでページをリロードします。  
これを防いでJavaScript側でデータを処理するには \`e.preventDefault()\` を呼び出します。

\`\`\`javascript
const form = document.querySelector("#my-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // リロードを防止
  console.log("フォームが送信されました！");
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
      "CSSセレクタの記法を使って、DOMから一致する最初のHTML要素を1つ取得するメソッドは何ですか？",
    options: [
      "document.getElement()",
      "document.querySelector()",
      "document.selectTag()",
      "document.findHTML()",
    ],
    correctAnswerIndex: 1,
    explanation:
      "document.querySelector() はCSSセレクタ（#id, .class, tag など）を使って一致する最初の要素を返します。",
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
      "DOM要素に「click」や「submit」などのイベントリスナーを登録するときに使うメソッド名を書いてください。",
    correctAnswer: "addEventListener",
    explanation:
      'element.addEventListener("click", () => { ... }) の形でイベントを登録します。',
  },
  {
    id: "web-s4-bridge-to-react",
    section: 4,
    order: 5,
    title: "なぜReactへ進むのか？",
    type: 0,
    exp: 15,
    time: 8,
    content: `# 🌉 なぜReactのようなフレームワークを学ぶのか？

ここまで素のJavaScript（Vanilla JS）でDOMを直接探して書き換える方法を学びました。  
しかし、Webサービスが大きくなると次のような課題が出てきます。

1. **DOM操作のコードが膨大になる**  
   画面上の要素が増えるほど、\`querySelector\` で1つずつ取得して \`textContent\` を書き換えるコードが複雑になります。
2. **データ（状態）と画面の同期を保つのが難しい**  
   データが変わるたびに関連するすべてのDOM要素を漏れなく更新しなければならず、バグが起きやすくなります。

---

### 💡 Reactが解決してくれる仕組み

Reactでは、開発者がDOMを直接探して書き換えるのではなく、**状態（State）** を更新するだけで **Reactが自動的に必要な画面だけを再描画** してくれます。

今回学んだ **HTML・CSS・JavaScript・イベント・DOM** の知識が、そのままReactを理解するための確かな土台になります！
`,
  },
  {
    id: "web-s4-recap",
    section: 4,
    order: 6,
    title: "Web Basic 修了",
    type: 0,
    exp: 20,
    time: 5,
    content: `# 🎉 Web Basicコースをマスターしました！

皆さん、本当にお疲れさまでした！

これで皆さんは、Webページを構成する **HTML（構造）**・**CSS（デザイン）**・**JavaScript & DOM（動き）** の基礎原理を一通り身につけました。

---

### ✨ 次のステップのご案内

- ぜひ簡単な自己紹介ページやカウンターアプリを自分で作って、[コミュニティページ](/community)に共有してみてください！

> 🖼️ **[画像追加予定]** ここに「コミュニティ投稿案内」の画像を挿入してください。

- Webの基礎がしっかり固まったら、ホーム画面または設定からコースを **Intermediate - React** に切り替えて、本格的なモダンWeb開発の世界へ進んでいきましょう！ 🚀
`,
  },
];
