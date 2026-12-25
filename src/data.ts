/** Everything the page says, in each of its languages. */
export type Lang = "en" | "ja";
export type Text = Record<Lang, string>;

export interface App {
  name: string;
  /** Files in public/icons/, without the extension. */
  icon: { light: string; dark?: string };
  text: Text;
  /** The project's own site, when it has one. */
  site?: string;
  repo: string;
  figure: Shot | Code;
}

/** Screenshots in src/assets/screenshots/, as `<shot>-light` and, when there is one, `<shot>-dark`. */
export interface Shot {
  shot: string;
  alt: Text;
}

/** For a project with no screen to show: an example from its README. */
export interface Code {
  code: string;
  label: Text;
}

export interface Tool {
  name: string;
  text: Text;
  repo: string;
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
      shot: "adroit",
      alt: {
        en: "Adroit with two agent sessions side by side, one of them asking for permission to run a command",
        ja: "2 つのエージェントのセッションを並べた Adroit。片方はコマンドの実行許可を求めている",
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
      shot: "arto",
      alt: {
        en: "Arto showing a Markdown document with a diagram, a note and a table",
        ja: "図、注記、表のある Markdown 文書を表示した Arto",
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
      shot: "kanaemi",
      alt: {
        en: "Typing kousei with Kanaemi: a list of kanji candidates with their dictionary entries",
        ja: "Kanaemi で「こうせい」と打ち、漢字の候補と辞書の説明が一覧に出ているところ",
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
      shot: "calendrop",
      alt: {
        en: "Calendrop covering the screen before a meeting, with a countdown and a Join button",
        ja: "会議の前に画面を覆った Calendrop。残り時間と参加ボタンが出ている",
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
      shot: "cattery",
      alt: {
        en: "A Cattery window showing two images above a Git log",
        ja: "2 枚の画像と Git のログを表示した Cattery のウィンドウ",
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
      label: { en: "A Paneleter layout", ja: "Paneleter のレイアウトの設定" },
      code: `# layouts.toml
[layouts.work]
columns = [2, 1]
rows = [1, 1]
aliases = { main = 1 }`,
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
      label: { en: "Running tests in a Windows VM with Vitro", ja: "Vitro で Windows の VM を起動してテストを実行する例" },
      code: `$ vitro run windows
windows-7f3a2c is up: ssh dev@127.0.0.1 -p 53422
$ vitro exec windows-7f3a2c cargo test
$ echo $?
101
$ vitro destroy windows-7f3a2c`,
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
      label: { en: "A Probitas scenario", ja: "Probitas のシナリオ" },
      code: `export default scenario("User API Test")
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
];

export const plugins: Tool[] = [
  {
    name: "vim-fern",
    text: {
      en: "An asynchronous tree viewer in pure Vim script.",
      ja: "Vim script だけで書いた、非同期で動くツリービューア。",
    },
    repo: github("lambdalisue/vim-fern"),
  },
  {
    name: "vim-suda",
    text: {
      en: "Reads and writes files with sudo.",
      ja: "sudo を使ってファイルを読み書きする。",
    },
    repo: github("lambdalisue/vim-suda"),
  },
  {
    name: "denops.vim",
    text: {
      en: "An ecosystem for writing plugins in TypeScript, powered by Deno.",
      ja: "Deno を使い、TypeScript でプラグインを書くためのエコシステム。",
    },
    repo: github("vim-denops/denops.vim"),
  },
  {
    name: "vim-gin",
    text: {
      en: "Handles Git repositories without leaving the editor.",
      ja: "エディタから出ずに Git リポジトリを扱う。",
    },
    repo: github("lambdalisue/vim-gin"),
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
    name: "nvim-aibo",
    text: {
      en: "Runs AI assistants inside Neovim. Aibo is Japanese for companion.",
      ja: "AI アシスタントを Neovim の中で動かす。名前は「相棒」から。",
    },
    repo: github("lambdalisue/nvim-aibo"),
  },
  {
    name: "vim-lese",
    text: {
      en: "A fuzzy finder in Lua. Lese is the German grape harvest: picking the good ones out of many.",
      ja: "Lua で書いたファジーファインダー。Lese はドイツ語でぶどうの収穫。たくさんの中から良いものを選ぶ。",
    },
    repo: github("lambdalisue/vim-lese"),
  },
  {
    name: "vim-kensaku",
    text: {
      en: "Searches Japanese text by typing romaji.",
      ja: "ローマ字のまま日本語を検索する。",
    },
    repo: github("lambdalisue/vim-kensaku"),
  },
];

export const commands: Tool[] = [
  {
    name: "cclens",
    text: {
      en: "Shows where time and tokens go in your use of Claude Code, and how to waste less.",
      ja: "Claude Code の利用で時間とトークンがどこに使われ、どうすれば無駄が減るかを見せる。",
    },
    repo: github("lambdalisue/cclens"),
  },
  {
    name: "gh-as",
    text: {
      en: "Runs a command as one of your GitHub accounts, without switching the active one.",
      ja: "アクティブなアカウントを切り替えずに、別の GitHub アカウントでコマンドを実行する。",
    },
    repo: github("lambdalisue/gh-as"),
  },
];

export const retired: Tool[] = [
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
  commands: { en: "Command line", ja: "コマンドライン" },
  retired: { en: "No longer developed", ja: "開発を終えたもの" },
  source: { en: "Source of this site", ja: "このサイトのソース" },
} satisfies Record<string, Text>;
