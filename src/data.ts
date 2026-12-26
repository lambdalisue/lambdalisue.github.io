/** Everything the page says, in each of its languages. */
export type Lang = "en" | "ja";
export type Text = Record<Lang, string>;

export interface App extends Tool {
  /** Files in public/icons/, without the extension. */
  icon?: { light: string; dark?: string };
  /** The project's own site, when it has one. */
  site?: string;
  /** What it looks like at work: a picture, an example, or a picture with the commands that led to it. */
  figure: { shot: Shot; code?: Code } | { shot?: undefined; code: Code };
}

/** Pictures in src/assets/screenshots/, as `<name>-light` and, when there is one, `<name>-dark`. */
export interface Shot {
  name: string;
  alt: Text;
}

export interface Code {
  source: string;
  syntax: "shellsession" | "ts";
  label: Text;
}

export interface Tool {
  name: string;
  text: Text;
  repo: string;
  /** The language a library is for. */
  language?: string;
  /** Plugins that extend this one and are of no use without it. */
  extensions?: Tool[];
}

const github = (path: string) => `https://github.com/${path}`;

export const apps: App[] = [
  {
    name: "Adroit",
    icon: { light: "adroit" },
    text: {
      en: "Coding agents side by side in one window. Claude Code, Codex, Pi and OpenCode sessions run on your machine, and you reach them from the desktop, a browser or an iPhone.",
      ja: "コーディングエージェントを 1 つのウィンドウに並べて動かすアプリ。Claude Code、Codex、Pi、OpenCode のセッションは自分のマシンで動き、デスクトップからもブラウザや iPhone からも使える。",
    },
    site: "https://adroit.lambdalisue.com",
    repo: github("adroit-app/Adroit"),
    figure: {
      shot: {
        name: "adroit",
        alt: {
          en: "Adroit with two agent sessions side by side, one of them asking for permission to run a command",
          ja: "2 つのエージェントのセッションを並べた Adroit。片方はコマンドの実行許可を求めている",
        },
      },
    },
  },
  {
    name: "Arto",
    icon: { light: "arto" },
    text: {
      en: "A desktop app for reading Markdown, locally and offline. The name is short for “Art of Reading”.",
      ja: "Markdown を読むためのデスクトップアプリ。手元だけで、オフラインで動く。名前は Art of Reading を縮めたもの。",
    },
    site: "https://arto.lambdalisue.com",
    repo: github("arto-app/Arto"),
    figure: {
      shot: {
        name: "arto",
        alt: {
          en: "Arto showing a Markdown document with a diagram and a note",
          ja: "図と注記のある Markdown 文書を表示した Arto",
        },
      },
    },
  },
  {
    name: "Kanaemi",
    icon: { light: "kanaemi", dark: "kanaemi-dark" },
    text: {
      en: "Japanese input built on SKK’s way of typing, with the same keys and the same results on macOS, Windows and Linux. The name is kana plus emi, a smile. Read emi backwards and you get IME.",
      ja: "SKK の打ち方をもとにした日本語入力。macOS、Windows、Linux のどれでも、同じキーで同じ結果になる。名前は「かな」と「笑み」から。emi を逆から読むと IME になる。",
    },
    site: "https://kanaemi.lambdalisue.com",
    repo: github("kanaemi-app/Kanaemi"),
    figure: {
      shot: {
        name: "kanaemi",
        alt: {
          en: "How Kanaemi types a kanji word: a semicolon and kanji spell the reading かんじ, Space converts it to 漢字, and Enter accepts it",
          ja: "Kanaemi での漢字の打ち方。; に続けて kanji と読みを打ち、Space で「漢字」に変換し、Enter で確定する",
        },
      },
    },
  },
  {
    name: "Calendrop",
    icon: { light: "calendrop", dark: "calendrop-dark" },
    text: {
      en: "A macOS menu bar app that covers every screen shortly before your next Google Calendar meeting, until you join it or dismiss it.",
      ja: "Google カレンダーの次の会議が近づくと、すべての画面を覆って知らせる macOS のメニューバーアプリ。参加するか閉じるまで消えない。",
    },
    site: "https://calendrop.lambdalisue.com",
    repo: github("calendrop-app/Calendrop"),
    figure: {
      shot: {
        name: "calendrop",
        alt: {
          en: "Calendrop covering the screen before a meeting, with a countdown and a Join button",
          ja: "会議の前に画面を覆った Calendrop。残り時間と参加ボタンが出ている",
        },
      },
    },
  },
  {
    name: "Cattery",
    icon: { light: "cattery", dark: "cattery-dark" },
    text: {
      en: "A terminal app for sessions kept by the felis daemon. A cattery is a place that houses many cats.",
      ja: "felis デーモンが保持するセッションのためのターミナルアプリ。cattery は、猫がたくさん暮らす場所のこと。",
    },
    site: "https://cattery.lambdalisue.com",
    repo: github("lambdalisue/Cattery"),
    figure: {
      shot: {
        name: "cattery",
        alt: {
          en: "A Cattery window with a tide chart drawn as an image between the lines of text, above a Git log",
          ja: "文字の間に潮位のグラフを画像で描き、その下に Git のログを表示した Cattery のウィンドウ",
        },
      },
    },
  },
  {
    name: "Paneleter",
    icon: { light: "paneleter" },
    text: {
      en: "A window manager that gives windows predictable places on each display. Hold a key to reveal the panels, then drop a window into one.",
      ja: "ディスプレイごとに、ウィンドウの置き場所を決めておけるウィンドウマネージャー。キーを押している間パネルが現れ、そこへウィンドウを落とす。",
    },
    site: "https://paneleter.lambdalisue.com",
    repo: github("lambdalisue/paneleter"),
    figure: {
      shot: {
        name: "paneleter",
        alt: {
          en: "A drawing of a display whose windows sit in three columns of two panels, with the keys that reach each panel shown over them",
          ja: "3 列 2 段のパネルにウィンドウが収まったディスプレイの図。それぞれのパネルに、そこへ移るキーが重なって出ている",
        },
      },
    },
  },
  {
    name: "Vitro",
    icon: { light: "vitro", dark: "vitro-dark" },
    text: {
      en: "Disposable Windows, macOS and Linux VMs driven from a command line. In vitro means “in glass”: the machine you ruin is not the one you work on.",
      ja: "使い捨ての Windows、macOS、Linux の VM をコマンドで操る。in vitro は「ガラスの中で」という意味。壊れるのは、いつも使っているマシンではない。",
    },
    site: "https://vitro.lambdalisue.com",
    repo: github("lambdalisue/vitro"),
    figure: {
      shot: {
        name: "vitro",
        alt: {
          en: "The desktop of a Windows VM with the calculator open, as Vitro captured it",
          ja: "Vitro で撮った Windows の VM の画面。電卓が開いている",
        },
      },
      code: {
        label: {
          en: "The commands that start the VM, open the calculator, move it and take the picture",
          ja: "VM を起動し、電卓を開いて動かし、画面を撮るコマンド",
        },
        syntax: "shellsession",
        source: `$ vitro run windows
$ vitro launch windows calc.exe
$ vitro drag windows 400 50 592 90
$ vitro screenshot windows`,
      },
    },
  },
  {
    name: "Probitas",
    icon: { light: "probitas" },
    text: {
      en: "A framework for scenario-based tests, with ready-made clients for HTTP, databases and message queues.",
      ja: "シナリオ単位でテストを書くためのフレームワーク。HTTP、データベース、メッセージキューのクライアントが最初から揃っている。",
    },
    site: "https://probitas.lambdalisue.com",
    repo: github("probitas-test/probitas"),
    figure: {
      code: {
        label: { en: "A Probitas scenario", ja: "Probitas のシナリオ" },
        syntax: "ts",
        source: `export default scenario("User API Test")
  .resource("http", () =>
    client.http.createHttpClient({ url: apiUrl! }))
  .step("Create user", async (ctx) => {
    const response = await ctx.resources.http.post("/users", {
      body: { name: "Alice", email: "alice@example.com" },
    });
    expect(response).toBeOk().toHaveStatus(201);
  })
  .build();`,
      },
    },
  },
];

export const featuredPlugins: App[] = [
  {
    name: "vim-fern",
    text: {
      en: "An asynchronous tree viewer in pure Vim script.",
      ja: "Vim script だけで書いた、非同期で動くツリービューア。",
    },
    repo: github("lambdalisue/vim-fern"),
    extensions: [
      {
        name: "vim-fern-git-status",
        text: {
          en: "Shows the Git status of each file in vim-fern.",
          ja: "vim-fern のファイルに Git の状態を表示する。",
        },
        repo: github("lambdalisue/vim-fern-git-status"),
      },
      {
        name: "vim-fern-renderer-nerdfont",
        text: {
          en: "Adds file type icons to vim-fern.",
          ja: "vim-fern にファイルの種類ごとのアイコンを付ける。",
        },
        repo: github("lambdalisue/vim-fern-renderer-nerdfont"),
      },
      {
        name: "vim-fern-hijack",
        text: {
          en: "Makes vim-fern the default file explorer in place of Netrw.",
          ja: "Netrw の代わりに vim-fern を標準のファイルエクスプローラーにする。",
        },
        repo: github("lambdalisue/vim-fern-hijack"),
      },
    ],
    figure: {
      shot: {
        name: "vim-fern",
        alt: {
          en: "The files of a project as a tree beside the code, with icons and the Git status of a new file",
          ja: "プロジェクトのファイルをコードの横に木の形で並べた vim-fern。アイコンと、新しいファイルの Git の状態が付いている",
        },
      },
    },
  },
  {
    name: "nvim-aibo",
    text: {
      en: "Runs AI assistants inside Neovim. Aibo is Japanese for companion.",
      ja: "AI アシスタントを Neovim の中で動かす。名前は「相棒」から。",
    },
    repo: github("lambdalisue/nvim-aibo"),
    figure: {
      shot: {
        name: "nvim-aibo",
        alt: {
          en: "Claude Code beside the code it has just changed inside Neovim, with the reply being typed in a prompt window over it",
          ja: "Neovim の中で、Claude Code が直したコードを左に、会話を右に並べた画面。重なったプロンプトのウィンドウに返事を入力している",
        },
      },
    },
  },
  {
    name: "vim-lese",
    text: {
      en: "A fuzzy finder in Lua. Lese is the German grape harvest: picking the good ones out of many.",
      ja: "Lua で書いたファジーファインダー。Lese はドイツ語でぶどうの収穫。たくさんの中から良いものを選ぶ。",
    },
    repo: github("lambdalisue/vim-lese"),
    extensions: [
      {
        name: "vim-lese-mr",
        text: {
          en: "Brings the recent files and repositories of vim-mr into vim-lese.",
          ja: "vim-mr が記録した最近のファイルやリポジトリを vim-lese で選ぶ。",
        },
        repo: github("lambdalisue/vim-lese-mr"),
      },
    ],
    figure: {
      shot: {
        name: "vim-lese",
        alt: {
          en: "vim-lese narrowing the files of a project to the ones that match “ui”, with a preview of the selected one",
          ja: "プロジェクトのファイルを ui で絞り込んだ vim-lese。選んだファイルの中身が横に出ている",
        },
      },
    },
  },
  {
    name: "vim-gin",
    text: {
      en: "Handles Git repositories without leaving the editor.",
      ja: "エディタから出ずに Git リポジトリを扱う。",
    },
    repo: github("lambdalisue/vim-gin"),
    figure: {
      shot: {
        name: "vim-gin",
        alt: {
          en: "The commit graph of a Git repository in vim-gin, with the details of the selected commit below it",
          ja: "Git リポジトリのコミットのグラフを表示した vim-gin。下に、選んだコミットの詳細が出ている",
        },
      },
    },
  },
  {
    name: "vim-jin",
    text: {
      en: "Handles Jujutsu (jj) repositories without leaving the editor. In early development.",
      ja: "エディタから出ずに Jujutsu（jj）のリポジトリを扱う。開発の初期段階。",
    },
    repo: github("lambdalisue/vim-jin"),
    figure: {
      shot: {
        name: "vim-jin",
        alt: {
          en: "The change graph of a jj repository in vim-jin, with the details of the selected change below it",
          ja: "jj のリポジトリの変更のグラフを表示した vim-jin。下に、選んだ変更の詳細が出ている",
        },
      },
    },
  },
  {
    name: "vim-nerdfont",
    text: {
      en: "Finds the Nerd Fonts icon for a file, for other plugins to use.",
      ja: "ファイルに合う Nerd Fonts のアイコンを返す。ほかのプラグインの土台になる。",
    },
    repo: github("lambdalisue/vim-nerdfont"),
    figure: {
      shot: {
        name: "vim-nerdfont",
        alt: {
          en: "File names of many kinds, each with the icon that vim-nerdfont finds for it",
          ja: "いろいろな種類のファイル名と、vim-nerdfont がそれぞれに返したアイコン",
        },
      },
    },
  },
  {
    name: "vim-glyph-palette",
    text: {
      en: "Colors Nerd Fonts icons, whichever plugin shows them.",
      ja: "どのプラグインが表示したものでも、Nerd Fonts のアイコンに色を付ける。",
    },
    repo: github("lambdalisue/vim-glyph-palette"),
    figure: {
      shot: {
        name: "vim-glyph-palette",
        alt: {
          en: "The same file names twice: with plain icons on the left, and colored by vim-glyph-palette on the right",
          ja: "同じファイル名の一覧を 2 つ並べたもの。左はアイコンに色がなく、右は vim-glyph-palette が色を付けている",
        },
      },
    },
  },
];

export const plugins: Tool[] = [
  {
    name: "vim-suda",
    text: {
      en: "Reads and writes files with sudo.",
      ja: "sudo を使ってファイルを読み書きする。",
    },
    repo: github("lambdalisue/vim-suda"),
  },
  {
    name: "vim-guise",
    text: {
      en: "Opens files from :terminal in the Vim you are already in, not a nested one.",
      ja: ":terminal から開いたファイルを、入れ子の Vim ではなく今の Vim で開く。",
    },
    repo: github("lambdalisue/vim-guise"),
  },
  {
    name: "vim-mr",
    text: {
      en: "Records recently used and written files, repositories and directories.",
      ja: "最近使ったファイル、書き込んだファイル、リポジトリ、ディレクトリを記録する。",
    },
    repo: github("lambdalisue/vim-mr"),
  },
  {
    name: "vim-gf-improved",
    text: {
      en: "Makes gf understand line and column numbers, and paths that span lines.",
      ja: "gf を、行と列の番号や、複数行にまたがるパスにも対応させる。",
    },
    repo: github("lambdalisue/vim-gf-improved"),
  },
  {
    name: "vim-compl-local-filename",
    text: {
      en: "Completes file names relative to the current buffer with <C-x><C-f>.",
      ja: "<C-x><C-f> のファイル名補完を、今のバッファのある場所からの相対パスにする。",
    },
    repo: github("lambdalisue/vim-compl-local-filename"),
  },
  {
    name: "vim-file-protocol",
    text: {
      en: "Opens file:// URLs, down to the line and column.",
      ja: "file:// の URL を、行と列の位置まで指定して開く。",
    },
    repo: github("lambdalisue/vim-file-protocol"),
  },
  {
    name: "vim-findent",
    text: {
      en: "Finds the indent rule of a buffer and applies it.",
      ja: "バッファの内容からインデントの規則を見つけて適用する。",
    },
    repo: github("lambdalisue/vim-findent"),
  },
  {
    name: "vim-backslash",
    text: {
      en: "Inserts the leading backslash of continued lines in Vim script.",
      ja: "Vim script の継続行に、行頭のバックスラッシュを自動で入れる。",
    },
    repo: github("lambdalisue/vim-backslash"),
  },
  {
    name: "vim-readablefold",
    text: {
      en: "Makes the text of closed folds easier to read.",
      ja: "閉じた折りたたみの表示を読みやすくする。",
    },
    repo: github("lambdalisue/vim-readablefold"),
  },
  {
    name: "vim-battery",
    text: {
      en: "Shows the battery level in the statusline or tabline.",
      ja: "バッテリーの残量をステータスラインやタブラインに表示する。",
    },
    repo: github("lambdalisue/vim-battery"),
  },
  {
    name: "vim-wifi",
    text: {
      en: "Shows Wi-Fi information in the statusline or tabline.",
      ja: "Wi-Fi の情報をステータスラインやタブラインに表示する。",
    },
    repo: github("lambdalisue/vim-wifi"),
  },
  {
    name: "vim-seethrough",
    text: {
      en: "Makes the background of a color scheme transparent.",
      ja: "カラースキームの背景を透明にする。",
    },
    repo: github("lambdalisue/vim-seethrough"),
  },
  {
    name: "arto.vim",
    text: {
      en: "Opens the Markdown file you are editing in Arto.",
      ja: "編集中の Markdown ファイルを Arto で開く。",
    },
    repo: github("arto-app/arto.vim"),
  },
  {
    name: "kanaemi-mode",
    text: {
      en: "Reads, switches and watches the input mode of Kanaemi.",
      ja: "Kanaemi の入力モードを読み取り、切り替え、変化を知る。",
    },
    repo: github("kanaemi-app/kanaemi-mode"),
  },
];

export const featuredCommands: App[] = [
  {
    name: "cclens",
    text: {
      en: "Shows where time and tokens go in your use of Claude Code, and how to waste less.",
      ja: "Claude Code の利用で時間とトークンがどこに使われ、どうすれば無駄が減るかを見せる。",
    },
    repo: github("lambdalisue/cclens"),
    figure: {
      shot: {
        name: "cclens",
        alt: {
          en: "The health check of cclens on sample data: failures that keep recurring, the cost of a session, and config worth pruning",
          ja: "見本のデータに対する cclens の診断。繰り返す失敗、セッションにかかるコスト、減らせる設定が並ぶ",
        },
      },
    },
  },
];

export const commands: Tool[] = [
  {
    name: "gh-as",
    text: {
      en: "Runs a command as one of your GitHub accounts, without switching the active one.",
      ja: "アクティブなアカウントを切り替えずに、別の GitHub アカウントでコマンドを実行する。",
    },
    repo: github("lambdalisue/gh-as"),
  },
  {
    name: "acp-adapter",
    text: {
      en: "Makes coding agents speak the Agent Client Protocol, with the same capabilities whatever the agent.",
      ja: "コーディングエージェントを Agent Client Protocol に対応させ、どのエージェントでも同じ機能を使えるようにする。",
    },
    repo: github("adroit-app/acp-adapter"),
  },
  {
    name: "git-browse",
    text: {
      en: "Opens the page of a repository on GitHub, GitLab or Bitbucket in the browser.",
      ja: "リポジトリの GitHub、GitLab、Bitbucket のページをブラウザで開く。",
    },
    repo: github("lambdalisue/deno-git-browse"),
  },
];

export const libraries: Tool[] = [
  {
    name: "unknownutil",
    text: {
      en: "Checks and narrows values of type unknown in TypeScript.",
      ja: "TypeScript の unknown 型の値を調べ、型を絞り込む。",
    },
    repo: github("jsr-core/unknownutil"),
    language: "TypeScript",
  },
  {
    name: "asyncutil",
    text: {
      en: "Asynchronous primitives for JavaScript, such as locks, queues and semaphores.",
      ja: "ロック、キュー、セマフォなど、JavaScript の非同期処理の部品。",
    },
    repo: github("jsr-core/asyncutil"),
    language: "TypeScript",
  },
  {
    name: "iterutil",
    text: {
      en: "Functions over iterators and async iterators.",
      ja: "イテレーターと非同期イテレーターを扱う関数集。",
    },
    repo: github("jsr-core/iterutil"),
    language: "TypeScript",
  },
  {
    name: "streamutil",
    text: {
      en: "Functions for the Streams API.",
      ja: "Streams API を扱う関数集。",
    },
    repo: github("jsr-core/streamutil"),
    language: "TypeScript",
  },
  {
    name: "errorutil",
    text: {
      en: "Functions for handling errors.",
      ja: "エラーを扱う関数集。",
    },
    repo: github("jsr-core/errorutil"),
    language: "TypeScript",
  },
  {
    name: "pipe",
    text: {
      en: "Passes a value through functions in turn, with the types inferred.",
      ja: "値を関数に順番に渡していく。型も推論される。",
    },
    repo: github("jsr-core/pipe"),
    language: "TypeScript",
  },
  {
    name: "uxidutil",
    text: {
      en: "Converts between UUID and ULID.",
      ja: "UUID と ULID を相互に変換する。",
    },
    repo: github("jsr-core/uxidutil"),
    language: "TypeScript",
  },
  {
    name: "itertools",
    text: {
      en: "Python’s itertools in TypeScript.",
      ja: "Python の itertools を TypeScript に移植したもの。",
    },
    repo: github("lambdalisue/deno-itertools"),
    language: "TypeScript",
  },
  {
    name: "ansi-escape-code",
    text: {
      en: "Trims and parses ANSI escape codes.",
      ja: "ANSI エスケープコードを取り除き、解析する。",
    },
    repo: github("lambdalisue/deno-ansi-escape-code"),
    language: "TypeScript",
  },
  {
    name: "messagepack-rpc",
    text: {
      en: "MessagePack-RPC for TypeScript.",
      ja: "TypeScript の MessagePack-RPC 実装。",
    },
    repo: github("lambdalisue/deno-messagepack-rpc"),
    language: "TypeScript",
  },
  {
    name: "import-map-importer",
    text: {
      en: "Imports modules through an import map where Deno does not support one.",
      ja: "Deno の import map が効かない場所でも、import map を通してモジュールを読み込む。",
    },
    repo: github("lambdalisue/deno-import-map-importer"),
    language: "TypeScript",
  },
  {
    name: "workerio",
    text: {
      en: "Turns the messages of a Worker into streams.",
      ja: "Worker とのメッセージのやり取りをストリームとして扱う。",
    },
    repo: github("lambdalisue/deno-workerio"),
    language: "TypeScript",
  },
  {
    name: "systemopen",
    text: {
      en: "Opens a file or URL in the default application of the OS.",
      ja: "ファイルや URL を OS の標準のアプリで開く。",
    },
    repo: github("lambdalisue/deno-systemopen"),
    language: "TypeScript",
  },
  {
    name: "sandbox",
    text: {
      en: "Creates a temporary directory to work in.",
      ja: "作業用の一時ディレクトリを作る。",
    },
    repo: github("lambdalisue/deno-sandbox"),
    language: "TypeScript",
  },
  {
    name: "ui-treeutil",
    text: {
      en: "Immutable trees, and a way to render them.",
      ja: "変更不可の木構造と、その描画。",
    },
    repo: github("lambdalisue/deno-ui-treeutil"),
    language: "TypeScript",
  },
  {
    name: "gimei",
    text: {
      en: "Generates random Japanese names and addresses.",
      ja: "日本人の名前と住所をランダムに作る。",
    },
    repo: github("lambdalisue/deno-gimei"),
    language: "TypeScript",
  },
  {
    name: "metrics-process",
    text: {
      en: "Process metrics in the style of Prometheus, for the metrics crate of Rust.",
      ja: "Rust の metrics クレートに、Prometheus 形式のプロセスのメトリクスを加える。",
    },
    repo: github("lambdalisue/rs-metrics-process"),
    language: "Rust",
  },
  {
    name: "serviceconf",
    text: {
      en: "Loads the config of a Rust service from environment variables, and its secrets from files.",
      ja: "Rust のサービスの設定を環境変数から、秘密の値をファイルから読み込む。",
    },
    repo: github("lambdalisue/rs-serviceconf"),
    language: "Rust",
  },
  {
    name: "saferet",
    text: {
      en: "Rust types that keep secrets out of logs and clear them from memory.",
      ja: "秘密の値をログに出さず、使い終わったらメモリーから消す Rust の型。",
    },
    repo: github("lambdalisue/rs-saferet"),
    language: "Rust",
  },
  {
    name: "async-utf8-decoder",
    text: {
      en: "Decodes UTF-8 from an AsyncRead as it arrives, in Rust.",
      ja: "Rust の AsyncRead から届いた分ずつ UTF-8 を復号する。",
    },
    repo: github("lambdalisue/rs-async-utf8-decoder"),
    language: "Rust",
  },
  {
    name: "datafile-test",
    text: {
      en: "Makes a Rust test out of each entry in a data file.",
      ja: "データファイルの項目ごとに Rust のテストを作る。",
    },
    repo: github("lambdalisue/rs-datafile-test"),
    language: "Rust",
  },
  {
    name: "arto-markdown",
    text: {
      en: "The engine that renders Markdown in Arto, for any app.",
      ja: "Arto の Markdown 描画エンジン。ほかのアプリにも組み込める。",
    },
    repo: github("arto-app/arto-markdown"),
    language: "Rust",
  },
  {
    name: "nix-github-release",
    text: {
      en: "Lets a Nix flake fetched at a release tag build as that release.",
      ja: "リリースのタグで取得した Nix flake を、そのリリースとしてビルドする。",
    },
    repo: github("lambdalisue/nix-github-release"),
    language: "Nix",
  },
  {
    name: "vital-Whisky",
    text: {
      en: "Modules for vital.vim, the library of Vim script.",
      ja: "Vim script のライブラリ vital.vim に加えるモジュール集。",
    },
    repo: github("lambdalisue/vital-Whisky"),
    language: "Vim script",
  },
];

/** Still usable, but not actively developed. Everything that runs on Denops belongs here. */
export const inactive: Tool[] = [
  {
    name: "denops.vim",
    text: {
      en: "An ecosystem for writing plugins in TypeScript, powered by Deno.",
      ja: "Deno を使い、TypeScript でプラグインを書くためのエコシステム。",
    },
    repo: github("vim-denops/denops.vim"),
    extensions: [
      {
        name: "@denops/std",
        text: {
          en: "The standard library for writing Denops plugins.",
          ja: "Denops のプラグインを書くための標準ライブラリ。",
        },
        repo: github("vim-denops/deno-denops-std"),
        language: "TypeScript",
      },
      {
        name: "@denops/test",
        text: {
          en: "Tests Denops plugins on real Vim and Neovim.",
          ja: "Denops のプラグインを本物の Vim と Neovim でテストする。",
        },
        repo: github("vim-denops/deno-denops-test"),
        language: "TypeScript",
      },
    ],
  },
  {
    name: "fall.vim",
    text: {
      en: "A fuzzy finder customized in TypeScript. vim-lese is its successor.",
      ja: "TypeScript で設定するファジーファインダー。vim-lese が後を継いでいる。",
    },
    repo: github("vim-fall/fall.vim"),
  },
  {
    name: "vim-kensaku",
    text: {
      en: "Searches Japanese text by typing romaji.",
      ja: "ローマ字のまま日本語を検索する。",
    },
    repo: github("lambdalisue/vim-kensaku"),
    extensions: [
      {
        name: "vim-kensaku-search",
        text: {
          en: "Brings the romaji search of vim-kensaku to / and ?.",
          ja: "vim-kensaku のローマ字検索を / と ? で使えるようにする。",
        },
        repo: github("lambdalisue/vim-kensaku-search"),
      },
      {
        name: "vim-kensaku-command",
        text: {
          en: "Adds a :Kensaku command that searches with vim-kensaku.",
          ja: "vim-kensaku で検索する :Kensaku コマンドを加える。",
        },
        repo: github("lambdalisue/vim-kensaku-command"),
      },
    ],
  },
  {
    name: "vim-butler",
    text: {
      en: "An AI agent that runs on Ollama.",
      ja: "Ollama で動く AI エージェント。",
    },
    repo: github("lambdalisue/vim-butler"),
  },
  {
    name: "vim-initial",
    text: {
      en: "Jumps to a word by its initial characters.",
      ja: "単語の先頭の文字を打って、そこへ移動する。",
    },
    repo: github("lambdalisue/vim-initial"),
  },
  {
    name: "vim-chameleon",
    text: {
      en: "Follows the dark or light mode of the OS.",
      ja: "OS のダークモードとライトモードに合わせて background を切り替える。",
    },
    repo: github("lambdalisue/vim-chameleon"),
  },
  {
    name: "vim-deno-cache",
    text: {
      en: "Opens deno:/ buffers from the local cache of Deno.",
      ja: "deno:/ のバッファを Deno のローカルキャッシュから開く。",
    },
    repo: github("lambdalisue/vim-deno-cache"),
  },
  {
    name: "vim-reword",
    text: {
      en: "Replaces words while keeping their case, with a live preview.",
      ja: "大文字と小文字の使い分けを保ったまま単語を置き換える。結果はその場でプレビューできる。",
    },
    repo: github("lambdalisue/vim-reword"),
  },
  {
    name: "vim-manpager",
    text: {
      en: "Uses Vim to read man pages.",
      ja: "man ページを Vim で読む。",
    },
    repo: github("lambdalisue/vim-manpager"),
  },
  {
    name: "vim-fullscreen",
    text: {
      en: "Toggles full screen in GVim and MacVim.",
      ja: "GVim と MacVim のフルスクリーンを切り替える。",
    },
    repo: github("lambdalisue/vim-fullscreen"),
  },
  {
    name: "kuchiyose",
    text: {
      en: "Has an LLM write Japanese in your own style, counts where the result strays from it, and has it corrected.",
      ja: "自分の書き方に寄せた日本語を LLM に書かせ、どこがずれているかを数えて直させる。",
    },
    repo: github("lambdalisue/kuchiyose"),
  },
  {
    name: "ptybridge",
    text: {
      en: "A headless terminal that streams the state of its screen as JSON Lines.",
      ja: "画面を持たないターミナル。画面の状態を JSON Lines で流す。",
    },
    repo: github("lambdalisue/rs-ptybridge"),
  },
  {
    name: "ogh",
    text: {
      en: "Keeps clones of GitHub repositories organized, using the gh command.",
      ja: "gh コマンドを使い、GitHub リポジトリのクローンを整理して置く。",
    },
    repo: github("lambdalisue/deno-ogh"),
  },
  {
    name: "imessage",
    text: {
      en: "Sends iMessages from the command line on macOS.",
      ja: "macOS のコマンドラインから iMessage を送る。",
    },
    repo: github("lambdalisue/deno-imessage"),
  },
  {
    name: "co2-mini-monitor",
    text: {
      en: "Logs the CO₂ level and temperature read by a CO2-mini monitor.",
      ja: "CO2-mini で測った二酸化炭素濃度と温度を記録する。",
    },
    repo: github("lambdalisue/rs-co2-mini-monitor"),
  },
];

/** No longer maintained. */
export const archived: Tool[] = [
  {
    name: "jupyter-vim-binding",
    text: {
      en: "Vim key bindings for Jupyter Notebook.",
      ja: "Jupyter Notebook を Vim のキー操作で使う拡張。",
    },
    repo: github("lambdalisue/jupyter-vim-binding"),
  },
  {
    name: "vim-gina",
    text: {
      en: "Git from inside Vim, before vim-gin took over.",
      ja: "Vim から Git を扱うプラグイン。今は vim-gin が後を継いでいる。",
    },
    repo: github("lambdalisue/vim-gina"),
  },
  {
    name: "vim-gita",
    text: {
      en: "Git from inside Vim, before vim-gina.",
      ja: "Vim から Git を扱うプラグイン。vim-gina の前身。",
    },
    repo: github("lambdalisue/vim-gita"),
  },
  {
    name: "vim-gista",
    text: {
      en: "Handles Gists from inside Vim.",
      ja: "Vim から Gist を扱う。",
    },
    repo: github("lambdalisue/vim-gista"),
  },
  {
    name: "vim-edita",
    text: {
      en: "Opens files from a job or terminal in the Vim you are already in. vim-guise replaced it.",
      ja: "ジョブやターミナルから開いたファイルを今の Vim で開く。今は vim-guise が後を継いでいる。",
    },
    repo: github("lambdalisue/vim-edita"),
  },
  {
    name: "vim-askpass",
    text: {
      en: "Answers password prompts, such as the one of SSH, inside Vim. vim-guise replaced it.",
      ja: "SSH などのパスワードの問い合わせに Vim の中で答える。今は vim-guise が後を継いでいる。",
    },
    repo: github("lambdalisue/vim-askpass"),
  },
  {
    name: "vim-fern-ssh",
    text: {
      en: "Shows the files of a remote machine in vim-fern over SSH.",
      ja: "SSH でつないだ先のファイルを vim-fern に表示する。",
    },
    repo: github("lambdalisue/vim-fern-ssh"),
  },
  {
    name: "mdbook-alerts",
    text: {
      en: "Adds GitHub’s alerts to mdBook, which now supports them itself.",
      ja: "GitHub のアラート記法を mdBook で使えるようにする。今は mdBook 自体が対応している。",
    },
    repo: github("lambdalisue/rs-mdbook-alerts"),
  },
  {
    name: "django-author",
    text: {
      en: "Records who created and last updated a Django model.",
      ja: "Django のモデルに、作った人と最後に更新した人を記録する。",
    },
    repo: github("lambdalisue/django-author"),
    language: "Python",
  },
];

export const accounts = [
  { name: "GitHub", url: "https://github.com/lambdalisue" },
  { name: "X", url: "https://x.com/lambdalisue" },
  { name: "Bluesky", url: "https://bsky.app/profile/lambdalisue.bsky.social" },
  { name: "Mastodon", url: "https://mstdn.jp/@lambdalisue" },
  { name: "Misskey", url: "https://misskey.io/@lambdalisue" },
];

export const ui = {
  title: { en: "Λlisue", ja: "Λlisue（ありすえ）" },
  description: {
    en: "Apps, Vim plugins and command-line tools by Λlisue.",
    ja: "Λlisue（ありすえ）が作っているアプリ、Vim プラグイン、コマンドラインツール。",
  },
  greeting: { en: "Hi, I’m Alisue", ja: "どうも、ありすえです" },
  intro: {
    en: "From Tokyo, I make apps, Vim plugins and command-line tools with Vim, Python, Rust and Deno. They are all open source.",
    ja: "東京で、Vim、Python、Rust、Deno を使って、アプリや Vim プラグイン、コマンドラインツールを作っています。どれもオープンソースです。",
  },
  accounts: { en: "Accounts", ja: "アカウント" },
  apps: { en: "Apps", ja: "アプリ" },
  plugins: { en: "Vim and Neovim", ja: "Vim と Neovim" },
  morePlugins: { en: "More plugins", ja: "ほかのプラグイン" },
  commands: { en: "Command line", ja: "コマンドライン" },
  moreCommands: { en: "More commands", ja: "ほかのコマンド" },
  libraries: { en: "Libraries", ja: "ライブラリ" },
  inactive: { en: "Not actively developed", ja: "積極的には開発していないもの" },
  archived: { en: "Archived", ja: "アーカイブ済み" },
  enlarge: { en: "Enlarge", ja: "拡大する" },
  close: { en: "Close", ja: "閉じる" },
  source: { en: "Source of this site", ja: "このサイトのソース" },
} satisfies Record<string, Text>;
