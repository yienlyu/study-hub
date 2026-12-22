/* Study Hub — 靜態多科目複習站（無需 build，直接放 GitHub Pages）
 * 路由：
 *   #/                               首頁
 *   #/practice                       練習區：先選科目
 *   #/s/:sid                         科目總覽
 *   #/s/:sid/c/:cid/:tab             章節（summary | slides | exam | practice）
 *   #/s/:sid/practice?...            練習設定 / 作答（start=1）/ 瀏覽（view=browse）
 *   #/s/:sid/q/:qid                  單題
 *   #/s/:sid/analysis                考題分析
 *   #/s/:sid/sheet[/figs]            速記表 / 觀念圖庫
 *   #/report?...                     回報 / 回饋
 *   #/me                             學習軌跡 / 登入
 *   #/play[/:game]                   小遊戲（sudoku | killer | nonogram | minesweeper）；彩蛋，選單不列，入口見 easter eggs
 *   （音樂扭蛋沒有自己的頁面：卡關、煩躁、讀很久時右下角冒出提示，見 MoodWatch）
 */
(() => {
  "use strict";
  const CFG = window.STUDY_HUB_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const $app = $("#app");
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IS_MAC = /Mac|iPhone|iPad/.test(
    navigator.platform || navigator.userAgent,
  );
  const IS_TOUCH = matchMedia("(hover: none)").matches;
  // 跟 app.js 同一個快取版本號，延後載入的檔案沿用
  const STATIC_V =
    (document.currentScript?.src.match(/[?&]v=([^&]+)/) || [])[1] || "";

  // ------------------------------------------------------------ icons (stroke, 24 grid)
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    // 留言心情
    rxHeart:
      '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    rxCry:
      '<circle cx="12" cy="12" r="9"/><path d="M6.8 9.2q1.9-.3 3.2-1.9M17.2 9.2q-1.9-.3-3.2-1.9"/><ellipse cx="9" cy="11.6" rx=".95" ry="1.25" fill="currentColor" stroke="none"/><ellipse cx="15" cy="11.6" rx=".95" ry="1.25" fill="currentColor" stroke="none"/><path d="M16.4 13.2c-.9 1.3-1.4 2.1-1.4 2.7a1.4 1.4 0 0 0 2.8 0c0-.6-.5-1.4-1.4-2.7z" stroke-width="1.5"/><path d="M9.4 17.8q2.3-2.1 4.6 0"/>',
    rxFire:
      '<path d="M12 21a6 6 0 0 0 6-6c0-3.5-2.6-5.6-3.6-8.6-.3 2.1-1.4 3.2-2.6 3.8.2-2.6-.8-5-3-6.7.3 3.3-2.8 5.5-2.8 9.5a6 6 0 0 0 6 8z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-1.6 1.3-2.4 2-3.8.8 1.4 3 2.2 3 3.8A2.5 2.5 0 0 1 12 21z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
    reply:
      '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
    pen: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    git: '<circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 8.2v7.6M18 10.2c0 4-6 3-10.4 6.2"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    target:
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r=".8"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9.5 21v-6h5v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame:
      '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    slides:
      '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    image:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
    cards:
      '<rect x="7" y="3" width="13" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    printer:
      '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cloud:
      '<path d="M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  };
  const ic = (n, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
  const icFill = (n) =>
    `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

  // ------------------------------------------------------------ utils
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const escHtml = esc;
  // 題幹／參考答案／詳解用：照常跳脫，但連續以 | 開頭的行當成 Markdown 表格（第二行是 |---| 就當表頭）
  // 行內 Markdown：**粗體**、*斜體*、_斜體_（先跳脫再轉換，安全）
  const inlineMd = (h) =>
    h
      // 只放行成對的 <sub>…</sub>、<sup>…</sup>（下標／上標，如 T<sub>H</sub>1）
      .replace(/&lt;(su[bp])&gt;([^&<\n]{1,20}?)&lt;\/\1&gt;/g, "<$1>$2</$1>")
      // ***斜體* 其餘粗體**（學名開頭的粗體句）
      .replace(/\*\*\*(?![\s*])([^*\n]+?)\*(?!\*)([^*\n]*?)(?<!\s)\*\*(?!\*)/g, "<strong><em>$1</em>$2</strong>")
      .replace(/\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*/g, "<strong>$1</strong>")
      .replace(
        /(^|[^*\w])\*(?![\s*])([^*\n]+?)(?<!\s)\*(?![*\w])/g,
        "$1<em>$2</em>",
      )
      .replace(/(^|[^\w])_(?![\s_])([^_\n]+?)(?<!\s)_(?!\w)/g, "$1<em>$2</em>");
  // 題幹／詳解裡的數學式：一整行只有 $$…$$ = 置中公式；行內 $…$。先輸出含 TeX 的佔位元素，
  // 由 mathObserver 呼叫 renderMath 用 KaTeX 排版（沒載到就顯示原文）。$ 後面、結尾 $ 前面不能是空白（避免一般的錢字號）。
  const MATH_RE =
    /\$\$(?!\s)([^$\n]+?)(?<!\s)\$\$|\$(?![\s$])([^$\n]+?)(?<!\s)\$/g;
  const mathSpan = (tex, display) =>
    `<span class="math${display ? " math-d" : ""}" data-tex="${escHtml(tex)}">${escHtml(tex)}</span>`;
  const withMath = (t, fmt) => {
    let out = "",
      last = 0;
    for (const m of t.matchAll(MATH_RE)) {
      const tex = m[1] ?? m[2];
      const end = m.index + m[0].length;
      // 自成一行的 $$…$$ → 置中的區塊公式（前後的換行由區塊本身取代，pre-wrap 才不會多空行）
      const solo =
        m[1] != null &&
        /(^|\n)[ \t]*$/.test(t.slice(0, m.index)) &&
        /^[ \t]*(\n|$)/.test(t.slice(end));
      if (solo) {
        out += fmt(t.slice(last, m.index).replace(/\n[ \t]*$/, ""));
        out += `<div class="math math-block" data-tex="${escHtml(tex)}">${escHtml(tex)}</div>`;
        last = end + (t.slice(end).match(/^[ \t]*\n/)?.[0].length ?? 0);
      } else {
        out += fmt(t.slice(last, m.index)) + mathSpan(tex, m[1] != null);
        last = end;
      }
    }
    return out + fmt(t.slice(last));
  };
  // 選項只轉 _斜體_（學名）；不轉 * 與 **，避免程式碼選項（b*5、DRB1*0301）被誤判
  const optTxt = (t) =>
    withMath(String(t ?? ""), (x) =>
      escHtml(x).replace(/(^|[^\w])_(?![\s_])([^_\n]+?)(?<!\s)_(?!\w)/g, "$1<em>$2</em>"),
    );
  const rich = (s) => {
    const esc = (t) => withMath(t, (x) => inlineMd(escHtml(x)));
    const isRow = (l) => l.trim().startsWith("|");
    const isSep = (l) => /^\|?[\s:|-]+\|?$/.test(l.trim()) && l.includes("-");
    const cells = (l) =>
      l
        .trim()
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((c) => c.trim());
    const tr = (l, tag) =>
      `<tr>${cells(l)
        .map((c) => `<${tag}>${esc(c)}</${tag}>`)
        .join("")}</tr>`;
    const lines = String(s ?? "").split("\n");
    let out = "";
    for (let i = 0; i < lines.length; ) {
      if (!isRow(lines[i])) {
        const start = i;
        while (i < lines.length && !isRow(lines[i])) i++;
        out += esc(lines.slice(start, i).join("\n"));
        continue;
      }
      const rows = [];
      while (i < lines.length && isRow(lines[i])) rows.push(lines[i++]);
      const head = rows.length > 1 && isSep(rows[1]) ? rows[0] : null;
      const body = (head ? rows.slice(2) : rows).filter((l) => !isSep(l));
      out += `<div class="md-table"><table>${head ? `<thead>${tr(head, "th")}</thead>` : ""}<tbody>${body.map((l) => tr(l, "td")).join("")}</tbody></table></div>`;
    }
    return out;
  };
  let onStoreSet = () => {};
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v ? JSON.parse(v) : d;
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {
        /* private mode */
      }
      onStoreSet(k);
    },
  };
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const countBy = (arr, f) => {
    const m = new Map();
    for (const x of arr)
      for (const k of [].concat(f(x))) m.set(k, (m.get(k) || 0) + 1);
    return m;
  };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const pad2 = (n) => String(n).padStart(2, "0");
  const hash = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  };
  const qs = (o) =>
    new URLSearchParams(
      Object.entries(o).filter(
        ([, v]) => v !== undefined && v !== null && v !== "",
      ),
    ).toString();
  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2000);
  };
  // 內容檔：subjects/summary.json 的 v 記著每個檔案的版本，網址帶版本就能放心用瀏覽器快取，有新版本會立刻換網址。
  // 用一般快取（GitHub Pages 設 10 分鐘），就算忘了重建 summary.json，最多也只舊 10 分鐘。
  // 沒有版本的檔案每次都跟伺服器確認。
  const fetchText = async (u) => {
    const v = DB.summary?.v?.[u.replace(/^subjects\//, "")];
    const r = await fetch(v ? `${u}?v=${v}` : u, {
      cache: v ? "default" : "no-cache",
    });
    if (!r.ok) throw new Error(`${u}：${r.status}`);
    return r.text();
  };
  const fetchJSON = async (u) => JSON.parse(await fetchText(u));
  const cssVar = (n) =>
    getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const fmtTime = (ms) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
  };

  // ------------------------------------------------------------ theme
  const themeBtn = $("#themeBtn");
  const currentTheme = () =>
    document.documentElement.getAttribute("data-theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const paintThemeBtn = () => {
    themeBtn.innerHTML = ic(currentTheme() === "dark" ? "sun" : "moon");
  };
  paintThemeBtn();
  themeBtn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set("sh:theme", next);
    paintThemeBtn();
    window.dispatchEvent(new Event("themechange"));
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    paintThemeBtn();
    window.dispatchEvent(new Event("themechange"));
  });
  $("#kbdHint").textContent = IS_MAC ? "⌘ K" : "Ctrl K";
  if (CFG.githubRepo)
    $("#repoLink").href = `https://github.com/${CFG.githubRepo}`;

  // masthead shadow + reading progress
  const onScroll = () => {
    $("#masthead").classList.toggle("scrolled", scrollY > 4);
    const rp = $("#readProgress");
    if (document.body.dataset.reading === "1") {
      const h = document.documentElement.scrollHeight - innerHeight;
      rp.style.width = `${h > 0 ? Math.min(100, (scrollY / h) * 100) : 0}%`;
    } else rp.style.width = "0";
  };
  addEventListener("scroll", onScroll, { passive: true });

  // ------------------------------------------------------------ data
  const DB = { index: null, subjects: {}, summary: null, light: {} };
  // 本機預覽不用 summary.json：內容剛改、還沒 commit 時它是舊的
  const IS_DEV = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
  async function loadIndex() {
    if (!DB.index) {
      const [idx, terms, summary] = await Promise.all([
        fetchJSON("subjects/index.json"),
        fetchJSON("subjects/terms.json").catch(() => null),
        IS_DEV ? null : fetchJSON("subjects/summary.json").catch(() => null),
      ]);
      DB.summary = summary;
      DB.index = idx;
      DB.terms = terms || { current: "", terms: [] };
    }
    return DB.index;
  }
  // 科目屬於哪個學期：index.json 的 "term" ＞ subject.json 的 "semester"（私人科目）＞ 目前學期
  const termOf = (s) =>
    DB.index?.find((x) => x.id === s.meta.id)?.term ||
    s.meta.semester ||
    DB.terms?.current ||
    "";
  // 「已上課範圍」：已上課且不在已考完的組；本次範圍還沒上課時退回本次範圍全部章節
  function taughtIds(subj) {
    const live = subj.meta.chapters.filter((c) => !subj.chMap[c.id].done);
    const t = live.filter((c) => c.slides);
    return (t.length ? t : live).map((c) => c.id).join(",");
  }
  // 「期中／期末全部範圍」：依 subject.json 的 mock 清單（id 為 final 或標題含「期末」算期末，其餘算期中）。
  // 還沒有期末模擬考時，期末＝不在期中範圍的其他章節。
  // 這個 group 屬於哪張首頁卡：標題以「期末・<cat>」開頭的那張；其他還沒考的期末組歸第一張；已考完的不歸任何卡
  function cardOfGroup(meta, g) {
    const cards = meta.cards || [];
    const t = g.title || "";
    return (
      cards.find((c) => t.startsWith(`期末・${c.cat}`)) ||
      (!g.done && t.startsWith("期末") ? cards[0] : null) ||
      null
    );
  }
  function examScopes(subj) {
    const all = subj.meta.chapters.map((c) => c.id);
    const mid = new Set(),
      fin = new Set();
    for (const x of subj.meta.mocks || []) {
      const isFin = x.id === "final" || /期末/.test(x.title || "");
      for (const sec of x.sections || [])
        for (const f of sec.from || []) {
          const id = f.split(":")[0];
          if (subj.chMap[id]) (isFin ? fin : mid).add(id);
        }
    }
    if (!fin.size && mid.size) all.forEach((id) => !mid.has(id) && fin.add(id));
    const ord = (set) => all.filter((id) => set.has(id));
    // subject.json 有 cards（例：寄生蟲 紙筆／跑台、混合蟲卵）時，期末依卡片拆開；沒被卡片認領的期末章節歸第一張卡
    const cards = subj.meta.cards || [];
    let finScopes = [{ label: "期末全部範圍", chapters: ord(fin) }];
    if (cards.length > 1) {
      const own = new Map();
      for (const g of subj.meta.groups || [])
        g.chapters.forEach((id) => own.set(id, cardOfGroup(subj.meta, g)));
      finScopes = cards.map((c) => ({
        label: c.scopeLabel || `期末${c.cat.replace(/、/g, "／")}`,
        chapters: ord(fin).filter((id) => (own.get(id) || cards[0]) === c),
      }));
    }
    return [{ label: "期中全部範圍", chapters: ord(mid) }, ...finScopes].filter(
      (x) => x.chapters.length,
    );
  }
  // 同一科目同時有好幾個地方在載入（首頁清單＋目前頁面）時共用同一個 promise，
  // 不然後載完的會蓋掉先載完的物件，先前註冊在 figById 的蟲卡／跑台圖就放大不了
  const subjLoading = {};
  function loadSubject(sid) {
    if (DB.subjects[sid]) return Promise.resolve(DB.subjects[sid]);
    return (subjLoading[sid] ??= loadSubject0(sid).finally(() => {
      delete subjLoading[sid];
    }));
  }
  function pickMock(meta) {
    // 原始模擬考清單留一份，算「期中／期末全部範圍」用
    meta.mocks = [].concat(meta.mock || []);
    // "mock" 可以是一份或陣列（期中、期末⋯）：每份的 until（考試結束時間，或只寫日期＝當天結束）過了就自動換下一份
    if (meta.mock)
      meta.mock =
        []
          .concat(meta.mock)
          .find(
            (x) =>
              !x.until ||
              new Date(
                /T/.test(x.until) ? x.until : `${x.until}T23:59:59+08:00`,
              ) > new Date(),
          ) || null;
    return meta;
  }
  async function loadSubject0(sid) {
    const idx = await loadIndex();
    const ent =
      idx.find((x) => x.id === sid) ||
      (await Private.entries()).find((x) => x.id === sid);
    if (!ent) throw new Error(`找不到科目「${sid}」`);
    const get = (f) =>
      ent.private ? Private.json(`${sid}/${f}`) : fetchJSON(`${ent.path}/${f}`);
    const meta = await get("subject.json");
    pickMock(meta);
    // 掛在這一科底下的私人題庫：只有名單上的帳號會多出這些來源與題目，載不到就當作沒有
    const addonKey = Private.addonIds(sid).join();
    const [lists, addons] = await Promise.all([
      Promise.all(
        (meta.questionFiles || []).map((f) => get(f).catch(() => [])),
      ),
      Promise.all(
        Private.addonIds(sid).map((id) => Private.addon(id).catch(() => null)),
      ),
    ]);
    // 載入途中名單變了（剛登入、登出）：依新的名單重載
    if (addonKey !== Private.addonIds(sid).join()) return loadSubject0(sid);
    for (const a of addons.filter(Boolean)) {
      const src = meta.sources || DEFAULT_SOURCES;
      const at = src.findIndex((x) => x.kind === "new");
      meta.sources = [
        ...src.slice(0, at < 0 ? src.length : at),
        ...a.sources,
        ...(at < 0 ? [] : src.slice(at)),
      ];
      lists.push(...a.lists);
    }
    const questions = lists.flat();
    // 題組：「承上題…」「依上表…」「Continued.」「[Group X, continued]」接在同檔前一題後面；「（題組 a–b）」開頭相同、
    // 或題幹前 80 字以上完全相同（共用情境／表格）的連續題目同一組。
    // q.lead = 要看前題才能作答的題目所依據的那一題，畫面上會連同表格、附圖一起顯示在題幹上方（leadBox）。
    // q.grp = 組頭 id，groups[組頭] = 依原順序的整組題目。隨機出題時整組一起出、順序不變。
    const groups = {};
    const samePrefix = (a, b) => {
      let i = 0;
      while (i < a.length && a[i] === b[i]) i++;
      return i;
    };
    for (const list of lists) {
      let prev = null;
      for (const q of list) {
        const tag = /^（題組[^）]*）/.exec(q.stem || "")?.[0];
        const body = (q.stem || "").slice(tag ? tag.length : 0);
        // 「（題組 k／n）」：第 k 題接在「（題組 k-1／n）」後面
        const kn = (t) => /^（題組\s*(\d+)\s*[／/]\s*(\d+)）$/.exec(t || "");
        const [cur, pre] = [kn(tag), kn(prev?._tag)];
        const refs =
          /^(承上|[依由據]上[表圖題]|根據上[表圖題]|上[表圖])/.test(body) ||
          // 英文題組：「Continued.」開頭，或「[Group A, continued]」（前面可有配分）
          /^continued\b/i.test(body) ||
          /^(\([^)]*\)\s*)?\[[^\]]*,\s*continued\]/i.test(body) ||
          /\b(same [\w ]+ shown above|the problem above|the above recurrence|as above\))/i.test(
            body,
          );
        const join =
          prev &&
          (refs ||
            samePrefix(q.stem || "", prev.stem || "") >= 80 ||
            (tag && tag === prev._tag) ||
            (cur && pre && cur[2] === pre[2] && +cur[1] === +pre[1] + 1));
        if (join) {
          q.grp = prev.grp || prev.id;
          prev.grp = q.grp;
          (groups[q.grp] ||= [prev]).push(q);
          if (refs) q.lead = prev.lead || prev;
        }
        Object.defineProperty(q, "_tag", { value: tag, configurable: true });
        prev = q;
      }
    }
    const figs = ent.private
      ? []
      : await fetchJSON(`${ent.path}/figures.json`).catch(() => []);
    // groups 加上 "done": "26/10/30 midterm" → 該組章節標成已考完，不再算進「已上課範圍」
    const doneOf = Object.fromEntries(
      (meta.groups || []).flatMap((g) =>
        g.done ? g.chapters.map((id) => [id, g.done]) : [],
      ),
    );
    const chMap = Object.fromEntries(
      meta.chapters.map((c, i) => [
        c.id,
        { ...c, idx: i + 1, done: doneOf[c.id] || "" },
      ]),
    );
    const qById = Object.fromEntries(questions.map((q) => [q.id, q]));
    return (DB.subjects[sid] = {
      meta,
      path: ent.path,
      private: !!ent.private,
      questions,
      qById,
      groups,
      chMap,
      figs,
      figById: (() => {
        let n = 0;
        return Object.fromEntries(
          figs.map((f) => [f.id, { ...f, n: f.type === "slide" ? 0 : ++n }]),
        );
      })(),
      content: {},
    });
  }
  // 首頁、練習區、學習軌跡只需要科目設定與題數：公開科目用 summary.json 的摘要（light：沒有 questions），
  // 已經完整載入過、或摘要裡沒有的科目用完整版
  async function loadPublicLight() {
    const idx = await loadIndex();
    return (
      await Promise.all(
        idx.map((x) => {
          if (DB.subjects[x.id]) return DB.subjects[x.id];
          const e = DB.summary?.subs?.[x.id];
          if (!e) return loadSubject(x.id).catch(() => null);
          return (DB.light[x.id] ||= {
            meta: pickMock(e.meta),
            path: x.path,
            private: false,
            light: true,
            ids: e.ids,
          });
        }),
      )
    ).filter((s) => s && !s.meta.hidden);
  }
  const loadPrivate = async () =>
    (
      await Promise.all(
        (await Private.entries()).map((x) =>
          loadSubject(x.id).catch(() => null),
        ),
      )
    ).filter((s) => s && !s.meta.hidden);
  const loadLight = async () =>
    (await Promise.all([loadPublicLight(), loadPrivate()])).flat();
  async function loadContent(subj, cid) {
    if (subj.content[cid]) return subj.content[cid];
    let raw = "";
    try {
      raw = subj.private
        ? await Private.text(`${subj.meta.id}/content/${cid}.md`)
        : await fetchText(`${subj.path}/content/${cid}.md`);
    } catch {
      raw = "";
    }
    const parts = { summary: "", slides: "", exam: "" };
    let cur = "summary";
    for (const line of raw.split("\n")) {
      const m = line.match(/^===\s*(\w+)\s*===\s*$/);
      if (m) {
        cur = m[1];
        parts[cur] = parts[cur] || "";
        continue;
      }
      parts[cur] = (parts[cur] || "") + line + "\n";
    }
    return (subj.content[cid] = parts);
  }

  // progress
  const K = {
    prog: (s) => `sh:${s}:progress`,
    star: (s) => `sh:${s}:stars`,
    read: (s) => `sh:${s}:read`,
    last: (s) => `sh:${s}:lastChapter`,
    reset: (s) => `sh:${s}:resetT`,
  };
  const getProg = (sid) => store.get(K.prog(sid), {});
  // 依答錯率與間隔加權的隨機排序（Efraimidis–Spirakis）。權重 = 答錯率 × 間隔：
  // 答錯率 √((錯+1)/(對+1))：沒做過和錯一半都是 1，錯 3 次是 2，對 3 次是 1/2
  // 間隔 0.5 + 天數/7（最多 2）：剛做過是 0.5，一週前 1.5，十天以上 2；沒做過算 1.5
  // 答錯率越高、越久沒做的題目越常排在前面被抽到
  const staleness = (r) =>
    r?.t ? Math.min(2, 0.5 + (Date.now() - r.t) / 864e5 / 7) : 1.5;
  const weightedShuffle = (list, prog) =>
    list
      .map((q) => {
        const r = prog[q.id];
        const w =
          Math.sqrt(((r?.w || 0) + 1) / ((r?.c || 0) + 1)) * staleness(r);
        return [Math.random() ** (1 / w), q];
      })
      .sort((a, b) => b[0] - a[0])
      .map((x) => x[1]);
  // 把題目清單整理成「單位」：題組整組一起（缺的組員補回來），保留第一次出現的位置
  const toUnits = (subj, list) => {
    const seen = new Set(),
      out = [];
    for (const q of list) {
      const g = q.grp ? subj.groups[q.grp].filter((x) => !x.imageOnly) : [q];
      if (seen.has(g[0].id)) continue;
      seen.add(g[0].id);
      out.push(g);
    }
    return out;
  };
  // 取到 n 題為止（不拆題組；最後一組可能讓題數稍微超過 n）
  const takeUnits = (units, n) => {
    const out = [];
    for (const u of units) {
      if (n > 0 && out.length >= n) break;
      out.push(...u);
    }
    return out;
  };
  const record = (sid, qid, ok, { ms = null, mode = "mcq" } = {}) => {
    const now = Date.now();
    const p = getProg(sid);
    const r = p[qid] || { c: 0, w: 0 };
    ok ? r.c++ : r.w++;
    MoodWatch.answer(ok);
    r.last = ok ? "c" : "w";
    r.t = now;
    p[qid] = r;
    store.set(K.prog(sid), p);
    logAttempt([
      uuid(),
      sid,
      qid,
      ok ? 1 : 0,
      now,
      ms > 0 && ms < 30 * 60e3 ? Math.round(ms) : null,
      mode,
    ]);
  };

  // 逐筆作答紀錄（學習軌跡、記憶曲線用）。每筆：[id, sid, qid, ok, t, ms, mode]
  // 本機只留最近 LOG_MAX 筆；登入後完整紀錄存在 Supabase。
  const LOG = "sh:log";
  const PENDING = "sh:log:pending";
  const LOG_MAX = 20000;
  const uuid = () =>
    crypto.randomUUID?.() ||
    "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
      (
        c ^
        (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
      ).toString(16),
    );
  const getLog = () => store.get(LOG, []);
  const logAttempt = (e) => {
    const log = getLog();
    log.push(e);
    store.set(LOG, log.slice(-LOG_MAX));
    const pend = store.get(PENDING, []);
    pend.push(e);
    store.set(PENDING, pend.slice(-LOG_MAX));
    Cloud.flushSoon();
  };
  const getStars = (sid) => new Set(store.get(K.star(sid), []));
  const toggleStar = (sid, qid) => {
    const s = getStars(sid);
    s.has(qid) ? s.delete(qid) : s.add(qid);
    store.set(K.star(sid), [...s]);
    return s.has(qid);
  };
  const clearStars = (sid) => {
    const n = getStars(sid).size;
    if (!n) return false;
    if (
      !confirm(
        Cloud.user
          ? `確定要清除本科目全部 ${n} 題收藏嗎？已登入，其他裝置上的收藏也會一起清除。這個動作無法復原。`
          : `確定要清除本科目全部 ${n} 題收藏嗎？這個動作無法復原。`,
      )
    )
      return false;
    store.set(K.star(sid), []);
    toast("已清除全部收藏");
    return true;
  };
  const getRead = (sid) => new Set(store.get(K.read(sid), []));

  // ------------------------------------------------------------ cloud（Supabase 登入 / 同步）
  // 沒填 config.js 的 supabaseUrl / supabaseAnonKey 時整段不啟用，網站照常只用本機紀錄。
  const SUPABASE_JS =
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
  const GSI_JS = "https://accounts.google.com/gsi/client";
  const loadScript = (src) =>
    new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = res;
      s.onerror = () => rej(new Error(`載入失敗：${src}`));
      document.head.appendChild(s);
    });
  const ss = {
    get: (k) => {
      try {
        return sessionStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set: (k, v) => {
      try {
        v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v);
      } catch {
        /* */
      }
    },
  };
  // 內容是否相同（不管物件的 key 順序：Postgres jsonb 會重排 key）
  const sameJSON = (a, b) => {
    if (a === b) return true;
    if (!a || !b || typeof a !== "object" || typeof b !== "object")
      return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a),
      kb = Object.keys(b);
    return (
      ka.length === kb.length &&
      ka.every((k) => Object.hasOwn(b, k) && sameJSON(a[k], b[k]))
    );
  };
  // 合併本機與雲端狀態：每題取較新的紀錄；收藏 / 已讀取較晚修改的一方；清除紀錄（reset）之前的進度一律丟掉。
  function mergeState(L, R) {
    const M = { prog: {}, stars: {}, read: {}, reset: {}, T: {} };
    const T = (o, k) => o.T?.[k] || 0;
    for (const k of new Set([
      ...Object.keys(L.T || {}),
      ...Object.keys(R.T || {}),
    ]))
      M.T[k] = Math.max(T(L, k), T(R, k));
    const sids = new Set(
      ["prog", "stars", "read"].flatMap((f) => [
        ...Object.keys(L[f] || {}),
        ...Object.keys(R[f] || {}),
      ]),
    );
    for (const s of sids) {
      const rs = Math.max(L.reset?.[s] || 0, R.reset?.[s] || 0);
      if (rs) M.reset[s] = rs;
      const a = L.prog?.[s] || {},
        b = R.prog?.[s] || {},
        p = {};
      for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) {
        const x = a[q],
          y = b[q];
        const w = !y || (x && (x.t || 0) >= (y.t || 0)) ? x : y;
        if (w && (w.t || 0) >= rs) p[q] = w;
      }
      M.prog[s] = p;
      for (const kind of ["stars", "read"]) {
        const k = `${kind}:${s}`,
          la = L[kind]?.[s],
          ra = R[kind]?.[s];
        M[kind][s] = !ra
          ? la || []
          : !la
            ? ra
            : T(L, k) > T(R, k)
              ? la
              : T(R, k) > T(L, k)
                ? ra
                : [...new Set([...la, ...ra])];
      }
    }
    return M;
  }
  // ------------------------------------------------------------ 私人科目（限定帳號）
  // 內容不放公開 repo：檔案在 Supabase storage 的 private bucket「private-subjects/<科目 id>/…」，
  // 誰能看由 public.private_access（user_id, subject, title）決定；RLS 只讓使用者讀到自己的列與被授權的檔案。
  // 沒登入或沒權限時 entries() 是空的，這些科目在網站上完全不存在。
  // 名單的 parent 有填科目 id 時，那一列不是獨立科目，而是掛在該科底下的題庫（addon）：
  // subject.json 只要 sources 與 questionFiles，載入該科時併進去。
  const PRIV_BUCKET = "private-subjects";
  // 私人科目（台大碩班、丙組、USMLE）開關：false 時網站完全不載入；Supabase 檔案與權限不受影響
  const PRIVATE_ENABLED = true;
  const Private = {
    list: null, // 已載入的 [{ id, private, title }]
    _p: null,
    entries() {
      if (this._p) return this._p;
      return (this._p = (async () => {
        if (!PRIVATE_ENABLED) return (this.list = []);
        await Cloud.ready;
        if (Cloud.sb && !Cloud.user) this.setAddons([]);
        if (!Cloud.sb || !Cloud.user) return (this.list = []);
        const { data, error } = await Cloud.sb
          .from("private_access")
          .select("subject, title, parent");
        if (error) {
          console.warn("private_access", error);
          return (this.list = []);
        }
        this.setAddons((data || []).filter((r) => r.parent));
        return (this.list = (data || [])
          .filter((r) => !r.parent)
          .map((r) => ({
            id: r.subject,
            private: true,
            title: r.title || "",
          })));
      })());
    },
    // 這台裝置上次登入時查到的掛載清單 { 科目 id: [題庫 id] }。只是提示（沒有的人不用等登入），
    // 真正的權限由 storage 的 RLS 把關
    addonIds: (sid) =>
      (PRIVATE_ENABLED && store.get("sh:addons", {})[sid]) || [],
    setAddons(rows) {
      const old = store.get("sh:addons", {}),
        now = {};
      for (const r of rows) (now[r.parent] ||= []).push(r.subject);
      for (const ids of Object.values(now)) ids.sort();
      const diff = Object.keys({ ...old, ...now }).filter(
        (p) => (old[p] || []).join() !== (now[p] || []).join(),
      );
      if (!diff.length) return;
      store.set("sh:addons", now);
      for (const p of diff) delete DB.subjects[p];
      cmdIndex = cmdIndexP = cmdPart = null;
      cmdGen++;
      // 正在看那一科：重畫，題目才會出現／消失
      const sid = (/^#\/s\/([^/?]+)/.exec(location.hash) || [])[1];
      if (diff.includes(sid)) setTimeout(route, 0);
    },
    async addon(id) {
      await Cloud.ready;
      if (!Cloud.user) return null;
      const m = await this.json(`${id}/subject.json`);
      return {
        sources: m.sources || [],
        lists: await Promise.all(
          (m.questionFiles || []).map((f) => this.json(`${id}/${f}`)),
        ),
      };
    },
    async blob(path) {
      await Cloud.ready;
      if (!Cloud.sb) throw new Error("需要登入");
      const { data, error } = await Cloud.sb.storage
        .from(PRIV_BUCKET)
        .download(path);
      if (error) throw new Error(`${path}：${error.message || error}`);
      return data;
    },
    async text(path) {
      return (await this.blob(path)).text();
    },
    async json(path) {
      return JSON.parse(await this.text(path));
    },
    // 登入狀態改變：清掉私人科目快取，下一次 route 重新判斷權限
    reset() {
      for (const e of this.list || []) delete DB.subjects[e.id];
      this.setAddons([]);
      cmdIndex = cmdIndexP = cmdPart = null;
      cmdGen++;
      this.list = null;
      this._p = null;
    },
  };
  const Cloud = {
    on: !!(CFG.supabaseUrl && CFG.supabaseAnonKey),
    sb: null,
    user: null,
    ready: Promise.resolve(),
    busy: false,
    applying: false,
    status: "", // "" | "syncing" | "error"
    error: "",
    lastSync: store.get("sh:cloud:lastSync", null),
    _ft: 0,
    _st: 0,
    _dirty: 0, // 有還沒同步的狀態：第一次變動的時間
    emit(changed = false) {
      paintAcct();
      dispatchEvent(new CustomEvent("sh:cloud", { detail: { changed } }));
    },
    fail(e) {
      console.error(e);
      this.status = "error";
      this.error = e?.message || String(e);
      this.emit();
    },
    init() {
      if (!this.on) return;
      this.ready = (async () => {
        try {
          await loadScript(SUPABASE_JS);
          this.sb = window.supabase.createClient(
            CFG.supabaseUrl,
            CFG.supabaseAnonKey,
            {
              auth: {
                flowType: "pkce",
                detectSessionInUrl: true,
                persistSession: true,
                autoRefreshToken: true,
              },
            },
          );
          // getSession 會等 ?code= 換成登入狀態後才回來
          const { data } = await this.sb.auth.getSession();
          this.user = data.session?.user || null;
          const u = new URL(location.href);
          const err =
            u.searchParams.get("error_description") ||
            u.searchParams.get("error");
          if (u.searchParams.has("code") || err) {
            const back = ss.get("sh:auth:back") || "#/me";
            ss.set("sh:auth:back", null);
            history.replaceState(null, "", u.pathname + back);
            if (err) toast(`登入失敗：${err}`);
            else if (this.user) toast("登入成功");
            route();
          }
          this.sb.auth.onAuthStateChange((ev, session) => {
            const prev = this.user?.id;
            this.user = session?.user || null;
            if (this.user?.id !== prev) {
              Private.reset();
              // 首頁（學期分頁含私人科目）與私人科目頁要依新的登入狀態重畫
              const sid = (/^#\/s\/([^/?]+)/.exec(location.hash) || [])[1];
              const home = /^#?\/?(\?|$)/.test(location.hash);
              if (home || (sid && !DB.index?.some((x) => x.id === sid)))
                setTimeout(route, 0);
            }
            // 不能在這個 callback 裡直接 await supabase 呼叫，延到下一輪
            if (this.user && this.user.id !== prev)
              setTimeout(() => this.sync(), 0);
            this.emit();
          });
          this.emit();
          if (this.user) this.sync();
        } catch (e) {
          this.fail(e);
        }
      })();
    },
    async signIn(provider, email) {
      await this.ready;
      if (!this.sb) throw new Error(this.error || "登入元件尚未載入");
      const redirectTo = location.origin + location.pathname;
      ss.set("sh:auth:back", location.hash || "#/");
      if (provider === "email") {
        const { error } = await this.sb.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: redirectTo },
        });
        if (error) throw error;
        return;
      }
      const { error } = await this.sb.auth.signInWithOAuth({
        provider,
        options: { redirectTo },
      });
      if (error) throw error;
    },
    // Email + 密碼。Supabase 的錯誤訊息是英文，常見的翻成中文
    authErr(e) {
      const m = e?.message || String(e);
      const T = {
        "Invalid login credentials": "Email 或密碼錯誤",
        "User already registered": "這個 Email 已經註冊過，請直接登入",
        "Email not confirmed": "Email 還沒驗證，請先點確認信裡的連結",
      };
      return new Error(
        T[m] ||
          (/at least \d+ characters/.test(m) ? "密碼太短，至少要 6 個字元" : m),
      );
    },
    async signInPassword(email, password) {
      await this.ready;
      if (!this.sb) throw new Error(this.error || "登入元件尚未載入");
      const { error } = await this.sb.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw this.authErr(error);
    },
    // 回傳 true 表示已直接登入；false 表示要先點確認信
    async signUp(email, password) {
      await this.ready;
      if (!this.sb) throw new Error(this.error || "登入元件尚未載入");
      ss.set("sh:auth:back", location.hash || "#/");
      const { data, error } = await this.sb.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: location.origin + location.pathname },
      });
      if (error) throw this.authErr(error);
      // 已註冊過的 Email 在開啟驗證信時不會報錯，只會回傳沒有 identities 的 user
      if (data.user && !data.user.identities?.length)
        throw this.authErr({ message: "User already registered" });
      return !!data.session;
    },
    // 自訂名稱存在 user_metadata.display_name（full_name / name 會被 Google 登入蓋回去）
    async setName(name) {
      const { error } = await this.sb.auth.updateUser({
        data: { display_name: name || null },
      });
      if (error) throw error;
    },
    async setPassword(password) {
      const { error } = await this.sb.auth.updateUser({ password });
      if (error) throw this.authErr(error);
    },
    // 自訂頭像：裁成正方形縮到 256px，存到 Storage 的 avatars/<user id>/，網址記在 user_metadata.custom_avatar
    // （不用 avatar_url：Google 登入每次都會把它蓋回 Google 的頭像）
    async setAvatar(file) {
      if (!/^image\//.test(file.type)) throw new Error("請選擇圖片檔");
      if (file.size > 20e6) throw new Error("圖片太大（上限 20 MB）");
      let img;
      try {
        img = await createImageBitmap(file);
      } catch {
        throw new Error("讀不了這張圖片，請換成 JPG 或 PNG");
      }
      const S = 256,
        side = Math.min(img.width, img.height),
        cv = document.createElement("canvas");
      cv.width = cv.height = S;
      cv.getContext("2d").drawImage(
        img,
        (img.width - side) / 2,
        (img.height - side) / 2,
        side,
        side,
        0,
        0,
        S,
        S,
      );
      const blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.88));
      const path = `${this.user.id}/avatar.jpg`;
      const bucket = this.sb.storage.from("avatars");
      const up = await bucket.upload(path, blob, {
        upsert: true,
        contentType: "image/jpeg",
        cacheControl: "3600",
      });
      if (up.error)
        throw /bucket not found/i.test(up.error.message)
          ? new Error(
              "還沒建立頭像儲存空間：請在 Supabase SQL Editor 執行 supabase/schema.sql",
            )
          : up.error;
      const url = `${bucket.getPublicUrl(path).data.publicUrl}?v=${Date.now()}`;
      const { error } = await this.sb.auth.updateUser({
        data: { custom_avatar: url },
      });
      if (error) throw error;
    },
    async clearAvatar() {
      const { error } = await this.sb.auth.updateUser({
        data: { custom_avatar: null },
      });
      if (error) throw error;
      await this.sb.storage
        .from("avatars")
        .remove([`${this.user.id}/avatar.jpg`])
        .catch(() => {});
    },
    // Google Identity Services：在本站頁面拿到 Google 的 ID token，再交給 Supabase 換成登入狀態
    _gsi: null,
    gsi() {
      return (this._gsi ||= (async () => {
        await loadScript(GSI_JS);
        // Google 收雜湊後的 nonce，Supabase 收原始值再自己比對
        const raw = btoa(
          String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24))),
        );
        const buf = await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(raw),
        );
        const hashed = [...new Uint8Array(buf)]
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        window.google.accounts.id.initialize({
          client_id: CFG.googleClientId,
          nonce: hashed,
          use_fedcm_for_button: true,
          callback: async ({ credential }) => {
            try {
              await this.ready;
              const { error } = await this.sb.auth.signInWithIdToken({
                provider: "google",
                token: credential,
                nonce: raw,
              });
              if (error) throw error;
              toast("登入成功");
            } catch (e) {
              toast(`登入失敗：${e.message || e}`);
            }
          },
        });
      })().catch((e) => {
        this._gsi = null;
        throw e;
      }));
    },
    // Google 的按鈕是 iframe 改不了樣式：做成透明疊在本站按鈕上，看到的是本站按鈕、點到的是 Google 的
    async renderGoogle(el) {
      await this.gsi();
      if (!el.isConnected) return;
      const hit = $(".gsi-hit", el);
      window.google.accounts.id.renderButton(hit, {
        size: "large",
        shape: "pill",
        text: "signin_with",
        locale: "zh-TW",
        width: Math.min(400, Math.max(200, Math.ceil(el.offsetWidth))),
      });
    },
    async signOut() {
      await this.flush().catch(() => {});
      if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
      await this.sb.auth.signOut();
      this.user = null;
      this.emit();
    },
    flushSoon() {
      if (!this.user) return;
      clearTimeout(this._ft);
      this._ft = setTimeout(
        () => this.flush().catch((e) => this.fail(e)),
        2500,
      );
    },
    stateSoon() {
      if (!this.user) return;
      // 停手 20 秒才同步；一直作答時最久 60 秒同步一次；切走分頁時馬上同步（visibilitychange）
      this._dirty ||= Date.now();
      clearTimeout(this._st);
      this._st = setTimeout(
        () => this.stateNow(),
        Math.max(0, Math.min(20e3, this._dirty + 60e3 - Date.now())),
      );
    },
    stateNow() {
      clearTimeout(this._st);
      if (!this.user || !this._dirty) return;
      if (this.busy) {
        this._st = setTimeout(() => this.stateNow(), 4000);
        return;
      }
      this._dirty = 0;
      this.syncState().catch((e) => {
        this._dirty ||= Date.now();
        this.fail(e);
      });
    },
    // 上傳還沒送出的逐筆紀錄（id 由本機產生，重送不會重複）
    async flush() {
      if (!this.user) return;
      const pend = store.get(PENDING, []);
      for (let i = 0; i < pend.length; i += 500) {
        const chunk = pend.slice(i, i + 500);
        const { error } = await this.sb.from("attempts").upsert(
          chunk.map(([id, subject, qid, ok, t, ms, mode]) => ({
            id,
            subject,
            qid,
            ok: !!ok,
            ms,
            mode,
            answered_at: new Date(t).toISOString(),
          })),
          { onConflict: "id", ignoreDuplicates: true },
        );
        if (error) throw error;
        const done = new Set(chunk.map((e) => e[0]));
        store.set(
          PENDING,
          store.get(PENDING, []).filter((e) => !done.has(e[0])),
        );
      }
    },
    // 下載其他裝置的逐筆紀錄（依上傳時間往後接；第一次只抓最近 180 天）
    async pullAttempts() {
      const ck = `sh:cloud:cursor:${this.user.id}`;
      let cursor =
        store.get(ck, null) || new Date(Date.now() - 180 * 864e5).toISOString();
      const got = [];
      for (;;) {
        const { data, error } = await this.sb
          .from("attempts")
          .select("id,subject,qid,ok,ms,mode,answered_at,created_at")
          .gte("created_at", cursor)
          .order("created_at")
          .limit(1000);
        if (error) throw error;
        got.push(...data);
        if (data.length) cursor = data[data.length - 1].created_at;
        if (data.length < 1000) break;
      }
      const log = getLog();
      const have = new Set(log.map((e) => e[0]));
      let added = 0;
      for (const r of got)
        if (!have.has(r.id)) {
          have.add(r.id);
          log.push([
            r.id,
            r.subject,
            r.qid,
            r.ok ? 1 : 0,
            Date.parse(r.answered_at),
            r.ms,
            r.mode,
          ]);
          added++;
        }
      if (added) {
        log.sort((a, b) => a[4] - b[4]);
        store.set(LOG, log.slice(-LOG_MAX));
      }
      store.set(ck, cursor);
      return added > 0;
    },
    localState() {
      const o = {
        prog: {},
        stars: {},
        read: {},
        reset: {},
        T: store.get("sh:T", {}),
      };
      for (const { id: s } of [...(DB.index || []), ...(Private.list || [])]) {
        o.prog[s] = getProg(s);
        o.stars[s] = [...getStars(s)];
        o.read[s] = [...getRead(s)];
        const r = store.get(K.reset(s), 0);
        if (r) o.reset[s] = r;
      }
      return o;
    },
    async syncState() {
      if (!this.user) return false;
      await loadIndex();
      // 先有私人科目清單，localState 才會包含私人科目；否則合併時雲端舊紀錄會蓋掉本機還沒同步的進度
      await Private.entries();
      const { data, error } = await this.sb
        .from("user_state")
        .select("data")
        .maybeSingle();
      if (error) throw error;
      const L = this.localState();
      const M = mergeState(L, data?.data || {});
      const changed = JSON.stringify(L) !== JSON.stringify(M);
      this.applying = true;
      try {
        for (const s of Object.keys(M.prog)) {
          store.set(K.prog(s), M.prog[s]);
          store.set(K.star(s), M.stars[s]);
          store.set(K.read(s), M.read[s]);
          if (M.reset[s]) store.set(K.reset(s), M.reset[s]);
        }
        store.set("sh:T", M.T);
      } finally {
        this.applying = false;
      }
      // 雲端已經是同樣內容就不重寫
      if (data && sameJSON(M, data.data)) return changed;
      const { error: e2 } = await this.sb.from("user_state").upsert({
        user_id: this.user.id,
        data: M,
        updated_at: new Date().toISOString(),
      });
      if (e2) throw e2;
      return changed;
    },
    async sync() {
      if (!this.user || this.busy) return;
      this.busy = true;
      this.status = "syncing";
      this.emit();
      let changed = false;
      try {
        await this.flush();
        changed = (await this.pullAttempts()) || changed;
        changed = (await this.syncState()) || changed;
        this.lastSync = Date.now();
        store.set("sh:cloud:lastSync", this.lastSync);
        this.status = "";
        this.error = "";
      } catch (e) {
        console.error(e);
        this.status = "error";
        this.error = e?.message || String(e);
      } finally {
        this.busy = false;
        this.emit(changed);
      }
    },
  };
  onStoreSet = (k) => {
    if (Cloud.applying) return;
    const m = k.match(/^sh:([^:]+):(progress|stars|read|resetT)$/);
    if (!m) return;
    if (m[2] === "stars" || m[2] === "read") {
      const T = store.get("sh:T", {});
      T[`${m[2]}:${m[1]}`] = Date.now();
      store.set("sh:T", T);
    }
    Cloud.stateSoon();
  };
  document.addEventListener("visibilitychange", () => {
    if (!Cloud.user) return;
    if (document.hidden) {
      Cloud.flush().catch(() => {});
      Cloud.stateNow();
    } else if (Date.now() - (Cloud.lastSync || 0) > 60e3) Cloud.sync();
  });
  const userName = (u) =>
    u?.user_metadata?.display_name ||
    u?.user_metadata?.full_name ||
    u?.user_metadata?.name ||
    u?.email ||
    "";
  const userAvatar = (u) =>
    u?.user_metadata?.custom_avatar || u?.user_metadata?.avatar_url || "";
  function paintAcct() {
    const b = $("#acctBtn");
    if (!b) return;
    const u = Cloud.user;
    b.classList.toggle("signed", !!u);
    b.classList.toggle("err", Cloud.status === "error");
    b.setAttribute(
      "aria-label",
      u ? `學習軌跡（已登入：${userName(u)}）` : "學習軌跡與登入",
    );
    const av = userAvatar(u);
    b.innerHTML = av
      ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">`
      : ic("user");
  }

  // 題目來源：每個科目可在 subject.json 的 "sources" 自訂；沒寫就用下面的預設。
  // kind：exam（考古）、class（課堂題）、new（模擬新題）
  const DEFAULT_SOURCES = [
    { key: "k113", label: "113 考古", kind: "exam", pill: "violet" },
    { key: "k111", label: "111 期中考古", kind: "exam", pill: "line" },
    { key: "class", label: "2026 課堂題", kind: "class", pill: "warn" },
    { key: "new", label: "模擬新題", kind: "new", pill: "good" },
  ];
  const SERIES = ["var(--series-1)", "var(--series-2)", "var(--ink-3)"];
  const sourcesOf = (subj) =>
    (subj?.meta?.sources || DEFAULT_SOURCES).map((s, i, all) => ({
      ...s,
      match: (q) => q.source === s.label,
      color:
        SERIES[all.filter((x) => x.kind === "exam").indexOf(s)] ||
        "var(--ink-3)",
    }));
  const srcKeys = (subj, kind) =>
    sourcesOf(subj)
      .filter((s) => s.kind === kind)
      .map((s) => s.key)
      .join(",");
  const srcColor = (subj, label) =>
    sourcesOf(subj).find((s) => s.label === label)?.color || "var(--ink-3)";
  // 是不是考古題：先查 subject.json sources 的 kind，查不到才退回看名稱有沒有「考古」
  const KIND_CACHE = new Map();
  const kindOf = (label) => {
    if (!KIND_CACHE.has(label))
      KIND_CACHE.set(
        label,
        Object.values(DB.subjects)
          .flatMap((x) => sourcesOf(x))
          .concat(DEFAULT_SOURCES)
          .find((s) => s.label === label)?.kind || null,
      );
    return KIND_CACHE.get(label);
  };
  const isExam = (q) =>
    kindOf(q.source) ? kindOf(q.source) === "exam" : /考古/.test(q.source);
  const pillFor = (src) =>
    Object.values(DB.subjects)
      .flatMap((x) => sourcesOf(x))
      .concat(DEFAULT_SOURCES)
      .find((s) => s.label === src)?.pill || "line";

  // light 科目（summary.json 摘要）：只有各章題目 id
  function idStats(subj, ids) {
    const prog = getProg(subj.meta.id);
    let done = 0,
      right = 0;
    for (const id of ids) {
      const r = prog[id];
      if (!r) continue;
      done++;
      if (r.last === "c") right++;
    }
    return { total: ids.length, done, right, wrong: done - right };
  }
  function chapterStats(subj, cid) {
    if (subj.light) {
      const st = idStats(subj, subj.ids[cid] || []);
      return { ...st, mastery: pct(st.right, st.total) };
    }
    const list = subj.questions.filter(
      (q) => q.chapter === cid && !q.imageOnly,
    );
    const prog = getProg(subj.meta.id);
    let done = 0,
      right = 0,
      wrong = 0;
    for (const q of list) {
      const r = prog[q.id];
      if (r) {
        done++;
        r.last === "c" ? right++ : wrong++;
      }
    }
    const exam = subj.questions.filter(
      (q) => q.chapter === cid && isExam(q),
    ).length;
    return {
      total: list.length,
      done,
      right,
      wrong,
      exam,
      mastery: pct(right, list.length),
    };
  }
  function subjectStats(subj) {
    if (subj.light) {
      const st = idStats(subj, Object.values(subj.ids).flat());
      return { ...st, acc: pct(st.right, st.done) };
    }
    const list = subj.questions.filter((q) => !q.imageOnly);
    const prog = getProg(subj.meta.id);
    let done = 0,
      right = 0,
      wrong = 0;
    for (const q of list) {
      const r = prog[q.id];
      if (r) {
        done++;
        r.last === "c" ? right++ : wrong++;
      }
    }
    return { total: list.length, done, right, wrong, acc: pct(right, done) };
  }

  // ------------------------------------------------------------ chrome
  function setChrome(sid, active) {
    const nav = $("#mainnav");
    const last = sid || store.get("sh:lastSubject", null) || DB.index?.[0]?.id;
    const cur = (k) => (active === k ? ' aria-current="page"' : "");
    if (sid) {
      if (!DB.subjects[sid]?.private) store.set("sh:lastSubject", sid);
      const s = DB.subjects[sid];
      nav.innerHTML = `<a href="#/">所有科目</a><a href="#/s/${sid}"${cur("subject")}>${esc(s?.meta.short || "總覽")}總覽</a><a href="#/s/${sid}/practice"${cur("practice")}>練習區</a><a href="#/s/${sid}/sheet"${cur("sheet")}>速記・圖解</a><a href="#/report?sid=${sid}"${cur("report")}>回報 / 回饋</a>`;
    } else {
      nav.innerHTML = `<a href="#/"${cur("home")}>所有科目</a><a href="#/practice"${cur("practice")}>練習區</a><a href="#/me"${cur("me")}>學習軌跡</a><a href="#/report"${cur("report")}>回報 / 回饋</a>`;
    }
    const tb = $("#tabbar");
    const T = (href, icon, label, k) =>
      `<a href="${href}"${cur(k)}>${ic(icon)}<span>${label}</span></a>`;
    tb.innerHTML = last
      ? T(
          sid ? `#/s/${sid}` : "#/",
          "home",
          sid ? "總覽" : "首頁",
          sid ? "subject" : "home",
        ) +
        T(
          sid ? `#/s/${sid}/practice` : "#/practice",
          "pen",
          "練習",
          "practice",
        ) +
        T(`#/s/${last}/analysis`, "chart", "分析", "analysis") +
        T(`#/s/${last}/sheet`, "grid", "速記", "sheet") +
        `<a href="#" data-open-search>${ic("search")}<span>搜尋</span></a>`
      : "";
    const s = tb.querySelector("[data-open-search]");
    if (s)
      s.addEventListener("click", (e) => {
        e.preventDefault();
        openPalette();
      });
    document.body.dataset.reading = active === "reading" ? "1" : "0";
    onScroll();
  }

  // ------------------------------------------------------------ router
  let cleanup = [];
  const onLeave = (fn) => cleanup.push(fn);
  // 作答 / 翻卡時手機底部選單不要擋題目：往下捲收起，往上捲或捲到底再出現
  function autoHideTabbar() {
    let y0 = scrollY;
    const f = () => {
      const y = scrollY,
        atEnd = y + innerHeight >= document.documentElement.scrollHeight - 8;
      if (Math.abs(y - y0) < 6 && !atEnd) return;
      document.body.classList.toggle("tb-hide", y > y0 && y > 40 && !atEnd);
      y0 = y;
    };
    addEventListener("scroll", f, { passive: true });
    onLeave(() => {
      removeEventListener("scroll", f);
      document.body.classList.remove("tb-hide");
    });
  }
  function parseHash() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [path, q] = h.split("?");
    return {
      seg: path.split("/").filter(Boolean).map(decodeURIComponent),
      q: Object.fromEntries(new URLSearchParams(q || "")),
    };
  }
  // softNav：同一頁切換篩選（類別、作答方式、題型、圖檔來源…）時不播進場動畫、不捲回頂端
  let softNav = false;
  function render(html, mount) {
    $app.innerHTML = softNav
      ? `<div>${html}</div>`
      : `<div class="enter">${html}</div>`;
    enhanceProse($app);
    mount?.();
  }
  function runCleanup() {
    cleanup.forEach((f) => {
      try {
        f();
      } catch {
        /* */
      }
    });
    cleanup = [];
  }
  async function route() {
    runCleanup();
    hideTip();
    closeFigZoom(true);
    const { seg, q } = parseHash();
    const keepScroll = q.keep === "1";
    const soft = softNav,
      y0 = scrollY;
    if (!keepScroll && !soft) scrollTo({ top: 0 });
    try {
      await loadIndex();
      if (!seg.length) return await pageHome(q);
      if (seg[0] === "report") return await pageReport(q);
      if (seg[0] === "me") return await pageMe();
      if (seg[0] === "board") return await pageBoard();
      if (seg[0] === "practice") return await pagePracticePick();
      if (seg[0] === "play" && !seg[1]) return await pageGames();
      if (seg[0] === "play" && GAMES.some((g) => g.id === seg[1]))
        return await pageGame(seg[1]);
      if (seg[0] === "s" && seg[1]) {
        const sid = seg[1];
        if (seg.length === 2) return await pageSubject(sid, null, q.part);
        if (seg[2] === "c" && seg[3])
          return await pageChapter(sid, seg[3], seg[4] || "summary", q);
        if (seg[2] === "sheet")
          return await pageSheet(
            sid,
            seg[3] || "",
            seg[4] ? { ...q, item: seg[4] } : q,
          );
        if (seg[2] === "practice") return await pagePractice(sid, q);
        if (seg[2] === "mock") return await pageMock(sid, q);
        if (seg[2] === "cbt") return await pageCBT(sid, q);
        if (seg[2] === "analysis") return await pageAnalysis(sid);
        if (seg[2] === "q" && seg[3]) {
          const subj = await loadSubject(sid);
          setChrome(sid, "practice");
          const one = subj.qById[seg[3]];
          return runSession(subj, one ? [one] : [], { single: 1 });
        }
      }
      setChrome(null, "");
      render(
        emptyState(
          "找不到這一頁",
          "網址可能打錯了，或這個頁面已經移動。",
          `<a class="btn primary" href="#/">${ic("home")}回首頁</a><a class="egg-dice" href="#/play" aria-label="迷路了？來玩小遊戲" title="迷路了？">🎲</a>`,
        ),
      );
    } catch (e) {
      console.error(e);
      setChrome(null, "");
      render(
        emptyState(
          "載入失敗",
          `錯誤訊息：<span class="mono">${esc(e.message)}</span><br>剛更新網站時，瀏覽器可能還留著舊版檔案，請按「重新載入」或 <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>。如果是直接雙擊 index.html 開啟，請改用 GitHub Pages 網址或執行 python3 -m http.server。`,
          `<button class="btn primary" type="button" onclick="location.reload()">重新載入</button> <a class="btn" href="#/">回首頁</a>`,
        ),
      );
    } finally {
      if (soft) {
        softNav = false;
        scrollTo({ top: y0 });
      }
    }
  }
  addEventListener("hashchange", route);
  // 篩選按鈕（.chip、.seg 切換）若只改同一頁的參數：就地重畫，網址用 replaceState 換掉，
  // 不新增瀏覽紀錄（上一頁會直接回到前一個頁面，不會一個個退回剛才按過的篩選）
  document.addEventListener("click", (e) => {
    if (
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const a = e.target.closest?.("a.chip[href^='#'], .seg a[href^='#']");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href.split("?")[0] !== (location.hash || "#/").split("?")[0]) return;
    if (/[?&]play=/.test(href)) return;
    e.preventDefault();
    history.replaceState(history.state, "", href);
    softNav = true;
    route();
  });
  const emptyState = (title, text, actions = "") =>
    `<div class="wrap"><div class="card empty" style="margin-top:48px"><div class="eyebrow">Study Hub</div><h1 class="display">${title}</h1><p>${text}</p>${actions}</div></div>`;

  // ------------------------------------------------------------ markdown enhancement
  const slug = (s, i) =>
    `h-${i}-${s.replace(/[^\w\u4e00-\u9fff]+/g, "-").slice(0, 40)}`;
  // CommonMark 的 flanking 規則遇到中文全形標點會失效，例如「在**細胞質（ER）**做」
  // 的 ** 不會變粗體。改成直接左右配對 * / **，配不到再交給 marked 預設處理。
  const STRONG_RE = /^\*\*(?!\s)([\s\S]+?)(?<![\s\\])\*\*(?!\*)/;
  const EM_RE = /^\*(?![\s*])([^*\n]+?)(?<![\s\\])\*(?!\*)/;
  let mdReady = false;
  function setupMarked() {
    if (mdReady || !window.marked) return;
    mdReady = true;
    // 數學式：$$…$$ 獨立成段 = 置中公式（區塊內每一行一條公式，上下排列）；行內 $…$（表格裡也可以用 $$…$$ 得到 display 樣式）。
    // 先輸出含 TeX 原文的佔位元素，enhanceProse 再載入 KaTeX 排版（沒載到就顯示原文）。
    // 表格裡的 TeX 不能有 |（會被當成欄位分隔），改用 \mid 或 \lvert。
    const mathEl = (tag, cls, tex) =>
      `<${tag} class="${cls}" data-tex="${esc(tex)}">${esc(tex)}</${tag}>`;
    window.marked.use({
      extensions: [
        {
          name: "mathBlock",
          level: "block",
          start: (src) => src.match(/^\$\$/m)?.index,
          tokenizer(src) {
            const m =
              /^\$\$[ \t]*\n?([\s\S]+?)\n?[ \t]*\$\$[ \t]*(?:\n+|$)/.exec(src);
            if (m) return { type: "mathBlock", raw: m[0], text: m[1].trim() };
          },
          renderer: (t) => mathEl("div", "math math-block", t.text) + "\n",
        },
        {
          name: "mathInline",
          level: "inline",
          start: (src) => src.indexOf("$"),
          tokenizer(src) {
            const m = /^(\$\$?)(?!\s)([^$\n]+?)(?<!\s)\1(?!\$)/.exec(src);
            if (m)
              return {
                type: "mathInline",
                raw: m[0],
                text: m[2],
                display: m[1].length === 2,
              };
          },
          renderer: (t) =>
            mathEl("span", `math${t.display ? " math-d" : ""}`, t.text),
        },
      ],
      tokenizer: {
        emStrong(src) {
          for (const [type, re] of [
            ["strong", STRONG_RE],
            ["em", EM_RE],
          ]) {
            const m = re.exec(src);
            if (m)
              return {
                type,
                raw: m[0],
                text: m[1],
                tokens: this.lexer.inlineTokens(m[1]),
              };
          }
          return false;
        },
        // 筆記裡的 ~ 是「約」（~100%），只有 ~~ 才算刪除線
        del(src) {
          const m = /^~~(?!\s)([\s\S]+?)(?<!\s)~~(?!~)/.exec(src);
          if (m)
            return {
              type: "del",
              raw: m[0],
              text: m[1],
              tokens: this.lexer.inlineTokens(m[1]),
            };
        },
      },
    });
  }
  function mdToHTML(text) {
    setupMarked();
    return window.marked
      ? window.marked.parse(text || "")
      : `<pre>${esc(text)}</pre>`;
  }
  // KaTeX 只在頁面上真的有數學式時才載入（JS 270 KB＋字型）
  let katexP = null;
  const loadKatex = () =>
    (katexP ??= new Promise((ok, bad) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "assets/katex/katex.min.css?v=0.16.11";
      document.head.appendChild(css);
      const s = document.createElement("script");
      s.src = "assets/katex/katex.min.js?v=0.16.11";
      s.onload = () => ok(window.katex);
      s.onerror = () => {
        katexP = null;
        bad(new Error("katex"));
      };
      document.head.appendChild(s);
    }));
  // 置中公式太寬時整個縮小到剛好放得下（最小 55%），手機上不用左右滑
  function fitMath(el) {
    const k = el.querySelector(".katex");
    if (!k) return;
    k.style.fontSize = "";
    const cs = getComputedStyle(el);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const avail = el.clientWidth - pad;
    if (avail <= 0) return;
    // 縮放不完全等比（有固定間距），量了再縮，最多幾次
    let size =
      parseFloat(getComputedStyle(k).fontSize) /
      parseFloat(getComputedStyle(k.parentElement).fontSize);
    for (let i = 0; i < 4; i++) {
      const need = el.scrollWidth - pad;
      if (need <= avail + 1 || size <= 0.55) break;
      size = Math.max(0.55, size * (avail / need) * 0.98);
      k.style.fontSize = `${size.toFixed(3)}em`;
    }
  }
  let fitTimer = 0;
  addEventListener("resize", () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(
      () => $$(".math-block[data-done]").forEach(fitMath),
      150,
    );
  });
  function renderMath(root) {
    const els = $$(".math[data-tex]:not([data-done])", root);
    if (!els.length) return;
    loadKatex()
      .then((katex) => {
        els.forEach((el) => {
          const block = el.tagName === "DIV";
          let tex = el.dataset.tex;
          // $$ 區塊裡每一行是一條公式，上下排列（不要寫在同一行用 \qquad 隔開，手機會太寬）
          const lines = block ? tex.split(/\n+/).filter((x) => x.trim()) : [];
          if (lines.length > 1)
            tex = `\\begin{gathered}${lines.join("\\\\[10pt]")}\\end{gathered}`;
          try {
            katex.render(tex, el, {
              displayMode: block || el.classList.contains("math-d"),
              throwOnError: false,
              output: "html",
            });
            el.dataset.done = "1";
            if (block) fitMath(el);
          } catch {
            /* 留著原文 */
          }
        });
        // KaTeX 字型載完後寬度會變，再量一次
        document.fonts?.ready.then(() =>
          els.forEach((el) => el.tagName === "DIV" && fitMath(el)),
        );
      })
      .catch(() => {});
  }
  // 題目卡、詳解、彈出視窗等不經 enhanceProse 的地方：有新的數學式佔位元素出現就排版
  let mathRaf = 0;
  new MutationObserver(() => {
    if (mathRaf) return;
    mathRaf = requestAnimationFrame(() => {
      mathRaf = 0;
      if (document.querySelector(".math[data-tex]:not([data-done])"))
        renderMath(document.body);
    });
  }).observe(document.body, { childList: true, subtree: true });
  function enhanceProse(root) {
    renderMath(root);
    $$(".prose", root).forEach((p) => {
      $$("table", p).forEach((t) => {
        if (!t.parentElement.classList.contains("table-scroll")) {
          const w = document.createElement("div");
          w.className = "table-scroll";
          t.replaceWith(w);
          w.appendChild(t);
        }
        // 短儲存格（例：「✅ 直接接觸」、細菌名）不換行，避免字被拆到兩行
        $$("td", t).forEach((td) => {
          const n = td.textContent.trim().length;
          if (n <= (td.cellIndex === 0 ? 16 : 12)) td.classList.add("nw");
        });
        // 不換行反而撐出橫向捲軸的話，就放回去讓它換行
        requestAnimationFrame(() => {
          const w = t.parentElement;
          if (w.clientWidth && w.scrollWidth > w.clientWidth + 1)
            $$("td.nw", t).forEach((td) => td.classList.remove("nw"));
        });
      });
      $$("h2, h3", p).forEach((h, i) => {
        h.id = slug(h.textContent, i);
      });
    });
  }

  // ------------------------------------------------------------ tooltip (charts)
  const tip = $("#tip");
  function showTip(html, x, y) {
    tip.innerHTML = html;
    tip.classList.add("show");
    const r = tip.getBoundingClientRect();
    let left = x + 14,
      top = y + 14;
    if (left + r.width > innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > innerHeight - 8) top = y - r.height - 14;
    left = Math.max(8, Math.min(left, innerWidth - r.width - 8));
    top = Math.max(8, top);
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }
  function hideTip() {
    tip.classList.remove("show");
  }
  function bindTips(root) {
    $$("[data-tip]", root).forEach((el) => {
      const h = () => el.getAttribute("data-tip");
      el.addEventListener("pointermove", (e) =>
        showTip(h(), e.clientX, e.clientY),
      );
      el.addEventListener("pointerleave", hideTip);
      el.addEventListener("focus", () => {
        const r = el.getBoundingClientRect();
        showTip(h(), r.left + r.width / 2, r.bottom);
      });
      el.addEventListener("blur", hideTip);
    });
  }

  addEventListener("scroll", hideTip, { passive: true });

  // ------------------------------------------------------------ figures
  // 觀念圖是手繪 SVG（subjects/<sid>/figures/<id>.svg），以 inline 方式插入，
  // 顏色全部走 CSS 變數，所以會跟著深淺色模式切換。
  // Markdown 內用 <div data-fig="id"></div> 插圖；清單與說明在 figures.json。
  const svgCache = new Map();
  function fetchSVG(subj, id) {
    const k = `${subj.path}/figures/${id}.svg`;
    if (!svgCache.has(k))
      svgCache.set(
        k,
        fetchText(k).catch((e) => {
          svgCache.delete(k);
          throw e;
        }),
      );
    return svgCache.get(k);
  }
  const figHint = () =>
    `<span class="hint"><i></i>虛線底線的名詞可以${IS_TOUCH ? "點一下" : "滑過"}看說明</span>`;
  const isSlide = (f) => f?.type === "slide";
  // url：不是上課 slides、而是外部來源（例如 YouTube 影片截圖）的圖，說明列附來源連結
  const figLabel = (f) =>
    isSlide(f)
      ? f.nosrc
        ? "Photo"
        : f.url
          ? esc(f.deck || "Source")
          : `Slides · p.${f.page}`
      : `Fig. ${pad2(f.n)}`;
  // 圖檔路徑：科目資料夾內的相對路徑，或完整網址（同學上傳的照片在 Supabase）
  const imgSrc = (subj, src) =>
    esc(/^https?:/.test(src) ? src : `${subj.path}/${src}`);
  const slideImg = (subj, f, cls = "") =>
    `<img class="${cls}" src="${imgSrc(subj, f.src)}" width="${f.w || 1400}" height="${f.h || 788}" loading="lazy" decoding="async" alt="${esc(f.url ? `${f.title}（圖片來源：${f.deck || f.url}）` : `上課投影片：${f.title}（${f.deck} 第 ${f.page} 頁）`)}">`;
  const slideCaption = (f) =>
    f.nosrc
      ? esc(f.caption || "")
      : f.url
        ? `${f.caption ? `${f.caption} ` : ""}<span class="src">圖片來源：<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.deck || f.url)}</a></span>`
        : `${f.caption ? `${f.caption} ` : ""}<span class="src">出自上課 slides <span class="mono">${esc(f.deck)}</span> page ${esc(f.page)}</span>`;
  function figureHTML(subj, id) {
    const f = subj.figById?.[id];
    if (!f) return "";
    const slide = isSlide(f);
    return `<figure class="fig${slide ? " fig-slide" : ""}" data-fig-id="${esc(id)}" data-sid="${esc(subj.meta.id)}">
      <div class="fig-head"><span class="eyebrow">${figLabel(f)}</span><b>${esc(f.title)}</b><button class="btn sm ghost" type="button" data-zoom="${esc(id)}" aria-label="放大「${esc(f.title)}」">${ic("expand")}<span class="hide-s">放大</span></button></div>
      ${slide ? `<div class="fig-body">${slideImg(subj, f)}</div>` : `<div class="fig-body loading" data-src="${esc(id)}"></div>`}
      <figcaption>${slide ? slideCaption(f) : `${f.caption || ""} ${figHint()}`}</figcaption></figure>`;
  }
  async function hydrateFigs(root, subj) {
    $$("[data-fig]", root).forEach((el) => {
      const h = figureHTML(subj, el.getAttribute("data-fig"));
      if (h) el.outerHTML = h;
      else el.remove();
    });
    await Promise.all(
      $$(".fig-body[data-src]", root).map(async (b) => {
        const id = b.dataset.src;
        b.removeAttribute("data-src");
        try {
          b.innerHTML = await fetchSVG(subj, id);
          // 圖庫縮圖整張是一顆按鈕：裡面不能再有可聚焦元素
          if (b.closest(".thumb"))
            $("svg", b)?.setAttribute("aria-hidden", "true");
          else prepSVG(b);
        } catch {
          b.innerHTML =
            '<p class="small muted" style="padding:24px;margin:0">這張圖載入失敗，請重新整理頁面。</p>';
        }
        b.classList.remove("loading");
      }),
    );
  }
  function prepSVG(root) {
    const svg = $("svg", root);
    if (!svg) return;
    const hots = $$(".hot", svg);
    // 虛線底線（SVG 文字不支援 dashed text-decoration，所以自己畫）。
    // 先把所有文字框一次量完、再一起寫入：getBBox 會強制同步 layout，
    // 原本「量一個、插一條」交錯進行，N 個 hotspot 就重排 N 次。
    const boxes = hots.map((g) => {
      const t = $("text:not(.nou)", g);
      if (!t || $(".uline", g)) return null;
      try {
        return t.getBBox();
      } catch {
        return null; /* not rendered yet */
      }
    });
    if (hots.length) svg.setAttribute("role", "group");
    hots.forEach((g, i) => {
      const note = g.getAttribute("data-tip") || "";
      const label = (
        g.getAttribute("data-label") ||
        $("text", g)?.textContent ||
        ""
      ).trim();
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      const bb = boxes[i];
      if (bb) {
        const ln = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );
        ln.setAttribute("class", "uline");
        ln.setAttribute("d", `M${bb.x} ${bb.y + bb.height - 1}h${bb.width}`);
        g.appendChild(ln);
      }
      g.setAttribute("aria-label", `${label}：${note.replace(/<[^>]+>/g, "")}`);
      g.setAttribute(
        "data-tip",
        `${label ? `<b>${esc(label)}</b><br>` : ""}${note}`,
      );
      g.addEventListener("click", (e) => {
        e.stopPropagation();
        const r = g.getBoundingClientRect();
        showTip(g.getAttribute("data-tip"), r.left + r.width / 2, r.bottom);
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          g.dispatchEvent(new Event("focus"));
        }
      });
    });
    bindTips(svg);
  }
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest?.(".hot")) hideTip();
  });

  // zoom view
  let zoom = null;
  function closeFigZoom(silent) {
    if (!zoom) return;
    zoomSeq++;
    document.querySelectorAll(".figzoom[data-fz]").forEach((x) => x.remove());
    removeEventListener("keydown", zoom.onKey);
    document.documentElement.style.overflow = "";
    const back = zoom.back;
    zoom = null;
    hideTip();
    if (!silent) back?.focus?.();
  }
  // list：同一個區塊裡可以左右切換的圖（蟲卡、投影片列、大表同一列⋯）；只有一張就不顯示切換
  // 放大檢視：點到圖以外的空白（背景、外框、標題列與說明列的空處）就關閉；正在選取文字時不關
  const zoomBlank = (e, root) =>
    !String(getSelection?.() || "") &&
    (e.target === root ||
      e.target.matches(
        ".figzoom-stage, .fig-body, .ovb-zoom-stage, .figzoom-bar, .figzoom-cap, .spacer",
      ));
  // swap：左右切換時不關掉重開（會閃）——新的先藏著載圖，載好才換掉舊的，也不播淡入
  let zoomSeq = 0,
    goKey = "";
  async function openFigZoom(subj, id, back, list = [], swap = false) {
    const f = subj.figById?.[id];
    if (!f) return;
    const seq = ++zoomSeq;
    if (swap && zoom) removeEventListener("keydown", zoom.onKey);
    else closeFigZoom(true);
    list = list.filter((x) => subj.figById?.[x]);
    const at = list.indexOf(id),
      multi = list.length > 1 && at >= 0;
    const go = (d) => {
      if (!multi) return;
      const j = (at + d + list.length) % list.length;
      goKey = String(d);
      openFigZoom(subj, list[j], back, list, true);
    };
    const el = document.createElement("div");
    el.className = "figzoom";
    el.dataset.fz = "";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", f.title);
    el.innerHTML = `<div class="figzoom-bar"><span class="eyebrow hide-s">${figLabel(f)}</span><b>${esc(f.title)}</b>${multi ? `<span class="figzoom-pos num muted">${at + 1} / ${list.length}</span>` : ""}<span class="spacer"></span>
      <button class="btn sm" type="button" data-z="-1" aria-label="縮小">${ic("minus")}</button><input class="num" type="text" inputmode="numeric" value="100%" aria-label="縮放比例（%），輸入後按 Enter" title="輸入比例後按 Enter"><button class="btn sm" type="button" data-z="1" aria-label="放大">${ic("plus")}</button>
      <button class="btn sm primary" type="button" data-close aria-label="關閉">${ic("x")}<span class="hide-s">關閉</span></button></div>
      <div class="figzoom-stage"><div class="fig-body" style="padding:0;overflow:visible"></div></div>
      ${multi ? `<button class="figzoom-go prev" type="button" data-go="-1" aria-label="上一張">${ic("chevL")}</button><button class="figzoom-go next" type="button" data-go="1" aria-label="下一張">${ic("chevR")}</button>` : ""}
      <div class="figzoom-cap">${isSlide(f) ? slideCaption(f) : `${f.caption || ""} ${figHint()}`}</div>`;
    if (swap) {
      el.style.animation = "none";
      el.style.visibility = "hidden";
    }
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    const steps = [0.6, 0.8, 1, 1.25, 1.5, 2, 2.5, 3];
    // 自訂輸入範圍 10%–500%；+/- 從目前比例跳到下一個預設檔位
    const MIN = 0.1,
      MAX = 5;
    let scale = 1;
    const step = (d) => {
      const next =
        d > 0
          ? steps.find((s) => s > scale + 1e-6)
          : steps.findLast((s) => s < scale - 1e-6);
      scale =
        next ??
        (d > 0 ? Math.max(scale, steps.at(-1)) : Math.min(scale, steps[0]));
      apply();
    };
    const stage = $(".figzoom-stage", el);
    const body = $(".fig-body", el);
    const apply = () => {
      const svg = $("svg, img", body);
      if (!svg) return;
      const natural = isSlide(f)
        ? f.w || 1400
        : (svg.viewBox?.baseVal?.width || 900) * 1.5;
      // 手機上 SVG 預設畫到接近原始寬度，字才看得清楚，左右滑動看全圖
      const fit = isSlide(f)
        ? Math.min(stage.clientWidth - 8, natural)
        : Math.max(
            Math.min(stage.clientWidth - 8, natural),
            Math.min(natural / 1.5, 720),
          );
      svg.style.width = `${Math.round(fit * scale)}px`;
      svg.style.minWidth = "0";
      svg.style.maxWidth = "none";
      num.value = `${Math.round(scale * 100)}%`;
    };
    const num = $(".num", el);
    const commit = () => {
      const v = parseFloat(num.value);
      if (Number.isFinite(v) && v > 0)
        scale = Math.min(MAX, Math.max(MIN, v / 100));
      apply();
    };
    num.addEventListener("focus", () => num.select());
    num.addEventListener("change", commit);
    num.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
        num.select();
      } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        step(e.key === "ArrowUp" ? 1 : -1);
        num.select();
      }
    });
    const onKey = (e) => {
      const typing = e.target === num;
      if (e.key === "Escape") {
        e.preventDefault();
        closeFigZoom();
      } else if (!typing && (e.key === "+" || e.key === "=")) {
        step(1);
      } else if (!typing && e.key === "-") {
        step(-1);
      } else if (
        !typing &&
        multi &&
        (e.key === "ArrowLeft" || e.key === "ArrowRight")
      ) {
        e.preventDefault();
        go(e.key === "ArrowLeft" ? -1 : 1);
      } else if (e.key === "Tab") {
        const f = $$("button, input, [tabindex='0']", el);
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    zoom = { el, onKey, back };
    addEventListener("keydown", onKey);
    el.addEventListener("click", (e) => {
      const z = e.target.closest("[data-z]");
      if (z) step(+z.dataset.z);
      const g = e.target.closest("[data-go]");
      if (g) go(+g.dataset.go);
      if (e.target.closest("[data-close]") || zoomBlank(e, el)) closeFigZoom();
    });
    // 手機：圖沒有放大到需要左右捲動時，左右滑動切換上一張／下一張
    if (multi) {
      let sx = 0,
        sy = 0,
        on = false;
      stage.addEventListener(
        "touchstart",
        (e) => {
          on = e.touches.length === 1;
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        },
        { passive: true },
      );
      stage.addEventListener(
        "touchend",
        (e) => {
          if (!on) return;
          on = false;
          const t = e.changedTouches[0],
            dx = t.clientX - sx,
            dy = t.clientY - sy;
          if (
            Math.abs(dx) > 60 &&
            Math.abs(dy) < 50 &&
            stage.scrollWidth <= stage.clientWidth + 2
          )
            go(dx < 0 ? 1 : -1);
        },
        { passive: true },
      );
    }
    if (!swap) $("[data-close]", el).focus();
    try {
      if (isSlide(f)) {
        body.innerHTML = slideImg(subj, f);
        const img = $("img", body);
        img.loading = "eager";
        if (swap) await img.decode().catch(() => {});
      } else {
        body.innerHTML = await fetchSVG(subj, id);
        prepSVG(body);
      }
      apply();
    } catch {
      body.innerHTML = '<p class="muted">這張圖載入失敗。</p>';
    }
    if (swap) {
      // 連按好幾下時，只留最後一張
      if (seq !== zoomSeq) return el.remove();
      document
        .querySelectorAll(".figzoom[data-fz]")
        .forEach((x) => x !== el && x.remove());
      el.style.visibility = "";
      // 原本按的是哪個切換鈕，新畫面就把焦點放回同一個，連按不用重新瞄準
      ($(`[data-go="${goKey}"]`, el) || $("[data-close]", el)).focus();
    }
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-zoom]");
    if (!b) return;
    const sid = b.closest("[data-sid]")?.dataset.sid;
    if (!sid) return;
    const id = b.dataset.zoom;
    const subj = await loadSubject(sid).catch(() => null);
    if (!subj) return;
    // 蟲卡／跑台／大表的圖是載入資料時才註冊進 figById；科目物件被重新載入過就要補註冊
    if (!subj.figById[id]) {
      const kind = id.split(":")[0];
      if (kind === "w" || kind === "wq") {
        subj.worms = null;
        await loadWorms(subj);
      } else if (kind === "lab") {
        subj.lab = null;
        await loadLab(subj);
      } else if (kind === "bt") {
        delete subj.bigtable;
        await loadBigTable(subj);
      }
    }
    // 同一個區塊裡的其他圖（依畫面順序、去重），放大後可以左右切換
    const grp = b.closest(
      "[data-zoom-group], .worm-imgs, .strip, tr, .card, article, section",
    );
    const list = grp
      ? [
          ...new Set(
            [...grp.querySelectorAll("[data-zoom]")].map((x) => x.dataset.zoom),
          ),
        ]
      : [];
    openFigZoom(subj, id, b, list);
  });

  // 題目 → 相關觀念圖（題目指定的 q.figs 最優先，其餘依考點比對，同章節優先）
  function figsFor(subj, q) {
    const tops = new Set(q.topics || []);
    const pick = q.figs || [];
    const all = subj.figs || [];
    const picked = pick
      .map((id) => all.find((f) => f.id === id))
      .filter(Boolean);
    const auto = all
      .filter(
        (f) =>
          !pick.includes(f.id) && (f.topics || []).some((t) => tops.has(t)),
      )
      .sort(
        (a, b) =>
          isSlide(a) - isSlide(b) ||
          (b.chapter === q.chapter) - (a.chapter === q.chapter),
      )
      .filter((f, i, arr) => !isSlide(f) || arr.indexOf(f) < 3);
    return [...picked, ...auto].slice(0, 3);
  }
  const figLinks = (subj, q) =>
    figsFor(subj, q)
      .map(
        (f) =>
          `<details class="fig-inline" data-sid="${esc(subj.meta.id)}" data-lazy-fig="${esc(f.id)}"><summary>${ic(isSlide(f) ? "slides" : "image")}${isSlide(f) ? "看上課 slides" : "看觀念圖"}：${esc(f.title)}</summary></details>`,
      )
      .join("");
  document.addEventListener(
    "toggle",
    (e) => {
      const d = e.target;
      if (!d.matches?.("details[data-lazy-fig]") || !d.open) return;
      const subj = DB.subjects[d.dataset.sid];
      if (!subj) return;
      const id = d.dataset.lazyFig;
      d.removeAttribute("data-lazy-fig");
      d.insertAdjacentHTML("beforeend", figureHTML(subj, id));
      hydrateFigs(d, subj);
    },
    true,
  );

  /** Horizontal bar chart. rows: [{label, segs:[{v, color, name}], href?}] */
  function barChart(rows, { series = null, tableCaption = "" } = {}) {
    const max = Math.max(
      1,
      ...rows.map((r) => r.segs.reduce((a, s) => a + s.v, 0)),
    );
    const legend =
      series && series.length > 1
        ? `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("")}</div>`
        : "";
    const body = rows
      .map((r) => {
        const total = r.segs.reduce((a, s) => a + s.v, 0);
        const tipHtml = `<b>${esc(r.label)}</b>${r.segs.map((s) => `<div class="row">${series && series.length > 1 ? `<i style="background:${s.color}"></i>${esc(s.name)}：` : ""}${s.v} 題</div>`).join("")}${series && series.length > 1 ? `<div class="row" style="opacity:.7">合計 ${total} 題</div>` : ""}`;
        const segs = r.segs.filter((s) => s.v > 0);
        const track = `<span class="track" style="width:${(total / max) * 100}%">${segs.map((s) => `<i style="flex:${s.v};background:${s.color}"></i>`).join("")}</span>`;
        const tag = r.href ? "a" : "div";
        return `<${tag} class="chart-row" ${r.href ? `href="${r.href}"` : ""} tabindex="0" data-tip="${esc(tipHtml)}" style="color:inherit;text-decoration:none"><span class="lab">${esc(r.label)}</span><span style="display:block">${track}</span><span class="val">${total}</span></${tag}>`;
      })
      .join("");
    const cols =
      series && series.length > 1 ? series.map((s) => s.name) : ["題數"];
    const table = `<details class="data-table"><summary>以表格檢視${tableCaption ? `（${esc(tableCaption)}）` : ""}</summary><table><thead><tr><th>項目</th>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}${cols.length > 1 ? "<th>合計</th>" : ""}</tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td>${r.segs.map((s) => `<td class="n">${s.v}</td>`).join("")}${cols.length > 1 ? `<td class="n">${r.segs.reduce((a, s) => a + s.v, 0)}</td>` : ""}</tr>`).join("")}</tbody></table></details>`;
    return `${legend}<div class="chart">${body}</div>${table}`;
  }

  // ------------------------------------------------------------ petri plate (signature visual)
  function mountPlate(canvas, colonies) {
    const ctx = canvas.getContext("2d");
    let W = 0,
      raf = 0,
      t0 = performance.now();
    const dpr = Math.min(2, devicePixelRatio || 1);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      canvas.width = W * dpr;
      canvas.height = W * dpr;
    };
    const col = () => ({
      ink: cssVar("--ink"),
      ink3: cssVar("--ink-3"),
      rule: cssVar("--rule"),
      rs: cssVar("--rule-strong"),
      card: cssVar("--card"),
      p2: cssVar("--paper-2"),
      cc: cssVar("--colony-c"),
      cw: cssVar("--colony-w"),
      cs: cssVar("--colony-seed"),
    });
    let C = col();
    // 依密度縮放：菌落總面積超過可用面積（480 基準下半徑 ≈186）的 40% 就等比縮小；
    // 越擠光暈越小越淡，避免連成一片
    const fill =
      colonies.reduce((a, c) => a + c.r * c.r, 0) /
      (0.47 * 0.86 * 0.96 * 480) ** 2;
    const cs = Math.min(1, Math.sqrt(0.4 / Math.max(fill, 1e-6)));
    const crowd = Math.min(1, Math.max(0, (1 - cs) / 0.5));
    const haloMul = 1.75 - 0.55 * crowd,
      haloA = 1 - 0.5 * crowd;
    const onTheme = () => {
      C = col();
      if (!raf) draw(performance.now());
    };
    // 菌落長完、游標也靜止後只剩緩慢「呼吸」（±3%、週期約 5 秒），不需要跟著螢幕
    // 更新率（120Hz 螢幕一秒 120 次）重畫：閒置時降到約 30fps，省 CPU／電量，看起來一樣。
    // raf 為 0 時是主題切換、縮放的直接呼叫，一律立刻重畫。
    let idle = false,
      lastPaint = 0;
    const draw = (now) => {
      if (raf && idle && now - lastPaint < 32) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastPaint = now;
      const t = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, W);
      const cx = W / 2,
        cy = W / 2,
        R = W * 0.47;
      // shadow + dish
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.10)";
      ctx.shadowBlur = W * 0.06;
      ctx.shadowOffsetY = W * 0.025;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = C.card;
      ctx.fill();
      ctx.restore();
      const g = ctx.createRadialGradient(
        cx - R * 0.3 + pointer.x * 10,
        cy - R * 0.35 + pointer.y * 10,
        R * 0.05,
        cx,
        cy,
        R,
      );
      g.addColorStop(0, C.card);
      g.addColorStop(1, C.p2);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.93, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = C.rs;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = C.rule;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.93, 0, Math.PI * 2);
      ctx.stroke();
      // ticks (lab markings)
      ctx.strokeStyle = C.rs;
      ctx.lineWidth = 1;
      for (let i = 0; i < 120; i++) {
        const a = (i / 120) * Math.PI * 2 - Math.PI / 2;
        const long = i % 10 === 0;
        const r1 = R * 0.955,
          r2 = R * (long ? 0.985 : 0.97);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
      // colonies (phyllotaxis spiral in order of time → grows outward)
      const n = colonies.length;
      const inner = R * 0.86;
      const golden = Math.PI * (3 - Math.sqrt(5));
      let alive = false;
      const rs = cs * (W / 480);
      colonies.forEach((c, i) => {
        const k = (i + 0.5) / Math.max(n, 1);
        const rr = Math.sqrt(k) * inner * 0.96;
        const a = i * golden + c.j * 0.6;
        const x = cx + Math.cos(a) * rr + pointer.x * 6 * k,
          y = cy + Math.sin(a) * rr + pointer.y * 6 * k;
        const delay = REDUCED ? 0 : 0.25 + (i / Math.max(n, 1)) * 1.6;
        const dur = 0.9;
        const p = REDUCED ? 1 : Math.min(1, Math.max(0, (t - delay) / dur));
        if (p < 1) alive = true;
        const e = 1 - Math.pow(1 - p, 3);
        const breathe = REDUCED ? 1 : 1 + Math.sin(t * 1.2 + c.j * 9) * 0.03;
        const r = c.r * rs * e * breathe;
        if (r <= 0.2) return;
        const colr = c.kind === "c" ? C.cc : c.kind === "w" ? C.cw : C.cs;
        ctx.globalAlpha = (c.kind === "seed" ? 0.12 : 0.16) * haloA;
        ctx.fillStyle = colr;
        ctx.beginPath();
        ctx.arc(x, y, r * haloMul, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = c.kind === "seed" ? 0.45 : 0.92;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = C.card;
        ctx.beginPath();
        ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      // glare
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.93, 0, Math.PI * 2);
      ctx.clip();
      const gl = ctx.createLinearGradient(
        cx - R,
        cy - R,
        cx + R * 0.2,
        cy + R * 0.2,
      );
      gl.addColorStop(0, "rgba(255,255,255,.22)");
      gl.addColorStop(0.35, "rgba(255,255,255,0)");
      ctx.fillStyle = gl;
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      ctx.restore();
      const moving =
        Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) >
        0.002;
      idle = !alive && !moving;
      raf = REDUCED ? 0 : requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeaveP = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    const ro = new ResizeObserver(() => {
      size();
      if (!raf) draw(performance.now());
    });
    ro.observe(canvas);
    size();
    draw(performance.now());
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeaveP);
    addEventListener("themechange", onTheme);
    // pause when offscreen / tab hidden
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (en.isIntersecting && !raf && !REDUCED)
        raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    onLeave(() => {
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      removeEventListener("themechange", onTheme);
    });
  }
  function coloniesFromProgress(subs) {
    const out = [];
    for (const s of subs) {
      const p = getProg(s.meta.id);
      for (const [id, r] of Object.entries(p))
        out.push({
          t: r.t || 0,
          kind: r.last,
          r: 5 + Math.min(9, (r.c + r.w) * 1.6) + hash(id) * 4,
          j: hash(id + "j"),
        });
    }
    out.sort((a, b) => a.t - b.t);
    if (out.length >= 12) return out.slice(-150);
    const seeds = [];
    for (let i = 0; i < 70; i++)
      seeds.push({ kind: "seed", r: 3 + hash(`s${i}`) * 11, j: hash(`j${i}`) });
    return seeds.concat(out);
  }

  // ------------------------------------------------------------ pages: home
  let homeSeq = 0;
  async function pageHome(q = {}) {
    const seq = ++homeSeq;
    const pub = await loadPublicLight();
    // 私人科目要等登入與 Supabase：先畫公開科目，載好再補畫。已經載過、或目前選的是私人科目的分頁時才一起等
    const want = q.term || store.get("sh:homeTerm", null);
    const privReady = Private.list?.every((x) => DB.subjects[x.id]);
    const waitPriv =
      privReady ||
      (Cloud.on && want && !(DB.terms?.terms || []).some((t) => t.id === want));
    const allSubs = waitPriv ? [...pub, ...(await loadPrivate())] : pub;
    if (seq !== homeSeq || parseHash().seg.length) return;
    if (!waitPriv)
      loadPrivate()
        .then(async (priv) => {
          if (!priv.length || seq !== homeSeq || parseHash().seg.length) return;
          const y = scrollY,
            open = $("#termBtn")?.getAttribute("aria-expanded") === "true";
          runCleanup();
          softNav = true;
          try {
            await pageHome(q);
          } finally {
            softNav = false;
          }
          if (open) $("#termBtn")?.click();
          scrollTo({ top: y });
        })
        .catch(() => {});
    // 學期分層：只列選到的學期；切換紀錄在本機（換學期時改 subjects/terms.json 的 current）
    const T = DB.terms || { terms: [] };
    // 私人科目可以帶自己的分頁（subject.json 的 "semester"＋"semesterTitle"），不寫進公開的 terms.json，
    // 只有登入且有權限的帳號載得到這些科目，分頁也只對他們出現
    const extraTerms = [];
    for (const s of allSubs) {
      const id = s.meta.semester;
      if (
        id &&
        !(T.terms || []).some((t) => t.id === id) &&
        !extraTerms.some((t) => t.id === id)
      )
        extraTerms.push({
          id,
          title: s.meta.semesterTitle || id,
          note: s.meta.semesterNote || "",
        });
    }
    const usedTerms = [...(T.terms || []), ...extraTerms].filter(
      (t) => t.id === T.current || allSubs.some((s) => termOf(s) === t.id),
    );
    const termId =
      [q.term, store.get("sh:homeTerm", null), T.current].find((id) =>
        usedTerms.some((t) => t.id === id),
      ) || "";
    if (q.term && termId === q.term) store.set("sh:homeTerm", termId);
    const curTerm = usedTerms.find((t) => t.id === termId);
    // subject.json 的 "homeOrder"（數字小的排前面）可調整同一分頁內的卡片順序；沒寫的維持原順序
    const subs = (
      termId ? allSubs.filter((s) => termOf(s) === termId) : allSubs
    )
      .slice()
      .sort((a, b) => (a.meta.homeOrder ?? 1e9) - (b.meta.homeOrder ?? 1e9));
    setChrome(null, "home");
    const lastSid = store.get("sh:lastSubject", null) || subs[0]?.meta.id;
    const last =
      allSubs.find((s) => s.meta.id === lastSid) || subs[0] || allSubs[0];
    const totals = allSubs.reduce(
      (a, s) => {
        const st = subjectStats(s);
        a.done += st.done;
        a.right += st.right;
        a.wrong += st.wrong;
        return a;
      },
      { done: 0, right: 0, wrong: 0 },
    );
    // 首頁卡片：一般一科一張；subject.json 有 "cards" 時拆成多張（例：寄生蟲 紙筆／跑台、混合蟲卵 不同天考）。
    // card.cat 對應 groups 標題「期末・<cat>｜…」，卡片的題數與答對率只算那些章節；
    // 沒被任何卡認領的組（例：期中）跟科目頁一樣算進第一張卡，題目統計才不會漏掉期中。
    const entries = subs.flatMap((s) =>
      (s.meta.cards || []).length
        ? s.meta.cards.map((cd, i) => ({
            s,
            ...cd,
            examDate: cardExamDate(cd),
            chapters: (s.meta.groups || [])
              .filter((g) => {
                const o = cardOfGroup(s.meta, g);
                return o === cd || (!o && i === 0);
              })
              .flatMap((g) => g.chapters),
          }))
        : [
            {
              s,
              title: s.meta.title,
              term: s.meta.term,
              description: s.meta.description,
            },
          ],
    );
    const statsOf = (e) => {
      if (!e.chapters) return subjectStats(e.s);
      const a = e.chapters.reduce(
        (a, id) => {
          const c = chapterStats(e.s, id);
          a.total += c.total;
          a.done += c.done;
          a.right += c.right;
          a.wrong += c.wrong;
          return a;
        },
        { total: 0, done: 0, right: 0, wrong: 0 },
      );
      return { ...a, acc: pct(a.right, a.done) };
    };
    // 下一場考試：卡片自己的 examDate；否則目前模擬考的 until（期中考完會自動換成期末），沒有就用 examDate
    const daysLeft = (e) => {
      const u = e.examDate || e.s.meta.mock?.until || e.s.meta.examDate;
      if (!u) return Infinity;
      const t = new Date(/T/.test(u) ? u : `${u}T23:59:59+08:00`);
      return (t - new Date()) / 864e5;
    };
    // 考試時間小標：卡片的 when ＞ 目前模擬考的 when（如「12/17（四）16:10–17:20」）＞ 只用日期組「mm/dd（週）」
    const whenOf = (e) => {
      if (e.when) return e.when;
      if (!e.examDate && e.s.meta.mock?.when) return e.s.meta.mock.when;
      const u = e.examDate || e.s.meta.mock?.until || e.s.meta.examDate;
      if (!u) return "";
      const t = new Date(/T/.test(u) ? u : `${u.slice(0, 10)}T12:00:00+08:00`);
      return `${t.getMonth() + 1}/${t.getDate()}（${"日一二三四五六"[t.getDay()]}）`;
    };
    // 排序：先依距離考試天數（越快考越前面；已考完、沒日期的放最後），
    // 同一天考才比掌握度（答對題數 ÷ 全部題數，越低越前面）
    const dayKey = (e) => {
      const d = daysLeft(e);
      return d >= 0 ? Math.ceil(d) : Infinity;
    };
    const mastery = (e) => {
      const st = statsOf(e);
      return st.right / Math.max(1, st.total);
    };
    const cards = entries
      .sort((a, b) => dayKey(a) - dayKey(b) || mastery(a) - mastery(b))
      .map((e) => {
        const st = statsOf(e);
        const d = daysLeft(e);
        const n = Math.ceil(d);
        return `<a class="card subject-card" href="#/s/${e.s.meta.id}${e.cat ? `?${qs({ part: e.cat })}` : ""}">
        <div>
          <div class="eyebrow">${esc(e.term || "Subject")}${d >= 0 && d !== Infinity ? ` · <b>距離考試 ${n} 天</b>${whenOf(e) ? ` [${esc(whenOf(e))}]` : ""}` : ""}</div>
          <h3 class="display" style="margin-top:10px">${esc(e.title)}</h3>
          <p class="muted small" style="margin:10px 0 0;max-width:40em">${esc(e.description || "")}</p>
        </div>
        <span class="arrow" aria-hidden="true">${ic("arrowR")}</span>
        <div class="facts">
          <div class="fact"><b>${st.total}</b><span>練習題</span></div>
          <div class="fact"><b>${st.done}</b><span>已練習</span></div>
          <div class="fact"><b>${st.done ? `${st.acc}%` : "—"}</b><span>最近答對率</span></div>
        </div></a>`;
      })
      .join("");
    const hasPractice = totals.done > 0;
    render(
      `
      <section class="wrap hero">
        <div>
          <div class="eyebrow"><b>Study Hub</b> · 考前複習工作台</div>
          <h1 class="display h-xl">讀成<em>直覺</em></h1>
          <p class="lede">內容整理、上課重點、考點分析和互動練習放在同一個地方。每答一題，右邊的培養皿就長出一顆菌落：紫色是答對，粉紅是還要再看的題目。</p>
          <div class="hero-actions">
            ${
              last
                ? `<a class="btn primary lg" href="${hasPractice ? `#/s/${last.meta.id}/practice` : "#/practice"}">${ic("pen")}${hasPractice ? "繼續練習" : "開始練習"}</a>`
                : ""
            }
          </div>
        </div>
        <figure class="plate-fig">
          <div class="plate-wrap"><canvas id="plate" role="img" aria-label="${hasPractice ? `你的練習菌落：已作答 ${totals.done} 題，其中 ${totals.right} 題答對、${totals.wrong} 題答錯` : "示意培養皿，開始練習後會依作答紀錄長出菌落"}"></canvas></div>
          <figcaption><span>${hasPractice ? `你的練習菌落 — 已作答 <b class="num">${totals.done}</b> 題` : ""}
            ${hasPractice ? `<span class="plate-legend"><span><i style="background:var(--colony-c)"></i>答對 ${totals.right}</span><span><i style="background:var(--colony-w)"></i>答錯 ${totals.wrong}</span></span>` : ""}</span></figcaption>
        </figure>
      </section>

      <section class="wrap section">
        <div class="section-head"><div><div class="eyebrow">01 — 科目${curTerm ? ` · ${esc(curTerm.title)}` : ""}</div><h2 class="display h-m" style="margin-top:8px">選一個科目開始</h2></div></div>
        ${
          usedTerms.length
            ? `<div class="term-pick"${usedTerms.length > 1 ? "" : " data-single"}><button type="button" class="term-btn" id="termBtn" aria-expanded="false" aria-controls="termList" aria-label="切換學期，目前 ${esc(curTerm?.title || "全部")}">${ic("layers")}<b>${esc(curTerm?.title || "全部")}</b>${termId === T.current ? '<span class="dot" title="目前學期"></span>' : ""}${usedTerms.length > 1 ? `<svg class="term-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>` : ""}</button>
              <nav class="seg term-seg" id="termList" aria-label="學期" hidden>${usedTerms
                .filter((t) => t.id !== termId)
                .map(
                  (t) =>
                    `<a href="#/?${qs({ term: t.id })}">${esc(t.title)}${t.id === T.current ? '<span class="dot" title="目前學期"></span>' : ""}</a>`,
                )
                .join(
                  "",
                )}</nav></div>${curTerm?.note ? `<p class="muted small" style="margin:-4px 0 14px">${esc(curTerm.note)}</p>` : ""}`
            : ""
        }
        <div style="display:grid;gap:14px">${cards || `<div class="card empty"><p class="muted">這個學期還沒有科目。</p></div>`}</div>
      </section>

      <section class="wrap section">
        <div class="section-head"><div><div class="eyebrow">02 — 使用方式</div><h2 class="display h-m" style="margin-top:8px">從讀懂到答對</h2></div></div>
        <div class="steps">
          <div class="step"><div class="mono">01</div><h3>內容整理</h3><p>整合百十四共筆與上課 slides，表格化比較、標出陷阱。</p></div>
          <div class="step"><div class="mono">02</div><h3>上課重點</h3><p>slides 重點，加上錄影逐字稿裡老師口頭提點的考點。</p></div>
          <div class="step"><div class="mono">03</div><h3>考點分析</h3><p>哪些考點最常考、用什麼方式考，一眼看出優先順序。</p></div>
          <div class="step"><div class="mono">04</div><h3>練習</h3><p>考古題、課堂題、模擬新題，即時詳解與錯題本。</p></div>
        </div>
      </section>`,
      () => {
        // 學期切換：按鈕向右展開其他學期，再按一次（或按 Esc）收合
        const tb = $("#termBtn"),
          tl = $("#termList");
        if (tb && tl && tl.children.length) {
          const set = (open) => {
            tb.setAttribute("aria-expanded", open);
            tb.parentElement.classList.toggle("open", open);
            tl.hidden = !open;
          };
          tb.addEventListener("click", () =>
            set(tb.getAttribute("aria-expanded") !== "true"),
          );
          tl.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
              set(false);
              tb.focus();
            }
          });
        }
        const cv = $("#plate");
        if (cv) {
          mountPlate(cv, coloniesFromProgress(allSubs));
          // 彩蛋：連點培養皿 5 下
          let n = 0,
            h = 0;
          cv.addEventListener("click", () => {
            clearTimeout(h);
            h = setTimeout(() => (n = 0), 600);
            if (++n === 5) findEgg("🧫 培養皿裡長出了⋯⋯小遊戲！");
          });
        }
      },
    );
  }

  // ------------------------------------------------------------ pages: subject
  // subject.json 有 "cards"（例：寄生蟲 紙筆／跑台、混合蟲卵）時，科目頁可以只看其中一張卡的範圍：
  // 該卡＝groups 標題以「期末・<cat>」開頭的組；第一張卡另外包含沒被任何卡認領的組（例：已考完的期中）。
  // 卡片的 examDate 可以是陣列（例：混合蟲卵依學號分兩天）：取還沒過的第一天，都過了取最後一天
  function cardExamDate(card) {
    const d = card.examDate;
    if (!Array.isArray(d)) return d;
    return (
      d.find((x) => new Date(`${x}T23:59:59+08:00`) >= new Date()) || d.at(-1)
    );
  }
  function subjectPart(subj, part) {
    const cards = subj.meta.cards || [];
    const card = cards.find((c) => c.cat === part);
    if (!card) return null;
    const groups = subj.meta.groups || [];
    const owner = (g) => cardOfGroup(subj.meta, g);
    const gs = groups.filter(
      (g) => owner(g) === card || (!owner(g) && card === cards[0]),
    );
    const ids = new Set(gs.flatMap((g) => g.chapters));
    return {
      card,
      cards,
      meta: {
        ...subj.meta,
        title: card.title,
        term: card.term || subj.meta.term,
        description: card.description || subj.meta.description,
        examDate: cardExamDate(card) || subj.meta.examDate,
        groups: gs,
        chapters: subj.meta.chapters.filter((c) => ids.has(c.id)),
      },
    };
  }
  async function pageSubject(sid, sortMode, part) {
    const subj = await loadSubject(sid);
    setChrome(sid, "subject");
    const P = subjectPart(subj, part);
    const m = P ? P.meta : subj.meta;
    const st = P
      ? (() => {
          const a = m.chapters.reduce(
            (a, c) => {
              const x = chapterStats(subj, c.id);
              a.total += x.total;
              a.done += x.done;
              a.right += x.right;
              a.wrong += x.wrong;
              return a;
            },
            { total: 0, done: 0, right: 0, wrong: 0 },
          );
          return { ...a, acc: pct(a.right, a.done) };
        })()
      : subjectStats(subj);
    const sort = sortMode || store.get("sh:sort", "course");
    const read = getRead(sid);
    const stats = Object.fromEntries(
      m.chapters.map((c) => [c.id, chapterStats(subj, c.id)]),
    );
    const maxTotal = Math.max(1, ...Object.values(stats).map((s) => s.total));

    // next-up
    const lastCh = store.get(K.last(sid), null);
    const lastC =
      lastCh &&
      !subj.chMap[lastCh]?.done &&
      m.chapters.some((c) => c.id === lastCh) &&
      subj.chMap[lastCh];
    const live = m.chapters.filter((c) => !subj.chMap[c.id].done);
    const firstUnread =
      live.find((c) => c.slides && !read.has(c.id)) || live[0] || m.chapters[0];
    const cont = subj.chMap[(lastC || firstUnread).id];
    const priority = live
      .map((c) => ({
        c,
        s: stats[c.id],
        score:
          stats[c.id].exam *
          (1 - stats[c.id].mastery / 100) *
          (c.slides ? 1.4 : 1),
      }))
      .filter((x) => x.s.total)
      .sort((a, b) => b.score - a.score)[0];
    const exam = m.examDate
      ? Math.ceil((new Date(m.examDate) - new Date()) / 864e5)
      : null;

    const row = (c) => {
      const s = stats[c.id];
      return `<a class="syl-row${c.done ? " done" : ""}" href="#/s/${sid}/c/${c.id}/summary">
        <span class="idx">${pad2(c.idx)}</span>
        <span><span class="t">${esc(c.title)}</span>
          <span class="sub"><span>${esc(c.en || "")}</span><span aria-hidden="true">·</span><span>${esc(c.teacher || "")}</span>
          ${c.pill ? `<span class="pill line">${esc(c.pill)}</span>` : c.done ? `<span class="pill line">${ic("check")}${esc(c.done)}</span>` : c.slides ? `<span class="pill good"><span class="dot"></span>已上課 ${esc(c.week || "")}</span>` : `<span class="pill line">未上課</span>`}
          ${read.has(c.id) ? `<span class="pill violet">${ic("check")}已讀</span>` : ""}</span></span>
        <span class="heat" title="本章題目 ${s.total} 題（含考古 ${s.exam} 題）"><span class="lbl"><span>題目</span><b class="num">${s.total} 題</b></span><span class="heat-bar"><i style="width:${(s.total / maxTotal) * 100}%"></i></span></span>
        <span class="mastery"><span class="ring" style="--p:${s.mastery}"></span><span><b class="num">${s.mastery}%</b><br><span class="muted num">${s.right} / ${s.total} 題</span></span></span>
        <span class="chev">${ic("chevR")}</span></a>`;
    };
    // PART 編號依上課順序（各組第一章在 chapters 陣列的位置）固定，不因為考完的組移到下面而改變
    const order = subj.meta.chapters.map((c) => c.id);
    const first = (g) =>
      Math.min(
        ...g.chapters.map((id) => order.indexOf(id)).filter((i) => i >= 0),
      );
    const byCourse = [...(subj.meta.groups || [])].sort(
      (a, b) => first(a) - first(b),
    );
    const partNo = (g, gi) => {
      const i = byCourse.indexOf(g);
      return i >= 0 ? i : gi;
    };
    let list;
    if (sort === "course") {
      list = (
        m.groups || [{ title: "章節", chapters: m.chapters.map((c) => c.id) }]
      )
        .map(
          (g, gi) => `
        <div class="part-title${g.done ? " done" : ""}"><span class="mono">PART ${["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][partNo(g, gi)] || partNo(g, gi) + 1}</span><span class="display">${esc(g.title)}</span>${g.done ? `<span class="pill line">${ic("check")}${esc(g.done)}</span>` : ""}</div>
        ${g.chapters
          .map((id) => subj.chMap[id])
          .filter(Boolean)
          .map(row)
          .join("")}`,
        )
        .join("");
    } else {
      const key =
        sort === "exam"
          ? (c) => -stats[c.id].total
          : (c) =>
              -(
                stats[c.id].wrong * 100 +
                stats[c.id].exam * (1 - stats[c.id].mastery / 100)
              );
      list = m.chapters
        .map((c) => subj.chMap[c.id])
        .sort((a, b) => key(a) - key(b))
        .map(row)
        .join("");
    }

    const mockCur = m.mock && store.get(mockKey(sid), null);
    const mockLast = m.mock && store.get(mockHistKey(sid), []).at(-1);
    const mockLine = mockCur
      ? "上次的考卷還沒交，計時還在跑。"
      : mockLast
        ? `上次 ${fmtPts(mockLast.got)} / ${mockLast.total} 分。照老師公告的範圍與配分出題，交卷才看分數。`
        : "照老師公告的範圍與配分出一份完整考卷，交卷後才看分數與詳解。";
    render(
      `
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/">所有科目</a><span class="sep">/</span>${parentCrumb(m)}<span>${esc(m.title)}</span></nav>
        ${P ? `<nav class="seg" aria-label="考試範圍" style="margin-top:14px">${P.cards.map((c) => `<a href="#/s/${sid}?${qs({ part: c.cat })}"${c === P.card ? ' aria-current="page"' : ""}>${esc(c.title)}</a>`).join("")}</nav>` : ""}
        <header class="page-head">
          <div>
            <div class="eyebrow">Subject · ${esc(m.term || "")}${exam !== null && exam >= 0 ? ` · <b>距離考試 ${exam} 天</b>` : ""}</div>
            <h1 class="display h-l">${esc(m.title)}</h1>
            <p class="lede">${esc(m.description || "")}</p>
          </div>
          <div class="statline">
            <div class="fact"><b>${st.total}</b><span>練習題</span></div>
            <div class="fact"><b>${m.chapters.length}</b><span>章節</span></div>
            <div class="fact"><b>${st.done}</b><span>已練習</span></div>
            <div class="fact"><b>${st.done ? `${st.acc}%` : "—"}</b><span>答對率</span></div>
          </div>
        </header>

        <div class="next-up">
          <a class="card next-card feature" href="#/s/${sid}/c/${cont.id}/summary">
            <span class="eyebrow">${ic("book")}${lastC ? "繼續閱讀" : "從這裡開始"}</span>
            <h3>第 ${cont.idx} 章\u3000${esc(cont.title)}</h3>
            <p>${esc(cont.en || "")}</p>
            <span class="go">打開內容整理 ${ic("arrowR")}</span></a>
          ${
            st.wrong
              ? `<a class="card next-card" href="#/s/${sid}/practice?${qs({ filter: "wrong", start: 1, n: 0, mode: "random" })}">
            <span class="eyebrow">${ic("rotate")}錯題複習</span><h3>${st.wrong} 題上次答錯</h3><p>把錯的題目再做一次，答對就會從錯題本移除。</p><span class="go">開始 ${ic("arrowR")}</span></a>`
              : `<a class="card next-card" href="#/s/${sid}/practice?${qs({
                  start: 1,
                  n: 20,
                  mode: "random",
                  ch: P
                    ? m.chapters
                        .filter((c) => !subj.chMap[c.id].done && c.slides)
                        .map((c) => c.id)
                        .join(",") || m.chapters.map((c) => c.id).join(",")
                    : taughtIds(subj),
                })}">
            <span class="eyebrow">${ic("shuffle")}暖身</span><h3>已上課範圍隨機 20 題</h3><p>考古、課堂題和模擬新題混合出題。</p><span class="go">開始 ${ic("arrowR")}</span></a>`
          }
          ${
            priority
              ? `<a class="card next-card" href="#/s/${sid}/c/${priority.c.id}/exam">
            <span class="eyebrow">${ic("target")}優先補強</span><h3>${esc(priority.c.title)}</h3><p>考古 ${priority.s.exam} 題、目前掌握 ${priority.s.mastery}% — CP 值最高的一章。</p><span class="go">看考點分析 ${ic("arrowR")}</span></a>`
              : ""
          }
        </div>
        <div class="next-up tools">
          ${
            m.mock
              ? `<a class="card next-card" href="#/s/${sid}/mock">
            <span class="eyebrow">${ic("clock")}${esc(m.mock.title || "模擬考")}</span><h3>限時 ${m.mock.minutes} 分鐘・${m.mock.sections.reduce((a, x) => a + x.n, 0)} 題</h3><p>${mockLine}</p><span class="go">${mockCur ? "繼續作答" : "去考一份"} ${ic("arrowR")}</span></a>`
              : ""
          }
          ${
            m.cbt
              ? `<a class="card next-card feature" href="#/s/${sid}/cbt">
            <span class="eyebrow">${ic("clock")}國考模式</span><h3>${esc(m.cbt.title || "模擬國考")}・每卷 ${m.cbt.minutes} 分鐘</h3><p>仿國考電腦化測驗畫面：題號作答表、標記待檢查、倒數計時、交卷後依學科算分。可考歷屆真卷或隨機模擬卷。</p><span class="go">${store.get(cbtKey(sid), null) ? "繼續作答" : "開始"} ${ic("arrowR")}</span></a>`
              : ""
          }
          ${
            m.labId && (!P || P.card.lab)
              ? `<a class="card next-card feature" href="#/s/${sid}/sheet/lab">
            <span class="eyebrow">${ic("target")}跑台圖片練習</span><h3>看標本答選擇題</h3><p>蟲卵以外的實體標本：蟲體、幼蟲、體節、原蟲、節肢動物、中間宿主，加上 109 成蟲線上考試的照片。和考試一樣全部選擇題、一台兩題（學名＋生活史）。</p><span class="go">開始 ${ic("arrowR")}</span></a>
          <a class="card next-card feature" href="#/s/${sid}/sheet/ova">
            <span class="eyebrow">${ic("search")}混合蟲卵圖片練習</span><h3>找蟲卵寫學名</h3><p>獨立一場考試，只考蟲卵，全部手寫學名。答完附判斷方式與觀念圖。</p><span class="go">開始 ${ic("arrowR")}</span></a>`
              : ""
          }
          <a class="card next-card" href="#/s/${sid}/analysis">
            <span class="eyebrow">${ic("chart")}考題分析</span><h3>哪些考點最常考</h3><p>依考古統計各章題數、出題方式與高頻考點，一眼看出優先順序。</p><span class="go">看分析 ${ic("arrowR")}</span></a>
        </div>

        <section class="section" style="padding-top:56px">
          <div class="section-head">
            <div><div class="eyebrow">Syllabus</div><h2 class="display h-m" style="margin-top:8px">課程章節</h2></div>
            <div class="seg" role="group" aria-label="排序方式">
              <button type="button" data-sort="course" aria-pressed="${sort === "course"}">課程順序</button>
              <button type="button" data-sort="exam" aria-pressed="${sort === "exam"}">題目數</button>
              <button type="button" data-sort="weak" aria-pressed="${sort === "weak"}">待加強</button>
            </div>
          </div>
          <div class="syllabus">
            <div class="syl-head"><span>No.</span><span>章節</span><span>本章題目</span><span>掌握度</span><span></span></div>
            ${list}
          </div>
        </section>
      </div>`,
      () => {
        $$("[data-sort]").forEach((b) =>
          b.addEventListener("click", () => {
            store.set("sh:sort", b.dataset.sort);
            const y = scrollY;
            pageSubject(sid, b.dataset.sort, part).then(() =>
              scrollTo({ top: y }),
            );
          }),
        );
      },
    );
  }

  // ------------------------------------------------------------ pages: chapter
  const TABS = [
    ["summary", "內容整理", "file"],
    ["slides", "上課重點", "slides"],
    ["sheet", "速記表", "grid"],
    ["figs", "觀念圖", "image"],
    ["exam", "考點分析", "chart"],
    ["practice", "練習", "pen"],
  ];
  // 題目的 "passage"：閱讀測驗／克漏字的文章，顯示在題幹上方（可收合）
  // 題目的 lead（loadSubject 判斷）：「承上題」類題目依據的前題，連同表格、附圖顯示在題幹上方
  const passageBox = (subj, q) =>
    (q.passage
      ? `<details class="q-passage" open><summary>${esc(q.passageTitle || "閱讀文章")}</summary><div class="q-passage-body">${rich(q.passage)}</div></details>`
      : "") +
    (q.lead
      ? `<details class="q-passage q-lead" open><summary>題組前題${q.lead.num ? `（第 ${q.lead.num} 題）` : ""}</summary><div class="q-lead-body">${rich(q.lead.stem)}${qImgs(subj, q.lead)}</div></details>`
      : "");
  // subject.json 的 "tabs"：{ 分頁: "新名稱" }，值為空字串就不顯示該分頁（例：隱藏科目沒有「上課重點」）
  const subjTabs = (subj) =>
    TABS.filter(([k]) => subj.meta.tabs?.[k] !== "").map(([k, t, icn]) => [
      k,
      subj.meta.tabs?.[k] || t,
      icn,
    ]);
  // subject.json 的 "parent"：隱藏科目的路徑多一層上層科目
  const parentCrumb = (m) => {
    if (!m.parent) return "";
    const t = DB.subjects[m.parent]?.meta.title || m.parentTitle || m.parent;
    return `<a href="#/s/${m.parent}">${esc(t)}</a><span class="sep">/</span>`;
  };
  async function pageChapter(sid, cid, tab, q = {}) {
    const subj = await loadSubject(sid);
    const c = subj.chMap[cid];
    if (!c) throw new Error(`找不到章節「${cid}」`);
    const content = await loadContent(subj, cid);
    setChrome(
      sid,
      tab === "practice" || tab === "exam" ? "subject" : "reading",
    );
    store.set(K.last(sid), cid);
    const order = subj.meta.chapters.map((x) => x.id);
    const i = order.indexOf(cid);
    const prev = subj.chMap[order[i - 1]],
      next = subj.chMap[order[i + 1]];
    const st = chapterStats(subj, cid);
    const read = getRead(sid);

    let body;
    if (tab === "exam")
      body = `<div style="padding-top:36px">${chapterExamPanel(subj, cid)}<div class="reader" style="padding-top:48px"><aside class="toc" id="toc"></aside><article class="prose">${proseFrom(content.exam)}</article></div></div>`;
    else if (tab === "practice")
      body = chapterPracticePanel(subj, cid, q.filter === "new");
    else if (tab === "sheet") body = await chapterSheetPanel(subj, cid);
    else if (tab === "figs") body = chapterFigsPanel(subj, cid);
    else {
      const slides =
        tab === "slides"
          ? (subj.figs || []).filter(
              (f) => isSlide(f) && !f.url && f.chapter === cid,
            )
          : [];
      const strip = slides.length
        ? `<section class="slide-strip" data-sid="${esc(sid)}" aria-label="本章上課 slides 圖"><div class="section-head" style="margin-bottom:12px"><div><div class="eyebrow">上課 slides 重點圖 · ${slides.length} 張</div></div><a class="small" href="#/s/${sid}/sheet/figs">全部觀念圖 →</a></div>
          <div class="strip">${slides.map((f) => `<button type="button" class="strip-item" data-zoom="${esc(f.id)}" aria-label="放大投影片：${esc(f.title)}">${slideImg(subj, subj.figById[f.id])}<span><b>${esc(f.title)}</b><span class="mono">p.${f.page}</span></span></button>`).join("")}</div></section>`
        : "";
      body = `${strip}<div class="reader"><aside class="toc" id="toc"></aside><article class="prose">${proseFrom(content[tab]) || `<div class="empty-state">這一頁還沒有內容。</div>`}</article></div>`;
    }

    render(
      `
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/">所有科目</a><span class="sep">/</span>${parentCrumb(subj.meta)}<a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span><span>第 ${c.idx} 章</span></nav>
        <header class="ch-head">
          <div class="eyebrow">Ch.${pad2(c.idx)} · ${esc(c.week || "")} · ${esc(c.teacher || "")}</div>
          <h1 class="display h-l">${esc(c.title)}</h1>
          <div class="en">${esc(c.en || "")}</div>
          <div class="ch-meta">
            ${c.pill ? `<span class="pill line">${esc(c.pill)}</span>` : c.done ? `<span class="pill line">${ic("check")}${esc(c.done)}</span>` : c.slides ? `<span class="pill good"><span class="dot"></span>已上課</span>` : `<span class="pill warn"><span class="dot"></span>未上課・依去年共筆與考古</span>`}
            <span class="pill line">考古 ${st.exam} 題</span>
            <span class="pill line">可練習 ${st.total} 題</span>
            <span class="pill line">掌握 ${st.mastery}%</span>
            <button class="btn sm ${read.has(cid) ? "" : "ghost"}" id="readBtn" type="button" aria-pressed="${read.has(cid)}" style="margin-left:auto">${ic("check")}${read.has(cid) ? "已讀" : "標記為已讀"}</button>
          </div>
        </header>
      </div>
      <div class="ch-tabs"><div class="wrap"><nav class="seg" aria-label="章節分頁">
        ${subjTabs(subj)
          .map(
            ([k, t, icn]) =>
              `<a href="#/s/${sid}/c/${cid}/${k}"${k === tab ? ' aria-current="page"' : ""}>${ic(icn)}${t}</a>`,
          )
          .join("")}
      </nav><nav class="seg ch-step" aria-label="切換章節">
        ${prev ? `<a href="#/s/${sid}/c/${prev.id}/${tab}" title="上一章：Ch.${pad2(prev.idx)} ${esc(prev.title)}" aria-label="上一章：${esc(prev.title)}">${ic("chevL")}<span>上一章</span></a>` : `<span class="off" aria-hidden="true">${ic("chevL")}<span>上一章</span></span>`}
        ${next ? `<a href="#/s/${sid}/c/${next.id}/${tab}" title="下一章：Ch.${pad2(next.idx)} ${esc(next.title)}" aria-label="下一章：${esc(next.title)}"><span>下一章</span>${ic("chevR")}</a>` : `<span class="off" aria-hidden="true"><span>下一章</span>${ic("chevR")}</span>`}
      </nav></div></div>
      <div class="wrap">
        ${body}
        <nav class="pager" aria-label="上一章 / 下一章">
          ${prev ? `<a class="card" href="#/s/${sid}/c/${prev.id}/${tab}"><span class="eyebrow">← 上一章 · Ch.${pad2(prev.idx)}</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
          ${next ? `<a class="card next" href="#/s/${sid}/c/${next.id}/${tab}"><span class="eyebrow">下一章 · Ch.${pad2(next.idx)} →</span><b>${esc(next.title)}</b></a>` : ""}
        </nav>
        <p class="small muted" style="margin-top:28px">內容有誤？<a href="#/report?${qs({ sid, where: `${c.title}／${TABS.find((t) => t[0] === tab)?.[1] || tab}` })}">回報這一頁</a></p>
      </div>`,
      () => {
        buildToc(subj, cid, tab);
        bindTips($app);
        hydrateFigs($app, subj).then(() => q.find && findInPage(q.find));
        if (q.fig && subj.figById[q.fig]) openFigZoom(subj, q.fig);
        $("#readBtn").addEventListener("click", (e) => {
          const r = getRead(sid);
          const on = !r.has(cid);
          on ? r.add(cid) : r.delete(cid);
          store.set(K.read(sid), [...r]);
          const b = e.currentTarget;
          b.setAttribute("aria-pressed", on);
          b.classList.toggle("ghost", !on);
          b.innerHTML = `${ic("check")}${on ? "已讀" : "標記為已讀"}`;
          toast(on ? "已標記為已讀" : "已取消已讀");
        });
      },
    );
  }
  const panelHead = (eyebrow, link, label) =>
    `<div class="section-head" style="margin-bottom:12px"><div><div class="eyebrow">${eyebrow}</div></div><a class="small" href="${link}">${label} →</a></div>`;
  // 本章的速記卡（@ch 含本章）
  async function chapterSheetPanel(subj, cid) {
    const cards = (await loadSheet(subj)).filter((c) => c.ch.includes(cid));
    if (!cards.length)
      return `<div class="empty-state" style="padding-top:36px">這一章還沒有速記表。</div>`;
    return `<section class="sheet-wrap">${panelHead(`速記 · ${cards.length} 張表`, `#/s/${subj.meta.id}/sheet`, "全部速記表")}<div class="sheet">${cards.map((c, i) => sheetCardHTML(subj, c, i)).join("")}</div></section>`;
  }
  // 本章手繪觀念圖（上課 slides 圖在 slides 分頁）
  function chapterFigsPanel(subj, cid) {
    const figs = (subj.figs || []).filter(
      (f) => f.chapter === cid && !isSlide(f),
    );
    if (!figs.length)
      return `<div class="empty-state" style="padding-top:36px">這一章還沒有觀念圖。</div>`;
    return `<section class="section" style="padding-top:28px">${panelHead(`觀念圖 · ${figs.length} 張`, `#/s/${subj.meta.id}/sheet/figs`, "全部觀念圖")}<div class="fig-gallery">${figs.map((f) => figCardHTML(subj, f)).join("")}</div></section>`;
  }
  // 搜尋結果跳到段落：比對去掉空白後的文字
  const squash = (t) =>
    String(t || "")
      .replace(/\s+/g, "")
      .toLowerCase();
  function findInPage(needle) {
    const want = squash(needle);
    if (!want) return;
    const el = $$(
      ".prose :is(h2, h3, li, tr, p, blockquote), .sheet :is(h2, li, tr, p)",
      $app,
    ).find((e) => squash(e.textContent).includes(want));
    if (!el) return;
    el.scrollIntoView({
      block: "center",
      behavior: REDUCED ? "auto" : "smooth",
    });
    el.classList.remove("find-flash");
    void el.offsetWidth;
    el.classList.add("find-flash");
  }
  function proseFrom(md) {
    if (!md || !md.trim()) return "";
    let html = mdToHTML(md);
    // 第一個 h1 與頁首重複 → 改為小標
    html = html.replace(
      /^\s*<h1[^>]*>(.*?)<\/h1>/,
      (_, t) => `<p class="eyebrow" style="margin-bottom:1.6em">${t}</p>`,
    );
    return html;
  }
  function buildToc(subj, cid, tab) {
    const toc = $("#toc");
    if (!toc) return;
    const hs = $$(".prose h2, .prose h3", $app);
    const m = subj?.meta;
    const multi = (m?.chapters.length || 0) > 1;
    if (hs.length < 3 && !multi) {
      toc.remove();
      $(".reader")?.style.setProperty("grid-template-columns", "1fr");
      return;
    }
    // 上層：切換章節（依課程分組），下層：本頁標題
    const cur_ = subj?.chMap[cid];
    const chPick = multi
      ? `<div class="toc-ch">
          <button type="button" class="toc-ch-btn" aria-expanded="false" aria-controls="tocChList"><span class="toc-ch-cur"><span class="eyebrow">章節</span><b><span class="mono">Ch.${pad2(cur_.idx)}</span> ${esc(cur_.title)}</b></span>${ic("chevR")}</button>
          <div class="toc-ch-list" id="tocChList" hidden>${(
            m.groups || [{ title: "", chapters: m.chapters.map((c) => c.id) }]
          )
            .map(
              (g) =>
                `${g.title ? `<div class="toc-grp">${esc(g.title)}</div>` : ""}<ol>${g.chapters
                  .map((id) => subj.chMap[id])
                  .filter(Boolean)
                  .map(
                    (c) =>
                      `<li><a class="toc-ch-a${c.id === cid ? " active" : ""}" href="#/s/${m.id}/c/${c.id}/${tab}"${c.id === cid ? ' aria-current="page"' : ""}><span class="mono">${pad2(c.idx)}</span><span>${esc(c.title)}</span></a></li>`,
                  )
                  .join("")}</ol>`,
            )
            .join("")}</div>
        </div>`
      : "";
    const showHs = hs.length >= 3;
    toc.innerHTML = `<button type="button" class="toc-fab" aria-label="目錄" title="目錄" aria-expanded="false" aria-controls="tocPop">${ic("list")}</button>
      <div class="toc-pop" id="tocPop" role="dialog" aria-label="目錄">
        <header class="toc-pop-head"><div><div class="eyebrow">目錄</div><div class="toc-cur"></div></div><button class="btn sm ghost toc-x" type="button" aria-label="關閉">${ic("x")}</button></header>
        ${chPick}
        ${showHs ? `<div class="eyebrow toc-sec">本頁目錄</div><ol class="toc-hs">${hs.map((h) => `<li class="lvl${h.tagName[1]}"><a href="#" data-target="${h.id}">${esc(h.textContent.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").trim())}</a></li>`).join("")}</ol>` : ""}
      </div>`;
    const chBtn = $(".toc-ch-btn", toc);
    const chList = $(".toc-ch-list", toc);
    chBtn?.addEventListener("click", () => {
      const v = chList.hidden;
      chList.hidden = !v;
      chBtn.setAttribute("aria-expanded", v ? "true" : "false");
      if (v) $("a.active", chList)?.scrollIntoView({ block: "nearest" });
    });
    // 窄螢幕：目錄收成左上角的浮動小按鈕（像音樂扭蛋），點了展開成浮動面板；寬螢幕：側欄
    const fab = $(".toc-fab", toc);
    const pop = $(".toc-pop", toc);
    const cur = $(".toc-cur", toc);
    const narrow = matchMedia("(max-width: 1000px)");
    const tabs = $(".ch-tabs");
    // 浮動按鈕放在章節分頁列正下方
    const tabsBottom = () =>
      tabs ? parseFloat(getComputedStyle(tabs).top) + tabs.offsetHeight : 64;
    const setOpen = (v) => {
      toc.classList.toggle("open", v);
      fab.setAttribute("aria-expanded", v ? "true" : "false");
      if (v) $("a.active", pop)?.scrollIntoView({ block: "center" });
    };
    const layout = () => {
      toc.style.setProperty("--toc-top", `${tabsBottom() + 12}px`);
      if (!narrow.matches) setOpen(false);
    };
    layout();
    narrow.addEventListener("change", layout);
    onLeave(() => narrow.removeEventListener("change", layout));
    fab.addEventListener("click", () =>
      setOpen(!toc.classList.contains("open")),
    );
    $(".toc-x", toc).addEventListener("click", () => {
      setOpen(false);
      fab.focus();
    });
    const outside = (e) => {
      if (toc.classList.contains("open") && !toc.contains(e.target))
        setOpen(false);
    };
    const esc_ = (e) => {
      if (e.key === "Escape" && toc.classList.contains("open")) {
        setOpen(false);
        fab.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", esc_);
    onLeave(() => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", esc_);
    });
    $$("a[data-target]", toc).forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const el = document.getElementById(a.dataset.target);
        if (!el) return;
        setOpen(false);
        // 上方圖片在捲動途中載入會把標題往下推，捲完後再對齊一次
        const off = () => (narrow.matches ? tabsBottom() + 12 : 140);
        const go = (behavior) =>
          window.scrollTo({
            top: el.getBoundingClientRect().top + scrollY - off(),
            behavior,
          });
        go(REDUCED ? "auto" : "smooth");
        let n = 0;
        const fix = () => {
          if (Math.abs(el.getBoundingClientRect().top - off()) > 4 && n++ < 3) {
            go("auto");
            setTimeout(fix, 250);
          }
        };
        if ("onscrollend" in window)
          addEventListener("scrollend", () => setTimeout(fix, 50), {
            once: true,
          });
        else setTimeout(fix, 900);
      }),
    );
    if (!showHs) {
      $(".toc-cur", toc).textContent = cur_ ? cur_.title : "";
      return;
    }
    const links = new Map(
      $$("a[data-target]", toc).map((a) => [a.dataset.target, a]),
    );
    // 目前段落＝最後一個捲過分頁列／頁首下緣的標題（長段落中間也能顯示）
    let last = null;
    const track = () => {
      const line = (narrow.matches ? tabsBottom() : 140) + 16;
      let h = hs[0];
      for (const x of hs) {
        if (x.getBoundingClientRect().top <= line) h = x;
        else break;
      }
      if (h === last) return;
      last = h;
      links.forEach((a) => a.classList.remove("active"));
      const a = links.get(h.id);
      a?.classList.add("active");
      cur.textContent = a?.textContent || "";
    };
    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), track()));
    };
    track();
    addEventListener("scroll", onScroll, { passive: true });
    onLeave(() => removeEventListener("scroll", onScroll));
  }

  function chapterExamPanel(subj, cid) {
    const list = subj.questions.filter((q) => q.chapter === cid && isExam(q));
    if (!list.length)
      return `<div class="card panel"><h3>去年考古沒有這一章的題目</h3><p class="sub" style="margin:0">下方是依共筆與上課內容整理的預測考點。</p></div>`;
    const srcs = [...new Set(list.map((q) => q.source))];
    const colors = Object.fromEntries(srcs.map((x) => [x, srcColor(subj, x)]));
    const topics = [
      ...countBy(list, (q) => (q.topics || []).filter((t) => t !== "其他")),
    ]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    const patterns = [...countBy(list, (q) => q.pattern || "其他")].sort(
      (a, b) => b[1] - a[1],
    );
    const img = list.filter((q) => q.imageOnly).length;
    const topicRows = topics.map(([t]) => ({
      label: t,
      href: `#/s/${subj.meta.id}/practice?${qs({ ch: cid, topic: t, start: 1, n: 0, mode: "random" })}`,
      segs: srcs.map((s) => ({
        name: s,
        color: colors[s] || "var(--ink-3)",
        v: list.filter((q) => q.source === s && (q.topics || []).includes(t))
          .length,
      })),
    }));
    const patRows = patterns.map(([p, n]) => ({
      label: p,
      segs: [{ name: "題數", color: "var(--ink-2)", v: n }],
    }));
    return `
      <div class="tiles" style="margin-bottom:14px;grid-template-columns:repeat(2,minmax(0,1fr))">
        <div class="tile"><div class="v">${topics.length ? esc(topics[0][1]) : 0}<small> 題 / </small>${list.length}<small> 題</small></div><div class="l">最常考：${topics.length ? esc(topics[0][0]) : "—"}</div></div>
        <div class="tile"><div class="v">${chapterStats(subj, cid).mastery}<small>%</small></div><div class="l">你的掌握度${img ? `（另有 ${img} 題看圖題未收錄）` : ""}</div></div>
      </div>
      <div class="grid2">
        <div class="card panel"><h3>考點出現次數</h3><p class="sub">點一列就能只練這個考點的題目</p>${barChart(topicRows, { series: srcs.map((s) => ({ name: s, color: colors[s] })), tableCaption: "考點" })}</div>
        <div class="card panel"><h3>題型分布</h3><p class="sub">這章老師喜歡怎麼問</p>${barChart(patRows, { tableCaption: "題型" })}</div>
      </div>`;
  }

  // onlyNew：只算、只練沒做過的題目（錯題卡不受影響）
  function chapterPracticePanel(subj, cid, onlyNew) {
    const sid = subj.meta.id;
    const prog = getProg(sid);
    const list = subj.questions.filter(
      (q) => q.chapter === cid && !q.imageOnly && (!onlyNew || !prog[q.id]),
    );
    const st = chapterStats(subj, cid);
    const L = (o) =>
      `#/s/${sid}/practice?${qs(onlyNew && !o.filter && !o.view ? { ...o, filter: "new" } : o)}`;
    const F = (v, t) =>
      `<a href="#/s/${sid}/c/${cid}/practice${v ? `?${qs({ filter: v })}` : ""}"${(v === "new") === !!onlyNew ? ' aria-current="page"' : ""}>${t}</a>`;
    const topics = [
      ...countBy(list, (q) => (q.topics || []).filter((t) => t !== "其他")),
    ].sort((a, b) => b[1] - a[1]);
    const P = (href, icon, title, sub, n) =>
      `<a class="card preset" href="${href}"><span class="ico">${ic(icon)}</span><b>${title}</b><span>${sub}</span>${n !== undefined ? `<span class="mono" style="color:var(--ink)">${n} 題</span>` : ""}</a>`;
    return `<div style="padding-top:36px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><span class="field-label" style="margin:0">篩選</span><nav class="seg" aria-label="篩選題目">${F("", "全部")}${F("new", `沒做過 ${st.total - st.done}`)}</nav></div>
      <div class="presets">
        ${P(L({ ch: cid, src: srcKeys(subj, "exam"), mode: "order", start: 1, n: 0 }), "file", "考古題・依序", "照原考卷順序作答，看詳解", list.filter(isExam).length)}
        ${P(L({ ch: cid, mode: "random", start: 1, n: 0 }), "shuffle", "本章全部・隨機", "考古、課堂題、模擬新題混合", list.length)}
        ${P(L({ ch: cid, src: [srcKeys(subj, "class"), srcKeys(subj, "new")].filter(Boolean).join(","), mode: "random", start: 1, n: 0 }), "bolt", "課堂題＋模擬新題", "依考古出題模式編寫的新題", list.filter((x) => !isExam(x)).length)}
        ${P(L({ ch: cid, filter: "wrong", start: 1, n: 0 }), "rotate", "本章錯題", "只練上次答錯的題目", st.wrong)}
      </div>
      <div class="card panel" style="margin-top:14px">
        <h3>依考點練習</h3><p class="sub">只想加強某個觀念？選一個考點直接開始。</p>
        <div class="chips">${topics.map(([t, n]) => `<a class="chip" href="${L({ ch: cid, topic: t, start: 1, n: 0, mode: "random" })}" style="color:inherit;text-decoration:none">${ic("tag")}${esc(t)}<span class="n">${n}</span></a>`).join("")}</div>
      </div>
      <div class="toolbar" style="margin-top:14px"><a class="btn" href="${L({ ch: cid, view: "cards", mode: "random" })}">${ic("cards")}本章翻卡</a><a class="btn" href="${L({ ch: cid, view: "browse", mode: "order" })}">${ic("eye")}瀏覽本章全部題目（含答案）</a></div>
    </div>`;
  }

  // ------------------------------------------------------------ practice
  function sourceMatcher(subj, src) {
    if (!src) return () => true;
    const keys = new Set(src.split(","));
    const all = sourcesOf(subj);
    if (keys.has("exam"))
      all.filter((s) => s.kind === "exam").forEach((s) => keys.add(s.key));
    return (q) => all.some((s) => keys.has(s.key) && s.match(q));
  }
  function buildPool(subj, q) {
    const sid = subj.meta.id;
    if (q.ids) {
      const want = q.ids.split(",");
      return want.map((id) => subj.qById[id]).filter(Boolean);
    }
    const chs = q.ch ? new Set(q.ch.split(",")) : null;
    const sm = sourceMatcher(subj, q.src);
    const prog = getProg(sid);
    const stars = getStars(sid);
    const kw = (q.kw || "").trim().toLowerCase();
    let pool = subj.questions.filter(
      (x) => !x.imageOnly && (!chs || chs.has(x.chapter)) && sm(x),
    );
    if (q.short === "0") pool = pool.filter((x) => x.type !== "short");
    if (q.topic) pool = pool.filter((x) => (x.topics || []).includes(q.topic));
    const fset = new Set((q.filter || "").split(",").filter(Boolean));
    if (fset.has("new")) pool = pool.filter((x) => !prog[x.id]);
    else if (fset.has("wrong") || fset.has("star"))
      // 答錯過、收藏可以同時選：取兩者的聯集
      pool = pool.filter(
        (x) =>
          (fset.has("wrong") && prog[x.id]?.last === "w") ||
          (fset.has("star") && stars.has(x.id)),
      );
    if (kw)
      pool = pool.filter((x) =>
        `${x.stem} ${(x.options || []).map((o) => o.t).join(" ")} ${(x.topics || []).join(" ")} ${x.explain || ""}`
          .toLowerCase()
          .includes(kw),
      );
    if (q.mode === "random") pool = weightedShuffle(pool, prog);
    return takeUnits(toUnits(subj, pool), parseInt(q.n, 10));
  }

  // 練習區入口：先選科目
  // ------------------------------------------------------------ pages: 小遊戲（出題邏輯在 games.js）
  const GAMES = [
    {
      id: "sudoku",
      name: "數獨",
      en: "Sudoku",
      blurb: "經典 9×9。",
      rules:
        "每一橫列、每一直行、每個 3×3 宮都要剛好放進 1–9 各一次。填錯的數字會變紅並記一次錯誤。",
    },
    {
      id: "killer",
      name: "殺手數獨",
      en: "Killer Sudoku",
      blurb: "開局一個數字都沒有，只有虛線籠子和總和；要會用 45 法則才解得開。",
      rules:
        "規則同數獨；另外每個虛線籠子裡的數字加起來要等於左上角的總和，籠子裡的數字也不能重複。難度比照 sudoku.com 的 expert：開局不給任何數字，一定要用 45 法則（任何一橫列、一直行、一宮加起來都是 45）才能起步，但全程不用猜。",
    },
    {
      id: "nonogram",
      name: "數織",
      en: "Nonogram",
      blurb: "15×15 的方格，照著每一行的數字線索畫出圖案。",
      rules:
        "格子外的數字代表那一橫列（由左到右）或那一直行（由上到下）依序有幾段連續塗黑的格子，每段之間至少隔一格空白。每一盤都只靠逐行推理就能解完，不用猜。",
    },
    {
      id: "minesweeper",
      name: "踩地雷",
      en: "Minesweeper",
      blurb: "30×16、99 顆雷，保證不用猜。",
      rules:
        "翻開的數字代表周圍 8 格裡有幾顆雷；把所有不是雷的格子都翻開就贏了。左鍵翻開、右鍵（手機長按）插旗；點已經插滿旗的數字，會一次翻開它周圍剩下的格子。每一盤開局都會先翻開一塊，之後只靠推理就能掃完，不用賭運氣。",
    },
  ];
  const GAME_ART = {
    sudoku: `<svg viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20.3 1v58M39.7 1v58M1 20.3h58M1 39.7h58" stroke="currentColor" stroke-width="1" opacity=".35"/><g font-family="var(--f-serif)" font-size="13" text-anchor="middle" fill="currentColor"><text x="10.7" y="15">5</text><text x="49.3" y="15">3</text><text x="30" y="34.5" fill="var(--violet)">7</text><text x="10.7" y="54">1</text><text x="49.3" y="54" fill="var(--violet)">9</text></g></svg>`,
    killer: `<svg viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><g fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2.5 2" opacity=".75"><path d="M5 5h31v12H17v14H5z"/><path d="M40 5h15v31H40z"/><path d="M21 21h15v15H21zM5 35h12v20H5z"/><path d="M21 40h34v15H21z"/></g><g font-family="var(--f-mono)" font-size="5.5" fill="var(--violet)"><text x="7" y="11">17</text><text x="42" y="11">9</text><text x="23" y="27">6</text><text x="7" y="41">11</text><text x="23" y="46">20</text></g></svg>`,
    minesweeper: `<svg viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20.3 1v58M39.7 1v58M1 20.3h58M1 39.7h58" stroke="currentColor" stroke-width="1" opacity=".35"/><g font-family="var(--f-mono)" font-size="12" font-weight="700" text-anchor="middle"><text x="10.7" y="15" fill="var(--violet)">1</text><text x="30" y="15" fill="var(--violet)">1</text><text x="10.7" y="34.5" fill="var(--good)">2</text><text x="49.3" y="54" fill="var(--violet)">1</text></g><circle cx="49.3" cy="30" r="5" fill="currentColor"/><path d="M49.3 22.5v15M41.8 30h15" stroke="currentColor" stroke-width="1.6"/><path d="M27 46v12M27 46h8l-2 3 2 3h-8" fill="var(--bad)" stroke="var(--bad)" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    nonogram: `<svg viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><rect x="13" y="8" width="8" height="8"/><rect x="39" y="8" width="8" height="8"/><rect x="8" y="16" width="44" height="8" fill="var(--violet)"/><rect x="8" y="24" width="44" height="8" fill="var(--violet)"/><rect x="13" y="32" width="34" height="8"/><rect x="21" y="40" width="18" height="6"/><rect x="26" y="46" width="8" height="6"/></g></svg>`,
  };
  const gameKey = (id) => `sh:game:${id}`;
  const gameCards = () =>
    `<div class="game-cards">${GAMES.map((g) => {
      const s = store.get(gameKey(g.id), null),
        best = store.get("sh:game:best", {})[g.id];
      const meta = [
        s && !s.done
          ? `<span class="pill violet"><span class="dot"></span>進行中 ${fmtTime(s.elapsed)}</span>`
          : "",
        best ? `<span class="pill line">最佳 ${fmtTime(best)}</span>` : "",
      ].join("");
      return `<a class="card game-card" href="#/play/${g.id}">
        <div class="game-art" aria-hidden="true">${GAME_ART[g.id]}</div>
        <div class="eyebrow"><b>${g.en}</b> · Expert</div>
        <h3>${g.name}</h3>
        <p>${g.blurb}</p>
        <div class="game-card-meta">${meta}<span class="go">${s && !s.done ? "繼續玩" : "開始"} ${ic("arrowR")}</span></div>
      </a>`;
    }).join("")}</div>`;
  const gameHintNote = `<p class="game-note small">${ic("help")}<span>四種都只有 <b>Expert</b> 難度。卡關時按「提示」，會告訴你下一步可以從哪一格推起；數織和踩地雷的提示還會先幫你找出放錯的格子 / 插錯的旗。</span></p>`;

  // ------------------------------------------------------------ 音樂扭蛋：選狀態 → 抽一首；連結都是搜尋頁，不會失效
  const MOODS = [
    { id: "all", name: "都可以" },
    { id: "focus", name: "要專心讀書" },
    { id: "sleepy", name: "讀到想睡" },
    { id: "anxious", name: "考前好緊張" },
    { id: "night", name: "熬夜衝刺" },
    { id: "break", name: "休息放空" },
  ];
  // [曲名, 演出者, 適合的狀態, 純音樂?, 一句推薦]
  const TRACKS = [
    [
      "Goldberg Variations, BWV 988: Aria",
      "J.S. Bach · Glenn Gould",
      "focus night",
      1,
      "規律、不搶戲，巴洛克的對位很適合背一長串代謝路徑。",
    ],
    [
      "Music for Airports 1/1",
      "Brian Eno",
      "focus anxious",
      1,
      "環境音樂的始祖，聽著聽著就忘了它在播。",
    ],
    [
      "Gymnopédie No. 1",
      "Erik Satie",
      "focus break",
      1,
      "慢、留白多，適合一張一張慢慢看圖。",
    ],
    [
      "Clair de Lune",
      "Claude Debussy",
      "focus anxious",
      1,
      "月光很溫柔，腦袋太滿的時候先讓它安靜一下。",
    ],
    [
      "Nuvole Bianche",
      "Ludovico Einaudi",
      "focus anxious",
      1,
      "反覆的鋼琴句子，很適合配著寫筆記。",
    ],
    [
      "On the Nature of Daylight",
      "Max Richter",
      "focus anxious",
      1,
      "弦樂慢慢堆上來，讀長篇講義剛好。",
    ],
    [
      "Saman",
      "Ólafur Arnalds",
      "focus night",
      1,
      "安靜的鋼琴，夜深時不會吵到自己。",
    ],
    [
      "Says",
      "Nils Frahm",
      "focus night",
      1,
      "合成器一層層累積，專注度會跟著慢慢上來。",
    ],
    [
      "Aruarian Dance",
      "Nujabes",
      "focus night",
      1,
      "lo-fi 的源頭之一，節奏穩、不分心。",
    ],
    ["Awake", "Tycho", "focus sleepy", 1, "明亮的電子樂，下午的低潮期很好用。"],
    ["Kiara", "Bonobo", "focus night", 1, "溫暖的電子節拍，適合做題目。"],
    [
      "lofi hip hop radio – beats to relax/study to",
      "Lofi Girl",
      "focus night",
      1,
      "那個戴耳機寫作業的女孩，全世界一起陪你讀。",
    ],
    [
      "Merry Christmas Mr. Lawrence",
      "坂本龍一",
      "anxious focus",
      1,
      "旋律熟悉又沉穩，緊張時聽很安心。",
    ],
    [
      "Cello Suite No. 1: Prelude",
      "J.S. Bach · Yo-Yo Ma",
      "anxious focus",
      1,
      "一把大提琴就很完整，呼吸跟著它放慢。",
    ],
    [
      "Weightless",
      "Marconi Union",
      "anxious",
      1,
      "刻意寫得越來越慢的曲子，心跳也會跟著慢下來。",
    ],
    [
      "River Flows in You",
      "Yiruma",
      "anxious break",
      1,
      "簡單乾淨，深呼吸三次再回去讀。",
    ],
    [
      "One Summer's Day",
      "久石讓",
      "anxious break",
      1,
      "《神隱少女》的開場，提醒你考完就放暑假了。",
    ],
    [
      "Summer",
      "久石讓",
      "sleepy break",
      1,
      "《菊次郎的夏天》，輕快到很難繼續打瞌睡。",
    ],
    [
      "The Four Seasons, Summer: III. Presto",
      "Antonio Vivaldi",
      "sleepy",
      1,
      "夏天的暴風雨樂章，比咖啡還醒腦。",
    ],
    [
      "William Tell Overture: Finale",
      "Gioachino Rossini",
      "sleepy",
      1,
      "騎兵進行曲，聽完直接衝下一章。",
    ],
    [
      "Time",
      "Hans Zimmer",
      "night focus",
      1,
      "《全面啟動》的配樂，越來越滿，最後衝刺用。",
    ],
    ["Rhubarb", "Aphex Twin", "night", 1, "深夜的環境電子樂，安靜得剛好。"],
    [
      "Harder, Better, Faster, Stronger",
      "Daft Punk",
      "sleepy night",
      0,
      "歌名就是你現在的讀書進度目標。",
    ],
    [
      "Don't Stop Me Now",
      "Queen",
      "sleepy",
      0,
      "主歌一開始就停不下來，提神首選。",
    ],
    [
      "Eye of the Tiger",
      "Survivor",
      "sleepy",
      0,
      "考前最後一章，拿出拳擊手的氣勢。",
    ],
    [
      "倔強",
      "五月天",
      "sleepy anxious",
      0,
      "「我和我驕傲的倔強」——考試前一晚的主題曲。",
    ],
    [
      "旅行的意義",
      "陳綺貞",
      "anxious break",
      0,
      "輕輕的吉他和人聲，讓緊繃的肩膀放下來。",
    ],
    [
      "Holocene",
      "Bon Iver",
      "anxious night",
      0,
      "很遼闊的一首歌，提醒你一次考試沒那麼大。",
    ],
    [
      "My Jinji",
      "落日飛車",
      "break",
      0,
      "慵懶的 city pop，休息十分鐘剛好一首。",
    ],
    [
      "Don't Know Why",
      "Norah Jones",
      "break",
      0,
      "爵士鋼琴配溫暖的嗓音，放空用。",
    ],
    ["Yellow", "Coldplay", "break", 0, "跟著唱一遍，再回去讀。"],
    [
      "First Love",
      "宇多田ヒカル",
      "break night",
      0,
      "深夜休息時聽，很有氣氛。",
    ],
    ["Feather", "Nujabes", "night", 0, "Nujabes 的經典，深夜衝刺的節奏感。"],
    [
      "Teardrop",
      "Massive Attack",
      "night",
      0,
      "像心跳一樣的鼓聲，夜深了也穩得住。",
    ],
    [
      "Midnight City",
      "M83",
      "night sleepy",
      0,
      "半夜的城市感，撐過最後一個小時。",
    ],
  ].map(([t, a, m, inst, why]) => ({
    t,
    a,
    m: m.split(" "),
    inst: !!inst,
    why,
  }));
  const trackKey = (x) => `${x.t} — ${x.a}`;
  // 併入我的 Spotify（assets/spotify-liked.js 已按讚、assets/spotify-library.js 歌單＋收藏的專輯）
  // 檔案有好幾百 KB，第一次打開扭蛋才載入；同一首歌只留一筆：保留推薦語、補上 Spotify 連結
  let spotifyReady = null;
  const loadSpotify = () =>
    (spotifyReady ||= Promise.all(
      ["spotify-liked", "spotify-library"].map(
        (f) =>
          new Promise((res) => {
            const el = document.createElement("script");
            el.src = `assets/${f}.js?v=${STATIC_V}`;
            el.onload = el.onerror = res;
            document.head.appendChild(el);
          }),
      ),
    ).then(mergeSpotify));
  function mergeSpotify() {
    const byKey = new Map(TRACKS.map((x) => [trackKey(x), x])),
      seen = new Set();
    for (const [t, a, m, inst, sp] of [
      ...(window.SH_LIKED || []),
      ...(window.SH_LIBRARY || []),
    ]) {
      if (seen.has(sp)) continue;
      seen.add(sp);
      const x = { t, a, m: m.split(" "), inst: !!inst, why: "", sp };
      const same = byKey.get(trackKey(x));
      if (same) same.sp ||= sp;
      else (byKey.set(trackKey(x), x), TRACKS.push(x));
    }
  }
  const trackLinks = (x) => {
    const q = encodeURIComponent(`${x.t} ${x.a.replace(/ · /g, " ")}`);
    return `<a class="btn sm" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">YouTube ${ic("arrowUR")}</a><a class="btn sm" href="${x.sp ? `https://open.spotify.com/track/${x.sp}` : `https://open.spotify.com/search/${q}`}" data-app="${x.sp ? `spotify:track:${x.sp}` : `spotify:search:${q}`}" target="_blank" rel="noopener">Spotify ${ic("arrowUR")}</a>`;
  };
  // 有裝 Spotify app 就開 app：先試 spotify: 連結，視窗沒失焦（沒跳出 app）就改開網頁版。
  // 手機也這樣做，因為 Brave 等非預設瀏覽器不一定會把 open.spotify.com 交給 app
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-app]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    let left = false;
    const gone = () => (left = true);
    window.addEventListener("blur", gone, { once: true });
    document.addEventListener("visibilitychange", gone, { once: true });
    location.href = a.dataset.app;
    setTimeout(() => {
      window.removeEventListener("blur", gone);
      document.removeEventListener("visibilitychange", gone);
      if (left) return;
      // 帶 "noopener" 的 window.open 一律回傳 null，判斷不出是否被擋，所以手動切斷 opener
      const w = window.open(a.href, "_blank");
      if (w) w.opener = null;
      else location.href = a.href;
    }, 1200);
  });
  // 右下角一直掛著一顆扭蛋，點了展開成浮動面板；看起來卡關、煩躁或讀很久時，扭蛋會晃一晃、亮個小點提醒
  const musicPanel = () => `
    <a class="gm-drop" id="gmDrop" href="#/play" title="讀很久了，來玩個小遊戲？" aria-label="小遊戲：讀很久了，來玩一盤？" hidden>
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 15h20a9 9 0 0 1 8.7 6.7l2.2 8.6a5.5 5.5 0 0 1-9.5 4.9L32 31H16l-3.4 4.2a5.5 5.5 0 0 1-9.5-4.9l2.2-8.6A9 9 0 0 1 14 15z" fill="var(--card)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 19.5v9M9.5 24h9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="33" cy="21.5" r="2.4" fill="var(--violet)"/><circle cx="37.5" cy="26.5" r="2.4" fill="currentColor"/></svg>
    </a>
    <button type="button" class="mx-nudge" id="mxNudge" title="音樂扭蛋" aria-label="音樂扭蛋">
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 24a19 19 0 0 1 38 0z" fill="var(--violet)"/><path d="M5 24a19 19 0 0 0 38 0z" fill="var(--card)"/><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 24h38" stroke="currentColor" stroke-width="2.4"/><path d="M21 31.5V20.5l9-2v9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="31.5" r="2.6" fill="currentColor"/><circle cx="28" cy="28" r="2.6" fill="currentColor"/><circle cx="16" cy="13" r="2.2" fill="#fff" opacity=".55"/></svg>
    </button>
    <aside class="card mx-pop" id="mxPop" role="dialog" aria-labelledby="mxH" hidden>
      <header class="mx-pop-head">
        <div><div class="eyebrow">Music gacha</div><h2 class="display" id="mxH">音樂扭蛋</h2></div>
        <button class="btn sm ghost" type="button" id="mxClose" aria-label="關閉">${ic("x")}</button>
      </header>
      <p class="small muted mx-reason" id="mxReason">選一個你現在的狀態，抽一首適合的音樂。</p>
      <div class="mx-moods" role="group" aria-label="現在的狀態">${MOODS.map((m) => `<button type="button" class="btn sm" data-mood="${m.id}" aria-pressed="false">${m.name}</button>`).join("")}</div>
      <div class="card mx-card" id="mxCard" aria-live="polite"></div>
      <button class="btn primary mx-draw" type="button" id="mxDraw">${ic("shuffle")}抽一首</button>
      <div id="mxFav"></div>
    </aside>`;
  // 回傳 open(mood, reason)
  function mountMusic() {
    document.body.insertAdjacentHTML("beforeend", musicPanel());
    $("#mxNudge").addEventListener("click", () => {
      $("#bdClose")?.click();
      MoodWatch.go();
    });
    const pop = $("#mxPop"),
      card = $("#mxCard"),
      draw = $("#mxDraw"),
      fav = $("#mxFav");
    let mood = store.get("sh:music:mood", "all"),
      cur = null,
      spin = 0;
    const recent = [];
    const pool = () =>
      TRACKS.filter((x) => mood === "all" || x.m.includes(mood));
    const favs = () => store.get("sh:music:fav", []);
    const isFav = (x) => favs().includes(trackKey(x));
    const paintMoods = () =>
      $$("[data-mood]", pop).forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          b.dataset.mood === mood ? "true" : "false",
        ),
      );
    const paintCard = (x, rolling = false) => {
      if (!x) {
        card.innerHTML = `<p class="mx-empty muted">按「抽一首」開始。</p>`;
        return;
      }
      card.classList.toggle("rolling", rolling);
      card.innerHTML = `
        <div class="eyebrow">${x.m.map((id) => MOODS.find((m) => m.id === id).name).join(" / ")}</div>
        <h3 class="mx-title">${esc(x.t)}</h3>
        <div class="mx-artist">${esc(x.a)}</div>
        ${
          rolling
            ? ""
            : `<p class="mx-why">${x.why ? esc(x.why) : "來自我的 Spotify 收藏。"}</p>
        ${x.sp ? `<iframe class="mx-player" title="Spotify 播放器：${esc(x.t)}" src="https://open.spotify.com/embed/track/${x.sp}" height="80" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>` : ""}
        <div class="mx-links">${trackLinks(x)}<button class="btn sm ghost" type="button" id="mxLike" aria-pressed="${isFav(x)}">${isFav(x) ? "♥ 已收藏" : "♡ 收藏"}</button></div>`
        }`;
      $("#mxLike")?.addEventListener("click", () => {
        const f = favs(),
          k = trackKey(x);
        store.set(
          "sh:music:fav",
          f.includes(k) ? f.filter((y) => y !== k) : [k, ...f],
        );
        // 只更新按鈕，不重畫整張卡片，播放器才不會重新載入
        const b = $("#mxLike"),
          on = isFav(x);
        b.setAttribute("aria-pressed", on);
        b.textContent = on ? "♥ 已收藏" : "♡ 收藏";
        paintFav();
      });
    };
    const paintFav = () => {
      const list = favs()
        .map((k) => TRACKS.find((x) => trackKey(x) === k))
        .filter(Boolean);
      fav.innerHTML = list.length
        ? `<h3 class="mx-fav-h">我的收藏 <span class="muted small">${list.length}</span></h3>
          <ul class="mx-fav">${list.map((x) => `<li><span><b>${esc(x.t)}</b><span class="muted"> · ${esc(x.a)}</span></span><span class="mx-links">${trackLinks(x)}<button class="btn sm ghost" type="button" data-unfav="${esc(trackKey(x))}" aria-label="取消收藏 ${esc(x.t)}">${ic("x")}</button></span></li>`).join("")}</ul>`
        : "";
      $$("[data-unfav]", fav).forEach((b) =>
        b.addEventListener("click", () => {
          store.set(
            "sh:music:fav",
            favs().filter((k) => k !== b.dataset.unfav),
          );
          paintFav();
          if (cur) paintCard(cur);
        }),
      );
    };
    // 抽：避開最近抽過的幾首；有轉場動畫（拉霸那樣快速換曲名）
    const roll = () => {
      const p = pool();
      if (!p.length) return;
      const fresh = p.filter((x) => !recent.includes(x));
      const pick = (fresh.length ? fresh : p)[
        Math.floor(Math.random() * (fresh.length || p.length))
      ];
      recent.push(pick);
      if (recent.length > Math.min(5, p.length - 1)) recent.shift();
      clearInterval(spin);
      draw.disabled = true;
      const done = () => {
        clearInterval(spin);
        draw.disabled = false;
        draw.innerHTML = `${ic("shuffle")}再抽一首`;
        cur = pick;
        paintCard(pick);
      };
      if (REDUCED || p.length < 2) return done();
      let n = 0;
      spin = setInterval(() => {
        if (++n > 9) return done();
        paintCard(p[Math.floor(Math.random() * p.length)], true);
      }, 70);
    };
    const setMood = (m) => {
      mood = m;
      store.set("sh:music:mood", mood);
      paintMoods();
    };
    $$("[data-mood]", pop).forEach((b) =>
      b.addEventListener("click", () => {
        setMood(b.dataset.mood);
        roll();
      }),
    );
    draw.addEventListener("click", roll);
    const close = () => {
      clearInterval(spin);
      draw.disabled = false;
      pop.hidden = true;
      $("#mxNudge").hidden = false;
    };
    $("#mxClose").addEventListener("click", close);
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !pop.hidden) close();
    });
    // 點扭蛋框外面任何地方也會關掉
    addEventListener("pointerdown", (e) => {
      if (!pop.hidden && !e.target.closest?.(".mx-pop, .mx-nudge")) close();
    });
    paintMoods();
    paintCard(null);
    paintFav();
    // 第一次打開扭蛋就先跟 Spotify 播放器用到的主機建立連線，抽到歌時載入比較快
    const warmSpotify = () => {
      if (warmSpotify.done) return;
      warmSpotify.done = true;
      // 播放器頁面和圖片是一般請求，embed-cdn 的 script 兩種都可能，所以兩種連線都先開
      for (const [h, cors] of [
        ["https://open.spotify.com", false],
        ["https://embed-cdn.spotifycdn.com", false],
        ["https://embed-cdn.spotifycdn.com", true],
        ["https://image-cdn-ak.spotifycdn.com", false],
      ])
        document.head.insertAdjacentHTML(
          "beforeend",
          `<link rel="preconnect" href="${h}"${cors ? " crossorigin" : ""}>`,
        );
    };
    return async (m, reason) => {
      warmSpotify();
      $("#mxNudge").hidden = true;
      $("#mxReason").textContent =
        reason || "選一個你現在的狀態，抽一首適合的音樂。";
      pop.hidden = false;
      setMood(m || mood);
      draw.disabled = true;
      await loadSpotify();
      draw.disabled = false;
      paintFav();
      roll();
      draw.focus({ preventScroll: true });
    };
  }

  // 小遊戲：用了 50 分鐘以上或做超過 50 題之後，才會隨機在扭蛋上方冒出一顆搖桿；點了（或自己去玩了）就重新計
  // 什麼時候提醒：連錯 5 題、同一處狂點、連續專心讀了 50 分鐘；面板開著就不提醒，玩小遊戲時不打擾
  const MoodWatch = (() => {
    const LONG = 50 * 60e3,
      IDLE = 2 * 60e3;
    let open = null,
      pending = null,
      studied = 0,
      lastAct = Date.now(),
      wrongRun = 0,
      clicks = [],
      used = 0,
      done = 0;
    const GAME_AFTER = 50 * 60e3,
      GAME_Q = 50;
    let gameTimer = null;
    const gameReset = () => {
      used = 0;
      done = 0;
      clearTimeout(gameTimer);
      $("#gmDrop").hidden = true;
    };
    // 達標後每次檢查 1/500 的機率冒出來（計時每 30 秒一次、答題每題一次）
    const gameRoll = () => {
      const g = $("#gmDrop");
      if (!g || !g.hidden || location.hash.startsWith("#/play")) return;
      if ((used >= GAME_AFTER || done > GAME_Q) && Math.random() < 1 / 500) {
        g.hidden = false;
        // 30 秒沒點就自己收起來（不重新計，之後還可能再冒出來）
        clearTimeout(gameTimer);
        gameTimer = setTimeout(() => (g.hidden = true), 30e3);
      }
    };
    const quiet = () =>
      location.hash.startsWith("#/play") || !$("#mxPop").hidden;
    const label = (text) => {
      const n = $("#mxNudge");
      n.title = text;
      n.setAttribute(
        "aria-label",
        text === "音樂扭蛋" ? text : `音樂扭蛋：${text}`,
      );
    };
    const nudge = (mood, text, reason) => {
      if (quiet()) return;
      pending = { mood, reason };
      label(text);
      // 重新觸發晃動動畫
      const n = $("#mxNudge");
      n.classList.remove("ping");
      void n.offsetWidth;
      n.classList.add("ping");
    };
    const init = () => {
      open = mountMusic();
      mountBoardFab();
      $("#gmDrop").addEventListener("click", gameReset);
      addEventListener("hashchange", () => {
        if (location.hash.startsWith("#/play")) gameReset();
      });
      const touch = () => (lastAct = Date.now());
      addEventListener("keydown", touch);
      addEventListener("scroll", touch, { passive: true });
      addEventListener("pointerdown", (e) => {
        touch();
        // 彩蛋本來就要連點，不算煩躁
        if (
          e.target.closest?.(
            ".mx-pop, .mx-nudge, input, textarea, select, #plate, .site-footer .sig, .masthead .logo, #themeBtn",
          )
        )
          return;
        const now = Date.now();
        clicks = clicks.filter(
          (c) =>
            now - c.t < 1200 &&
            Math.hypot(c.x - e.clientX, c.y - e.clientY) < 40,
        );
        clicks.push({ t: now, x: e.clientX, y: e.clientY });
        if (clicks.length >= 5) {
          clicks = [];
          nudge(
            "anxious",
            "好像有點煩？先聽首歌喘口氣",
            "看起來有點卡住了。先深呼吸，聽首歌再回來。",
          );
        }
      });
      setInterval(() => {
        if (
          document.hidden ||
          Date.now() - lastAct > IDLE ||
          location.hash.startsWith("#/play")
        )
          return;
        studied += 30e3;
        used += 30e3;
        gameRoll();
        if (studied < LONG) return;
        studied = 0;
        const h = new Date().getHours(),
          late = h >= 23 || h < 5;
        nudge(
          late ? "night" : "break",
          `讀了 ${LONG / 60e3} 分鐘了，休息一下？`,
          `已經專心讀了 ${LONG / 60e3} 分鐘${late ? "，夜深了" : ""}。站起來動一動，配一首歌。`,
        );
      }, 30e3);
    };
    return {
      init,
      answer(ok) {
        done++;
        gameRoll();
        // 連錯五題才跳扭蛋，答對一題就重新計算
        wrongRun = ok ? 0 : wrongRun + 1;
        if (wrongRun >= 5) {
          wrongRun = 0;
          nudge(
            "anxious",
            "連錯五題了，換個心情？",
            "連錯幾題很正常，先聽首歌放鬆一下，等等再回來看詳解。",
          );
        }
      },
      go() {
        open(pending?.mood, pending?.reason);
        pending = null;
        label("音樂扭蛋");
        $("#mxNudge").classList.remove("ping");
      },
    };
  })();

  // 小遊戲最長連續玩 20 分鐘：在 #/play 底下（大廳＋各遊戲、分頁看得到時）累計，時間到倒數 5 秒，
  // 自動回到進小遊戲前的學習 / 閱讀頁面。離開小遊戲滿 10 分鐘才重新計，馬上點回來會直接再倒數。
  const PlayLimit = (() => {
    const LIMIT = 20 * 60e3,
      GAP = 10 * 60e3,
      SECS = 5,
      K = "sh:play:clock",
      KB = "sh:play:back";
    const isPlay = (h) => /^#\/play(\/|\?|$)/.test(h || "");
    const read = () => {
      try {
        return JSON.parse(ss.get(K)) || { used: 0, away: 0 };
      } catch {
        return { used: 0, away: 0 };
      }
    };
    let st = read(),
      last = 0,
      cd = null;
    const save = () => ss.set(K, JSON.stringify(st));
    const back = () => {
      const b = ss.get(KB);
      return b && !isPlay(b) ? b : "#/";
    };
    const cancel = () => {
      if (!cd) return;
      clearInterval(cd.t);
      cd.el.remove();
      cd = null;
    };
    const countdown = () => {
      if (cd) return;
      const el = document.createElement("div");
      el.className = "play-limit";
      el.setAttribute("role", "alertdialog");
      el.setAttribute("aria-live", "assertive");
      el.innerHTML = `<div class="play-limit-card"><div class="eyebrow">Time's up</div><h2 class="display">連續玩 ${LIMIT / 60e3} 分鐘了</h2><p>休息一下，回去繼續讀吧！</p><b class="num" id="plN">${SECS}</b><p class="small">秒後自動回到剛剛的頁面</p><a class="btn primary" href="${esc(back())}">現在就回去</a></div>`;
      document.body.appendChild(el);
      let n = SECS;
      cd = {
        el,
        t: setInterval(() => {
          if (--n > 0) return void ($("#plN").textContent = n);
          const to = back();
          cancel();
          location.hash = to;
        }, 1000),
      };
    };
    const tick = () => {
      const now = Date.now();
      if (!isPlay(location.hash)) return void (last = 0);
      if (last && !document.hidden && !cd) st.used += now - last;
      last = now;
      save();
      if (st.used >= LIMIT) countdown();
    };
    const enter = (from) => {
      if (from != null && !isPlay(from)) ss.set(KB, from || "#/");
      if (st.away && Date.now() - st.away >= GAP) st.used = 0;
      st.away = 0;
      last = Date.now();
      save();
      tick();
    };
    const init = () => {
      addEventListener("hashchange", (e) => {
        const from = new URL(e.oldURL).hash,
          to = location.hash;
        if (isPlay(to) && !isPlay(from)) enter(from);
        else if (!isPlay(to) && isPlay(from)) {
          tick();
          cancel();
          st.away = Date.now();
          save();
        }
      });
      if (isPlay(location.hash)) enter(null);
      setInterval(tick, 1000);
      document.addEventListener("visibilitychange", () => {
        last = 0;
        tick();
      });
    };
    return { init, LIMIT };
  })();

  async function pageGames() {
    setChrome(null, "play");
    render(`
      <div class="wrap">
        <header style="padding-top:28px">
          <div class="eyebrow">Take a break</div>
          <h1 class="display h-l" style="margin-top:12px">讀累了？來玩小遊戲</h1>
          <p class="lede">四種邏輯謎題，每盤隨機產生、保證只靠推理就能解完。</p>
        </header>
        <div class="section" style="padding-top:32px">${gameCards()}${gameHintNote}</div>
      </div>`);
  }

  // 出題放在 Web Worker，殺手數獨要算好一陣子也不會卡住畫面；Worker 開不起來（例如 file://）就直接算
  let gameWorker = null;
  const stopGameWorker = () => {
    gameWorker?.terminate();
    gameWorker = null;
  };
  function generateGame(id) {
    stopGameWorker();
    const direct = () =>
      new Promise((res, rej) =>
        setTimeout(() => {
          try {
            res(window.SH_GAMES[id].generate());
          } catch (e) {
            rej(e);
          }
        }, 30),
      );
    try {
      gameWorker = new Worker(
        document.querySelector('script[src*="games.js"]').src,
      );
    } catch {
      return direct();
    }
    const w = gameWorker;
    return new Promise((res, rej) => {
      w.onmessage = (e) => {
        stopGameWorker();
        e.data.ok ? res(e.data.game) : rej(new Error(e.data.error));
      };
      w.onerror = (e) => {
        e.preventDefault();
        stopGameWorker();
        direct().then(res, rej);
      };
      w.postMessage(id);
    });
  }

  function newGameState(id, g) {
    const base = { hints: 0, elapsed: 0, done: false };
    if (id === "minesweeper") {
      const MS = window.SH_GAMES.minesweeper,
        open = Array(g.W * g.H).fill(0);
      MS.open(g.W, g.H, MS.numbers(g.W, g.H, g.mines), open, g.start);
      return {
        ...g,
        ...base,
        open,
        flag: Array(g.W * g.H).fill(0),
        err: [],
        mistakes: 0,
        boom: -1,
        prev: null,
      };
    }
    if (id === "nonogram")
      return { ...g, ...base, cells: Array(g.W * g.H).fill(0), err: [] };
    const puzzle = g.puzzle || Array(81).fill(0);
    return {
      ...base,
      puzzle,
      solution: g.solution,
      cages: g.cages || null,
      vals: puzzle.slice(),
      notes: Array(81).fill(0),
      locked: Array(81).fill(0),
      mistakes: 0,
      sel: -1,
      notesMode: false,
    };
  }

  async function pageGame(id) {
    const meta = GAMES.find((g) => g.id === id);
    setChrome(null, "play");
    const sudokuLike = id === "sudoku" || id === "killer",
      hasMiss = id !== "nonogram";
    render(`
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/play">小遊戲</a><span class="sep">/</span><span>${meta.name}</span></nav>
        <header class="game-head">
          <div>
            <div class="eyebrow"><b>${meta.en}</b> · Expert</div>
            <h1 class="display h-l" style="margin-top:12px">${meta.name}</h1>
          </div>
          <div class="game-stats">
            <div class="fact"><b class="num" id="gTime">0:00</b><span>時間</span></div>
            <div class="fact"><b class="num" id="gHints">0</b><span>提示</span></div>
            ${hasMiss ? `<div class="fact"><b class="num" id="gMiss">0</b><span>錯誤</span></div>` : ""}
            ${id === "minesweeper" ? `<div class="fact"><b class="num" id="gMines">0</b><span>剩餘地雷</span></div>` : ""}
            <button class="btn sm" type="button" id="gNew">${ic("shuffle")}新的一盤</button>
          </div>
        </header>
        <div class="game-layout${id === "minesweeper" ? " wide" : ""}">
          <div class="game-board-wrap"><div id="gBoard"></div></div>
          <aside class="game-side" id="gSide"></aside>
        </div>
        <details class="game-rules"><summary>${ic("help")}玩法</summary><p>${meta.rules}</p></details>
      </div>`);

    const board = $("#gBoard"),
      side = $("#gSide"),
      newBtn = $("#gNew");
    let S = store.get(gameKey(id), null);
    let alive = true,
      dispose = null,
      last = 0,
      ticks = 0;
    const save = () => S && store.set(gameKey(id), S);
    const tick = () => {
      const now = performance.now();
      if (S && !S.done && !(S.boom >= 0) && last && !document.hidden)
        S.elapsed += now - last;
      last = document.hidden ? 0 : now;
      $("#gTime").textContent = fmtTime(S?.elapsed || 0);
      if (++ticks % 10 === 0) save();
    };
    const timer = setInterval(tick, 500);
    const onVis = () => {
      tick();
      save();
    };
    document.addEventListener("visibilitychange", onVis);
    onLeave(() => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
      tick();
      save();
      dispose?.();
      stopGameWorker();
    });

    const stats = () => {
      $("#gHints").textContent = S.hints;
      if (hasMiss) $("#gMiss").textContent = S.mistakes;
    };
    const winPanel = () => {
      const best = store.get("sh:game:best", {})[id];
      side.innerHTML = `<div class="card game-win">
        <div class="eyebrow">Solved</div>
        <h2 class="display h-m">完成！</h2>
        <div class="game-win-facts">
          <div class="fact"><b class="num">${fmtTime(S.elapsed)}</b><span>用時</span></div>
          <div class="fact"><b class="num">${S.hints}</b><span>提示</span></div>
          ${hasMiss ? `<div class="fact"><b class="num">${S.mistakes}</b><span>錯誤</span></div>` : ""}
        </div>
        <p class="small muted">${best && Math.round(S.elapsed) <= best ? "這是你目前最快的紀錄。" : best ? `最佳紀錄 ${fmtTime(best)}。` : ""}休息夠了就回去讀書吧。</p>
        <div class="game-tools"><button class="btn primary" type="button" data-again>${ic("shuffle")}再來一盤</button><a class="btn" href="#/">回首頁</a></div>
      </div>`;
      side
        .querySelector("[data-again]")
        .addEventListener("click", () => fresh());
    };
    const finish = () => {
      S.done = true;
      S.sel = -1;
      tick();
      save();
      const best = store.get("sh:game:best", {});
      if (!best[id] || S.elapsed < best[id]) {
        best[id] = Math.round(S.elapsed);
        store.set("sh:game:best", best);
      }
      board.classList.add("solved");
      winPanel();
      toast(`完成！用時 ${fmtTime(S.elapsed)}`);
    };
    const ui = {
      board,
      side,
      save,
      stats,
      finish,
      again: () => fresh(),
      msg: (html) => {
        const m = $("#gMsg");
        if (m) m.innerHTML = html;
      },
    };
    const start = () => {
      dispose?.();
      board.classList.remove("solved");
      newBtn.disabled = false;
      stats();
      dispose = (
        sudokuLike
          ? mountSudoku
          : id === "nonogram"
            ? mountNonogram
            : mountMinesweeper
      )(id, S, ui);
      if (S.done) {
        board.classList.add("solved");
        winPanel();
      }
    };
    const fresh = async () => {
      dispose?.();
      dispose = null;
      S = null;
      newBtn.disabled = true;
      board.className = "game-loading";
      board.innerHTML = `<div class="boot" aria-label="出題中"><span></span><span></span><span></span></div><p class="small muted">${id === "killer" ? "正在出一盤唯一解的殺手數獨，可能要幾秒⋯" : "出題中⋯"}</p>`;
      side.innerHTML = "";
      let g;
      try {
        g = await generateGame(id);
      } catch (e) {
        if (!alive) return;
        board.innerHTML = `<p>出題失敗：<span class="mono">${esc(e.message)}</span></p><button class="btn" type="button" id="gRetry">${ic("rotate")}再試一次</button>`;
        $("#gRetry").addEventListener("click", () => fresh());
        return;
      }
      if (!alive) return;
      S = newGameState(id, g);
      save();
      start();
    };
    let armed = 0;
    newBtn.addEventListener("click", () => {
      if (S && !S.done && S.elapsed > 15e3 && !armed) {
        newBtn.innerHTML = `${ic("alert")}再按一次放棄這盤`;
        armed = setTimeout(() => {
          armed = 0;
          newBtn.innerHTML = `${ic("shuffle")}新的一盤`;
        }, 3000);
        return;
      }
      clearTimeout(armed);
      armed = 0;
      newBtn.innerHTML = `${ic("shuffle")}新的一盤`;
      fresh();
    });
    if (S) start();
    else fresh();
  }

  const gameKeyOK = (e) =>
    $("#cmdk").hidden && !e.target.matches?.("input, textarea, select");

  // 數獨 / 殺手數獨：回傳 dispose
  function mountSudoku(id, S, ui) {
    const GM = window.SH_GAMES,
      killer = id === "killer",
      { board, side } = ui;
    const cageOf = new Int16Array(81).fill(-1),
      cageHead = new Map();
    if (killer)
      S.cages.forEach((c, k) => {
        c.cells.forEach((i) => (cageOf[i] = k));
        cageHead.set(c.cells[0], c.sum);
      });
    board.className = `sd-board${killer ? " killer" : ""}`;
    board.setAttribute("role", "grid");
    board.setAttribute("aria-label", killer ? "殺手數獨盤面" : "數獨盤面");
    board.innerHTML = [...Array(81)]
      .map((_, i) => {
        const r = (i / 9) | 0,
          c = i % 9;
        let cls = "sd-cell";
        if (c === 2 || c === 5) cls += " bx-r";
        if (r === 2 || r === 5) cls += " bx-b";
        let cage = "";
        if (killer) {
          const same = (j, ok) => ok && cageOf[j] === cageOf[i];
          const sides = [
            !same(i - 9, r > 0) && "t",
            !same(i + 1, c < 8) && "r",
            !same(i + 9, r < 8) && "b",
            !same(i - 1, c > 0) && "l",
          ].filter(Boolean);
          cage = `<span class="cage ${sides.join(" ")}"></span>${cageHead.has(i) ? `<span class="cg-sum">${cageHead.get(i)}</span>` : ""}`;
        }
        return `<button type="button" class="${cls}" data-i="${i}" tabindex="-1">${cage}<span class="sd-in"></span></button>`;
      })
      .join("");
    side.innerHTML = `
      <div class="game-msg" id="gMsg" aria-live="polite">${killer ? "開局沒有數字：先找一宮（或一列）裡只差一格沒被籠子包完的地方，用「總和 45」算出那一格；再搭配總和很小或很大的籠子（例如 2 格 = 3 只能是 1、2）往下推。" : "點一格，再按數字或用鍵盤輸入。"}</div>
      <div class="sd-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" class="sd-key" data-d="${d}"><b>${d}</b><small></small></button>`).join("")}</div>
      <div class="game-tools">
        <button class="btn" type="button" id="gUndo">${ic("rotate")}復原</button>
        <button class="btn" type="button" id="gErase">${ic("x")}擦除</button>
        <button class="btn" type="button" id="gNotes" aria-pressed="false">${ic("pen")}筆記</button>
        <button class="btn accent" type="button" id="gHint">${ic("bolt")}提示</button>
      </div>
      <p class="small muted game-keys hide-touch">鍵盤：數字鍵填入、<kbd>Shift</kbd>+數字寫筆記、<kbd>N</kbd> 切換筆記、方向鍵移動、<kbd>Backspace</kbd> 擦除、<kbd>H</kbd> 提示、<kbd>${IS_MAC ? "⌘" : "Ctrl"}</kbd>+<kbd>Z</kbd> 復原</p>`;
    const cells = $$(".sd-cell", board),
      keys = $$(".sd-key", side);
    const undo = [];
    let flash = -1;

    const paint = () => {
      const sv = S.sel >= 0 ? S.vals[S.sel] : 0;
      const peers = new Set(S.sel >= 0 ? GM.peers[S.sel] : []);
      cells.forEach((el, i) => {
        const v = S.vals[i],
          given = S.puzzle[i] > 0;
        el.classList.toggle("given", given);
        el.classList.toggle("hinted", !given && !!S.locked[i]);
        el.classList.toggle("err", !!v && v !== S.solution[i]);
        el.classList.toggle("sel", i === S.sel);
        el.classList.toggle("peer", peers.has(i));
        el.classList.toggle("same", !!sv && v === sv && i !== S.sel);
        el.classList.toggle("flash", i === flash);
        el.lastElementChild.innerHTML = v
          ? `<span class="v">${v}</span>`
          : S.notes[i]
            ? `<span class="nt">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<i>${S.notes[i] & (1 << d) ? d : ""}</i>`).join("")}</span>`
            : "";
        el.setAttribute(
          "aria-label",
          `第 ${((i / 9) | 0) + 1} 橫列第 ${(i % 9) + 1} 直行${killer && cageHead.has(i) ? `，籠子總和 ${cageHead.get(i)}` : ""}：${v || "空白"}`,
        );
      });
      const left = Array(10).fill(9);
      S.vals.forEach((v, i) => v && v === S.solution[i] && left[v]--);
      keys.forEach((k) => {
        const d = +k.dataset.d;
        k.querySelector("small").textContent = left[d] || "";
        k.disabled = !left[d] || S.done;
      });
      const nb = $("#gNotes");
      if (nb) {
        nb.setAttribute("aria-pressed", S.notesMode ? "true" : "false");
        nb.classList.toggle("on", S.notesMode);
      }
      ui.stats();
    };
    const setCell = (ch, i, v, n) => {
      ch.push([i, S.vals[i], S.notes[i]]);
      S.vals[i] = v;
      S.notes[i] = n;
    };
    const clearPeers = (ch, i, d) => {
      for (const j of GM.peers[i])
        if (S.notes[j] & (1 << d))
          setCell(ch, j, S.vals[j], S.notes[j] & ~(1 << d));
    };
    const commit = (ch, track = true) => {
      if (track && ch.length) undo.push(ch);
      ui.save();
      paint();
      if (S.vals.every((v, i) => v === S.solution[i])) {
        ui.finish();
        paint();
      }
    };
    const editable = (i) => !S.done && i >= 0 && !S.puzzle[i] && !S.locked[i];
    const input = (d, asNote = S.notesMode) => {
      const i = S.sel;
      if (!editable(i)) return;
      const ch = [];
      if (asNote) {
        if (S.vals[i]) return;
        setCell(ch, i, 0, S.notes[i] ^ (1 << d));
      } else if (S.vals[i] === d) setCell(ch, i, 0, 0);
      else {
        setCell(ch, i, d, 0);
        if (d !== S.solution[i]) S.mistakes++;
        else clearPeers(ch, i, d);
      }
      flash = -1;
      commit(ch);
    };
    const erase = () => {
      const i = S.sel;
      if (!editable(i) || (!S.vals[i] && !S.notes[i])) return;
      const ch = [];
      setCell(ch, i, 0, 0);
      commit(ch);
    };
    const doUndo = () => {
      const ch = undo.pop();
      if (!ch || S.done) return;
      for (const [i, v, n] of ch.reverse())
        if (!S.locked[i]) ((S.vals[i] = v), (S.notes[i] = n));
      ui.save();
      paint();
    };
    const toggleNotes = () => {
      S.notesMode = !S.notesMode;
      paint();
    };
    const hint = () => {
      if (S.done) return;
      const grid = S.vals.map((v, i) => (v === S.solution[i] ? v : 0));
      const prefer = S.sel >= 0 && !grid[S.sel] ? S.sel : -1;
      const h = killer
        ? GM.killer.hint(grid, S.solution, S.cages, prefer)
        : GM.sudoku.hint(grid, S.solution, prefer);
      if (!h) return;
      const ch = [];
      setCell(ch, h.i, h.d, 0);
      clearPeers(ch, h.i, h.d);
      S.locked[h.i] = 1;
      S.hints++;
      S.sel = flash = h.i;
      const where = `第 ${((h.i / 9) | 0) + 1} 橫列第 ${(h.i % 9) + 1} 直行`;
      ui.msg(
        h.why === "naked"
          ? `<b>${where}</b>：把同一橫列、直行、宮${killer ? "和籠子總和" : ""}已有的數字刪掉後，這格只剩 <b>${h.d}</b>。`
          : h.why === "hidden"
            ? `<b>${h.d}</b> 在這一${h.unit}裡只剩 <b>${where}</b> 能放。`
            : h.why === "cage"
              ? `<b>${where}</b>：列出籠子總和可能的數字組合，再和同列、行、宮交叉排除，這格只能是 <b>${h.d}</b>。`
              : h.why === "rule45"
                ? h.kind === "in"
                  ? `<b>45 法則</b>：${h.region}加起來是 ${45 * h.n}，扣掉完整落在裡面的籠子（共 ${h.inner}），剩下沒被包住的格子總和是 ${h.total}${h.known ? `，再扣掉已填的 ${h.known}` : ""} → <b>${where}</b> 是 <b>${h.d}</b>。`
                  : `<b>45 法則</b>：${h.region}加起來是 ${45 * h.n}；跨出去的籠子伸到外面的格子，總和是 ${h.total}${h.known ? `，扣掉已填的 ${h.known}` : ""} → <b>${where}</b> 是 <b>${h.d}</b>。`
                : `這一步需要進階技巧，直接揭曉 <b>${where}</b> 是 <b>${h.d}</b>。`,
      );
      commit(ch, false);
    };

    const onClick = (e) => {
      const el = e.target.closest(".sd-cell");
      if (!el || S.done) return;
      S.sel = +el.dataset.i;
      flash = -1;
      paint();
    };
    board.addEventListener("click", onClick);
    keys.forEach((k) => k.addEventListener("click", () => input(+k.dataset.d)));
    $("#gUndo").addEventListener("click", doUndo);
    $("#gErase").addEventListener("click", erase);
    $("#gNotes").addEventListener("click", toggleNotes);
    $("#gHint").addEventListener("click", hint);
    const MOVE = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 };
    const onKey = (e) => {
      if (!gameKeyOK(e) || S.done) return;
      if (e.metaKey || e.ctrlKey) {
        if (e.key.toLowerCase() === "z") {
          e.preventDefault();
          doUndo();
        }
        return;
      }
      if (e.altKey) return;
      const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
      if (m) {
        e.preventDefault();
        input(+m[1], e.shiftKey || S.notesMode);
      } else if (MOVE[e.key]) {
        e.preventDefault();
        const i = S.sel < 0 ? 40 : S.sel,
          d = MOVE[e.key],
          n = i + d;
        if (
          n < 0 ||
          n > 80 ||
          (d === -1 && i % 9 === 0) ||
          (d === 1 && i % 9 === 8)
        )
          return;
        S.sel = n;
        paint();
      } else if (["Backspace", "Delete", "0"].includes(e.key)) {
        e.preventDefault();
        erase();
      } else if (e.key === "n" || e.key === "N") toggleNotes();
      else if (e.key === "h" || e.key === "H") hint();
    };
    addEventListener("keydown", onKey);
    paint();
    return () => {
      removeEventListener("keydown", onKey);
      board.removeEventListener("click", onClick);
    };
  }

  // 踩地雷：open 1 = 已翻開、flag 1 = 插旗、boom = 踩到的那格（-1 = 沒踩到）、prev = 踩雷前的 open（退回用）
  function mountMinesweeper(id, S, ui) {
    const MS = window.SH_GAMES.minesweeper,
      { board, side } = ui,
      { W, H, N } = S;
    const num = MS.numbers(W, H, S.mines);
    // 窄螢幕把盤面轉成直的（16 寬 × 30 高）；資料仍照 W×H 存，只換顯示位置
    let tall = null,
      DW = W,
      DH = H,
      cells = [],
      mode = 1,
      cur = -1,
      flash = -1,
      hl = [];
    const at = (x, y) => (tall ? x * W + y : y * W + x);
    const pos = (i) => {
      const r = (i / W) | 0,
        c = i % W;
      return tall ? [r, c] : [c, r];
    };
    board.className = "ms-board";
    board.setAttribute("role", "grid");
    board.setAttribute("aria-label", `踩地雷 ${W}×${H} 盤面，${N} 顆雷`);
    board.tabIndex = 0;

    const fit = () => {
      const avail = board.parentElement.clientWidth;
      if (tall !== avail < 520) {
        tall = avail < 520;
        [DW, DH] = tall ? [H, W] : [W, H];
        board.style.gridTemplateColumns = `repeat(${DW}, var(--cs))`;
        let html = "";
        for (let y = 0; y < DH; y++)
          for (let x = 0; x < DW; x++)
            html += `<div class="ms-cell" data-i="${at(x, y)}"></div>`;
        board.innerHTML = html;
        cells = [];
        $$(".ms-cell", board).forEach((el) => (cells[+el.dataset.i] = el));
        paint();
      }
      const cs = Math.floor((avail - 4 - (DW - 1)) / DW);
      board.style.setProperty("--cs", `${Math.max(16, Math.min(32, cs))}px`);
    };
    const flags = () => S.flag.reduce((a, b) => a + b, 0);
    const paint = () => {
      const err = new Set(S.err),
        lit = new Set(hl),
        over = S.boom >= 0;
      cells.forEach((el, i) => {
        const o = S.open[i],
          n = num[i];
        let cls = "ms-cell";
        if (o) cls += ` o n${n}`;
        else if (S.flag[i] || (S.done && S.mines[i]))
          cls += over && !S.mines[i] ? " fl err" : " fl";
        else if (over && S.mines[i]) cls += " mine";
        if (i === S.boom) cls += " mine boom";
        if (err.has(i)) cls += " err";
        if (lit.has(i)) cls += " hl";
        if (i === flash) cls += " flash";
        if (i === cur) cls += " cur";
        if (el.className !== cls) {
          el.className = cls;
          el.innerHTML = o && n > 0 ? n : cls.includes(" fl") ? ic("flag") : "";
        }
        const [x, y] = pos(i);
        el.setAttribute(
          "aria-label",
          `第 ${y + 1} 橫列第 ${x + 1} 直行：${o ? (n ? `數字 ${n}` : "空白") : S.flag[i] ? "插旗" : "未翻開"}`,
        );
      });
      const m = $("#gMines");
      if (m) m.textContent = N - flags();
      ui.stats();
    };
    const sideHTML = () =>
      S.boom >= 0
        ? `<div class="card game-win ms-lose">
            <div class="eyebrow">Boom</div>
            <h2 class="display h-m">踩到雷了</h2>
            <p class="small muted">每一盤都能只靠推理解完，這一步其實可以算出來。要退回去再想想，還是重新開一盤？</p>
            <div class="game-tools"><button class="btn primary" type="button" id="gBack">${ic("rotate")}退回這一步</button><button class="btn" type="button" id="gAgain">${ic("shuffle")}再來一盤</button></div>
          </div>`
        : `<div class="game-msg" id="gMsg" aria-live="polite">從開局翻開的那一塊邊緣開始：數字周圍還沒翻開的格子剛好等於數字時，那些都是雷。</div>
          <div class="seg ms-mode" role="group" aria-label="點格子時">
            <button type="button" data-mode="1" aria-pressed="${mode === 1}">翻開</button>
            <button type="button" data-mode="2" aria-pressed="${mode === 2}">${ic("flag")}插旗</button>
          </div>
          <div class="game-tools"><button class="btn accent" type="button" id="gHint">${ic("bolt")}提示</button></div>
          <p class="small muted game-keys">${IS_TOUCH ? "長按格子可以直接插旗。" : "右鍵插旗；點插滿旗的數字會翻開周圍剩下的格子。鍵盤：方向鍵移動、<kbd>Space</kbd> 翻開、<kbd>F</kbd> 插旗、<kbd>H</kbd> 提示。"}</p>`;
    const renderSide = () => {
      if (S.done) return;
      side.innerHTML = sideHTML();
      $$(".ms-mode button", side).forEach((b) =>
        b.addEventListener("click", () => {
          mode = +b.dataset.mode;
          renderSide();
        }),
      );
      $("#gHint")?.addEventListener("click", hint);
      $("#gAgain")?.addEventListener("click", ui.again);
      $("#gBack")?.addEventListener("click", back);
    };
    const commit = () => {
      ui.save();
      paint();
      if (S.open.filter(Boolean).length === W * H - N) {
        S.flag = S.mines.slice();
        cur = -1;
        hl = [];
        ui.finish();
        paint();
      }
    };

    const reveal = (i) => {
      if (S.done || S.boom >= 0 || S.flag[i]) return;
      let todo = [i];
      // 點已翻開的數字：周圍旗子數剛好等於數字 → 翻開其他鄰格
      if (S.open[i]) {
        const nb = MS.nbrs(W, H, i);
        if (!num[i] || nb.filter((j) => S.flag[j]).length !== num[i]) return;
        todo = nb.filter((j) => !S.open[j] && !S.flag[j]);
        if (!todo.length) return;
      }
      const prev = S.open.slice();
      S.err = [];
      hl = [];
      flash = -1;
      const hit = todo.find((j) => S.mines[j]);
      if (hit !== undefined) {
        S.prev = prev;
        S.boom = hit;
        S.mistakes++;
        ui.save();
        paint();
        renderSide();
        return;
      }
      todo.forEach((j) => MS.open(W, H, num, S.open, j));
      commit();
    };
    const toggleFlag = (i) => {
      if (S.done || S.boom >= 0 || S.open[i]) return;
      S.flag[i] ^= 1;
      S.err = [];
      commit();
    };
    const back = () => {
      S.open = S.prev;
      S.prev = null;
      S.boom = -1;
      ui.save();
      renderSide();
      paint();
    };
    const hint = () => {
      if (S.done || S.boom >= 0) return;
      S.hints++;
      const wrong = [];
      S.flag.forEach((f, i) => f && !S.mines[i] && wrong.push(i));
      if (wrong.length) {
        S.err = wrong;
        hl = [];
        ui.msg(
          `有 <b>${wrong.length}</b> 面旗插錯了，已用紅色標出來。拔掉之後再按一次提示，就會告訴你下一步。`,
        );
        ui.save();
        paint();
        return;
      }
      const [d] = MS.deduce(W, H, N, num, S.open, S.flag);
      let i, mine, why;
      if (d) {
        ({ i, mine } = d);
        hl = d.from;
        const what = mine
          ? "<b>一定是雷</b>，幫你插上旗"
          : "<b>一定安全</b>，幫你翻開";
        why =
          d.from.length === 1
            ? `看標出來的 <b>${num[d.from[0]]}</b>：它周圍${mine ? "還沒翻開的格子數剛好等於還沒找到的雷數" : "的雷都已經插旗了"}，所以這格${what}。`
            : d.from.length === 2
              ? `比較標出來的 <b>${num[d.from[0]]}</b> 和 <b>${num[d.from[1]]}</b>：前者周圍的未知格全被後者包住，扣掉之後多出來的格子${mine ? "全是雷" : "都沒有雷"}，所以這格${what}。`
              : `用全盤剩下的雷數就能推出這格${what}。`;
      } else {
        // 推不出來（玩家旗子還沒插齊時可能發生）→ 直接揭曉一格靠近邊界的安全格
        const safe = S.mines
          .map((m, j) => j)
          .filter((j) => !S.mines[j] && !S.open[j]);
        i =
          safe.find((j) => MS.nbrs(W, H, j).some((n) => S.open[n])) ?? safe[0];
        if (i === undefined) return;
        mine = false;
        hl = [];
        why = "直接揭曉一格安全的格子。";
      }
      if (mine) S.flag[i] = 1;
      else MS.open(W, H, num, S.open, i);
      S.err = [];
      flash = cur = i;
      ui.msg(why);
      commit();
    };

    // 指標：左鍵 / 點一下照模式翻開或插旗；右鍵或長按插旗
    let press = null;
    const onDown = (e) => {
      const el = e.target.closest(".ms-cell");
      if (!el || S.done || S.boom >= 0) return;
      const i = +el.dataset.i;
      cur = i;
      if (e.button === 2) {
        e.preventDefault();
        toggleFlag(i);
        return;
      }
      if (e.button !== 0) return;
      press = {
        i,
        t: setTimeout(() => {
          press = null;
          toggleFlag(i);
          navigator.vibrate?.(15);
        }, 400),
      };
    };
    const onUp = (e) => {
      if (!press) return;
      clearTimeout(press.t);
      const { i } = press;
      press = null;
      if (e.type === "pointercancel") return;
      mode === 2 && !S.open[i] ? toggleFlag(i) : reveal(i);
    };
    const onKey = (e) => {
      if (!gameKeyOK(e) || S.done || S.boom >= 0) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const MOVE = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      if (MOVE[e.key]) {
        e.preventDefault();
        const [x, y] = cur < 0 ? [-1, 0] : pos(cur);
        cur = at(
          Math.min(DW - 1, Math.max(0, x + MOVE[e.key][0])),
          Math.min(DH - 1, Math.max(0, y + MOVE[e.key][1])),
        );
        paint();
      } else if (e.key === " " || e.key === "Enter") {
        if (cur < 0 || (e.target !== board && e.target.matches("button, a")))
          return;
        e.preventDefault();
        reveal(cur);
      } else if ((e.key === "f" || e.key === "F") && cur >= 0) toggleFlag(cur);
      else if (e.key === "h" || e.key === "H") hint();
    };
    const noMenu = (e) => {
      if (e.target.closest(".ms-cell")) e.preventDefault();
    };
    board.addEventListener("pointerdown", onDown);
    board.addEventListener("pointerup", onUp);
    board.addEventListener("pointercancel", onUp);
    board.addEventListener("contextmenu", noMenu);
    addEventListener("keydown", onKey);
    addEventListener("resize", fit);
    renderSide();
    fit();
    return () => {
      clearTimeout(press?.t);
      removeEventListener("keydown", onKey);
      removeEventListener("resize", fit);
      board.removeEventListener("pointerdown", onDown);
      board.removeEventListener("pointerup", onUp);
      board.removeEventListener("pointercancel", onUp);
      board.removeEventListener("contextmenu", noMenu);
    };
  }

  // 數織：cells 0 = 未填、1 = 塗黑、2 = 打叉
  function mountNonogram(id, S, ui) {
    const NG = window.SH_GAMES.nonogram,
      { board, side } = ui,
      { W, H } = S;
    const row = (i) => (i / W) | 0,
      col = (i) => i % W;
    let mode = 1,
      cur = -1,
      flash = -1,
      hl = null;
    const undo = [];
    const maxR = Math.max(...S.rows.map((r) => r.length || 1));
    board.className = "ng-board";
    board.setAttribute("role", "grid");
    board.setAttribute("aria-label", `數織 ${W}×${H} 盤面`);
    board.tabIndex = 0;
    board.style.gridTemplateColumns = `auto repeat(${W}, var(--cs))`;
    const clue = (c) =>
      (c.length ? c : [0]).map((n) => `<span>${n}</span>`).join("");
    const edge = (n, N) => (n % 5 === 4 && n < N - 1 ? " bx" : "");
    let html = `<div class="ng-corner"></div>`;
    S.cols.forEach((c, x) => {
      html += `<div class="ng-clue col${edge(x, W)}" data-col="${x}">${clue(c)}</div>`;
    });
    for (let y = 0; y < H; y++) {
      html += `<div class="ng-clue row${edge(y, H)}" data-row="${y}">${clue(S.rows[y])}</div>`;
      for (let x = 0; x < W; x++)
        html += `<div class="ng-cell${edge(x, W) ? " bx-r" : ""}${edge(y, H) ? " bx-b" : ""}" data-i="${y * W + x}"></div>`;
    }
    board.innerHTML = html;
    side.innerHTML = `
      <div class="game-msg" id="gMsg" aria-live="polite">先從數字加起來接近 15 的行下手，例如 15 格裡的「8」中間 1 格一定是黑的。</div>
      <div class="seg ng-mode" role="group" aria-label="點格子時">
        <button type="button" data-mode="1" aria-pressed="true"><i class="ng-sw f"></i>塗黑</button>
        <button type="button" data-mode="2" aria-pressed="false"><i class="ng-sw x"></i>打叉</button>
      </div>
      <div class="game-tools">
        <button class="btn" type="button" id="gUndo">${ic("rotate")}復原</button>
        <button class="btn accent" type="button" id="gHint">${ic("bolt")}提示</button>
      </div>
      <p class="small muted game-keys">按住拖曳可以一次畫一整排${IS_TOUCH ? "" : "；右鍵直接打叉。鍵盤：方向鍵移動、<kbd>Space</kbd> 塗黑、<kbd>X</kbd> 打叉、<kbd>Backspace</kbd> 清除、<kbd>H</kbd> 提示"}。</p>`;
    const cells = $$(".ng-cell", board),
      rowClues = $$(".ng-clue.row", board),
      colClues = $$(".ng-clue.col", board);

    const fit = () => {
      const avail = board.parentElement.clientWidth;
      const cs = Math.floor(avail / (W + maxR * 0.62 + 0.8));
      board.style.setProperty("--cs", `${Math.max(15, Math.min(30, cs))}px`);
    };
    const runs = (idx) => NG.runsOf(idx.map((i) => (S.cells[i] === 1 ? 1 : 0)));
    const same = (a, b) =>
      (a.length ? a : [0]).join() === (b.length ? b : [0]).join();
    const paint = () => {
      const err = new Set(S.err);
      cells.forEach((el, i) => {
        const v = S.cells[i];
        el.classList.toggle("f", v === 1);
        el.classList.toggle("x", v === 2);
        el.classList.toggle("err", err.has(i));
        el.classList.toggle("flash", i === flash);
        el.classList.toggle("cur", i === cur);
        el.classList.toggle(
          "hl",
          cur >= 0 && (row(i) === row(cur) || col(i) === col(cur)),
        );
      });
      for (let y = 0; y < H; y++) {
        const idx = [...Array(W)].map((_, x) => y * W + x);
        rowClues[y].classList.toggle("done", same(runs(idx), S.rows[y]));
        rowClues[y].classList.toggle(
          "hint",
          hl?.kind === "row" && hl.idx === y,
        );
      }
      for (let x = 0; x < W; x++) {
        const idx = [...Array(H)].map((_, y) => y * W + x);
        colClues[x].classList.toggle("done", same(runs(idx), S.cols[x]));
        colClues[x].classList.toggle(
          "hint",
          hl?.kind === "col" && hl.idx === x,
        );
      }
      ui.stats();
    };
    const solved = () =>
      S.solution.every((s, i) =>
        s === 1 ? S.cells[i] === 1 : S.cells[i] !== 1,
      );
    const commit = (ch, track = true) => {
      if (track && ch.length) undo.push(ch);
      ui.save();
      paint();
      if (solved()) {
        cur = -1;
        ui.finish();
        paint();
      }
    };
    const setCell = (ch, i, v) => {
      if (S.cells[i] === v) return;
      ch.push([i, S.cells[i]]);
      S.cells[i] = v;
    };

    // 拖曳：鎖定在起點那一橫列或直行；塗的時候只動空格，清的時候只清同一種記號
    let stroke = null;
    const strokeTo = (i) => {
      const { i0, v, act, ch } = stroke;
      const r0 = row(i0),
        c0 = col(i0);
      if (!stroke.axis && i !== i0)
        stroke.axis =
          Math.abs(row(i) - r0) <= Math.abs(col(i) - c0) ? "r" : "c";
      const step = stroke.axis === "c" ? W : 1;
      const to = stroke.axis === "c" ? row(i) * W + c0 : r0 * W + col(i);
      for (let j = i0; ; j += to >= i0 ? step : -step) {
        if (act === 0 ? S.cells[j] === v : S.cells[j] === 0)
          setCell(ch, j, act);
        if (j === to) break;
      }
      cur = to;
      paint();
    };
    const cellAt = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      return el && el.closest ? el.closest(".ng-cell") : null;
    };
    const onDown = (e) => {
      const el = e.target.closest(".ng-cell");
      if (!el || S.done || (e.button !== 0 && e.button !== 2)) return;
      e.preventDefault();
      const i = +el.dataset.i,
        v = e.button === 2 ? 2 : mode;
      const act = S.cells[i] === v ? 0 : v;
      stroke = { i0: i, v, act, ch: [], axis: null };
      S.err = [];
      flash = -1;
      setCell(stroke.ch, i, act);
      cur = i;
      paint();
      board.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!stroke) return;
      const el = cellAt(e);
      if (el) strokeTo(+el.dataset.i);
    };
    const onUp = () => {
      if (!stroke) return;
      const ch = stroke.ch;
      stroke = null;
      commit(ch);
    };
    const doUndo = () => {
      const ch = undo.pop();
      if (!ch || S.done) return;
      for (const [i, v] of ch.reverse()) S.cells[i] = v;
      S.err = [];
      ui.save();
      paint();
    };
    const hint = () => {
      if (S.done) return;
      const wrong = [];
      S.cells.forEach((v, i) => {
        if ((v === 1 && !S.solution[i]) || (v === 2 && S.solution[i]))
          wrong.push(i);
      });
      S.hints++;
      hl = null;
      if (wrong.length) {
        S.err = wrong;
        flash = -1;
        ui.msg(
          `有 <b>${wrong.length}</b> 格放錯了，已用紅色標出來。改掉之後再按一次提示，就會告訴你下一步。`,
        );
        commit([], false);
        return;
      }
      const known = S.cells.map((v) => (v === 1 ? 1 : v === 2 ? 0 : -1));
      const st = NG.propagate(S.rows, S.cols, known, true);
      let i, why;
      if (st) {
        i = st.at;
        hl = st.line;
        const name = st.line.kind === "row" ? "橫列" : "直行";
        why = `看第 <b>${st.line.idx + 1}</b> ${name}的線索（已標出）：不管怎麼排，這格都一定是${st.grid[i] ? "<b>黑的</b>" : "<b>空白</b>"}。`;
      } else {
        i = S.cells.findIndex((v) => v === 0);
        why = "直接揭曉一格。";
      }
      if (i < 0) return;
      const ch = [];
      setCell(ch, i, S.solution[i] ? 1 : 2);
      S.err = [];
      flash = cur = i;
      ui.msg(why);
      commit(ch, false);
    };
    const setMode = (m) => {
      mode = m;
      $$(".ng-mode button", side).forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          +b.dataset.mode === m ? "true" : "false",
        ),
      );
    };
    const keyMark = (v) => {
      if (cur < 0 || S.done) return;
      const ch = [];
      setCell(ch, cur, S.cells[cur] === v ? 0 : v);
      S.err = [];
      commit(ch);
    };
    const onKey = (e) => {
      if (!gameKeyOK(e) || S.done) return;
      if (e.metaKey || e.ctrlKey) {
        if (e.key.toLowerCase() === "z") {
          e.preventDefault();
          doUndo();
        }
        return;
      }
      const MOVE = {
        ArrowUp: [-1, 0],
        ArrowDown: [1, 0],
        ArrowLeft: [0, -1],
        ArrowRight: [0, 1],
      };
      if (MOVE[e.key]) {
        e.preventDefault();
        if (cur < 0) cur = 0;
        else {
          const y = Math.min(H - 1, Math.max(0, row(cur) + MOVE[e.key][0])),
            x = Math.min(W - 1, Math.max(0, col(cur) + MOVE[e.key][1]));
          cur = y * W + x;
        }
        paint();
      } else if (
        e.key === " " ||
        e.key === "Enter" ||
        e.key === "f" ||
        e.key === "F"
      ) {
        if (
          e.key === " " &&
          e.target !== board &&
          e.target.matches("button, a")
        )
          return;
        e.preventDefault();
        keyMark(1);
      } else if (e.key === "x" || e.key === "X") keyMark(2);
      else if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        keyMark(S.cells[cur] || 0);
      } else if (e.key === "h" || e.key === "H") hint();
    };
    const noMenu = (e) => {
      if (e.target.closest(".ng-cell")) e.preventDefault();
    };
    board.addEventListener("pointerdown", onDown);
    board.addEventListener("pointermove", onMove);
    board.addEventListener("pointerup", onUp);
    board.addEventListener("pointercancel", onUp);
    board.addEventListener("contextmenu", noMenu);
    $$(".ng-mode button", side).forEach((b) =>
      b.addEventListener("click", () => setMode(+b.dataset.mode)),
    );
    $("#gUndo").addEventListener("click", doUndo);
    $("#gHint").addEventListener("click", hint);
    addEventListener("keydown", onKey);
    addEventListener("resize", fit);
    fit();
    paint();
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", fit);
      board.removeEventListener("pointerdown", onDown);
      board.removeEventListener("pointermove", onMove);
      board.removeEventListener("pointerup", onUp);
      board.removeEventListener("pointercancel", onUp);
      board.removeEventListener("contextmenu", noMenu);
    };
  }

  async function pagePracticePick() {
    const subs = await loadLight();
    setChrome(null, "practice");
    const lastSid = store.get("sh:lastSubject", null);
    const cards = subs
      .map((s) => {
        const st = subjectStats(s);
        const isLast = s.meta.id === lastSid && st.done > 0;
        return `<a class="card subject-card" href="#/s/${s.meta.id}/practice">
        <div>
          <div class="eyebrow">${esc(s.meta.term || "Subject")}${isLast ? " · 上次練習" : ""}</div>
          <h3 class="display" style="margin-top:10px">${esc(s.meta.title)}</h3>
        </div>
        <span class="arrow" aria-hidden="true">${ic("arrowR")}</span>
        <div class="facts">
          <div class="fact"><b>${st.total}</b><span>練習題</span></div>
          <div class="fact"><b>${st.done}</b><span>已作答</span></div>
          <div class="fact"><b>${st.done ? `${st.acc}%` : "—"}</b><span>最近答對率</span></div>
          <div class="fact"><b>${st.wrong}</b><span>錯題</span></div>
        </div></a>`;
      })
      .join("");
    render(`
      <div class="wrap">
        <header style="padding-top:28px">
          <div class="eyebrow">Practice</div>
          <h1 class="display h-l" style="margin-top:12px">練習區</h1>
          <p class="lede">選一個科目開始練習。作答紀錄依科目分開保存。</p>
        </header>
        <div class="section" style="padding-top:32px"><div style="display:grid;gap:14px">${cards}</div></div>
      </div>`);
  }

  async function pagePractice(sid, q) {
    const subj = await loadSubject(sid);
    setChrome(sid, "practice");
    if (q.view === "browse") return renderBrowse(subj, q);
    if (q.view === "cards") return runCards(subj, buildPool(subj, q), q);
    if (q.start) return runSession(subj, buildPool(subj, q), q);
    return renderSetup(subj, q);
  }

  function renderSetup(subj, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const chSel = new Set(q.ch ? q.ch.split(",") : []);
    const srcSel = new Set(
      q.src ? q.src.split(",") : sourcesOf(subj).map((s) => s.key),
    );
    const S = {
      mode: q.mode || "random",
      n: q.n || "20",
      filter: q.filter || "",
      short: q.short || "1",
    };
    const st = subjectStats(subj);
    const taught = taughtIds(subj);
    const groups = m.groups || [
      { title: "章節", chapters: m.chapters.map((c) => c.id) },
    ];
    const scopes = examScopes(subj);
    const box = `<span class="box">${ic("check")}</span>`;
    const L = (o) => `#/s/${sid}/practice?${qs(o)}`;
    const preset = (href, icon, title, sub) =>
      `<a class="card preset" href="${href}"><span class="ico">${ic(icon)}</span><b>${title}</b><span>${sub}</span></a>`;
    // 篩選的「答錯過」「收藏」可以複選（聯集），其餘選項互斥
    const MULTI = new Set(["wrong", "star"]);
    const segOn = (name, v) =>
      name === "filter" && MULTI.has(v)
        ? S.filter.split(",").includes(v)
        : S[name] === v;
    const seg = (name, opts) =>
      `<div class="seg" role="radiogroup" data-seg="${name}">${opts.map(([v, t]) => `<button type="button" role="${name === "filter" && MULTI.has(v) ? "checkbox" : "radio"}" data-v="${v}" aria-checked="${segOn(name, v)}">${t}</button>`).join("")}</div>`;
    render(
      `
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/practice">練習區</a><span class="sep">/</span><span>${esc(m.title)}</span>${(DB.index?.length || 0) > 1 ? `<a class="crumb-switch" href="#/practice">${ic("shuffle")}換科目</a>` : ""}</nav>
        <header style="padding-top:14px">
          <div class="eyebrow">Practice · 已作答 ${st.done} / ${st.total}</div>
          <h1 class="display h-l" style="margin-top:12px">練習區</h1>
          <p class="lede">作答後立刻看到答案和詳解。<span class="hide-touch">用鍵盤作答更快：<kbd>A</kbd>–<kbd>E</kbd> 選答案、<kbd>Enter</kbd> 下一題。</span></p>
        </header>
        <div class="section" style="padding-top:32px">
          <div class="eyebrow" style="margin-bottom:12px">快速開始</div>
          <div class="presets">
            ${preset(L({ start: 1, n: 20, mode: "random" }), "shuffle", "全範圍隨機 20 題", "所有章節、所有來源")}
            ${preset(L({ start: 1, n: 20, mode: "random", ch: taught }), "book", "已上課範圍 20 題", "只出已經上過的章節")}
            ${preset(L({ start: 1, n: 0, mode: "random", filter: "wrong" }), "rotate", `錯題本（${st.wrong}）`, "上次答錯的全部題目")}
            ${preset(L({ start: 1, n: 0, mode: "random", filter: "star" }), "star", `收藏題（${getStars(sid).size}）`, "練習時按 S 收藏")}
          </div>
          ${getStars(sid).size ? `<div class="star-tools"><span class="muted small">${ic("star")}收藏 ${getStars(sid).size} 題</span><a class="btn sm" href="${L({ filter: "star", view: "browse", mode: "order" })}">${ic("eye")}瀏覽收藏題（含答案）</a><button class="btn sm ghost" type="button" id="clearStarsBtn" style="color:var(--bad)">${ic("x")}清除全部收藏</button></div>` : ""}
          <a class="card flash-cta" href="${L({ view: "cards", n: 20, mode: "random", ch: taught })}"><span class="ico">${ic("cards")}</span><span><b>翻卡模式</b><span>正面看題目、翻面看答案和觀念圖，自己判斷記得或不熟。適合考前快速過一輪。</span></span><span class="go">已上課範圍 20 張 ${ic("arrowR")}</span></a>
          ${m.mock ? `<a class="card flash-cta" href="#/s/${sid}/mock"><span class="ico">${ic("clock")}</span><span><b>${esc(m.mock.title || "模擬考")}</b><span>照老師公告的範圍與配分出一份完整考卷，限時 ${m.mock.minutes} 分鐘，交卷後才看分數與詳解。</span></span><span class="go">去考一份 ${ic("arrowR")}</span></a>` : ""}
        </div>
        <form class="setup" id="pf" novalidate>
          <div>
            <fieldset class="fieldset">
              <legend>章節範圍 <span class="muted">不選 = 全部章節</span></legend>
              ${scopes.length ? `<div class="seg scope-seg" role="radiogroup" aria-label="快速選範圍"><button type="button" role="radio" data-scope="" aria-checked="false">全部章節</button>${scopes.map((x) => `<button type="button" role="radio" data-scope="${x.chapters.join(",")}" aria-checked="false">${x.label}</button>`).join("")}</div>` : ""}
              ${groups
                .map(
                  (
                    g,
                  ) => `<div class="group-title"><span>${esc(g.title)}</span><button type="button" class="link-btn" data-grp="${g.chapters.join(",")}">全選 / 取消</button></div>
                <div class="chips">${g.chapters
                  .map((cid) => {
                    const c = subj.chMap[cid];
                    if (!c) return "";
                    const n = chapterStats(subj, cid).total;
                    return `<label class="chip"><input type="checkbox" name="ch" value="${cid}"${chSel.has(cid) ? " checked" : ""}>${box}${esc(c.title)}<span class="n">${n}</span></label>`;
                  })
                  .join("")}</div>`,
                )
                .join("")}
            </fieldset>
            <fieldset class="fieldset">
              <legend>題目來源</legend>
              <div class="chips">${sourcesOf(subj)
                .map(
                  (s) =>
                    `<label class="chip"><input type="checkbox" name="src" value="${s.key}"${srcSel.has(s.key) ? " checked" : ""}>${box}${s.label}<span class="n">${subj.questions.filter((x) => s.match(x) && !x.imageOnly).length}</span></label>`,
                )
                .join("")}</div>
            </fieldset>
            <div class="opts-grid">
              <div><div class="field-label">出題順序</div>${seg("mode", [
                ["random", "隨機"],
                ["order", "依原題序"],
              ])}</div>
              <div><div class="field-label">題數</div>${seg("n", [
                ["10", "10"],
                ["20", "20"],
                ["50", "50"],
                ["0", "全部"],
              ])}</div>
              <div><div class="field-label">篩選</div>${seg("filter", [
                ["", "全部"],
                ["new", "沒做過"],
                ["wrong", "答錯過"],
                ["star", "收藏"],
              ])}</div>
              <div><div class="field-label">簡答題</div>${seg("short", [
                ["1", "包含（自評）"],
                ["0", "不包含"],
              ])}</div>
            </div>
            <div style="margin-top:22px"><label class="field-label" for="kw">關鍵字 <span class="muted">搜尋題幹、選項、考點、詳解</span></label>
              <div class="search-field">${ic("search")}<input class="input" id="kw" name="kw" type="search" placeholder="例如：C3 convertase、IgA、Listeria" value="${esc(q.kw || "")}" autocomplete="off"></div></div>
          </div>
          <aside class="card setup-summary" aria-live="polite">
            <div><div class="eyebrow hide-m">符合條件</div><div class="count" id="cnt">0<small>題</small></div><div class="small muted hide-m" id="cntBreak"></div></div>
            <button class="btn accent lg" type="submit">${ic("arrowR")}開始練習</button>
            <div class="hide-m setup-links">
              <button class="link-btn" type="button" id="browseBtn">${"瀏覽模式（看答案）"}</button>
              <button class="link-btn" type="button" id="cardsBtn">翻卡模式</button>
              <button class="link-btn" type="button" id="resetBtn" style="color:var(--bad)">清除作答紀錄</button>
            </div>
          </aside>
        </form>
      </div>`,
      () => {
        const form = $("#pf");
        const read = () => {
          const fd = new FormData(form);
          return {
            ch: fd.getAll("ch").join(","),
            src: fd.getAll("src").join(","),
            kw: (fd.get("kw") || "").trim(),
            ...S,
          };
        };
        const update = () => {
          const o = read();
          const key = (s) => s.split(",").filter(Boolean).sort().join(",");
          const cur = key(o.ch);
          $$("[data-scope]", form).forEach((x) =>
            x.setAttribute("aria-checked", key(x.dataset.scope) === cur),
          );
          const full = buildPool(subj, { ...o, n: 0, mode: "order" });
          const n = parseInt(o.n, 10);
          const shown = n > 0 ? Math.min(n, full.length) : full.length;
          $("#cnt").innerHTML = `${shown}<small>題</small>`;
          const by = countBy(full, (x) => x.source);
          $("#cntBreak").textContent = full.length
            ? `共 ${full.length} 題符合：${[...by].map(([k, v]) => `${k} ${v}`).join("、")}`
            : "沒有符合的題目，放寬條件試試。";
          form.querySelector("[type=submit]").disabled = !full.length;
        };
        $$("[data-seg]", form).forEach((g) =>
          g.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            const name = g.dataset.seg;
            const v = b.dataset.v;
            if (name === "filter" && MULTI.has(v)) {
              const cur = new Set(S.filter.split(",").filter((x) => MULTI.has(x)));
              cur.has(v) ? cur.delete(v) : cur.add(v);
              S.filter = ["wrong", "star"].filter((x) => cur.has(x)).join(",");
            } else S[name] = v;
            $$("button", g).forEach((x) => {
              x.setAttribute("aria-checked", segOn(name, x.dataset.v));
            });
            update();
          }),
        );
        form.addEventListener("change", update);
        $("#kw").addEventListener("input", update);
        $$("[data-scope]", form).forEach((b) =>
          b.addEventListener("click", () => {
            const want = new Set(b.dataset.scope.split(",").filter(Boolean));
            $$("input[name=ch]", form).forEach((x) => {
              x.checked = want.has(x.value);
            });
            update();
          }),
        );
        $$("[data-grp]", form).forEach((b) =>
          b.addEventListener("click", () => {
            const boxes = b.dataset.grp
              .split(",")
              .map((id) => form.querySelector(`input[name=ch][value="${id}"]`))
              .filter(Boolean);
            const all = boxes.every((x) => x.checked);
            boxes.forEach((x) => {
              x.checked = !all;
            });
            update();
          }),
        );
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const o = read();
          if (!o.src) return toast("請至少選一個題目來源");
          location.hash = `#/s/${sid}/practice?${qs({ ...o, start: 1 })}`;
        });
        $("#browseBtn").addEventListener("click", () => {
          const o = read();
          location.hash = `#/s/${sid}/practice?${qs({ ...o, n: "", mode: "order", view: "browse" })}`;
        });
        $("#cardsBtn").addEventListener("click", () => {
          const o = read();
          location.hash = `#/s/${sid}/practice?${qs({ ...o, view: "cards" })}`;
        });
        $("#clearStarsBtn")?.addEventListener("click", () => {
          if (clearStars(sid)) renderSetup(subj, q);
        });
        $("#resetBtn").addEventListener("click", () => {
          if (
            confirm(
              Cloud.user
                ? "確定要清除本科目的作答紀錄與收藏嗎？已登入，其他裝置上的進度也會一起清除（學習軌跡的逐筆紀錄會保留）。這個動作無法復原。"
                : "確定要清除這台裝置上本科目的所有作答紀錄與收藏嗎？（學習軌跡的逐筆紀錄會保留）這個動作無法復原。",
            )
          ) {
            store.set(K.reset(sid), Date.now());
            store.set(K.prog(sid), {});
            store.set(K.star(sid), []);
            toast("已清除作答紀錄");
            update();
          }
        });
        update();
      },
    );
  }

  function qMeta(subj, q) {
    const c = subj.chMap[q.chapter];
    return `<div class="q-meta">
      <span class="pill ${pillFor(q.source)}"><span class="dot"></span>${esc(q.source)}${q.num ? ` · 第 ${q.num} 題` : ""}</span>
      ${c ? `<a class="pill line" href="#/s/${subj.meta.id}/c/${c.id}/summary">Ch.${pad2(c.idx)} ${esc(c.title)}</a>` : ""}
      ${(q.topics || [])
        .filter((t) => t !== "其他")
        .map((t) => `<span class="pill line">${ic("tag")}${esc(t)}</span>`)
        .join("")}
      ${q.disputed ? `<span class="pill warn">答案有爭議</span>` : ""}
    </div>`;
  }
  // 作答後才顯示，避免先看到「常錯」而影響作答
  const wrongRateTag = (sid, q) => {
    const r = getProg(sid)[q.id];
    const n = r ? (r.c || 0) + (r.w || 0) : 0;
    return r?.w && n > 1
      ? `<span class="wrong-rate" title="做過 ${n} 次，錯 ${r.w || 0} 次；答錯率越高，隨機出題和模擬考越常抽到">答錯 ${r.w}/${n} 次</span>`
      : "";
  };
  const reportHref = (sid, q) =>
    `#/report?${qs({ sid, qid: q.id, where: `${q.source} ${q.id}` })}`;
  // answer 有多個時：一般題表示「任一個都算對」；multi（多選題）要全部選對才算對。
  // noAnswer：題目有誤、沒有正確選項；選了先顯示詳解，再像手寫題一樣自我評分（我會了／還不熟）。
  const ansText = (q) =>
    !q.noAnswer && (q.answer || []).length
      ? q.answer.map((a) => `(${a})`).join(q.multi ? "、" : " 或 ")
      : "無正確選項";
  const isRight = (q, picked) => {
    const ans = q.answer || [];
    if (!q.multi) return ans.includes(picked);
    const p = Array.isArray(picked) ? picked : [];
    return p.length === ans.length && p.every((k) => ans.includes(k));
  };
  // 題目附圖（q.img：相對於科目資料夾的路徑）
  const qImgs = (subj, q) =>
    (q.img || []).length
      ? `<div class="q-imgs">${q.img.map((src) => `<img src="${esc(subj.path)}/${esc(src)}" alt="題目附圖" loading="lazy" decoding="async">`).join("")}</div>`
      : "";
  // 詳解附圖（q.explainImg）：只在詳解區顯示，避免作答前看到答案
  const exImgs = (subj, q) =>
    (q.explainImg || []).length
      ? `<div class="q-imgs ex">${q.explainImg.map((src) => `<img src="${esc(subj.path)}/${esc(src)}" alt="詳解附圖" loading="lazy" decoding="async">`).join("")}</div>`
      : "";

  function runSession(subj, pool, q) {
    const sid = subj.meta.id;
    if (!pool.length) {
      const msg =
        q.filter === "wrong,star" || q.filter === "star,wrong"
          ? ["沒有錯題也沒有收藏", "目前沒有答錯或收藏的題目。作答時按「收藏」或鍵盤 S 就能加進來。"]
          : q.filter === "wrong"
          ? ["沒有錯題", "目前沒有答錯的題目，太棒了。去挑戰還沒做過的題目吧。"]
          : q.filter === "star"
            ? ["還沒有收藏", "作答時按「收藏」或鍵盤 S，就能把題目加進這裡。"]
            : ["沒有符合的題目", "換個範圍或放寬篩選條件試試看。"];
      render(
        emptyState(
          msg[0],
          msg[1],
          `<a class="btn primary" href="#/s/${sid}/practice">回練習設定</a>`,
        ),
      );
      return;
    }
    autoHideTabbar();
    const S = {
      i: 0,
      ans: pool.map(() => null),
      streak: 0,
      best: 0,
      t0: Date.now(),
      qt: Date.now(),
      sel: new Set(),
      typed: {},
    };
    let timer = 0;
    const counts = () =>
      S.ans.reduce(
        (a, x) => {
          if (x) {
            a.done++;
            if (!x.na || x.self) x.ok ? a.c++ : a.w++;
          }
          return a;
        },
        { done: 0, c: 0, w: 0 },
      );
    const shell = () => {
      const c = counts();
      return `<div class="wrap"><div class="quiz">
        <div class="quiz-top">
          <a class="btn ghost sm" href="#/s/${sid}/practice" aria-label="結束練習">${ic("x")}<span class="hide-s">結束</span></a>
          <span class="quiz-nav">${pool.length > 1 ? `<button class="btn sm ghost" type="button" id="prevTop" aria-label="上一題"${S.i > 0 ? "" : " disabled"}>${ic("arrowL")}</button>` : ""}<span class="prog"><b>${S.i + 1}</b> / ${pool.length}</span>${pool.length > 1 ? `<button class="btn sm ghost" type="button" id="nextTop" aria-label="${S.i === pool.length - 1 ? "看結果" : "下一題"}">${ic("arrowR")}</button>` : ""}</span>
          <div class="quiz-stats">
            <span title="答對" style="color:var(--good)">${ic("check")}<b class="num">${c.c}</b></span>
            <span title="答錯" style="color:var(--bad)">${ic("x")}<b class="num">${c.w}</b></span>
            ${S.streak >= 3 ? `<span class="streak" title="連續答對">${ic("flame")}連對 ${S.streak}</span>` : ""}
            <span title="經過時間">${ic("clock")}<span class="num" id="clock">${fmtTime(Date.now() - S.t0)}</span></span>
          </div>
        </div>
        ${
          pool.length > 1
            ? `<div class="dots" role="group" aria-label="題目導覽">${pool
                .map((_, k) => {
                  const a = S.ans[k];
                  const cls =
                    k === S.i
                      ? "cur"
                      : a
                        ? a.self || a.na
                          ? a.ok
                            ? "c"
                            : "s"
                          : a.ok
                            ? "c"
                            : "w"
                        : "";
                  return `<button type="button" class="${cls}" data-go="${k}" aria-label="第 ${k + 1} 題${a ? (a.ok ? "，答對" : "，答錯") : ""}"></button>`;
                })
                .join("")}</div>`
            : '<div style="height:22px"></div>'
        }
        <div id="qslot"></div>
        <div class="shortcut-hint" aria-hidden="true"><span><kbd>A</kbd>–<kbd>E</kbd> 作答</span><span><kbd>Enter</kbd> 下一題</span><span><kbd>←</kbd><kbd>→</kbd> 上／下一題</span><span><kbd>S</kbd> 收藏</span></div>
      </div></div>`;
    };
    const cardHTML = () => {
      const qq = pool[S.i];
      const a = S.ans[S.i];
      const stars = getStars(sid);
      const isShort = qq.type === "short" || !(qq.options || []).length;
      const multi = !!qq.multi && !isShort;
      const ans = qq.answer || [];
      const picked = a ? [].concat(a.k ?? []) : [];
      const opts = isShort
        ? ""
        : `<div class="options" role="group" aria-label="${multi ? "選項（可複選）" : "選項"}">${qq.options
            .map((o) => {
              let cls = "";
              if (a) {
                if (qq.noAnswer) cls = picked.includes(o.k) ? "picked" : "dim";
                else if (ans.includes(o.k))
                  cls =
                    multi && !picked.includes(o.k)
                      ? "correct missed"
                      : "correct";
                else if (picked.includes(o.k)) cls = "wrong";
                else cls = "dim";
              } else if (multi && S.sel.has(o.k)) cls = "picked";
              return `<button type="button" class="option ${cls}" data-k="${o.k}"${multi && !a ? ` aria-pressed="${S.sel.has(o.k)}"` : ""}${a ? " disabled" : ""}><span class="key">${o.k}</span><span class="txt">${optTxt(o.t)}</span>${ic(cls === "wrong" ? "x" : "check", "mark")}</button>`;
            })
            .join("")}</div>`;
      const multiBar =
        multi && !a
          ? `<div class="multi-bar"><span class="small muted">多選題：選出所有正確的選項再送出，全部選對才算對。</span><button class="btn accent" type="button" id="submitMulti"${S.sel.size ? "" : " disabled"}>${ic("check")}確認答案送出</button></div>`
          : "";
      const mine =
        isShort && (S.typed[S.i] || "").trim()
          ? `<div class="my-answer"><div class="explain-title">你的作答</div>${esc(S.typed[S.i])}</div>`
          : "";
      let verdict = "";
      if (a) {
        const tone = a.self || a.na ? "neutral" : a.ok ? "good" : "bad";
        const head =
          a.na && !a.self
            ? `${ic("alert")}這題沒有正確選項（題目有誤）：看完詳解再自我評分`
            : a.self
              ? `${ic("check")}已自我評分：${a.ok ? "我會了" : "還不熟"}${a.na ? "（這題沒有正確選項）" : ""}`
              : a.ok
                ? `${ic("check")}答對了${S.streak >= 3 && S.i === S.last ? `・連對 ${S.streak} 題` : ""}`
                : `${ic("x")}答錯了，正確答案是 ${ansText(qq)}`;
        verdict = `<div class="verdict ${tone}" role="status"><div class="verdict-head">${head}${a.na ? "" : wrongRateTag(sid, qq)}</div><div class="verdict-body">${mine}
          ${qq.answerText ? `<div class="answer-text${qq.mono ? " mono" : ""}"><div class="explain-title">參考答案</div>${rich(qq.answerText)}</div>` : ""}
          ${qq.explain ? `<div class="explain-title">詳解</div><div class="explain">${rich(qq.explain)}</div>` : qq.answerText ? "" : '<div class="muted">這題沒有附詳解。</div>'}${exImgs(subj, qq)}
          ${qq.note ? `<div class="note">${ic("alert")}<div>${esc(qq.note)}</div></div>` : ""}${figLinks(subj, qq)}${
            a.na && !a.self
              ? `
          <div class="self-grade"><button class="btn" type="button" data-self="1">${ic("check")}我會了</button><button class="btn" type="button" data-self="0">${ic("rotate")}還不熟</button></div>`
              : ""
          }</div></div>`;
      } else if (isShort && S.revealed === S.i) {
        verdict = `<div class="verdict neutral"><div class="verdict-head">${ic("eye")}參考答案</div><div class="verdict-body">${mine}
          ${qq.answerText ? `<div class="answer-text${qq.mono ? " mono" : ""}">${rich(qq.answerText)}</div>` : ""}${qq.explain ? `<div class="explain">${rich(qq.explain)}</div>` : ""}${exImgs(subj, qq)}
          <div class="self-grade"><button class="btn" type="button" data-self="1">${ic("check")}我會了</button><button class="btn" type="button" data-self="0">${ic("rotate")}還不熟</button></div></div></div>`;
      }
      const shortBox =
        isShort && !a && S.revealed !== S.i
          ? `<div class="note" style="margin-top:0">${ic("pen")}<div>簡答題：可在下方打字作答，或在心裡／紙上作答，再看參考答案自我評分。</div></div><label class="sr-only" for="shortInput">你的作答（非必填）</label><textarea class="input short-input" id="shortInput" rows="4" placeholder="在這裡寫下你的答案（非必填）">${esc(S.typed[S.i] || "")}</textarea><div class="q-foot"><button class="btn accent" type="button" id="reveal">${ic("eye")}顯示參考答案</button></div>`
          : "";
      const last = S.i === pool.length - 1;
      return `<article class="card qcard" aria-labelledby="qstem">
        ${qMeta(subj, qq)}
        ${passageBox(subj, qq)}<div class="q-stem" id="qstem">${rich(qq.stem)}</div>
        ${qImgs(subj, qq)}${opts}${multiBar}${shortBox}
        <div aria-live="polite">${verdict}</div>
        <div class="q-foot">
          <button class="btn sm ghost" type="button" id="star" aria-pressed="${stars.has(qq.id)}">${stars.has(qq.id) ? icFill("star") : ic("star")}${stars.has(qq.id) ? "已收藏" : "收藏"}</button>
          <a class="btn sm ghost" href="${reportHref(sid, qq)}">${ic("flag")}回報此題</a>
          <span class="spacer"></span>
          ${S.i > 0 ? `<button class="btn sm" type="button" id="prev" aria-label="上一題">${ic("arrowL")}</button>` : ""}
          <button class="btn ${a ? "primary" : ""}" type="button" id="next">${a ? (last ? "看結果" : "下一題") : last ? "結束並看結果" : "跳過"}${ic("arrowR")}</button>
        </div>
      </article>`;
    };
    const paint = (full) => {
      if (full) {
        $app.innerHTML = `<div class="enter">${shell()}</div>`;
        $$("[data-go]").forEach((b) =>
          b.addEventListener("click", () => go(+b.dataset.go)),
        );
      } else {
        const top = $(".quiz-top");
        const tmp = document.createElement("div");
        tmp.innerHTML = shell();
        top.replaceWith($(".quiz-top", tmp));
        const d = $(".dots");
        const nd = $(".dots", tmp);
        if (d && nd) {
          d.replaceWith(nd);
          $$("[data-go]").forEach((b) =>
            b.addEventListener("click", () => go(+b.dataset.go)),
          );
        }
      }
      $("#qslot").innerHTML = cardHTML();
      bindCard();
    };
    const go = (k) => {
      if (k < 0) return;
      if (k >= pool.length) return finish();
      S.i = k;
      S.qt = Date.now();
      S.sel = new Set();
      paint(false);
      $("#qslot").scrollIntoView({ block: "nearest" });
      if (innerWidth < 760) scrollTo({ top: 0 });
    };
    const answer = (k) => {
      const qq = pool[S.i];
      if (S.ans[S.i]) return;
      if (qq.multi) {
        S.sel.has(k) ? S.sel.delete(k) : S.sel.add(k);
        paint(false);
        $(`.option[data-k="${k}"]`)?.focus({ preventScroll: true });
        return;
      }
      submit(k);
    };
    const submit = (k) => {
      const qq = pool[S.i];
      if (S.ans[S.i]) return;
      if (qq.noAnswer) {
        S.ans[S.i] = { k, ok: false, na: true };
        S.last = S.i;
        paint(false);
        $("[data-self]")?.focus({ preventScroll: true });
        return;
      } else {
        const ok = isRight(qq, k);
        S.ans[S.i] = { k, ok };
        S.streak = ok ? S.streak + 1 : 0;
        S.best = Math.max(S.best, S.streak);
        record(sid, qq.id, ok, {
          ms: Date.now() - S.qt,
          mode: qq.multi ? "multi" : "mcq",
        });
      }
      S.last = S.i;
      paint(false);
      $("#next")?.focus({ preventScroll: true });
    };
    const selfGrade = (ok) => {
      const qq = pool[S.i];
      const na = S.ans[S.i]?.na; // 無正解題：保留選過的選項
      S.ans[S.i] = na
        ? { k: S.ans[S.i].k, ok, self: true, na: true }
        : { k: null, ok, self: true };
      S.last = S.i;
      S.streak = ok ? S.streak + 1 : 0;
      record(sid, qq.id, ok, { ms: Date.now() - S.qt, mode: "self" });
      paint(false);
      $("#next")?.focus({ preventScroll: true });
    };
    const bindCard = () => {
      $$(".option").forEach((b) =>
        b.addEventListener("click", () => answer(b.dataset.k)),
      );
      $("#submitMulti")?.addEventListener("click", () =>
        submit([...S.sel].sort()),
      );
      $("#shortInput")?.addEventListener("input", (e) => {
        S.typed[S.i] = e.target.value;
      });
      $("#reveal")?.addEventListener("click", () => {
        S.revealed = S.i;
        paint(false);
      });
      $$("[data-self]").forEach((b) =>
        b.addEventListener("click", () => selfGrade(b.dataset.self === "1")),
      );
      $("#next").addEventListener("click", () => go(S.i + 1));
      $("#prev")?.addEventListener("click", () => go(S.i - 1));
      $("#nextTop")?.addEventListener("click", () => go(S.i + 1));
      $("#prevTop")?.addEventListener("click", () => go(S.i - 1));
      $("#star").addEventListener("click", (e) => {
        const on = toggleStar(sid, pool[S.i].id);
        const b = e.currentTarget;
        b.setAttribute("aria-pressed", on);
        b.innerHTML = `${on ? icFill("star") : ic("star")}${on ? "已收藏" : "收藏"}`;
        toast(on ? "已加入收藏" : "已取消收藏");
      });
    };
    const onKey = (e) => {
      if (
        e.target.matches("input, textarea, select") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        !$("#qslot")
      )
        return;
      const k = e.key.toUpperCase();
      const map = { 1: "A", 2: "B", 3: "C", 4: "D", 5: "E" };
      const key = map[k] || k;
      const opt = $(`.option[data-k="${key}"]:not(:disabled)`);
      if (opt) {
        e.preventDefault();
        opt.click();
        return;
      }
      if (
        e.key === "Enter" &&
        document.activeElement?.tagName !== "A" &&
        $("#submitMulti") &&
        !$("#submitMulti").disabled
      ) {
        e.preventDefault();
        $("#submitMulti").click();
      } else if (
        e.key === "Enter" &&
        document.activeElement?.tagName !== "BUTTON" &&
        document.activeElement?.tagName !== "A"
      ) {
        e.preventDefault();
        $("#next")?.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(S.i + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(S.i - 1);
      } else if (key === "S") {
        e.preventDefault();
        $("#star")?.click();
      }
    };
    const finish = () => {
      clearInterval(timer);
      removeEventListener("keydown", onKey);
      const c = counts();
      const p = pct(c.c, c.c + c.w);
      const wrongQs = pool.filter(
        (_, k) => S.ans[k] && !S.ans[k].ok && (!S.ans[k].na || S.ans[k].self),
      );
      const skipped = pool.length - c.done;
      const topicMiss = [
        ...countBy(wrongQs, (x) =>
          (x.topics || []).filter((t) => t !== "其他"),
        ),
      ]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);
      const title =
        c.done === 0
          ? "還沒有作答"
          : p >= 85
            ? "非常穩！"
            : p >= 70
              ? "表現不錯"
              : p >= 50
                ? "有進步空間"
                : "先別灰心";
      // 單章練習：接著往後找第一個有可練習題目的章節
      const order = subj.meta.chapters.map((x) => x.id);
      const oneCh = q.ch && !q.ch.includes(",") ? order.indexOf(q.ch) : -1;
      const nextCh =
        oneCh < 0
          ? null
          : order
              .slice(oneCh + 1)
              .map((id) => subj.chMap[id])
              .find(
                (c) =>
                  c &&
                  subj.questions.some(
                    (x) => x.chapter === c.id && !x.imageOnly,
                  ),
              );
      render(
        `<div class="wrap"><div class="result">
        <div class="card result-hero">
          <div class="score-ring" style="--p:${p}"><div><b>${p}<small style="font-size:.4em">%</small></b><span>答對率</span></div></div>
          <div>
            <div class="eyebrow">Session complete · ${fmtTime(Date.now() - S.t0)}</div>
            <h1 class="display h-m" style="margin:10px 0 6px">${title}</h1>
            <p class="muted" style="margin:0 0 18px">答對 <b class="num" style="color:var(--ink)">${c.c}</b> 題、答錯 <b class="num" style="color:var(--ink)">${c.w}</b> 題${skipped ? `、跳過 ${skipped} 題` : ""}${S.best >= 3 ? `，最長連對 ${S.best} 題` : ""}。</p>
            <div class="toolbar">
              ${wrongQs.length ? `<a class="btn accent" href="#/s/${sid}/practice?${qs({ ids: wrongQs.map((x) => x.id).join(","), start: 1 })}">${ic("rotate")}重做這 ${wrongQs.length} 題錯題</a>` : ""}
              <a class="btn primary" href="#/s/${sid}/practice">${ic("shuffle")}再練一組</a>
              ${c.done >= 10 && c.w === 0 ? `<a class="btn ghost" href="#/play">🎮 全對！獎勵你玩一盤</a>` : ""}
              <a class="btn" href="#/s/${sid}">回總覽</a>
              ${nextCh ? `<a class="btn" href="#/s/${sid}/c/${nextCh.id}/practice" title="下一章：Ch.${pad2(nextCh.idx)} ${esc(nextCh.title)}">下一章${ic("chevR")}</a>` : ""}
            </div>
          </div>
        </div>
        ${
          topicMiss.length
            ? `<div class="card panel" style="margin-top:14px"><h3>這次錯在哪些考點</h3><p class="sub">點一列直接練這個考點</p>${barChart(
                topicMiss.map(([t, n]) => ({
                  label: t,
                  href: `#/s/${sid}/practice?${qs({ topic: t, start: 1, n: 0, mode: "random" })}`,
                  segs: [{ name: "答錯", color: "var(--series-2)", v: n }],
                })),
                { tableCaption: "答錯題數" },
              )}</div>`
            : ""
        }
        ${wrongQs.length ? `<div class="section" style="padding-top:40px"><div class="eyebrow" style="margin-bottom:12px">答錯的題目 · ${wrongQs.length}</div>${wrongQs.map((x) => browseCard(subj, x, true)).join("")}</div>` : ""}
      </div></div>`,
        () => bindTips($app),
      );
    };
    paint(true);
    timer = setInterval(() => {
      const el = $("#clock");
      if (el) el.textContent = fmtTime(Date.now() - S.t0);
    }, 1000);
    addEventListener("keydown", onKey);
    onLeave(() => {
      clearInterval(timer);
      removeEventListener("keydown", onKey);
    });
  }

  // ------------------------------------------------------------ mock exam
  // subject.json 的 "mock"：老師公告的範圍與配分。sections[].from 每一項是
  // "章節 id"、"章節 id:考點1|考點2"（只取這些考點）或 "章節 id:!考點1|考點2"（排除這些考點）
  // 有 id 的模擬考（如 "final"）分開存進度與成績，換考卷時不會混到上一份
  const mockTag = (sid) => {
    const id = DB.subjects[sid]?.meta.mock?.id;
    return id ? `:${id}` : "";
  };
  const mockKey = (sid) => `sh:${sid}:mock${mockTag(sid)}`;
  const mockHistKey = (sid) => `sh:${sid}:mockHist${mockTag(sid)}`;
  const mockOK = (q) =>
    q.type === "mcq" &&
    !q.imageOnly &&
    !q.multi &&
    !q.noAnswer &&
    (q.options || []).length >= 2 &&
    (q.answer || []).length > 0;
  function mockSectionPool(subj, sec) {
    const rules = sec.from.map((f) => {
      const [ch, t = ""] = f.split(":");
      const neg = t.startsWith("!");
      const set = new Set((neg ? t.slice(1) : t).split("|").filter(Boolean));
      return { ch, neg, set };
    });
    return subj.questions.filter(
      (q) =>
        mockOK(q) &&
        rules.some((r) => {
          if (q.chapter !== r.ch) return false;
          if (!r.set.size) return true;
          const hit = (q.topics || []).some((t) => r.set.has(t));
          return r.neg ? !hit : hit;
        }),
    );
  }
  // 每個單元：約 newRatio 的模擬新題，其餘從考古／課堂原題隨機抽；不夠就互相補
  function mockDraw(subj) {
    const M = subj.meta.mock;
    const src = sourcesOf(subj);
    const isNew = (q) => src.find((s) => s.match(q))?.kind === "new";
    const prog = getProg(subj.meta.id);
    const used = new Set();
    const ids = [],
      sec = [];
    M.sections.forEach((s, si) => {
      // 題組整組算一個單位：放得下才放，不拆開
      const units = toUnits(
        subj,
        weightedShuffle(
          mockSectionPool(subj, s).filter((q) => !used.has(q.id)),
          prog,
        ),
      ).filter((u) => u.every((q) => mockOK(q) && !used.has(q.id)));
      const nw = units.filter((u) => isNew(u[0])),
        old = units.filter((u) => !isNew(u[0]));
      const nNew = Math.min(nw.length, Math.round(s.n * (M.newRatio ?? 0.2)));
      const pick = [];
      let cnt = 0;
      const fill = (arr, cap) => {
        for (const u of arr) {
          if (cnt >= cap) break;
          if (pick.includes(u) || cnt + u.length > cap) continue;
          pick.push(u);
          cnt += u.length;
        }
      };
      fill(nw, nNew);
      fill(old, s.n);
      fill(nw, s.n);
      for (const q of shuffle(pick).flat()) {
        used.add(q.id);
        ids.push(q.id);
        sec.push(si);
      }
    });
    return {
      ids,
      sec,
      ans: ids.map(() => null),
      flag: ids.map(() => false),
      i: 0,
      t0: Date.now(),
      dl: Date.now() + M.minutes * 60e3,
    };
  }
  function mockScore(subj, st) {
    const M = subj.meta.mock;
    const secs = M.sections.map((s) => ({
      title: s.title,
      points: s.points,
      n: 0,
      right: 0,
      got: 0,
    }));
    st.sec.forEach((si) => secs[si].n++);
    st.ids.forEach((id, k) => {
      const q = subj.qById[id],
        x = secs[st.sec[k]];
      if (q && (q.answer || []).includes(st.ans[k])) {
        x.right++;
        x.got += x.points / x.n;
      }
    });
    const total = secs.filter((x) => x.n).reduce((a, x) => a + x.points, 0);
    const got = secs.reduce((a, x) => a + x.got, 0);
    return { secs, total, got };
  }
  const fmtPts = (v) => (Math.round(v * 10) / 10).toString();

  // ------------------------------------------------------------ 國考模式（仿電腦化測驗畫面）
  // subject.json "cbt"：{ title, minutes, papers: [{ id, title, blocks: [[章節, 題數], …] }] }
  // 題目有 "paper"（例：115 年第二次・醫學（一））就能考「歷屆真卷」（依原題號）；也可依 blocks 比例隨機抽「模擬卷」。
  const cbtKey = (sid) => `sh:${sid}:cbt`;
  const cbtHistKey = (sid) => `sh:${sid}:cbtHist`;
  const cbtPapers = (subj) => {
    const by = new Map();
    for (const q of subj.questions)
      if (q.paper)
        (by.get(q.paper) || by.set(q.paper, []).get(q.paper)).push(q);
    return [...by.entries()]
      .map(([title, qs]) => ({ title, qs: qs.sort((a, b) => a.num - b.num) }))
      .sort((a, b) => b.title.localeCompare(a.title, "zh-Hant"));
  };
  function cbtDraw(subj, spec) {
    const C = subj.meta.cbt;
    if (spec.real) {
      const P = cbtPapers(subj).find((p) => p.title === spec.real);
      if (!P) return null;
      return { title: P.title, kind: "real", ids: P.qs.map((q) => q.id) };
    }
    const paper = C.papers.find((p) => p.id === spec.paper);
    if (!paper) return null;
    const ids = [];
    for (const [ch, n] of paper.blocks) {
      const pool = subj.questions.filter(
        (q) =>
          q.chapter === ch && q.type === "mcq" && !q.noAnswer && !q.hasFigure,
      );
      ids.push(
        ...shuffle(pool)
          .slice(0, n)
          .map((q) => q.id),
      );
    }
    return { title: `模擬卷・${paper.title}`, kind: "mock", ids };
  }
  async function pageCBT(sid, q) {
    const subj = await loadSubject(sid);
    const C = subj.meta.cbt;
    setChrome(sid, "mock");
    if (!C) return render(emptyState("這個科目沒有國考模式"));
    if (q.go) return runCBT(subj);
    if (q.real || q.paper) {
      const d = cbtDraw(subj, q);
      if (!d) return render(emptyState("找不到這份試卷"));
      store.set(cbtKey(sid), {
        ...d,
        ans: d.ids.map(() => null),
        flag: d.ids.map(() => false),
        i: 0,
        t0: Date.now(),
        dl: Date.now() + C.minutes * 60e3,
        font: store.get("sh:cbtFont", 1),
      });
      history.replaceState(null, "", `#/s/${sid}/cbt?go=1`);
      return runCBT(subj);
    }
    const cur = store.get(cbtKey(sid), null);
    const hist = store.get(cbtHistKey(sid), []);
    const papers = cbtPapers(subj);
    const bySession = new Map();
    for (const p of papers) {
      const [sess, name] = p.title.split("・");
      (bySession.get(sess) || bySession.set(sess, []).get(sess)).push({
        ...p,
        name,
      });
    }
    render(
      `
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span><span>國考模式</span></nav>
        <header class="page-head"><div>
          <div class="eyebrow">CBT · 模擬國考</div>
          <h1 class="display h-l">${esc(C.title || "國考模式")}</h1>
          <p class="lede">仿國考電腦化測驗的作答畫面：右側題號作答表、可標記待檢查、倒數 ${C.minutes} 分鐘，時間到自動交卷。交卷後依學科算分，答錯的題目可以直接進入檢討。</p>
        </div></header>
        ${cur ? `<div class="card panel cbt-resume"><div><b>${esc(cur.title)}</b><div class="small muted">已作答 ${cur.ans.filter((x) => x !== null).length} / ${cur.ids.length} 題・剩 ${fmtTime(Math.max(0, cur.dl - Date.now()))}</div></div><span class="spacer"></span><a class="btn accent" href="#/s/${sid}/cbt?go=1">${ic("arrowR")}繼續作答</a><button class="btn ghost" type="button" id="cbtDrop">放棄這份</button></div>` : ""}
        <section class="section">
          <h2 class="display h-m">隨機模擬卷</h2>
          <p class="muted small">從歷屆考古依實際命題比例抽 100 題（不含有圖、一律給分的題目），每次都不一樣。</p>
          <div class="cbt-papers">${C.papers.map((p) => `<a class="card next-card" href="#/s/${sid}/cbt?${qs({ paper: p.id })}"><span class="eyebrow">${ic("shuffle")}模擬卷</span><h3>${esc(p.title)}</h3><p class="small">${p.blocks.map(([ch, n]) => `${esc(subj.chMap[ch]?.title || ch)} ${n}`).join("・")}</p><span class="go">開始作答 ${ic("arrowR")}</span></a>`).join("")}</div>
        </section>
        <section class="section">
          <h2 class="display h-m">歷屆真卷</h2>
          <p class="muted small">依原卷題號作答，答案為考選部公告（含更正答案）。</p>
          <div class="cbt-real">${[...bySession.entries()].map(([sess, ps]) => `<div class="cbt-real-row"><b>${esc(sess)}</b>${ps.map((p) => `<a class="btn sm" href="#/s/${sid}/cbt?${qs({ real: p.title })}">${esc(p.name)}</a>`).join("")}</div>`).join("")}</div>
        </section>
        ${
          hist.length
            ? `<section class="section"><h2 class="display h-m">作答紀錄</h2><div class="card panel"><div class="mock-table-wrap"><table class="mock-table"><thead><tr><th>日期</th><th>試卷</th><th class="n">得分</th><th class="n">用時</th></tr></thead><tbody>${hist
                .slice(-12)
                .reverse()
                .map(
                  (h) =>
                    `<tr><td>${new Date(h.t).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td><td>${esc(h.title)}</td><td class="n"><b>${h.score}</b></td><td class="n">${fmtTime(h.ms)}</td></tr>`,
                )
                .join("")}</tbody></table></div></div></section>`
            : ""
        }
      </div>`,
      () => {
        $("#cbtDrop")?.addEventListener("click", (e) => {
          const b = e.currentTarget;
          if (b.dataset.armed !== "1") {
            b.dataset.armed = "1";
            b.textContent = "再按一次確認放棄";
            return;
          }
          store.set(cbtKey(sid), null);
          pageCBT(sid, {});
        });
      },
    );
  }
  function runCBT(subj) {
    const sid = subj.meta.id;
    const S = store.get(cbtKey(sid), null);
    if (!S || S.ids.some((id) => !subj.qById[id])) {
      store.set(cbtKey(sid), null);
      return pageCBT(sid, {});
    }
    const pool = S.ids.map((id) => subj.qById[id]);
    const save = () => store.set(cbtKey(sid), S);
    const left = () => Math.max(0, S.dl - Date.now());
    const user = Cloud.user ? userName(Cloud.user) : "訪客";
    let confirming = false,
      gridOpen = false,
      timer = 0;
    document.body.classList.add("cbt-on");
    const grid = () =>
      pool
        .map(
          (_, k) =>
            `<button type="button" class="cbt-cell${k === S.i ? " cur" : ""}${S.ans[k] ? " done" : ""}${S.flag[k] ? " flag" : ""}" data-go="${k}" aria-label="第 ${k + 1} 題${S.ans[k] ? `，已答 ${S.ans[k]}` : "，未作答"}${S.flag[k] ? "，已標記" : ""}"><span class="n">${k + 1}</span><span class="a">${S.ans[k] || ""}</span></button>`,
        )
        .join("");
    const view = () => {
      const qq = pool[S.i],
        a = S.ans[S.i];
      const done = S.ans.filter(Boolean).length;
      return `<div class="cbt cbt-f${S.font || 1}">
        <header class="cbt-bar">
          <div class="cbt-title"><b>${esc(S.title)}</b><span class="small">考生：${esc(user)}</span></div>
          <div class="cbt-clock${left() < 10 * 60e3 ? " low" : ""}" aria-label="剩餘時間"><span class="small">剩餘時間</span><b class="num" id="cbtClock">${fmtTime(left())}</b></div>
          <div class="cbt-tools">
            <span class="cbt-font" role="group" aria-label="字體大小">${[1, 2, 3].map((f) => `<button type="button" data-font="${f}" aria-pressed="${(S.font || 1) === f}" title="字體${["小", "中", "大"][f - 1]}">${"A".repeat(1)}<sup>${["", "+", "++"][f - 1]}</sup></button>`).join("")}</span>
            <button class="btn sm ghost cbt-grid-toggle" type="button" id="cbtGridBtn" aria-expanded="${gridOpen}">${ic("grid")}作答表</button>
            <a class="btn sm ghost" href="#/s/${sid}/cbt" title="離開（保留進度與計時）">離開</a>
            <button class="btn sm primary" type="button" id="cbtSubmit">交卷</button>
          </div>
        </header>
        <div class="cbt-body">
          <main class="cbt-main">
            <div class="cbt-qhead"><span class="cbt-qno">第 ${S.i + 1} 題</span><span class="small muted">${esc(subj.chMap[qq.chapter]?.title || "")}</span>${S.flag[S.i] ? `<span class="pill warn">${ic("flag")}已標記</span>` : ""}</div>
            ${passageBox(subj, qq)}<div class="q-stem cbt-stem">${rich(qq.stem)}</div>
            ${qImgs(subj, qq)}
            <div class="cbt-opts" role="radiogroup" aria-label="選項">${qq.options
              .map(
                (o) =>
                  `<button type="button" role="radio" aria-checked="${a === o.k}" class="cbt-opt${a === o.k ? " on" : ""}" data-k="${o.k}"><span class="cbt-radio" aria-hidden="true"></span><span class="key">(${o.k})</span><span class="txt">${optTxt(o.t)}</span></button>`,
              )
              .join("")}</div>
            <footer class="cbt-nav">
              <button class="btn" type="button" id="cbtPrev" ${S.i === 0 ? "disabled" : ""}>${ic("arrowL")}上一題</button>
              <button class="btn ${S.flag[S.i] ? "warn" : "ghost"}" type="button" id="cbtFlag" aria-pressed="${S.flag[S.i]}">${ic("flag")}${S.flag[S.i] ? "取消標記" : "標記待檢查"}</button>
              ${a ? `<button class="btn ghost" type="button" id="cbtClear">清除作答</button>` : ""}
              <span class="spacer"></span>
              <button class="btn primary" type="button" id="cbtNext" ${S.i === pool.length - 1 ? "disabled" : ""}>下一題${ic("arrowR")}</button>
            </footer>
            <p class="small muted cbt-keys">鍵盤：A–D 或 1–4 作答、← → 換題、F 標記</p>
          </main>
          <aside class="cbt-side${gridOpen ? " open" : ""}" aria-label="作答表">
            <div class="cbt-side-head"><b>作答表</b><span class="small muted">已答 ${done} / ${pool.length}</span></div>
            <div class="cbt-grid">${grid()}</div>
            <div class="cbt-legend small"><span><i class="lg done"></i>已作答</span><span><i class="lg"></i>未作答</span><span><i class="lg flag"></i>標記</span></div>
          </aside>
        </div>
        ${confirming ? confirmBox() : ""}
      </div>`;
    };
    const confirmBox = () => {
      const miss = pool.map((_, k) => k).filter((k) => !S.ans[k]);
      const fl = pool.map((_, k) => k).filter((k) => S.flag[k]);
      const list = (arr) =>
        arr.length
          ? arr
              .map(
                (k) =>
                  `<button type="button" class="cbt-chip" data-go="${k}">${k + 1}</button>`,
              )
              .join("")
          : `<span class="muted">無</span>`;
      return `<div class="cbt-modal" role="dialog" aria-modal="true" aria-labelledby="cbtCfH"><div class="card cbt-modal-card">
        <h2 class="display" id="cbtCfH">確定要交卷嗎？</h2>
        <p>已作答 <b>${pool.length - miss.length}</b> / ${pool.length} 題，剩餘時間 ${fmtTime(left())}。</p>
        <div class="cbt-cf-row"><b>未作答（${miss.length}）</b><div>${list(miss)}</div></div>
        <div class="cbt-cf-row"><b>標記待檢查（${fl.length}）</b><div>${list(fl)}</div></div>
        <div class="toolbar"><button class="btn ghost" type="button" id="cbtBack">返回作答</button><span class="spacer"></span><button class="btn primary" type="button" id="cbtConfirm">確認交卷</button></div>
      </div></div>`;
    };
    const paint = () => {
      $app.innerHTML = view();
      enhanceProse($app);
      $(".cbt-grid .cur")?.scrollIntoView({ block: "nearest" });
    };
    const go = (k) => {
      S.i = Math.max(0, Math.min(pool.length - 1, k));
      confirming = false;
      if (matchMedia("(max-width: 900px)").matches) gridOpen = false;
      save();
      paint();
      $(".cbt-main")?.scrollTo?.({ top: 0 });
    };
    const pick = (k) => {
      S.ans[S.i] = S.ans[S.i] === k ? S.ans[S.i] : k;
      save();
      paint();
    };
    const finish = (timeUp) => {
      clearInterval(timer);
      document.body.classList.remove("cbt-on");
      const ms = Math.min(Date.now(), S.dl) - S.t0;
      const rows = new Map();
      let right = 0;
      const wrongIds = [];
      pool.forEach((qq, k) => {
        const a = S.ans[k];
        const ok = qq.noAnswer ? true : !!a && isRight(qq, a);
        if (ok) right++;
        else wrongIds.push(qq.id);
        if (a && !qq.noAnswer) record(sid, qq.id, ok, { mode: "cbt" });
        const r = rows.get(qq.chapter) || { n: 0, c: 0 };
        r.n++;
        if (ok) r.c++;
        rows.set(qq.chapter, r);
      });
      const score = Math.round((right / pool.length) * 1000) / 10;
      const hist = store.get(cbtHistKey(sid), []);
      hist.push({
        t: Date.now(),
        title: S.title,
        score,
        right,
        n: pool.length,
        ms,
      });
      store.set(cbtHistKey(sid), hist.slice(-50));
      store.set(cbtKey(sid), null);
      history.replaceState(null, "", `#/s/${sid}/cbt`);
      setChrome(sid, "mock");
      render(`<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span><a href="#/s/${sid}/cbt">國考模式</a><span class="sep">/</span><span>成績</span></nav>
        <header class="page-head"><div>
          <div class="eyebrow">CBT · ${timeUp ? "時間到自動交卷" : `用時 ${fmtTime(ms)}`}</div>
          <h1 class="display h-l">${esc(S.title)}</h1>
          <p class="lede">得分 <b class="num">${score}</b> 分（答對 ${right} / ${pool.length}）。${score >= 60 ? "✅ 達 60 分。" : "⚠️ 未達 60 分。"}國考及格標準為兩科（醫學一、二）平均 60 分。</p>
        </div></header>
        <div class="card panel"><div class="mock-table-wrap"><table class="mock-table"><thead><tr><th>學科</th><th class="n">答對</th><th class="n">題數</th><th class="n">答對率</th></tr></thead><tbody>${[...rows.entries()].map(([ch, r]) => `<tr><td>${esc(subj.chMap[ch]?.title || ch)}</td><td class="n">${r.c}</td><td class="n">${r.n}</td><td class="n"><b>${pct(r.c, r.n)}%</b></td></tr>`).join("")}</tbody></table></div></div>
        <div class="toolbar" style="margin-top:18px">
          ${wrongIds.length ? `<a class="btn accent" href="#/s/${sid}/practice?${qs({ ids: wrongIds.join(","), mode: "order", start: 1 })}">${ic("rotate")}檢討錯題（${wrongIds.length}）</a>` : ""}
          <a class="btn" href="#/s/${sid}/cbt">${ic("arrowR")}再考一份</a>
        </div>
      </div>`);
    };
    paint();
    timer = setInterval(() => {
      const el = $("#cbtClock");
      if (!el) return clearInterval(timer);
      el.textContent = fmtTime(left());
      el.parentElement.classList.toggle("low", left() < 10 * 60e3);
      if (left() <= 0) {
        toast("時間到，已自動交卷");
        finish(true);
      }
    }, 1000);
    const onClick = (e) => {
      const t = e.target.closest("button, a");
      if (!t || !$app.contains(t)) return;
      if (t.dataset.k) return pick(t.dataset.k);
      if (t.dataset.go) return go(+t.dataset.go);
      if (t.dataset.font) {
        S.font = +t.dataset.font;
        store.set("sh:cbtFont", S.font);
        save();
        return paint();
      }
      switch (t.id) {
        case "cbtPrev":
          return go(S.i - 1);
        case "cbtNext":
          return go(S.i + 1);
        case "cbtFlag":
          S.flag[S.i] = !S.flag[S.i];
          save();
          return paint();
        case "cbtClear":
          S.ans[S.i] = null;
          save();
          return paint();
        case "cbtGridBtn":
          gridOpen = !gridOpen;
          return paint();
        case "cbtSubmit":
          confirming = true;
          return paint();
        case "cbtBack":
          confirming = false;
          return paint();
        case "cbtConfirm":
          return finish(false);
      }
    };
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || confirming) return;
      if (e.target.matches?.("input, textarea")) return;
      const k = e.key.toUpperCase();
      if ("ABCD".includes(k) && k.length === 1) return pick(k);
      if ("1234".includes(k) && k.length === 1)
        return pick("ABCD"["1234".indexOf(k)]);
      if (e.key === "ArrowRight") return go(S.i + 1);
      if (e.key === "ArrowLeft") return go(S.i - 1);
      if (k === "F") {
        S.flag[S.i] = !S.flag[S.i];
        save();
        paint();
      }
    };
    $app.addEventListener("click", onClick);
    addEventListener("keydown", onKey);
    onLeave(() => {
      clearInterval(timer);
      $app.removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
      document.body.classList.remove("cbt-on");
    });
  }

  async function pageMock(sid, q) {
    const subj = await loadSubject(sid);
    setChrome(sid, "mock");
    const M = subj.meta.mock;
    if (!M)
      return render(
        emptyState(
          "這個科目還沒有模擬考",
          "老師公告考試範圍與配分後就會加上。",
          `<a class="btn primary" href="#/s/${sid}/practice">去練習區</a>`,
        ),
      );
    if (q.start) return runMock(subj, q.start === "new");
    const cur = store.get(mockKey(sid), null);
    const hist = store.get(mockHistKey(sid), []);
    const nQ = M.sections.reduce((a, s) => a + s.n, 0);
    const total = M.sections.reduce((a, s) => a + s.points, 0);
    const rows = M.sections
      .map((s) => {
        const pool = mockSectionPool(subj, s);
        const chs = [...new Set(s.from.map((f) => f.split(":")[0]))]
          .map((c) => subj.chMap[c]?.title)
          .filter(Boolean);
        return `<tr><td><b>${esc(s.title)}</b><div class="small muted">${esc(chs.join("、"))}</div></td><td class="n">${s.points}</td><td class="n">${Math.min(s.n, pool.length)}</td><td class="n muted">${pool.length}</td></tr>`;
      })
      .join("");
    const left = cur ? cur.dl - Date.now() : 0;
    render(`
      <div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span><span>模擬考</span></nav>
        <header style="padding-top:14px">
          <div class="eyebrow">Mock exam${M.when ? ` · 正式考試 ${esc(M.when)}` : ""}</div>
          <h1 class="display h-l" style="margin-top:12px">${esc(M.title || "模擬考")}</h1>
          <p class="lede">照老師公告的範圍和配分出一份完整考卷：題目從考古與課堂原題隨機抽，約兩成混入模擬新題。作答時不顯示答案，交卷後才看分數和詳解，每次抽到的題目都不一樣。</p>
        </header>
        <div class="section mock-intro" style="padding-top:28px">
          <div class="card panel">
            <div class="mock-facts">
              <div class="fact"><b>${M.minutes}</b><span>分鐘</span></div>
              <div class="fact"><b>${nQ}</b><span>題單選</span></div>
              <div class="fact"><b>${total}</b><span>滿分</span></div>
            </div>
            <div class="toolbar" style="margin-top:20px">
              ${
                cur
                  ? `<a class="btn accent lg" href="#/s/${sid}/mock?start=1">${ic("arrowR")}繼續作答${left > 0 ? `（剩 ${fmtTime(left)}）` : "（時間到，交卷）"}</a><a class="btn" href="#/s/${sid}/mock?start=new">${ic("shuffle")}放棄這份，重新抽題</a>`
                  : `<a class="btn accent lg" href="#/s/${sid}/mock?start=new">${ic("clock")}開始模擬考</a>`
              }
            </div>
            <p class="small muted" style="margin:16px 0 0">中途離開或重新整理都會保留進度，計時不會暫停。<span class="hide-touch">鍵盤：<kbd>A</kbd>–<kbd>E</kbd> 作答、<kbd>←</kbd><kbd>→</kbd> 換題、<kbd>F</kbd> 標記。</span></p>
          </div>
          <div class="card panel" style="margin-top:14px">
            <h3>範圍與配分</h3>
            <p class="sub">${esc(M.note || "")}</p>
            <div class="mock-table-wrap"><table class="mock-table">
              <thead><tr><th>單元</th><th class="n">配分</th><th class="n">題數</th><th class="n">題庫</th></tr></thead>
              <tbody>${rows}</tbody>
            </table></div>
          </div>
          ${
            hist.length
              ? `<div class="card panel" style="margin-top:14px"><h3>歷次成績</h3><div class="mock-table-wrap"><table class="mock-table">
              <thead><tr><th>日期</th><th class="n">得分</th><th class="n">答對</th><th class="n">用時</th></tr></thead>
              <tbody>${hist
                .slice(-8)
                .reverse()
                .map(
                  (h) =>
                    `<tr><td>${new Date(h.t).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td><td class="n"><b>${fmtPts(h.got)}</b> / ${h.total}</td><td class="n">${h.right} / ${h.n}</td><td class="n">${fmtTime(h.ms)}</td></tr>`,
                )
                .join("")}</tbody></table></div></div>`
              : ""
          }
        </div>
      </div>`);
  }

  function runMock(subj, fresh) {
    const sid = subj.meta.id;
    const M = subj.meta.mock;
    let S = fresh ? null : store.get(mockKey(sid), null);
    if (S && S.ids.some((id) => !subj.qById[id])) S = null;
    if (!S) S = mockDraw(subj);
    const save = () => store.set(mockKey(sid), S);
    save();
    if (fresh) history.replaceState(null, "", `#/s/${sid}/mock?start=1`);
    autoHideTabbar();
    const pool = S.ids.map((id) => subj.qById[id]);
    let timer = 0,
      confirming = false;
    const answered = () => S.ans.filter((x) => x !== null).length;
    const left = () => Math.max(0, S.dl - Date.now());
    const dots = () =>
      `<div class="dots" role="group" aria-label="題目導覽">${pool
        .map(
          (_, k) =>
            `<button type="button" class="${k === S.i ? "cur" : S.flag[k] ? "f" : S.ans[k] !== null ? "a" : ""}" data-go="${k}" aria-label="第 ${k + 1} 題${S.ans[k] !== null ? "，已作答" : "，未作答"}${S.flag[k] ? "，已標記" : ""}"></button>`,
        )
        .join("")}</div>`;
    const top = () => `<div class="quiz-top">
        <a class="btn ghost sm" href="#/s/${sid}/mock" aria-label="離開（保留進度）">${ic("x")}<span class="hide-s">離開</span></a>
        <span class="prog"><b>${S.i + 1}</b> / ${pool.length}</span>
        <div class="quiz-stats">
          <span title="已作答">${ic("pen")}<b class="num">${answered()}</b></span>
          <span title="剩餘時間" class="mock-clock${left() < 5 * 60e3 ? " low" : ""}">${ic("clock")}<span class="num" id="clock">${fmtTime(left())}</span></span>
          <button class="btn sm primary" type="button" id="submitTop">${confirming ? "確認交卷" : "交卷"}</button>
        </div>
      </div>`;
    const card = () => {
      const qq = pool[S.i],
        a = S.ans[S.i];
      const last = S.i === pool.length - 1;
      return `<article class="card qcard" aria-labelledby="qstem">
        <div class="q-meta"><span class="pill line">${esc(M.sections[S.sec[S.i]].title)}</span>${S.flag[S.i] ? `<span class="pill warn">${ic("flag")}已標記</span>` : ""}</div>
        ${passageBox(subj, qq)}<div class="q-stem" id="qstem">${rich(qq.stem)}</div>
        ${qImgs(subj, qq)}
        <div class="options" role="radiogroup" aria-label="選項">${qq.options
          .map(
            (o) =>
              `<button type="button" role="radio" aria-checked="${a === o.k}" class="option${a === o.k ? " picked" : ""}" data-k="${o.k}"><span class="key">${o.k}</span><span class="txt">${optTxt(o.t)}</span></button>`,
          )
          .join("")}</div>
        <div class="q-foot">
          <button class="btn sm ghost" type="button" id="flag" aria-pressed="${S.flag[S.i]}">${ic("flag")}${S.flag[S.i] ? "取消標記" : "標記這題"}</button>
          <span class="spacer"></span>
          ${S.i > 0 ? `<button class="btn sm" type="button" id="prev" aria-label="上一題">${ic("arrowL")}</button>` : ""}
          ${last ? `<button class="btn primary" type="button" id="submit">${confirming ? "確認交卷" : "交卷"}${ic("arrowR")}</button>` : `<button class="btn ${a ? "primary" : ""}" type="button" id="next">${a ? "下一題" : "跳過"}${ic("arrowR")}</button>`}
        </div>
      </article>`;
    };
    const paint = (keepConfirm) => {
      if (!keepConfirm) confirming = false;
      $app.innerHTML = `<div class="wrap"><div class="quiz">${top()}${dots()}<div id="qslot">${card()}</div>
        <div class="shortcut-hint" aria-hidden="true"><span><kbd>A</kbd>–<kbd>E</kbd> 作答</span><span><kbd>←</kbd><kbd>→</kbd> 上／下一題</span><span><kbd>F</kbd> 標記</span></div></div></div>`;
      $$("[data-go]").forEach((b) =>
        b.addEventListener("click", () => go(+b.dataset.go)),
      );
      $$(".option").forEach((b) =>
        b.addEventListener("click", () => pick(b.dataset.k)),
      );
      $("#next")?.addEventListener("click", () => go(S.i + 1));
      $("#prev")?.addEventListener("click", () => go(S.i - 1));
      $("#flag").addEventListener("click", toggleFlag);
      $("#submit")?.addEventListener("click", trySubmit);
      $("#submitTop").addEventListener("click", trySubmit);
    };
    const go = (k) => {
      if (k < 0 || k >= pool.length) return;
      S.i = k;
      save();
      paint();
      if (innerWidth < 760) scrollTo({ top: 0 });
    };
    const pick = (k) => {
      S.ans[S.i] = S.ans[S.i] === k ? null : k;
      save();
      paint();
    };
    const toggleFlag = () => {
      S.flag[S.i] = !S.flag[S.i];
      save();
      paint();
    };
    const trySubmit = () => {
      const miss = pool.length - answered();
      const flagged = S.flag.filter(Boolean).length;
      if ((miss || flagged) && !confirming) {
        confirming = true;
        paint(true);
        toast(
          `${miss ? `還有 ${miss} 題沒作答` : ""}${miss && flagged ? "、" : ""}${flagged ? `${flagged} 題有標記` : ""}，按「確認交卷」送出`,
        );
        return;
      }
      finish(false);
    };
    const onKey = (e) => {
      if (
        e.target.matches("input, textarea, select") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        !$("#qslot")
      )
        return;
      const k = e.key.toUpperCase();
      const key = { 1: "A", 2: "B", 3: "C", 4: "D", 5: "E" }[k] || k;
      if ($(`.option[data-k="${key}"]`)) {
        e.preventDefault();
        pick(key);
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (e.key === "Enter" && document.activeElement?.tagName === "BUTTON")
          return;
        e.preventDefault();
        go(S.i + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(S.i - 1);
      } else if (key === "F") {
        e.preventDefault();
        toggleFlag();
      }
    };
    const stop = () => {
      clearInterval(timer);
      removeEventListener("keydown", onKey);
    };
    const finish = (timeUp) => {
      stop();
      const ms = Math.min(Date.now(), S.dl) - S.t0;
      const { secs, total, got } = mockScore(subj, S);
      const right = secs.reduce((a, x) => a + x.right, 0);
      pool.forEach((qq, k) => {
        if (S.ans[k] !== null)
          record(sid, qq.id, qq.answer.includes(S.ans[k]), { mode: "mock" });
      });
      const hist = store.get(mockHistKey(sid), []);
      hist.push({ t: Date.now(), got, total, right, n: pool.length, ms });
      store.set(mockHistKey(sid), hist.slice(-30));
      store.set(mockKey(sid), null);
      const p = total ? Math.round((got / total) * 100) : 0;
      const miss = pool
        .map((qq, k) => ({ qq, a: S.ans[k] }))
        .filter((x) => !x.qq.answer.includes(x.a));
      const title =
        p >= 85
          ? "穩穩過關"
          : p >= 70
            ? "表現不錯"
            : p >= 60
              ? "低空飛過"
              : "還要再加油";
      render(
        `<div class="wrap"><div class="result">
        <div class="card result-hero">
          <div class="score-ring" style="--p:${p}"><div><b>${fmtPts(got)}</b><span>/ ${total} 分</span></div></div>
          <div>
            <div class="eyebrow">Mock exam · ${timeUp ? "時間到自動交卷" : `用時 ${fmtTime(ms)}`}</div>
            <h1 class="display h-m" style="margin:10px 0 6px">${title}</h1>
            <p class="muted" style="margin:0 0 18px">答對 <b class="num" style="color:var(--ink)">${right}</b> / ${pool.length} 題${pool.length - answered() ? `，${pool.length - answered()} 題沒作答` : ""}。作答結果已記進練習紀錄與錯題本。</p>
            <div class="toolbar">
              ${miss.length ? `<a class="btn accent" href="#/s/${sid}/practice?${qs({ ids: miss.map((x) => x.qq.id).join(","), start: 1 })}">${ic("rotate")}重做這 ${miss.length} 題</a>` : ""}
              <a class="btn primary" href="#/s/${sid}/mock?start=new">${ic("shuffle")}再考一份</a>
              ${p >= 90 ? `<a class="btn ghost" href="#/play">🎮 考這麼好，獎勵你玩一盤</a>` : ""}
              <a class="btn" href="#/s/${sid}/mock">回模擬考</a>
            </div>
          </div>
        </div>
        <div class="card panel" style="margin-top:14px"><h3>各單元得分</h3>
          <div class="mock-table-wrap"><table class="mock-table">
            <thead><tr><th>單元</th><th class="n">答對</th><th class="n">得分</th></tr></thead>
            <tbody>${secs
              .filter((x) => x.n)
              .map(
                (x) =>
                  `<tr><td>${esc(x.title)}<div class="mock-bar" aria-hidden="true"><i style="width:${(x.right / x.n) * 100}%"></i></div></td><td class="n">${x.right} / ${x.n}</td><td class="n"><b>${fmtPts(x.got)}</b> / ${x.points}</td></tr>`,
              )
              .join("")}</tbody>
          </table></div>
        </div>
        ${miss.length ? `<div class="section" style="padding-top:40px"><div class="eyebrow" style="margin-bottom:12px">答錯或沒作答 · ${miss.length}</div>${miss.map((x) => `<div class="mock-yours">${x.a ? `你選 (${x.a})` : "沒作答"}</div>${browseCard(subj, x.qq, true)}`).join("")}</div>` : ""}
      </div></div>`,
        () => bindTips($app),
      );
    };
    if (!left()) return finish(true);
    paint();
    timer = setInterval(() => {
      const el = $("#clock");
      if (!left()) {
        toast("時間到，已自動交卷");
        return finish(true);
      }
      if (el) {
        el.textContent = fmtTime(left());
        el.parentElement.classList.toggle("low", left() < 5 * 60e3);
      }
    }, 1000);
    addEventListener("keydown", onKey);
    onLeave(stop);
  }

  // ------------------------------------------------------------ flashcards
  function runCards(subj, pool, q) {
    const sid = subj.meta.id;
    pool = pool.filter((x) => x.answer?.length || x.answerText);
    if (!pool.length) {
      render(
        emptyState(
          "沒有可以翻的卡",
          "換個範圍或放寬篩選條件試試看。",
          `<a class="btn primary" href="#/s/${sid}/practice">回練習設定</a>`,
        ),
      );
      return;
    }
    autoHideTabbar();
    const S = {
      i: 0,
      flipped: false,
      res: pool.map(() => null),
      qt: Date.now(),
    };
    const tally = () =>
      S.res.reduce((a, r) => (r === null ? a : (r ? a.y++ : a.n++, a)), {
        y: 0,
        n: 0,
      });
    const face = () => {
      const x = pool[S.i];
      const ans = x.answer || [];
      const opts = (x.options || []).length
        ? `<ol>${x.options.map((o) => `<li><span class="k">${o.k}</span><span>${optTxt(o.t)}</span></li>`).join("")}</ol>`
        : "";
      const optsBack = (x.options || []).length
        ? `<ol>${x.options.map((o) => `<li class="${ans.includes(o.k) ? "ans" : ""}"><span class="k">${o.k}</span><span>${optTxt(o.t)}</span></li>`).join("")}</ol>`
        : "";
      const big =
        ans.length && !x.noAnswer
          ? ans
              .map((k) => {
                const o = (x.options || []).find((y) => y.k === k);
                return o ? `(${k}) ${optTxt(o.t)}` : `(${k})`;
              })
              .join(x.multi ? "<br>" : "　或　")
          : x.answerText
            ? ""
            : "無正確選項";
      return `<div class="flash-card${S.flipped ? " flipped" : ""}" id="fc">
        <div class="flash-inner">
          <section class="card flash-face front"${S.flipped ? " inert" : ""}>
            ${qMeta(subj, x)}
            ${passageBox(subj, x)}<div class="q-stem">${rich(x.stem)}</div>${qImgs(subj, x)}${opts}
            <div class="flip-hint"><button class="btn accent lg" type="button" id="flip">${ic("rotate")}翻面看答案<span class="kbd-hint hide-touch"><kbd>Space</kbd></span></button></div>
          </section>
          <section class="card flash-face back"${S.flipped ? "" : " inert"}>
            <div class="eyebrow">答案${wrongRateTag(subj.meta.id, x)}</div>
            ${big ? `<div class="flash-answer">${big}</div>` : ""}
            ${x.answerText ? `<div class="answer-text${x.mono ? " mono" : ""}">${rich(x.answerText)}</div>` : ""}
            ${optsBack && ans.length ? `<details class="fig-inline" style="border:0;padding:0;margin:0 0 6px"><summary>全部選項</summary>${optsBack}</details>` : ""}
            ${x.explain ? `<div class="explain-title" style="margin-top:14px">詳解</div><div class="explain">${rich(x.explain)}</div>` : ""}${exImgs(subj, x)}
            ${x.note ? `<div class="note">${ic("alert")}<div>${esc(x.note)}</div></div>` : ""}
            ${figLinks(subj, x)}
          </section>
        </div>
      </div>
      <div class="flash-actions" ${S.flipped ? "" : "hidden"}>
        <button class="btn no" type="button" data-know="0">${ic("rotate")}還不熟<span class="kbd-hint hide-touch"><kbd>1</kbd></span></button>
        <button class="btn yes" type="button" data-know="1">${ic("check")}記得<span class="kbd-hint hide-touch"><kbd>2</kbd></span></button>
      </div>`;
    };
    const paint = () => {
      const t = tally();
      const n = pool.length;
      $app.innerHTML = `<div class="enter"><div class="wrap"><div class="flash">
        <div class="quiz-top">
          <a class="btn ghost sm" href="#/s/${sid}/practice" aria-label="結束翻卡">${ic("x")}<span class="hide-s">結束</span></a>
          <span class="prog"><b>${S.i + 1}</b> / ${n}</span>
          <div class="quiz-stats">
            <span title="記得" style="color:var(--good)">${ic("check")}<b class="num">${t.y}</b></span>
            <span title="還不熟" style="color:var(--bad)">${ic("rotate")}<b class="num">${t.n}</b></span>
          </div>
        </div>
        <div class="flash-bar" aria-hidden="true"><i style="width:${(t.y / n) * 100}%;background:var(--good)"></i><i style="width:${(t.n / n) * 100}%;background:var(--bad)"></i></div>
        ${face()}
        <div class="shortcut-hint" aria-hidden="true"><span><kbd>Space</kbd> 翻面</span><span><kbd>1</kbd> 還不熟</span><span><kbd>2</kbd> 記得</span><span><kbd>←</kbd><kbd>→</kbd> 上／下一張</span></div>
      </div></div></div>`;
      $("#flip")?.addEventListener("click", flip);
      $$("[data-know]").forEach((b) =>
        b.addEventListener("click", () => know(b.dataset.know === "1")),
      );
    };
    const flip = () => {
      S.flipped = !S.flipped;
      $("#fc").classList.toggle("flipped", S.flipped);
      $("#fc .front").inert = S.flipped;
      $("#fc .back").inert = !S.flipped;
      $(".flash-actions").hidden = !S.flipped;
      if (S.flipped) $("[data-know='1']")?.focus({ preventScroll: true });
    };
    const go = (k) => {
      if (k < 0) return;
      if (k >= pool.length) return finish();
      S.i = k;
      S.flipped = false;
      S.qt = Date.now();
      paint();
      if (innerWidth < 760) scrollTo({ top: 0 });
    };
    const know = (ok) => {
      S.res[S.i] = ok;
      record(sid, pool[S.i].id, ok, { ms: Date.now() - S.qt, mode: "card" });
      go(S.i + 1);
    };
    const onKey = (e) => {
      if (
        e.target.matches("input, textarea, select") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        !$(".flash")
      )
        return;
      if (e.key === " " && !e.target.closest("summary, .hot")) {
        e.preventDefault();
        flip();
      } else if ((e.key === "1" || e.key === "2") && S.flipped) {
        e.preventDefault();
        know(e.key === "2");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(S.i + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(S.i - 1);
      }
    };
    const finish = () => {
      removeEventListener("keydown", onKey);
      const t = tally();
      const unsure = pool.filter((_, k) => S.res[k] === false);
      render(`<div class="wrap"><div class="result">
        <div class="card result-hero">
          <div class="score-ring" style="--p:${pct(t.y, t.y + t.n)}"><div><b>${t.y}<small style="font-size:.4em"> / ${t.y + t.n}</small></b><span>記得</span></div></div>
          <div>
            <div class="eyebrow">Flashcards complete</div>
            <h1 class="display h-m" style="margin:10px 0 6px">${t.n ? `還有 ${t.n} 張要再看` : t.y ? "全部記得！" : "還沒有翻卡"}</h1>
            <p class="muted" style="margin:0 0 18px">「還不熟」的卡片已經加進錯題本，之後可以在練習區用作答模式再確認一次。</p>
            <div class="toolbar">
              ${unsure.length ? `<a class="btn accent" href="#/s/${sid}/practice?${qs({ ids: unsure.map((x) => x.id).join(","), view: "cards" })}">${ic("rotate")}只翻這 ${unsure.length} 張</a>` : ""}
              <a class="btn primary" href="#/s/${sid}/practice?${qs({ ...q, view: "cards" })}">${ic("shuffle")}再翻一組</a>
              <a class="btn" href="#/s/${sid}/practice">回練習區</a>
            </div>
          </div>
        </div>
        ${unsure.length ? `<div class="section" style="padding-top:40px"><div class="eyebrow" style="margin-bottom:12px">還不熟的卡片 · ${unsure.length}</div>${unsure.map((x) => browseCard(subj, x, true)).join("")}</div>` : ""}
      </div></div>`);
    };
    paint();
    addEventListener("keydown", onKey);
    onLeave(() => removeEventListener("keydown", onKey));
  }

  function browseCard(subj, q, open, unstar) {
    const ans = q.answer || [];
    return `<article class="card bq${open ? " open" : ""}">
      ${qMeta(subj, q)}
      ${passageBox(subj, q)}<div class="q-stem">${rich(q.stem)}</div>${qImgs(subj, q)}
      ${(q.options || []).length ? `<ol>${q.options.map((o) => `<li class="${ans.includes(o.k) && !q.noAnswer ? "ans" : ""}"><span class="k">${o.k}</span><span>${optTxt(o.t)}</span></li>`).join("")}</ol>` : ""}
      <details${open ? " open" : ""}><summary>${ic("eye")}答案與詳解</summary>
        <div class="verdict neutral" style="margin-top:0"><div class="verdict-head">答案：${ans.length || q.noAnswer ? `${ansText(q)}${q.multi ? "（多選題）" : ""}` : q.answerText ? "見參考答案" : "無正確選項"}</div><div class="verdict-body">
        ${q.answerText ? `<div class="answer-text${q.mono ? " mono" : ""}">${rich(q.answerText)}</div>` : ""}
        ${q.explain ? `<div class="explain">${rich(q.explain)}</div>` : '<div class="muted">這題沒有附詳解。</div>'}${exImgs(subj, q)}
        ${q.note ? `<div class="note">${ic("alert")}<div>${esc(q.note)}</div></div>` : ""}${figLinks(subj, q)}
        <div style="margin-top:12px;display:flex;gap:14px;font-size:.85rem"><a href="#/s/${subj.meta.id}/q/${q.id}">單獨練這題</a><a href="${reportHref(subj.meta.id, q)}">回報此題</a></div></div></div>
      </details>${unstar ? `<button class="link-btn bq-unstar" type="button" data-unstar="${esc(q.id)}">${icFill("star")}取消收藏</button>` : ""}</article>`;
  }

  function renderBrowse(subj, q) {
    const sid = subj.meta.id;
    const pool = buildPool(subj, { ...q, n: 0, mode: "order" });
    const one = q.ch && q.ch.split(",").length === 1 ? subj.chMap[q.ch] : null;
    const star = q.filter === "star";
    const img = star
      ? 0
      : subj.questions.filter(
          (x) => x.imageOnly && (!q.ch || q.ch.split(",").includes(x.chapter)),
        ).length;
    render(
      `<div class="wrap">
      <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span>${one ? `<a href="#/s/${sid}/c/${one.id}/practice">${esc(one.title)}</a><span class="sep">/</span>` : ""}<span>${star ? "收藏題" : "瀏覽題目"}</span></nav>
      <header style="padding-top:14px" class="section-head">
        <div><div class="eyebrow">Browse · ${pool.length} 題${img ? `（另有 ${img} 題看圖題未收錄）` : ""}</div><h1 class="display h-l" style="margin-top:12px">${star ? "收藏題" : one ? esc(one.title) : "瀏覽題目"}</h1></div>
        ${
          pool.length
            ? `<div class="toolbar"><button class="btn" type="button" id="toggleAll">${ic("eye")}全部顯示答案</button>
          ${star ? `<button class="btn ghost" type="button" id="clearStarsBtn" style="color:var(--bad)">${ic("x")}清除全部收藏</button>` : ""}
          <a class="btn primary" href="#/s/${sid}/practice?${qs({ ...q, view: "", start: 1, n: 0, mode: "random" })}">${ic("pen")}改成作答模式</a></div>`
            : ""
        }
      </header>
      <div style="margin-top:24px">${pool.map((x) => browseCard(subj, x, false, star)).join("") || (star ? `<div class="card empty"><p>還沒有收藏。作答時按「收藏」或鍵盤 S，就能把題目加進這裡。</p><p><a class="btn primary" href="#/s/${sid}/practice">回練習設定</a></p></div>` : '<div class="card empty"><p>沒有符合的題目。</p></div>')}</div>
    </div>`,
      () => {
        $("#clearStarsBtn")?.addEventListener("click", () => {
          if (clearStars(sid)) renderBrowse(subj, q);
        });
        $$("[data-unstar]").forEach((b) =>
          b.addEventListener("click", () => {
            toggleStar(sid, b.dataset.unstar);
            toast("已取消收藏");
            renderBrowse(subj, q);
          }),
        );
        $("#toggleAll")?.addEventListener("click", (e) => {
          const open = !$app.querySelector(".bq.open");
          $$(".bq").forEach((c) => {
            c.classList.toggle("open", open);
            c.querySelector("details").open = open;
          });
          e.currentTarget.innerHTML = `${ic("eye")}${open ? "全部隱藏答案" : "全部顯示答案"}`;
        });
        $$(".bq details").forEach((d) =>
          d.addEventListener("toggle", () =>
            d.closest(".bq").classList.toggle("open", d.open),
          ),
        );
      },
    );
  }

  // ------------------------------------------------------------ cheatsheet & figure gallery
  // key：sheet（考前速記表）或 roots（字根字首表），兩種檔案格式相同
  async function loadSheet(subj, key = "sheet") {
    subj.cards = subj.cards || {};
    if (subj.cards[key] !== undefined) return subj.cards[key];
    let raw = "";
    if (subj.meta[key])
      raw = await fetchText(`${subj.path}/${subj.meta[key]}`).catch(() => "");
    // 以 "## " 切成卡片；卡片內 "@ch id,id" 與 "@fig id" 是連結設定
    const cards = [];
    let cur = null;
    for (const line of raw.split("\n")) {
      const h = line.match(/^##\s+(.+)$/);
      if (h) {
        cur = { title: h[1].trim(), ch: [], fig: [], md: "" };
        cards.push(cur);
        continue;
      }
      if (!cur) continue;
      const m = line.match(/^@(ch|fig)\s+(.+)$/);
      if (m) cur[m[1]].push(...m[2].split(",").map((x) => x.trim()));
      else cur.md += line + "\n";
    }
    return (subj.cards[key] = cards);
  }
  const sheetTabs = (sid, m, cur) => {
    const T = (k, href, icon, label) =>
      `<a href="#/s/${sid}/sheet${href}"${cur === k ? ' aria-current="page"' : ""}>${ic(icon)}${label}</a>`;
    return `<nav class="seg" aria-label="切換">${m.sheet ? T("sheet", "", "grid", "速記表") : ""}${m.worms ? T("worms", "/worms", "cards", "蟲卡") : ""}${m.bigtable ? T("table", "/table", "layers", "比較大表") : ""}${m.labId ? T("lab", "/lab", "target", "跑台") + T("ova", "/ova", "search", "混合蟲卵") : ""}${m.roots ? T("roots", "/roots", "book", "字根字首") : ""}${T("figs", "/figs", "image", "圖庫")}</nav>`;
  };
  const figCardHTML = (subj, f) => {
    const sid = subj.meta.id;
    const F = subj.figById[f.id];
    const slide = isSlide(F);
    return `<article class="card fig-card${slide ? " is-slide" : ""}" data-sid="${esc(sid)}">
              <button type="button" class="thumb" data-zoom="${esc(f.id)}" aria-label="放大「${esc(f.title)}」" style="pointer-events:auto;border:0;cursor:zoom-in;width:100%">${slide ? slideImg(subj, F) : `<div class="fig-body loading" data-src="${esc(f.id)}" style="padding:0;overflow:hidden;width:100%;height:100%"></div>`}</button>
              <div class="meta"><span class="eyebrow">${figLabel(F)}${slide && !F.url ? ` · ${esc(F.deck.split(" ")[0])}` : ""}</span><b>${esc(f.title)}</b></div>
              <div class="foot">${slide ? `<a href="#/s/${sid}/c/${f.chapter}/slides">本章上課重點</a>` : `<a href="#/s/${sid}/c/${f.chapter}/summary?${qs({ find: f.title })}">在章節裡看</a>`}${(
                f.topics || []
              )
                .slice(0, 1)
                .map(
                  (t) =>
                    `<a href="#/s/${sid}/practice?${qs({ topic: t, start: 1, n: 0, mode: "random" })}">練「${esc(t)}」</a>`,
                )
                .join("")}</div>
            </article>`;
  };
  const sheetCardHTML = (subj, c, i) => {
    const sid = subj.meta.id;
    return `<section class="card" id="sheet-${i}">
            <h2><span class="mono">${pad2(i + 1)}</span>${esc(c.title)}</h2>
            <div class="prose">${mdToHTML(c.md)}</div>
            ${c.fig.map((f) => (subj.figById[f] ? `<div data-sid="${esc(sid)}" style="margin-top:6px"><button class="btn sm noprint" type="button" data-zoom="${esc(f)}">${ic("image")}${esc(subj.figById[f].title)}</button></div>` : "")).join("")}
            ${
              c.ch.length
                ? `<div class="go noprint">${c.ch
                    .filter((id) => subj.chMap[id])
                    .map(
                      (id) =>
                        `<a href="#/s/${sid}/c/${id}/summary">→ Ch.${pad2(subj.chMap[id].idx)} ${esc(subj.chMap[id].title)}</a>`,
                    )
                    .join("")}</div>`
                : ""
            }
          </section>`;
  };
  async function pageSheet(sid, tab, q = {}) {
    const subj = await loadSubject(sid);
    setChrome(sid, "sheet");
    const m = subj.meta;
    if (tab === "table") return pageBigTable(subj, q);
    if (tab === "ovabook" && m.labId) return pageOvaBook(subj, q);
    if ((tab === "lab" || tab === "ova") && m.labId)
      return pageLab(subj, {
        ...q,
        mode: tab === "ova" || q.mode === "ova" ? "ova" : "station",
      });
    if (tab === "worms" && q.item && m.worms) return pageWorm(subj, q.item, q);
    if (tab === "worms" || (!tab && !m.sheet && m.worms))
      return pageWorms(subj, q);
    const figs = subj.figs || [];
    if (!tab && !m.sheet && m.roots) tab = "roots";
    const isFigs = tab === "figs",
      isRoots = tab === "roots";
    const cards = await loadSheet(subj, isRoots ? "roots" : "sheet");
    const view = isFigs
      ? {
          crumb: "觀念圖",
          eyebrow: `Figures · ${figs.filter((f) => !isSlide(f)).length} 張手繪觀念圖 · ${figs.filter(isSlide).length} 張上課 slides`,
          h1: "觀念圖庫",
          lede: "手繪觀念圖把最常考的機轉重新畫清楚（滑過虛線名詞看說明）；上課 slides 是老師原圖，對照著看。點任何一張都能放大。",
        }
      : isRoots
        ? {
            crumb: "字根字首",
            eyebrow: `Word roots · ${cards.length} 張表`,
            h1: "專有名詞字根字首背誦表",
            lede: "拆開字根，學名和專有名詞就能看字猜意思，不用整個字硬背。例字都取自本科的內容整理與考古。按「遮住意思」可以自我測驗，點一格看答案。",
          }
        : {
            crumb: "速記表",
            eyebrow: `Cheatsheet · ${cards.length} 張表`,
            h1: "考前速記表",
            lede: "考前十分鐘掃一遍：最常被拿來出題的對照表都濃縮在這裡。",
          };
    let body;
    if (isFigs) {
      const byCh = m.chapters
        .map((c) => ({
          c: subj.chMap[c.id],
          list: figs.filter((f) => f.chapter === c.id),
        }))
        .filter((g) => g.list.length)
        .sort((a, b) => a.list.every(isSlide) - b.list.every(isSlide));
      body = byCh
        .map(
          (g) => `<section class="section" style="padding-top:28px">
          <div class="eyebrow" style="margin-bottom:12px">Ch.${pad2(g.c.idx)} · ${esc(g.c.title)}</div>
          <div class="fig-gallery">${g.list
            .slice()
            .sort((a, b) => isSlide(a) - isSlide(b))
            .map((f) => figCardHTML(subj, f))
            .join("")}</div></section>`,
        )
        .join("");
    } else {
      body = cards.length
        ? `<div class="sheet">${cards
            .map((c, i) => sheetCardHTML(subj, c, i))
            .join("")}</div>`
        : `<div class="card empty"><p>這個科目還沒有${isRoots ? "字根字首表" : "速記表"}。</p></div>`;
    }
    render(
      `<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><span>${view.crumb}</span></nav>
        <header class="section-head" style="padding-top:14px;align-items:end">
          <div><div class="eyebrow">${view.eyebrow}</div>
          <h1 class="display h-l" style="margin-top:12px">${view.h1}</h1>
          <p class="lede" style="margin-bottom:0">${view.lede}</p></div>
          <div class="toolbar noprint">
            ${sheetTabs(sid, m, isFigs ? "figs" : isRoots ? "roots" : "sheet")}
            ${isRoots && cards.length ? `<button class="btn" type="button" id="maskBtn" aria-pressed="false">${ic("eye")}遮住意思</button>` : ""}
            ${isFigs ? "" : `<button class="btn" type="button" id="printBtn">${ic("printer")}列印</button>`}
          </div>
        </header>
        <div class="sheet-wrap${isRoots ? " roots" : ""}">${body}</div>
      </div>`,
      () => {
        $("#printBtn")?.addEventListener("click", () => print());
        // 字根表自我測驗：遮住「意思」欄和例字後面的中文（…），點一列翻開
        const wrap = $(".sheet-wrap.roots");
        if (wrap) {
          // 帶連字號的字根（-iasis、nemat-）不要在「-」後面斷行
          const walker = document.createTreeWalker(wrap, NodeFilter.SHOW_TEXT);
          const hy = /[\p{L}\p{N}]*(?:-[\p{L}\p{N}]*)+/gu;
          const nodes = [];
          while (walker.nextNode()) nodes.push(walker.currentNode);
          for (const node of nodes) {
            if (
              !node.parentElement.closest("td") ||
              !node.nodeValue.includes("-")
            )
              continue;
            const span = document.createElement("span");
            span.innerHTML = esc(node.nodeValue).replace(hy, (x) =>
              /[\p{L}\p{N}]/u.test(x) ? `<span class="nb">${x}</span>` : x,
            );
            node.replaceWith(...span.childNodes);
          }
          $$(".prose td:nth-child(3)", wrap).forEach((td) => {
            td.innerHTML = td.innerHTML.replace(
              /（[^（）]*）/g,
              (x) => `<span class="gloss">${x}</span>`,
            );
          });
        }
        $("#maskBtn")?.addEventListener("click", (e) => {
          const on = wrap.classList.toggle("masked");
          e.currentTarget.setAttribute("aria-pressed", on);
          $$("tr.shown", wrap).forEach((tr) => tr.classList.remove("shown"));
        });
        wrap?.addEventListener("click", (e) => {
          const tr = e.target.closest("tbody tr");
          if (tr && wrap.classList.contains("masked"))
            tr.classList.toggle("shown");
        });
        hydrateFigs($app, subj).then(() => q.find && findInPage(q.find));
      },
    );
  }

  // ------------------------------------------------------------ 蟲卡：每隻蟲的學名、slides 圖、特徵、生活史、疾病與治療
  // 資料在 subject.json 的 worms（JSON 陣列），圖片由 tools/build_para_worms.py 產生
  const WORM_SEC = [
    ["feat", "重要特徵"],
    ["cycle", "生活史"],
    ["disease", "疾病"],
    ["tx", "診斷與治療"],
  ];
  const wmd = (t) =>
    esc(t)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\*(.+?)\*/g, "<i>$1</i>");
  async function loadWorms(subj) {
    if (subj.worms) return subj.worms;
    const list = subj.meta.worms
      ? await fetchJSON(`${subj.path}/${subj.meta.worms}`).catch(() => [])
      : [];
    // 圖片註冊成 slide 型的圖，沿用放大檢視；wq: 的標題不帶蟲名，看圖猜蟲時用
    for (const w of list)
      w.imgs.forEach((m, i) => {
        const base = {
          type: "slide",
          src: m.src,
          w: m.w,
          h: m.h,
          deck: m.deck,
          page: m.page,
        };
        subj.figById[`w:${w.id}:${i}`] = {
          ...base,
          title: `${w.zh} · ${m.kind}`,
        };
        subj.figById[`wq:${w.id}:${i}`] = { ...base, title: m.kind };
      });
    return (subj.worms = list);
  }
  const wormName = (w) =>
    `<div class="wn"><i class="sci">${esc(w.sci)}</i><b>${esc(w.zh)}</b>${w.alias ? `<span class="alias">${esc(w.alias)}</span>` : ""}</div>`;
  const wormImgs = (subj, w, quiz) =>
    `<div class="worm-imgs" data-sid="${esc(subj.meta.id)}">${w.imgs
      .map(
        (m, i) =>
          `<button type="button" class="worm-img" data-zoom="${quiz ? "wq" : "w"}:${esc(w.id)}:${i}" aria-label="放大${quiz ? "" : esc(w.zh)}${esc(m.kind)}"><img src="${esc(subj.path)}/${esc(m.src)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async" alt="${esc(quiz ? m.kind : `${w.zh}${m.kind}`)}（${esc(m.deck)} 第 ${m.page} 頁）"><span>${esc(m.kind)}</span></button>`,
      )
      .join("")}</div>`;
  const wormBody = (subj, w) =>
    `<div class="worm-body">${WORM_SEC.filter(([k]) => (w[k] || []).length)
      .map(
        ([k, t]) =>
          `<section><h3>${t}</h3><ul>${w[k].map((x) => `<li>${wmd(x)}</li>`).join("")}</ul></section>`,
      )
      .join(
        "",
      )}${subj.chMap[w.ch] ? `<a class="worm-ch noprint" href="#/s/${subj.meta.id}/c/${w.ch}/summary">→ Ch.${pad2(subj.chMap[w.ch].idx)} ${esc(subj.chMap[w.ch].title)}</a>` : ""}${subj.btByWorm?.[w.id] ? `<a class="worm-ch noprint" href="#/s/${subj.meta.id}/sheet/table?${qs(subj.btByWorm[w.id])}">→ 在比較大表看這隻</a>` : ""}</div>`;

  // 蟲卡 id → 跑台／混合蟲卵練習的 taxon（lab-id.json）；同名或「id-」開頭的自動對上，其餘寫在這裡
  const WORM_LAB_ALIAS = {
    duodenale: ["a-duodenale", "hookworm"],
    necator: ["necator", "hookworm"],
    "c-phil": ["c-philippinensis"],
    "c-hep": ["c-hepatica"],
    fbuski: ["f-buski"],
    fasciola: ["f-hepatica"],
  };
  const wormLabTaxa = (lab, wid) =>
    WORM_LAB_ALIAS[wid] ||
    Object.keys(lab.taxa).filter((t) => t === wid || t.startsWith(`${wid}-`));
  // 每隻蟲的介紹頁 #/s/<sid>/sheet/worms/<id>
  async function pageWorm(subj, wid, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const all = await loadWorms(subj);
    await loadBigTable(subj);
    const i = all.findIndex((w) => w.id === wid);
    if (i < 0)
      return render(
        emptyState(
          "找不到這張蟲卡",
          "可能改過名字了，回蟲卡列表找找看。",
          `<a class="btn" href="#/s/${sid}/sheet/worms">回蟲卡</a>`,
        ),
      );
    const w = all[i];
    const lab = m.labId ? await loadLab(subj).catch(() => null) : null;
    const unsureKey = `sh:${sid}:worms-unsure`;
    const unsure = new Set(store.get(unsureKey, []));
    const prev = all[(i - 1 + all.length) % all.length],
      next = all[(i + 1) % all.length];
    const back = `#/s/${sid}/sheet/worms${q.g ? `?${qs({ g: q.g })}` : ""}`;
    // 跑台／混合蟲卵練習照片
    const tx = lab ? wormLabTaxa(lab, w.id) : [];
    const hit = (it) => labTaxa(lab, it).some((t) => tx.includes(t));
    const st = lab ? lab.station.filter(hit) : [],
      ov = lab ? lab.ova.filter(hit) : [];
    const ovaT = lab ? tx.filter((t) => lab.ovaList.includes(t)) : [];
    // 混合蟲卵練習照片的說明＝和考試詳解同一份蟲卵特徵（示意圖＋判斷方式＋分辨重點）
    const ovaFeat = (ts) => {
      const md = (v) => inlineMd(esc(v));
      const body = ts
        .map((t) => {
          const x = lab.taxa[t];
          if (!x?.ovaTip) return "";
          return (
            labEggConcept(lab, t, { full: true }) ||
            `<div class="egg-card"><figcaption><div class="egg-name"><span class="sci">${labSci(x)}</span><span class="zh">${esc(x.zh)}</span>${x.eggTxt ? `<span class="muted num">${esc(x.eggTxt)}</span>` : ""}</div>
              <p class="egg-key">${md(x.ovaTip.key)}</p>
              <p><span class="pill line">判斷方式</span>${md(x.ovaTip.how)}</p>
              ${x.ovaTip.vs ? `<p><span class="pill line">分辨重點</span>${md(x.ovaTip.vs)}</p>` : ""}</figcaption></div>`
          );
        })
        .join("");
      return body
        ? `<p class="muted small">蟲卵特徵（和考試詳解同一份）：對著下面的照片看。</p><div class="egg-grid">${body}</div>`
        : "";
    };
    // 混合蟲卵依學名分開：蛔蟲受孕卵 (f) 和未受孕卵 (uf) 是學名表上兩種不同的卵，各自一區
    const photos = (arr, mode, t) =>
      arr.length
        ? `<section class="card wp-sec"><h2>${mode === "ova" ? "混合蟲卵練習照片" : "跑台練習照片"}${t ? `：<span class="sci">${labSci(lab.taxa[t])}</span> ${esc(lab.taxa[t].zh)}` : ""}<span class="muted num"> ${arr.length}</span></h2>
          ${mode === "ova" ? ovaFeat(t ? [t] : [...new Set(arr.flatMap((it) => labTaxa(lab, it).filter((k) => tx.includes(k) && lab.ovaList.includes(k))))]) : ""}
          <div class="wp-photos" data-sid="${esc(sid)}" data-zoom-group>${arr
            .map(
              (it) =>
                `<button type="button" class="wp-photo" data-zoom="lab:${esc(it.id)}" aria-label="放大照片"><img src="${esc(subj.path)}/${esc(it.src)}" width="${it.w}" height="${it.h}" loading="lazy" decoding="async" alt="">${it.stage ? `<span>${esc(it.stage)}</span>` : ""}</button>`,
            )
            .join("")}</div>
          <div class="toolbar" style="margin-top:12px"><a class="btn sm accent" href="#/s/${sid}/sheet/${mode === "ova" ? "ova" : "lab"}?${qs({ play: 1, ids: arr.map((it) => it.id).join(",") })}">${ic("target")}只練${t ? "這種卵" : "這隻"}的 ${arr.length} 張</a></div>
        </section>`
        : "";
    const isUnsure = unsure.has(w.id);
    render(
      `<div class="wrap wp">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><a href="${back}">蟲卡</a><span class="sep">/</span><span>${esc(w.zh)}</span></nav>
        <header class="wp-head">
          <div class="worm-top"><span class="pill line">${esc(w.group)}</span><span class="pill line">${esc(w.cat)}</span></div>
          <h1 class="display h-l wp-title"><i>${esc(w.sci)}</i></h1>
          <p class="wp-zh"><b>${esc(w.zh)}</b>${w.alias ? `<span class="muted">${esc(w.alias)}</span>` : ""}</p>
          <div class="toolbar noprint"><button class="btn sm${isUnsure ? " accent" : ""}" type="button" data-unsure aria-pressed="${isUnsure}">${ic(isUnsure ? "flag" : "star")}<span>${isUnsure ? "已標「還不熟」" : "標成還不熟"}</span></button><span class="spacer"></span><a class="btn sm ghost" href="#/s/${sid}/sheet/worms/${esc(prev.id)}${q.g ? `?${qs({ g: q.g })}` : ""}" aria-label="上一隻：${esc(prev.zh)}">${ic("chevL")}<span class="hide-s">${esc(prev.zh)}</span></a><a class="btn sm ghost" href="#/s/${sid}/sheet/worms/${esc(next.id)}${q.g ? `?${qs({ g: q.g })}` : ""}" aria-label="下一隻：${esc(next.zh)}"><span class="hide-s">${esc(next.zh)}</span>${ic("chevR")}</a></div>
        </header>
        <section class="wp-gallery" data-sid="${esc(sid)}" data-zoom-group>${w.imgs
          .map(
            (im, k) =>
              `<figure><button type="button" class="wp-img" data-zoom="w:${esc(w.id)}:${k}" aria-label="放大${esc(w.zh)}${esc(im.kind)}"><img src="${esc(subj.path)}/${esc(im.src)}" width="${im.w}" height="${im.h}" loading="${k < 2 ? "eager" : "lazy"}" decoding="async" alt="${esc(`${w.zh}：${im.kind}`)}"></button><figcaption><b>${esc(im.kind)}</b><span class="muted small">${esc(im.deck || "")}${im.page ? ` p.${im.page}` : ""}</span></figcaption></figure>`,
          )
          .join("")}</section>
        <section class="card wp-sec">${wormBody(subj, w)}</section>
        ${
          ovaT.length
            ? `<section class="card wp-sec wp-links"><h2>同學在玻片找到的${esc(w.zh)}卵</h2><p class="muted small">看看大家在練習玻片拍到的樣子，或上傳你找到的。</p><div class="toolbar">${ovaT.map((t) => `<a class="btn sm" href="#/s/${sid}/sheet/ovabook?${qs({ t })}">${ic("image")}蟲卵尋寶遊戲！：${esc(lab.taxa[t].sci)}</a>`).join("")}</div></section>`
            : ""
        }
        ${photos(st, "station")}
        ${
          new Set(
            ov.flatMap((it) => labTaxa(lab, it).filter((t) => tx.includes(t))),
          ).size > 1
            ? tx
                .map((t) =>
                  photos(
                    ov.filter((it) => labTaxa(lab, it).includes(t)),
                    "ova",
                    t,
                  ),
                )
                .join("")
            : photos(ov, "ova")
        }
        <nav class="wp-pn noprint" aria-label="上一隻、下一隻">
          <a class="card" href="#/s/${sid}/sheet/worms/${esc(prev.id)}${q.g ? `?${qs({ g: q.g })}` : ""}"><span class="eyebrow">${ic("chevL")}上一隻</span><b>${esc(prev.zh)}</b><i class="muted small">${esc(prev.sci)}</i></a>
          <a class="card" href="${back}"><span class="eyebrow">${ic("cards")}</span><b>回蟲卡列表</b></a>
          <a class="card" href="#/s/${sid}/sheet/worms/${esc(next.id)}${q.g ? `?${qs({ g: q.g })}` : ""}"><span class="eyebrow">下一隻${ic("chevR")}</span><b>${esc(next.zh)}</b><i class="muted small">${esc(next.sci)}</i></a>
        </nav>
      </div>`,
      () => {
        $(".wp [data-unsure]")?.addEventListener("click", (e) => {
          const s = new Set(store.get(unsureKey, []));
          const on = !s.has(w.id);
          on ? s.add(w.id) : s.delete(w.id);
          store.set(unsureKey, [...s]);
          const b = e.currentTarget;
          b.classList.toggle("accent", on);
          b.setAttribute("aria-pressed", on);
          b.innerHTML = `${ic(on ? "flag" : "star")}<span>${on ? "已標「還不熟」" : "標成還不熟"}</span>`;
          Cloud.stateSoon?.();
        });
        // ← → 換上一隻／下一隻（放大檢視開著時不搶）
        const onKey = (e) => {
          if (
            document.querySelector(".figzoom") ||
            /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
          )
            return;
          if (e.key === "ArrowLeft")
            location.hash = `#/s/${sid}/sheet/worms/${prev.id}${q.g ? `?${qs({ g: q.g })}` : ""}`;
          if (e.key === "ArrowRight")
            location.hash = `#/s/${sid}/sheet/worms/${next.id}${q.g ? `?${qs({ g: q.g })}` : ""}`;
        };
        addEventListener("keydown", onKey);
        onLeave(() => removeEventListener("keydown", onKey));
      },
    );
  }

  async function pageWorms(subj, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const all = await loadWorms(subj);
    await loadBigTable(subj);
    const unsureKey = `sh:${sid}:worms-unsure`;
    const unsure = new Set(store.get(unsureKey, []));
    const cats = [...new Set(all.map((w) => w.cat))];
    const pick = (g) =>
      g === "unsure"
        ? all.filter((w) => unsure.has(w.id))
        : g
          ? all.filter((w) => w.cat === g || w.group === g)
          : all;
    const g = q.g || "";
    if (q.play) {
      const ids = q.ids ? q.ids.split(",") : null;
      const pool = ids ? all.filter((w) => ids.includes(w.id)) : pick(g);
      return runWormCards(subj, shuffle(pool), q, unsureKey);
    }
    const list = pick(g);
    const mask = ["name", "body"].includes(q.mask) ? q.mask : "";
    const href = (o) => `#/s/${sid}/sheet/worms?${qs({ g, mask, ...o })}`;
    const chip = (val, label, n) =>
      `<a class="chip" href="${href({ g: val })}"${g === val ? ' aria-current="true"' : ""}>${esc(label)}<span class="n">${n}</span></a>`;
    const groups = [...new Set(all.map((w) => w.group))];
    render(
      `<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><span>蟲卡</span></nav>
        <header class="section-head" style="padding-top:14px;align-items:end">
          <div><div class="eyebrow">Worm cards · ${all.length} 隻蟲</div>
          <h1 class="display h-l" style="margin-top:12px">蟲蟲記憶卡</h1>
          <p class="lede" style="margin-bottom:0">每隻蟲一張卡：英文學名、中文名、slides 上的蟲體與蟲卵圖、重要特徵、生活史、疾病和治療。「遮名字」只留圖、看圖猜蟲，「遮重點」是看名字回想；點卡片翻開答案，點圖可以放大。</p></div>
          <div class="toolbar noprint">${sheetTabs(sid, m, "worms")}</div>
        </header>
        <div class="worm-bar noprint">
          <div class="chips">${chip("", "全部", all.length)}${groups.map((x) => chip(x, x, pick(x).length)).join("")}${cats.map((x) => chip(x, x, pick(x).length)).join("")}${unsure.size ? chip("unsure", "還不熟", unsure.size) : ""}</div>
          <div class="toolbar">
            <nav class="seg" aria-label="遮住">${[
              ["", "全部攤開"],
              ["name", "遮名字"],
              ["body", "遮重點"],
            ]
              .map(
                ([k, t]) =>
                  `<a href="${href({ mask: k })}"${mask === k ? ' aria-current="page"' : ""}>${t}</a>`,
              )
              .join("")}</nav>
            <a class="btn accent" href="${href({ mask: "", play: "img" })}">${ic("cards")}看圖猜蟲翻卡</a>
            <a class="btn" href="${href({ mask: "", play: "name" })}">${ic("rotate")}看名字回想翻卡</a>
          </div>
        </div>
        ${
          list.length
            ? `<div class="worm-grid">${list
                .map(
                  (
                    w,
                  ) => `<article class="card worm${mask ? ` mask-${mask}` : ""}" id="worm-${esc(w.id)}">
              <div class="worm-top"><span class="pill line">${esc(w.cat)}</span>${unsure.has(w.id) ? '<span class="pill bad">還不熟</span>' : ""}</div>
              <a class="worm-link" href="#/s/${sid}/sheet/worms/${esc(w.id)}${g ? `?${qs({ g })}` : ""}">${wormName(w)}</a>
              ${wormImgs(subj, w, mask === "name")}
              ${wormBody(subj, w)}
              <a class="worm-more noprint" href="#/s/${sid}/sheet/worms/${esc(w.id)}${g ? `?${qs({ g })}` : ""}">看完整介紹${ic("arrowR")}</a>
              ${mask ? `<button class="btn sm ghost worm-reveal noprint" type="button">${ic("eye")}<span>看答案</span></button>` : ""}
            </article>`,
                )
                .join("")}</div>`
            : `<div class="card empty" style="margin-top:20px"><p>這一類還沒有蟲卡。</p></div>`
        }
      </div>`,
      () => {
        $(".worm-grid")?.addEventListener("click", (e) => {
          if (e.target.closest("[data-zoom], a")) return;
          const c = e.target.closest(".worm[class*='mask-']");
          if (!c) return;
          const on = c.classList.toggle("shown");
          $(".worm-reveal span", c).textContent = on ? "蓋回去" : "看答案";
        });
      },
    );
  }

  function runWormCards(subj, pool, q, unsureKey) {
    const sid = subj.meta.id;
    const back = `#/s/${sid}/sheet/worms?${qs({ g: q.g || "" })}`;
    if (!pool.length) {
      render(
        emptyState(
          "沒有可以翻的蟲卡",
          "換個分類試試看。",
          `<a class="btn primary" href="${back}">回蟲卡</a>`,
        ),
      );
      return;
    }
    autoHideTabbar();
    const byImg = q.play !== "name";
    const S = { i: 0, flipped: false, res: pool.map(() => null) };
    const tally = () =>
      S.res.reduce((a, r) => (r === null ? a : (r ? a.y++ : a.n++, a)), {
        y: 0,
        n: 0,
      });
    const face = () => {
      const w = pool[S.i];
      return `<div class="flash-card${S.flipped ? " flipped" : ""}" id="fc">
        <div class="flash-inner">
          <section class="card flash-face front worm-face"${S.flipped ? " inert" : ""}>
            <div class="worm-top"><span class="pill line">${esc(byImg ? w.group : w.cat)}</span></div>
            ${byImg ? `<p class="q-stem">這是哪隻蟲？</p>${wormImgs(subj, w, true)}` : `${wormName(w)}<p class="q-stem">回想這隻蟲長怎樣，會造成什麼病？</p>`}
            <div class="flip-hint"><button class="btn accent lg" type="button" id="flip">${ic("rotate")}翻面看答案<span class="kbd-hint hide-touch"><kbd>Space</kbd></span></button></div>
          </section>
          <section class="card flash-face back worm-face"${S.flipped ? "" : " inert"}>
            <div class="worm-top"><span class="pill line">${esc(w.cat)}</span></div>
            ${wormName(w)}
            ${wormImgs(subj, w, false)}
            ${wormBody(subj, w)}
          </section>
        </div>
      </div>
      <div class="flash-actions" ${S.flipped ? "" : "hidden"}>
        <button class="btn no" type="button" data-know="0">${ic("rotate")}還不熟<span class="kbd-hint hide-touch"><kbd>1</kbd></span></button>
        <button class="btn yes" type="button" data-know="1">${ic("check")}記得<span class="kbd-hint hide-touch"><kbd>2</kbd></span></button>
      </div>`;
    };
    const paint = () => {
      const t = tally();
      const n = pool.length;
      $app.innerHTML = `<div class="enter"><div class="wrap"><div class="flash">
        <div class="quiz-top">
          <a class="btn ghost sm" href="${back}" aria-label="結束翻卡">${ic("x")}<span class="hide-s">結束</span></a>
          <span class="prog"><b>${S.i + 1}</b> / ${n}</span>
          <div class="quiz-stats">
            <span title="記得" style="color:var(--good)">${ic("check")}<b class="num">${t.y}</b></span>
            <span title="還不熟" style="color:var(--bad)">${ic("rotate")}<b class="num">${t.n}</b></span>
          </div>
        </div>
        <div class="flash-bar" aria-hidden="true"><i style="width:${(t.y / n) * 100}%;background:var(--good)"></i><i style="width:${(t.n / n) * 100}%;background:var(--bad)"></i></div>
        ${face()}
        <div class="shortcut-hint" aria-hidden="true"><span><kbd>Space</kbd> 翻面</span><span><kbd>1</kbd> 還不熟</span><span><kbd>2</kbd> 記得</span><span><kbd>←</kbd><kbd>→</kbd> 上／下一張</span></div>
      </div></div></div>`;
      $("#flip")?.addEventListener("click", flip);
      $$("[data-know]").forEach((b) =>
        b.addEventListener("click", () => know(b.dataset.know === "1")),
      );
    };
    const flip = () => {
      S.flipped = !S.flipped;
      $("#fc").classList.toggle("flipped", S.flipped);
      $("#fc .front").inert = S.flipped;
      $("#fc .back").inert = !S.flipped;
      $(".flash-actions").hidden = !S.flipped;
      if (S.flipped) $("[data-know='1']")?.focus({ preventScroll: true });
    };
    const go = (k) => {
      if (k < 0) return;
      if (k >= pool.length) return finish();
      S.i = k;
      S.flipped = false;
      paint();
      if (innerWidth < 760) scrollTo({ top: 0 });
    };
    // 「還不熟」記在 localStorage，蟲卡頁可以只看這幾隻；之後翻到「記得」就移除
    const know = (ok) => {
      S.res[S.i] = ok;
      const set = new Set(store.get(unsureKey, []));
      set[ok ? "delete" : "add"](pool[S.i].id);
      store.set(unsureKey, [...set]);
      go(S.i + 1);
    };
    const onKey = (e) => {
      if (
        e.target.matches("input, textarea, select") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        !$(".flash") ||
        $(".figzoom")
      )
        return;
      if (e.key === " ") {
        e.preventDefault();
        flip();
      } else if ((e.key === "1" || e.key === "2") && S.flipped) {
        e.preventDefault();
        know(e.key === "2");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(S.i + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(S.i - 1);
      }
    };
    const finish = () => {
      removeEventListener("keydown", onKey);
      const t = tally();
      const bad = pool.filter((_, k) => S.res[k] === false);
      const again = (o) =>
        `#/s/${sid}/sheet/worms?${qs({ g: q.g || "", play: q.play, ...o })}`;
      render(`<div class="wrap"><div class="result">
        <div class="card result-hero">
          <div class="score-ring" style="--p:${pct(t.y, t.y + t.n)}"><div><b>${t.y}<small style="font-size:.4em"> / ${t.y + t.n}</small></b><span>記得</span></div></div>
          <div>
            <div class="eyebrow">Worm cards complete</div>
            <h1 class="display h-m" style="margin:10px 0 6px">${t.n ? `還有 ${t.n} 隻蟲要再看` : t.y ? "全部記得！" : "還沒有翻卡"}</h1>
            <p class="muted" style="margin:0 0 18px">「還不熟」的蟲會標在蟲卡頁，可以用「還不熟」分類只看這幾隻。</p>
            <div class="toolbar">
              ${bad.length ? `<a class="btn accent" href="${again({ ids: bad.map((w) => w.id).join(",") })}">${ic("rotate")}只翻這 ${bad.length} 張</a>` : ""}
              <a class="btn primary" href="${again({})}">${ic("shuffle")}再翻一輪</a>
              <a class="btn" href="${back}">回蟲卡</a>
            </div>
          </div>
        </div>
      </div></div>`);
    };
    paint();
    addEventListener("keydown", onKey);
    onLeave(() => removeEventListener("keydown", onKey));
  }

  // ------------------------------------------------------------ 實驗考圖片練習：跑台（看標本寫學名）、混合蟲卵（找蟲卵寫學名）
  // 資料在 subject.json 的 labId（data/lab-id.json），由 tools/build_para_lab.py 產生。
  // labNorm 要和 build 腳本的 norm() 一致：taxa[].acc 是已正規化的可接受寫法（全名、屬名縮寫、spp./sp.、只寫屬名）。
  const labNorm = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/ü/g, "u")
      .replace(/unfertili[sz]ed|未受孕|未受精/g, " uf ")
      .replace(/fertili[sz]ed|受孕|受精/g, " f ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean)
      .map((t) => (t === "spp" ? "sp" : t))
      .join(" ");
  const editDist = (a, b) => {
    const m = a.length,
      n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++)
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      prev = cur;
    }
    return prev[n];
  };
  const LAB_MODE = {
    station: {
      label: "跑台",
      icon: "target",
      h: "跑台：看標本答選擇題",
      lede: "看顯微鏡下的實體標本答選擇題，一台兩題。",
      rule: "跑台全部是<b>選擇題</b>，<b>一台顯微鏡兩題</b>：看顯微鏡下的實體標本（蟲體、幼蟲、體節、原蟲、節肢動物、中間宿主；寄生蟲蟲卵歸混合蟲卵）作答。選完學名後會附詳解：怎麼從照片判斷、和相似的蟲怎麼分辨。",
      srcs: [
        ["deck", "上課圖檔"],
        ["exam", "考古照片"],
        ["cdc", "疾管署圖譜"],
      ],
    },
    ova: {
      label: "混合蟲卵",
      icon: "search",
      h: "混合蟲卵：找蟲卵寫學名",
      lede: "在玻片裡找蟲卵寫學名，和跑台是不同場考試。",
      rule: "考試全部<b>手寫學名</b>，練習也只用手寫。作答後會附判斷方式和這種卵的觀念圖。",
      srcs: [
        ["exam", "考古玻片照"],
        ["atlas", "Mixed ova 圖譜"],
        ["deck", "上課圖檔"],
        ["cdc", "疾管署圖譜"],
        ["peer", "同學上傳"],
      ],
    },
  };
  const labTab = (mode) => (mode === "ova" ? "ova" : "lab");
  // 跑台題型：老師說跑台常不問「這是什麼」，而是問生活史（中間宿主、感染期、診斷期、疾病名稱…）
  const LAB_QT = { mix: "學名＋生活史", name: "只考學名", cyc: "只考生活史" };
  const LAB_QT_NOTE = {
    mix: "和考試一樣一台兩題：先選學名，再答一題生活史。",
    name: "只選學名。",
    cyc: "不問學名，直接問生活史：中間宿主、最終宿主、感染期、寄生部位、診斷、疾病名稱，或中間宿主帶什麼蟲、節肢動物傳什麼病，也可能問照片是哪一期。",
  };
  // 每張照片抽一題生活史：題型來自 taxa[].cyc；照片是幼蟲、體節等特定時期時也可能問「這是哪一期」
  function labCycPick(lab, it) {
    const x = lab.taxa[labTaxa(lab, it)[0]];
    const ks = Object.keys(x.cyc || {}).map((k) => [k, x.cyc[k]]);
    if (
      it.stage &&
      !/^(成蟲|中間宿主|)$/.test(it.stage) &&
      x.group !== "節肢動物"
    )
      ks.push(["stage", it.stage], ["stage", it.stage]);
    if (!ks.length) return null;
    const [k, a] = ks[Math.floor(Math.random() * ks.length)];
    // 選擇題：干擾選項取同一題型的其他答案；「哪一期」優先用同類別的時期
    const base = (v) => v.replace(/（[^）]*）/g, "").trim();
    const cand =
      k === "stage"
        ? [
            ...shuffle(
              lab.station.filter((s) => labGroupOf(lab, s) === x.group),
            ),
            ...shuffle(lab.station),
          ]
            .map((s) => s.stage)
            .filter((v) => v && !/^(成蟲|中間宿主)$/.test(v))
        : shuffle(
            Object.values(lab.taxa).filter((y) => y !== x && y.cyc?.[k]),
          ).map((y) => y.cyc[k]);
    // 跟正解「也說得通」的時期不能當干擾（被囊幼蟲本身就是幼蟲、也在囊裡）
    const CLASH = { 被囊幼蟲: ["囊體", "幼蟲"] };
    const clash = Object.entries(CLASH)
      .filter(([key]) => base(a).startsWith(key))
      .flatMap(([, vs]) => vs);
    const seen = new Set([base(a)]);
    const wrong = [];
    for (const v of cand) {
      if (wrong.length >= 3) break;
      if (seen.has(base(v)) || clash.some((c) => base(v).startsWith(c)))
        continue;
      seen.add(base(v));
      wrong.push(v);
    }
    return { k, q: lab.cycKinds[k], a, opts: shuffle([a, ...wrong]) };
  }
  // 跑台學名選擇題：正解＋4 個干擾（優先同類別）
  function labNameOpts(lab, it) {
    const t = labTaxa(lab, it)[0];
    const g = lab.taxa[t].group;
    const ids = [...new Set(lab.station.map((s) => labTaxa(lab, s)[0]))].filter(
      (y) => y !== t && lab.taxa[y].sci !== lab.taxa[t].sci,
    );
    const same = shuffle(ids.filter((y) => lab.taxa[y].group === g));
    const other = shuffle(ids.filter((y) => lab.taxa[y].group !== g));
    return shuffle([
      t,
      ...[...same.slice(0, 3), ...other, ...same.slice(3)].slice(0, 4),
    ]);
  }
  const LAB_ABC = "ABCDE";
  // 作答方式跟考試一樣：跑台全部選擇題、混合蟲卵全部手寫（2026-12-07 使用者確認；舊網址的 am= 一律忽略）
  const labAm = (mode) => (mode === "station" ? "mc" : "write");
  // 混合蟲卵選擇題：學名表 25 種裡取 4 個干擾，優先同類別（線蟲／吸蟲／絛蟲）
  function labOvaOpts(lab, t) {
    const ids = lab.ovaList.filter(
      (y) => y !== t && lab.taxa[y] && lab.taxa[y].sci !== lab.taxa[t].sci,
    );
    const g = lab.taxa[t].group;
    const same = shuffle(ids.filter((y) => lab.taxa[y].group === g));
    const other = shuffle(ids.filter((y) => lab.taxa[y].group !== g));
    return shuffle([
      t,
      ...[...same.slice(0, 3), ...other, ...same.slice(3)].slice(0, 4),
    ]);
  }
  const labSrcOf = (it) =>
    it.exam
      ? "exam"
      : it.id.startsWith("atlas-")
        ? "atlas"
        : it.id.startsWith("cdc-")
          ? "cdc"
          : it.id.startsWith("peer-")
            ? "peer"
            : "deck"; // 同學 Quizlet（qz-）的玻片照併在「上課圖檔」
  async function loadLab(subj) {
    if (subj.lab) return subj.lab;
    const d = await fetchJSON(`${subj.path}/${subj.meta.labId}`);
    // 放大檢視沿用 figzoom；nosrc：說明列不顯示出處，作答前不洩漏是哪一份圖檔
    for (const it of [...d.station, ...d.ova]) labZoomFig(subj, it);
    return (subj.lab = d);
  }
  const labZoomFig = (subj, it) => {
    subj.figById[`lab:${it.id}`] = {
      type: "slide",
      nosrc: true,
      src: it.src,
      w: it.w,
      h: it.h,
      title: "放大看",
      caption: "",
    };
  };
  // 混合蟲卵的「同學上傳」來源：蟲卵尋寶遊戲！的照片（Supabase ova_photos，所有人可讀），進練習頁時才抓。
  // 放在 lab.peer，不併進 lab.ova：蟲卡等頁面的「練習照片」只列老師給的圖檔。
  // 照片上寫了學名／蟲名的會洩漏答案，逐張看過後列在這裡，不進練習（尋寶頁照常顯示）。看到 id 80 為止。
  const OVA_PEER_SKIP = new Set([
    32, 33, 34, 35, 36, 37, 38, 40, 53, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64,
    74, 75, 77, 78,
  ]);
  async function loadOvaPeer(subj, lab) {
    if (!Cloud.on) return (lab.peer = []);
    // 5 分鐘內不重抓；失敗就沿用上次的，30 秒後再試
    if (lab.peer && Date.now() < lab.peerNext) return lab.peer;
    const base = CFG.supabaseUrl.replace(/\/+$/, "");
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    try {
      const res = await fetch(
        `${base}/rest/v1/ova_photos?${qs({ select: "id,taxon,path,w,h,mag,body,name", subject: `eq.${subj.meta.id}`, order: "id", limit: 1000 })}`,
        { headers: { apikey: CFG.supabaseAnonKey }, signal: ctl.signal },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      lab.peer = (await res.json())
        .filter(
          (r) => !OVA_PEER_SKIP.has(r.id) && lab.ovaList.includes(r.taxon),
        )
        .map((r) => ({
          id: `peer-${r.id}`,
          t: [r.taxon],
          from: ["同學上傳（蟲卵尋寶遊戲！）", r.name || "同學", r.mag]
            .filter(Boolean)
            .join(" · "),
          how: r.body || "",
          src: `${base}/storage/v1/object/public/ova-photos/${r.path.split("/").map(encodeURIComponent).join("/")}`,
          w: r.w || 1200,
          h: r.h || 1600,
        }));
      lab.peerErr = false;
      lab.peerNext = Date.now() + 5 * 60e3;
      for (const it of lab.peer) labZoomFig(subj, it);
    } catch (e) {
      console.warn("同學上傳的蟲卵照片載入失敗", e);
      lab.peer ||= [];
      lab.peerErr = true;
      lab.peerNext = Date.now() + 30e3;
    } finally {
      clearTimeout(timer);
    }
    return lab.peer;
  }
  // 中文名「滿洲泥螺（中華肝吸蟲第一中間宿主）」→ 括號說明換行、字小一號
  const labZh = (zh) =>
    esc(zh).replace(/^(.+?)（(.+)）$/, (_, a, b) => `${a}<small>${b}</small>`);
  const labTaxa = (lab, it) => (Array.isArray(it.t) ? it.t : [it.t]);
  const labGroupOf = (lab, it) => lab.taxa[labTaxa(lab, it)[0]].group;
  function labGrade(lab, tid, input) {
    const n = labNorm(input);
    if (!n) return { ok: false, why: "沒有作答" };
    const acc = lab.taxa[tid].acc;
    if (acc.includes(n)) return { ok: true };
    if (/^ascaris-u?f$/.test(tid) && /^(a|ascaris) lumbricoides$/.test(n))
      return { ok: false, why: "要標受孕 (f) 或未受孕 (uf)" };
    if (n.length > 5 && Math.min(...acc.map((a) => editDist(a, n))) <= 2)
      return { ok: false, why: "拼字差一點" };
    return { ok: false };
  }
  const labSci = (x) =>
    esc(x.sci).replace(/^(.+?)( spp?\.| \((?:u?f)\))?$/, (_, a, b) =>
      x.sci === "Hook worm" ? a : `<i>${a}</i>${b || ""}`,
    );

  // 大小提示：照片看不出實際大小，作答時標出來（考試時實體標本、固定倍率的顯微鏡看得出大小）
  function labSizeHint(lab, it) {
    const ts = labTaxa(lab, it);
    const parts = it.size
      ? [esc(it.size)]
      : ts
          .map((t, i) =>
            lab.taxa[t]?.eggTxt
              ? `${it.labels ? `${esc(it.labels[i])}：` : ""}${esc(lab.taxa[t].eggTxt)}`
              : "",
          )
          .filter(Boolean);
    if (!parts.length) return "";
    // 對照尺的範圍：有 eggTxt 的蟲卵直接用數值（取長度），其他從 size 文字解析
    const marks = it.size
      ? [{ r: labParseLen(it.size) }]
      : ts.map((t, i) => {
          const e = lab.taxa[t]?.egg;
          return { r: e ? [e[0], e[1]] : null, k: it.labels?.[i] };
        });
    return `<div class="lab-size-box"><p class="muted lab-size">${ic("search")}<b>實際大小</b> ${parts.join("；")}</p>${labRuler(marks.filter((m) => m.r))}</div>`;
  }
  // 從「雌蟲 20–35 cm、雄蟲 15–30 cm」「175–230 × 5–6 μm」這類文字取出長度範圍（μm）：
  // 只取 × 前面的長度；括號內的補充、紅血球參考值不算；以「，、；」分段，每段取第一個數值，
  // 多段（雌雄、兩種幼蟲）取聯集；第一個數值之後的「體節／體部／小鉤」是次要尺寸，不算
  const LAB_UNIT = { μm: 1, mm: 1e3, cm: 1e4, m: 1e6 };
  function labParseLen(txt) {
    const t = String(txt)
      .replace(/（[^）]*）/g, "")
      .replace(/紅血球約[^，；]*μm/g, "");
    const re =
      /(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?(?:\s*×\s*\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?)?\s*(μm|mm|cm|m)(?![a-zA-Z])/;
    let lo = Infinity,
      hi = 0;
    for (const seg of t.split(/[，、；]/)) {
      const m = seg.match(re);
      if (!m || (hi && /^\s*(體節|體部|小鉤)/.test(seg))) continue;
      const u = LAB_UNIT[m[3]];
      lo = Math.min(lo, +m[1] * u);
      hi = Math.max(hi, +(m[2] || m[1]) * u);
    }
    return hi ? [lo, hi] : null;
  }
  // 大小對照尺：1 μm → 10 m 的對數刻度，標出這張標本的範圍與日常參照物
  const LAB_REFS = [
    [7.5, "紅血球"],
    [70, "頭髮粗"],
    [5e3, "米粒"],
    [2.6e4, "十元硬幣"],
    [2.3e5, "筷子"],
  ];
  // 同單位寫成「15–35 cm」，不同單位寫成「500 μm–1 mm」
  function labRange(fmt, a, b) {
    const x = fmt(a),
      y = fmt(b);
    if (a === b) return x;
    const [nx, ux] = x.split(" "),
      [ny, uy] = y.split(" ");
    return ux === uy ? `${nx}–${ny} ${uy}` : `${x}–${y}`;
  }
  function labRuler(marks) {
    if (!marks.length) return "";
    const D = 100, // 每個十倍 100 單位寬
      L = 20,
      x = (um) => L + Math.log10(Math.min(Math.max(um, 1), 1e7)) * D,
      fmt = (um) =>
        um >= 1e6
          ? `${+(um / 1e6).toFixed(2)} m`
          : um >= 1e4
            ? `${+(um / 1e4).toFixed(2)} cm`
            : um >= 1e3
              ? `${+(um / 1e3).toFixed(2)} mm`
              : `${+um.toFixed(1)} μm`,
      ticks = [
        "1 μm",
        "10 μm",
        "100 μm",
        "1 mm",
        "1 cm",
        "10 cm",
        "1 m",
        "10 m",
      ],
      W = L * 2 + 7 * D,
      ay = 18 + marks.length * 16; // 軸線 y
    const tk = ticks
      .map(
        (s, i) =>
          `<line x1="${L + i * D}" y1="${ay - 4}" x2="${L + i * D}" y2="${ay + 4}"/><text class="t" x="${L + i * D}" y="${ay + 16}" text-anchor="middle">${s}</text>`,
      )
      .join("");
    const ref = LAB_REFS.map(
      ([um, s]) =>
        `<circle class="ref" cx="${x(um)}" cy="${ay + 28}" r="3"/><text class="t" x="${x(um)}" y="${ay + 41}" text-anchor="middle">${s}</text>`,
    ).join("");
    const bars = marks
      .map(({ r: [a, b], k }, i) => {
        const x1 = x(a),
          x2 = Math.max(x(b), x1 + 4),
          y = 12 + i * 16,
          lab = `${k ? `${esc(k)}\u3000` : ""}${labRange(fmt, a, b)}`,
          mid = Math.min(Math.max((x1 + x2) / 2, L + 60), W - L - 60);
        return `<line class="span" x1="${x1}" y1="${ay}" x2="${x2}" y2="${ay}"/><line class="drop" x1="${(x1 + x2) / 2}" y1="${y + 2}" x2="${(x1 + x2) / 2}" y2="${ay - 4}"/><text class="v" x="${mid}" y="${y}" text-anchor="middle">${lab}</text>`;
      })
      .join("");
    return `<svg class="lab-ruler" viewBox="0 0 ${W} ${ay + 46}" role="img" aria-label="大小對照尺：標本約 ${marks.map((m) => labRange(fmt, ...m.r)).join("、")}"><line x1="${L}" y1="${ay}" x2="${L + 7 * D}" y2="${ay}"/>${tk}${ref}${bars}</svg>`;
  }
  // 蟲卵示意圖：依 taxon 畫出分辨重點（卵蓋、肩峰、knob、刺、殼的紋路、內容物）
  // 以 (0,0) 為中心、長軸水平，L × W 是像素；卵蓋一律畫在右端。mk＝標出特徵編號（觀念圖用）
  const EGG_SPEC = {
    "ascaris-f": { body: "ell", shell: "mam", tint: 1, inner: "cell" },
    "ascaris-uf": { body: "ell", shell: "mamThin", tint: 1, inner: "gran" },
    toxocara: { body: "ell", shell: "pit", inner: "cell" },
    enterobius: { body: "D", shell: "thin", inner: "larva" },
    hookworm: { body: "ell", shell: "thin", inner: "blast" },
    strongyloides: { body: "ell", shell: "thin", inner: "larva" },
    // 毛細線蟲三種依助教黑板：肝毛細線蟲卵蓋和殼一體成形、菲律賓毛細線蟲卵蓋邊緣突出、鞭蟲卵蓋尖狀
    trichuris: {
      body: "lemon",
      shell: "thick",
      tint: 1,
      plugs: "point",
      inner: "cell",
    },
    "c-hepatica": {
      body: "barrel",
      shell: "stri",
      plugs: "fused",
      inner: "cell",
    },
    "c-philippinensis": {
      body: "jar",
      shell: "thick",
      plugs: "flange",
      inner: "cell",
    },
    clonorchis: {
      body: "bulb",
      shell: "thick",
      tint: 1,
      op: { sh: 1, knob: 1 },
      inner: "mira",
    },
    metagonimus: {
      body: "ell",
      shell: "thick",
      tint: 1,
      op: {},
      inner: "mira",
    },
    eurytrema: { body: "asym", shell: "thick", tint: 2, op: {}, inner: "mira" },
    // 大型卵依助教黑板：薑片蟲左右對稱、牛羊肝吸蟲較不對稱且拉長、棘口吸蟲卵蓋切口大＋內容物龜裂
    echinostoma: {
      body: "ell",
      shell: "thin",
      tint: 1,
      op: { big: 1, lbl: "opbig" },
      inner: "crack",
    },
    "f-hepatica": {
      body: "lop",
      shell: "thin",
      tint: 1,
      op: { small: 1 },
      inner: "yolk",
      note: "lop",
    },
    "f-buski": {
      body: "ell",
      shell: "thin",
      tint: 1,
      op: { small: 1 },
      inner: "yolk",
      note: "sym",
    },
    paragonimus: {
      body: "asym",
      shell: "thick",
      tint: 2,
      op: { sh: 1, thick: 1, big: 1 },
      inner: "yolk",
    },
    "s-japonicum": { body: "ell", shell: "thin", spine: "tiny", inner: "mira" },
    "s-mansoni": { body: "ell", shell: "thin", spine: "lat", inner: "mira" },
    "s-haematobium": {
      body: "ell",
      shell: "thin",
      spine: "term",
      inner: "mira",
    },
    // 裂頭絛蟲依助教黑板：廣節卵蓋端不平、對端較平（燈泡底）＋knob；曼氏卵蓋平整、對端尖
    "d-latum": {
      body: "bulb",
      shell: "thin",
      tint: 1,
      op: { knob: 1, jag: 1, lbl: "jag" },
      inner: "yolk",
      note: "flatbase",
    },
    "d-mansoni": {
      body: "lemonSoft",
      shell: "thin",
      tint: 1,
      op: { lbl: "opflat" },
      inner: "yolk",
      note: "pointed",
    },
    "h-diminuta": {
      body: "ell",
      shell: "thick",
      tint: 1,
      mem: "dim",
      inner: "onco",
    },
    "h-nana": { body: "ell", shell: "thin", mem: "nana", inner: "onco" },
    taenia: { body: "ell", shell: "radial", tint: 2, inner: "onco" },
    dipylidium: { body: "packet", shell: "thin", inner: "onco" },
  };
  const EGG_FEAT = {
    mam: "凹凸蛋白膜",
    mamThin: "薄殼、蛋白膜不規則",
    pit: "表面細密凹點",
    thin: "薄殼",
    stri: "殼上放射狀條紋",
    radial: "放射狀條紋厚殼",
    flat: "一側扁平",
    waist: "腰身",
    plugsout: "突出的卵蓋",
    plugsflat: "扁平卵蓋（不突出）",
    point: "尖狀卵蓋",
    fused: "卵蓋和殼一體成形",
    flange: "卵蓋邊緣往外突出",
    sym: "左右對稱",
    lop: "左右較不對稱、拉長",
    opbig: "卵蓋切口大",
    crack: "內容物龜裂",
    jag: "卵蓋邊緣不平",
    flatbase: "對端較平（燈泡底）",
    opflat: "卵蓋邊緣平整",
    pointed: "對端尖",
    op: "卵蓋",
    sh: "肩峰",
    knob: "小突起 knob",
    thick: "對端殼增厚",
    lat: "大側刺",
    term: "末端刺",
    tiny: "很小的側刺",
    cell: "一顆卵細胞",
    gran: "折光顆粒",
    blast: "分裂球＋空隙",
    larva: "幼蟲",
    mira: "纖毛幼蟲",
    yolk: "卵細胞＋卵黃細胞",
    onco: "六鉤幼",
    dim: "寬透明空隙、無極絲",
    nana: "內膜兩極的極絲",
    packet: "卵囊：一包多顆卵",
  };
  function labEggShape(t, L, W, { mk = false, single = false } = {}) {
    const sp = EGG_SPEC[t];
    if (!sp) return { svg: "", feats: [] };
    const n = (v) => +v.toFixed(1);
    const a = L / 2,
      b = W / 2;
    const feats = [];
    const ft = (k, x, y) => mk && feats.push([n(x), n(y), EGG_FEAT[k]]);
    let body = sp.body;
    if (body === "packet" && single) body = "ell";
    // 外形 path
    const D = {
      ell: `M${n(-a)},0 A${n(a)},${n(b)} 0 1,1 ${n(a)},0 A${n(a)},${n(b)} 0 1,1 ${n(-a)},0Z`,
      // 鞭蟲：兩端截短，留位置給突出的卵蓋
      lemon: `M${n(-a * 0.84)},${n(-b * 0.2)} C${n(-a * 0.55)},${n(-b * 1.25)} ${n(a * 0.55)},${n(-b * 1.25)} ${n(a * 0.84)},${n(-b * 0.2)} L${n(a * 0.84)},${n(b * 0.2)} C${n(a * 0.55)},${n(b * 1.25)} ${n(-a * 0.55)},${n(b * 1.25)} ${n(-a * 0.84)},${n(b * 0.2)}Z`,
      lemonSoft: `M${n(-a)},0 C${n(-a * 0.75)},${n(-b * 1.25)} ${n(a * 0.95)},${n(-b * 1.45)} ${n(a)},0 C${n(a * 0.95)},${n(b * 1.45)} ${n(-a * 0.75)},${n(b * 1.25)} ${n(-a)},0Z`,
      barrel: `M${n(-a)},${n(-b * 0.55)} Q${n(-a)},${n(-b)} ${n(-a * 0.7)},${n(-b)} L${n(a * 0.7)},${n(-b)} Q${n(a)},${n(-b)} ${n(a)},${n(-b * 0.55)} L${n(a)},${n(b * 0.55)} Q${n(a)},${n(b)} ${n(a * 0.7)},${n(b)} L${n(-a * 0.7)},${n(b)} Q${n(-a)},${n(b)} ${n(-a)},${n(b * 0.55)}Z`,
      peanut: `M${n(-a)},0 C${n(-a)},${n(-b * 1.15)} ${n(-a * 0.15)},${n(-b * 1.15)} 0,${n(-b * 0.8)} C${n(a * 0.15)},${n(-b * 1.15)} ${n(a)},${n(-b * 1.15)} ${n(a)},0 C${n(a)},${n(b * 1.15)} ${n(a * 0.15)},${n(b * 1.15)} 0,${n(b * 0.8)} C${n(-a * 0.15)},${n(b * 1.15)} ${n(-a)},${n(b * 1.15)} ${n(-a)},0Z`,
      D: `M${n(-a)},${n(b * 0.25)} C${n(-a * 0.7)},${n(-b * 0.75)} ${n(a * 0.7)},${n(-b * 0.75)} ${n(a)},${n(b * 0.25)} C${n(a * 0.75)},${n(b * 1.25)} ${n(-a * 0.75)},${n(b * 1.25)} ${n(-a)},${n(b * 0.25)}Z`,
      jar: `M${n(-a)},${n(-b * 0.72)} Q${n(-a)},${n(-b)} ${n(-a * 0.8)},${n(-b)} Q0,${n(-b * 0.9)} ${n(a * 0.8)},${n(-b)} Q${n(a)},${n(-b)} ${n(a)},${n(-b * 0.72)} L${n(a)},${n(b * 0.72)} Q${n(a)},${n(b)} ${n(a * 0.8)},${n(b)} Q0,${n(b * 0.9)} ${n(-a * 0.8)},${n(b)} Q${n(-a)},${n(b)} ${n(-a)},${n(b * 0.72)}Z`,
      // 牛羊肝吸蟲：上緣較平、下緣較鼓，整體拉長
      lop: `M${n(-a)},${n(b * 0.12)} C${n(-a * 0.92)},${n(-b * 1.02)} ${n(a * 0.9)},${n(-b * 1.02)} ${n(a)},${n(b * 0.12)} C${n(a * 0.88)},${n(b * 1.22)} ${n(-a * 0.88)},${n(b * 1.22)} ${n(-a)},${n(b * 0.12)}Z`,
      asym: `M${n(-a)},0 C${n(-a * 0.8)},${n(-b * 1.05)} ${n(a * 0.85)},${n(-b * 1.4)} ${n(a)},0 C${n(a * 0.85)},${n(b * 1.4)} ${n(-a * 0.8)},${n(b * 1.05)} ${n(-a)},0Z`,
      bulb: `M${n(a * 0.72)},${n(-b * 0.55)} C${n(a * 0.3)},${n(-b * 1.15)} ${n(-a)},${n(-b * 1.3)} ${n(-a)},0 C${n(-a)},${n(b * 1.3)} ${n(a * 0.3)},${n(b * 1.15)} ${n(a * 0.72)},${n(b * 0.55)}Z`,
    };
    const tint = sp.tint ? ` egg-t${sp.tint}` : "";
    let g = "";
    if (body === "packet") {
      // 卵囊：外膜＋7 顆卵
      const r = Math.min(a, b) * 0.3;
      g += `<path class="egg-shell egg-thin" d="${D.ell}"/>`;
      [
        [0, 0],
        [-1, -0.9],
        [1, -0.9],
        [-2, 0],
        [2, 0],
        [-1, 0.9],
        [1, 0.9],
      ].forEach(([i, j]) => {
        const x = i * r * 1.05,
          y = j * r * 1.75;
        g +=
          `<circle class="egg-in egg-t1" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.95)}"/>` +
          labOnco(x, y, r * 0.45, n);
      });
      ft("packet", -a * 0.7, -b * 0.75);
      ft("onco", 0, 0);
      return { svg: g, feats };
    }
    const d = D[body];
    // 殼
    const ins = (k) =>
      `transform="scale(${n((L - 2 * k) / L)},${n((W - 2 * k) / W)})"`;
    const th = Math.max(1.4, Math.min(W * 0.07, 5));
    g += `<path class="egg-shell${tint}" d="${d}"/>`;
    if (sp.shell === "mam") {
      // 凹凸蛋白膜：外圈一串小圓弧
      const k = 26;
      for (let i = 0; i < k; i++) {
        const th2 = (i / k) * 2 * Math.PI;
        g += `<circle class="egg-bump" cx="${n(a * Math.cos(th2))}" cy="${n(b * Math.sin(th2))}" r="${n(Math.max(1.2, W * 0.06))}"/>`;
      }
      g += `<path class="egg-line" d="${d}" ${ins(th * 1.2)} vector-effect="non-scaling-stroke"/>`;
      ft("mam", a * 0.72, -b * 0.72);
    } else if (sp.shell === "mamThin") {
      const k = 18;
      for (let i = 0; i < k; i++) {
        const th2 = (i / k) * 2 * Math.PI + 0.2;
        g += `<circle class="egg-bump" cx="${n(a * Math.cos(th2))}" cy="${n(b * Math.sin(th2))}" r="${n(Math.max(0.8, W * 0.035) * (1 + (i % 3) * 0.4))}"/>`;
      }
      ft("mamThin", a * 0.72, -b * 0.72);
    } else if (sp.shell === "pit") {
      g += `<path class="egg-line" d="${d}" ${ins(th)} vector-effect="non-scaling-stroke"/>`;
      for (let i = 0; i < 30; i++) {
        const th2 = (i / 30) * 2 * Math.PI;
        g += `<circle class="egg-pit" cx="${n((a - th / 2) * Math.cos(th2))}" cy="${n((b - th / 2) * Math.sin(th2))}" r="${n(Math.max(0.6, th * 0.22))}"/>`;
      }
      ft("pit", a * 0.7, -b * 0.7);
    } else if (
      sp.shell === "thick" ||
      sp.shell === "stri" ||
      sp.shell === "radial"
    ) {
      const k = sp.shell === "radial" ? th * 1.6 : th;
      g += `<path class="egg-line" d="${d}" ${ins(k)} vector-effect="non-scaling-stroke"/>`;
      if (sp.shell !== "thick") {
        const m = sp.shell === "radial" ? 40 : 34;
        for (let i = 0; i < m; i++) {
          const th2 = (i / m) * 2 * Math.PI;
          const c = Math.cos(th2),
            s2 = Math.sin(th2);
          if (body === "barrel" && Math.abs(c) > 0.9) continue;
          g += `<line class="egg-stri" x1="${n(a * c)}" y1="${n(b * s2)}" x2="${n((a - k) * c)}" y2="${n((b - k) * s2)}"/>`;
        }
        ft(sp.shell, 0, -b + k / 2);
      }
    } else {
      ft("thin", a * 0.3, b * 0.95);
    }
    if (body === "D") ft("flat", -a * 0.3, -b * 0.42);
    if (sp.note === "sym") {
      // 對稱軸（長軸）
      g += `<line class="egg-arrow" x1="${n(-a * 1.08)}" y1="0" x2="${n(a * 1.08)}" y2="0" stroke-dasharray="3 3"/>`;
      ft("sym", -a * 0.35, -b);
    } else if (sp.note === "lop") ft("lop", -a * 0.2, b * 1.08);
    else if (sp.note === "flatbase") ft("flatbase", -a * 0.97, b * 0.55);
    else if (sp.note === "pointed") ft("pointed", -a, 0);
    if (body === "peanut") ft("waist", 0, b * 0.8);
    // 卵蓋（依助教黑板）：point＝鞭蟲尖狀突出；fused＝肝毛細線蟲和殼一體成形（端面一圈，不另外凸出）；
    // flange＝菲律賓毛細線蟲端面一圈、邊緣往外翻出；flat＝扁平
    if (sp.plugs) {
      const P = sp.plugs;
      [-1, 1].forEach((sx) => {
        if (P === "point") {
          const base = a * 0.82,
            pw = W * 0.36;
          g += `<path class="egg-plug" d="M${n(sx * base)},${n(-pw / 2)} Q${n(sx * a * 0.97)},${n(-pw * 0.3)} ${n(sx * a * 1.07)},0 Q${n(sx * a * 0.97)},${n(pw * 0.3)} ${n(sx * base)},${n(pw / 2)}Z"/>`;
        } else if (P === "fused" || P === "flange") {
          // fused：端面一圈落在殼內；flange：端面那圈比殼還寬，邊緣凸出殼外
          const hy = P === "flange" ? b * 1.1 : b * 0.62,
            rx = Math.max(1.2, L * (P === "flange" ? 0.045 : 0.035));
          g += `<ellipse class="egg-plug" cx="${n(sx * (a - rx * (P === "flange" ? 0.2 : 0.6)))}" cy="0" rx="${n(rx)}" ry="${n(hy)}"/>`;
        } else {
          const base = a * 0.98,
            pw = W * 0.42;
          g += `<path class="egg-plug" d="M${n(sx * base)},${n(-pw / 2)} Q${n(sx * (a + L * 0.05))},0 ${n(sx * base)},${n(pw / 2)}Z"/>`;
        }
      });
      const key =
        { point: "point", fused: "fused", flange: "flange" }[P] || "plugsflat";
      ft(
        key,
        P === "flange" ? a : P === "point" ? a * 1.05 : a,
        P === "flange" ? -b * 1.1 : 0,
      );
    }
    // 卵蓋（右端）、肩峰、knob、對端增厚
    if (sp.op) {
      const c =
        body === "bulb"
          ? a * 0.72
          : a * (sp.op.small ? 0.86 : sp.op.big ? 0.72 : 0.8);
      // 卵蓋邊緣的半高：橢圓直接算；asym 外形在右端比橢圓胖，取近似
      let y = body === "bulb" ? b * 0.55 : b * Math.sqrt(1 - (c / a) ** 2);
      const TOP = {
        asym: [
          [-a, 0],
          [-a * 0.8, -b * 1.05],
          [a * 0.85, -b * 1.4],
          [a, 0],
        ],
        lemonSoft: [
          [-a, 0],
          [-a * 0.75, -b * 1.25],
          [a * 0.95, -b * 1.45],
          [a, 0],
        ],
        lop: [
          [-a, b * 0.12],
          [-a * 0.92, -b * 1.02],
          [a * 0.9, -b * 1.02],
          [a, b * 0.12],
        ],
      };
      if (TOP[body]) {
        // 沿上緣的三次貝茲曲線取樣，找 x＝c 處的半高（lop 上下不對稱，用上緣近似）
        const P = TOP[body];
        for (let u = 0.5; u <= 1; u += 0.005) {
          const v = 1 - u,
            bx =
              v ** 3 * P[0][0] +
              3 * v * v * u * P[1][0] +
              3 * v * u * u * P[2][0] +
              u ** 3 * P[3][0];
          if (bx >= c) {
            y = -(
              v ** 3 * P[0][1] +
              3 * v * v * u * P[1][1] +
              3 * v * u * u * P[2][1] +
              u ** 3 * P[3][1]
            );
            break;
          }
        }
      }
      if (body === "bulb")
        g += `<path class="egg-shell${tint}" d="M${n(c)},${n(-y)} Q${n(a * 1.12)},0 ${n(c)},${n(y)}"/>`;
      if (sp.op.jag) {
        // 卵蓋邊緣不平：鋸齒線
        const k = 7;
        let z = `M${n(c)},${n(-y)}`;
        for (let i = 1; i <= k; i++)
          z += ` L${n(c + (i % 2 ? -1 : 1) * Math.max(1, W * 0.05))},${n(-y + (2 * y * i) / k)}`;
        g += `<path class="egg-op" d="${z}"/>`;
      } else
        g += `<path class="egg-op" d="M${n(c)},${n(-y)} Q${n(c - L * 0.025)},0 ${n(c)},${n(y)}"/>`;
      ft(sp.op.lbl || "op", (c + a) / 2, 0);
      if (sp.op.sh) {
        // 肩峰：卵蓋兩側的殼往外翻起的小脊
        const s3 = Math.max(1.6, W * 0.1);
        [-1, 1].forEach(
          (sy) =>
            (g += `<path class="egg-sh" d="M${n(c - s3 * 1.6)},${n(sy * (y - s3 * 0.15))} Q${n(c - s3 * 0.4)},${n(sy * (y + s3 * 0.2))} ${n(c + s3 * 0.15)},${n(sy * (y + s3))}"/>`),
        );
        ft("sh", c, -(y + s3));
      }
      if (sp.op.knob) {
        const r = Math.max(1.3, W * 0.07);
        g += `<circle class="egg-knob${tint}" cx="${n(-a - r * 0.4)}" cy="0" r="${n(r)}"/>`;
        ft("knob", -a - r, 0);
      }
      if (sp.op.thick) {
        g += `<path class="egg-thick" d="M${n(-a * 0.82)},${n(-b * 0.5)} Q${n(-a * 1.06)},0 ${n(-a * 0.82)},${n(b * 0.5)}"/>`;
        ft("thick", -a * 0.9, 0);
      }
    }
    // 血吸蟲的刺
    if (sp.spine === "lat") {
      const x = -a * 0.42,
        y = b * 0.93;
      g += `<path class="egg-spine" d="M${n(x - L * 0.05)},${n(y - 1)} L${n(x - L * 0.13)},${n(y + W * 0.32)} L${n(x + L * 0.04)},${n(y - 1)}Z"/>`;
      ft("lat", x - L * 0.12, y + W * 0.3);
    } else if (sp.spine === "term") {
      g += `<path class="egg-spine" d="M${n(-a + 1)},${n(-W * 0.07)} L${n(-a - L * 0.12)},0 L${n(-a + 1)},${n(W * 0.07)}Z"/>`;
      ft("term", -a - L * 0.11, 0);
    } else if (sp.spine === "tiny") {
      const x = a * 0.35,
        y = -b * 0.95;
      g += `<path class="egg-spine-l" d="M${n(x)},${n(y)} q${n(L * 0.03)},${n(-W * 0.1)} ${n(L * 0.06)},${n(-W * 0.05)}"/>`;
      ft("tiny", x + L * 0.05, y - W * 0.06);
    }
    // 內膜（包膜絛蟲）
    let ia = a * 0.62,
      ib = b * 0.62;
    if (sp.mem === "dim") {
      ia = a * 0.5;
      ib = b * 0.5;
      g += `<ellipse class="egg-line" rx="${n(ia)}" ry="${n(ib)}"/>`;
      ft("dim", a * 0.62, -b * 0.42);
    } else if (sp.mem === "nana") {
      ia = a * 0.5;
      ib = b * 0.55;
      g += `<ellipse class="egg-line" rx="${n(ia)}" ry="${n(ib)}"/>`;
      [-1, 1].forEach((sx) => {
        g += `<circle class="egg-line" cx="${n(sx * ia)}" cy="0" r="${n(Math.max(0.8, W * 0.035))}"/>`;
        for (const k of [-1, -0.4, 0.4, 1])
          g += `<path class="egg-fil" d="M${n(sx * ia)},0 q${n(sx * a * 0.2)},${n(k * b * 0.15)} ${n(sx * a * 0.12)},${n(k * b * 0.4)}"/>`;
      });
      ft("nana", ia + a * 0.17, b * 0.3);
    }
    // 內容物
    const inner = sp.inner;
    if (inner === "cell") {
      g += `<ellipse class="egg-in egg-t2" rx="${n(a * (t === "toxocara" ? 0.78 : 0.55))}" ry="${n(b * (t === "toxocara" ? 0.78 : 0.62))}"/>`;
      ft("cell", 0, 0);
    } else if (inner === "gran") {
      for (let i = 0; i < 22; i++) {
        const x = (((i * 37) % 19) / 19 - 0.5) * a * 1.4,
          y = (((i * 53) % 13) / 13 - 0.5) * b * 1.2;
        g += `<circle class="egg-in" cx="${n(x)}" cy="${n(y)}" r="${n(W * (0.04 + ((i * 7) % 5) * 0.015))}"/>`;
      }
      ft("gran", a * 0.2, b * 0.1);
    } else if (inner === "blast") {
      const r = Math.min(a, b) * 0.36;
      [
        [-0.5, -0.5],
        [0.5, -0.5],
        [-0.5, 0.5],
        [0.5, 0.5],
      ].forEach(
        ([i, j]) =>
          (g += `<circle class="egg-in egg-t2" cx="${n(i * r * 1.2)}" cy="${n(j * r * 1.2)}" r="${n(r * 0.75)}"/>`),
      );
      ft("blast", -a * 0.62, 0);
    } else if (inner === "larva") {
      g += `<path class="egg-larva" d="M${n(-a * 0.55)},${n(b * 0.25)} C${n(-a * 0.2)},${n(-b * 0.6)} ${n(a * 0.1)},${n(b * 0.6)} ${n(a * 0.45)},${n(-b * 0.1)} C${n(a * 0.6)},${n(-b * 0.4)} ${n(a * 0.3)},${n(-b * 0.45)} ${n(a * 0.1)},${n(-b * 0.25)}"/>`;
      ft("larva", 0, b * 0.05);
    } else if (inner === "mira") {
      const mx = sp.op ? -a * 0.08 : 0;
      g += `<ellipse class="egg-in egg-mira" cx="${n(mx)}" rx="${n(a * (sp.op ? 0.62 : 0.66))}" ry="${n(b * 0.6)}"/><circle class="egg-dot" cx="${n(mx + a * 0.3)}" cy="${n(-b * 0.1)}" r="${n(Math.max(0.6, W * 0.04))}"/>`;
      ft("mira", mx - a * 0.2, b * 0.1);
    } else if (inner === "yolk") {
      const c0 = sp.op ? -a * 0.05 : 0;
      g += `<circle class="egg-in egg-t2" cx="${n(c0 - a * 0.25)}" cy="0" r="${n(Math.min(a, b) * 0.28)}"/>`;
      for (let i = 0; i < 12; i++) {
        const th2 = (i / 12) * 2 * Math.PI;
        g += `<circle class="egg-in" cx="${n(c0 + a * 0.38 * Math.cos(th2) + a * 0.12)}" cy="${n(b * 0.52 * Math.sin(th2))}" r="${n(Math.min(a, b) * 0.13)}"/>`;
      }
      ft("yolk", c0 - a * 0.25, 0);
    } else if (inner === "crack") {
      // 棘口吸蟲：內容物像龜裂的塊狀
      g += `<path class="egg-larva" style="stroke-width:1" d="M${n(-a * 0.75)},${n(-b * 0.2)} q${n(a * 0.25)},${n(-b * 0.25)} ${n(a * 0.5)},0 t${n(a * 0.5)},0 t${n(a * 0.45)},0 M${n(-a * 0.7)},${n(b * 0.35)} q${n(a * 0.25)},${n(b * 0.2)} ${n(a * 0.5)},0 t${n(a * 0.5)},0 t${n(a * 0.4)},0"/>`;
      for (const [x, y] of [
        [-0.35, 0.05],
        [-0.05, 0.12],
        [0.25, 0.05],
        [-0.2, -0.45],
        [0.1, -0.4],
        [0.05, 0.55],
      ])
        g += `<circle class="egg-in egg-t2" cx="${n(a * x)}" cy="${n(b * y)}" r="${n(Math.min(a, b) * 0.14)}"/>`;
      ft("crack", a * 0.25, b * 0.35);
    } else if (inner === "onco") {
      const r = Math.min(ia, ib) * (sp.mem ? 0.75 : 0.6);
      g += `<circle class="egg-in egg-t2" r="${n(r)}"/>` + labOnco(0, 0, r, n);
      ft("onco", 0, r * 0.4);
    }
    if (mk) {
      // 去掉重複標籤，最多 5 個
      const seen = new Set();
      for (let i = feats.length - 1; i >= 0; i--) {
        if (seen.has(feats[i][2])) feats.splice(i, 1);
        else seen.add(feats[i][2]);
      }
    }
    return { svg: g, feats: feats.slice(0, 6) };
  }
  // 六鉤幼：三對小鉤
  function labOnco(x, y, r, n) {
    let g = "";
    for (const [dx, dy] of [
      [-0.45, -0.35],
      [0, -0.45],
      [0.45, -0.35],
    ])
      g += `<path class="egg-hook" d="M${n(x + dx * r)},${n(y + dy * r)} l${n(dx * 0.4 * r)},${n(-0.35 * r)} M${n(x + dx * r)},${n(y - dy * r)} l${n(dx * 0.4 * r)},${n(0.35 * r)}"/>`;
    return g;
  }
  const labEggMid = (lab, t) => {
    const [a, b, c, d] = lab.taxa[t].egg;
    return [(a + b) / 2, (c + d) / 2];
  };
  // 觀念圖：放大的示意圖＋編號標出分辨重點，下面列出編號說明、特徵、判斷方式
  function labEggConcept(lab, t, { full = false } = {}) {
    const x = lab.taxa[t];
    if (!x || !EGG_SPEC[t]) return "";
    const [Lm, Wm] = x.egg ? labEggMid(lab, t) : [60, 40];
    const pk = EGG_SPEC[t].body === "packet";
    const s = Math.min(150 / (pk ? Lm * 4 : Lm), 92 / (pk ? Wm * 3.2 : Wm));
    const L = (pk ? Lm * 4 : Lm) * s,
      W = (pk ? Wm * 3.2 : Wm) * s;
    const { svg, feats } = labEggShape(t, L, W, { mk: true });
    const N = "①②③④⑤⑥";
    const mks = feats
      .map(
        ([fx, fy], i) =>
          `<g class="egg-mk"><circle cx="${fx}" cy="${fy}" r="7.5"/><text x="${fx}" y="${fy + 3.6}" text-anchor="middle">${i + 1}</text></g>`,
      )
      .join("");
    const tip = x.ovaTip;
    const md = (v) => inlineMd(esc(v));
    return `<figure class="egg-card">
      <svg viewBox="-115 -72 230 144" role="img" aria-label="${esc(x.zh)}蟲卵示意圖：${esc(feats.map((f) => f[2]).join("、"))}">${svg}${mks}</svg>
      <figcaption>
        <div class="egg-name"><span class="sci">${labSci(x)}</span><span class="zh">${labZh(x.zh)}</span>${x.egg ? `<span class="muted num">${Math.round(Lm)} × ${Math.round(Wm)} μm</span>` : ""}</div>
        ${tip ? `<p class="egg-key">${md(tip.key)}</p>` : ""}
        <ol class="egg-feats">${feats.map((f, i) => `<li><b>${N[i]}</b>${esc(f[2])}</li>`).join("")}</ol>
        ${x.qz ? `<p class="egg-qz"><span class="pill line">特徵</span>${esc(x.qz)}</p>` : ""}
        ${full && tip ? `<p><span class="pill line">判斷方式</span>${md(tip.how)}</p><p><span class="pill line">分辨重點</span>${md(tip.vs)}</p>` : ""}
      </figcaption>
    </figure>`;
  }
  // 混合蟲卵等比例大小圖：每種卵依長 × 寬中間值、用同一個比例尺畫出示意形狀，由大到小排；下面每種卵一張觀念圖
  function labEggChart(lab, path = "") {
    const ids = lab.ovaList.filter((t) => lab.taxa[t]?.egg);
    if (!ids.length) return "";
    ids.sort((x, y) => labEggMid(lab, y)[0] - labEggMid(lab, x)[0]);
    const k = 1.2,
      cols = 5,
      cw = 200,
      ch = 170;
    const cells = ids
      .map((t, i) => {
        const [L, W] = labEggMid(lab, t);
        const cx = (i % cols) * cw + cw / 2,
          cy = Math.floor(i / cols) * ch + 72;
        const { svg } = labEggShape(t, L * k, W * k, { single: true });
        return `<g transform="translate(${cx},${cy})">${svg}</g><text x="${cx}" y="${cy + 74}" text-anchor="middle" class="egg-lbl">${esc(lab.taxa[t].sci)}</text><text x="${cx}" y="${cy + 88}" text-anchor="middle">${Math.round(L)} × ${Math.round(W)} μm</text>`;
      })
      .join("");
    const rows = Math.ceil(ids.length / cols);
    const bar = `<g><line x1="10" y1="${rows * ch + 14}" x2="${10 + 50 * k}" y2="${rows * ch + 14}" stroke="currentColor" stroke-width="2"/><text x="${16 + 50 * k}" y="${rows * ch + 18}">50 μm</text></g>`;
    const order = lab.ovaList.filter((t) => lab.taxa[t]);
    return `<div class="lab-eggs"><h3>蟲卵等比例大小</h3><p class="muted lab-qt-note">每種卵用同一個比例尺畫（長 × 寬取範圍中間值），彼此大小比例正確；形狀、卵蓋、刺等特徵是示意。${lab.taxa.dipylidium ? "犬複殖器絛蟲畫的是單顆卵，照片常見的卵囊可達約 200 μm。" : ""}</p><div class="lab-eggs-scroll"><svg class="egg-svg" viewBox="0 0 ${cols * cw} ${rows * ch + 26}" role="img" aria-label="混合蟲卵 ${ids.length} 種等比例大小圖">${cells}${bar}</svg></div>
      <h3 style="margin-top:22px">每種蟲卵的分辨重點</h3><p class="muted lab-qt-note">放大的示意圖（不是等比例），編號標出看玻片時要抓的特徵。毛細線蟲三種、大型有蓋卵三種、兩種裂頭絛蟲的畫法依助教在黑板畫的辨識重點。</p>
      ${path ? `<figure class="egg-board"><a href="${esc(path)}/figures/ta-board-ova.webp" target="_blank" rel="noopener"><img src="${esc(path)}/figures/ta-board-ova.webp" width="1125" height="1455" alt="助教黑板：易混淆蟲卵的關鍵辨識特徵。①有兩端卵蓋：肝毛細線蟲一體成形、菲律賓毛細線蟲有突出、鞭蟲尖狀。②大型卵：薑片蟲左右對稱、牛羊肝吸蟲左右較不對稱且拉長、棘口吸蟲卵蓋切口大且龜裂。③曼氏裂頭絛蟲卵蓋平整、對端尖；廣節裂頭絛蟲卵蓋不平、對端較平。" loading="lazy" decoding="async"></a><figcaption class="muted">助教黑板：易混淆蟲卵的關鍵辨識特徵</figcaption></figure>` : ""}
      <div class="egg-grid">${order.map((t) => labEggConcept(lab, t)).join("")}</div></div>`;
  }
  async function pageLab(subj, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const lab = await loadLab(subj);
    const mode = LAB_MODE[q.mode] ? q.mode : "station";
    const M = LAB_MODE[mode];
    const missKey = `sh:${sid}:lab-miss`;
    const miss = new Set(store.get(missKey, []));
    let all = lab[mode];
    if (mode === "ova") {
      const h0 = location.hash;
      const peer = await loadOvaPeer(subj, lab);
      if (location.hash !== h0) return; // 等待時已經換頁
      all = [...all, ...peer];
    }
    const g = q.g || "";
    // 圖檔來源（可複選）：src＝逗號分隔；空的＝預設，老師給的（上課圖檔／考古／Mixed ova 圖譜），疾管署圖譜、同學上傳要另外勾
    const srcKeysAll = M.srcs.map(([k]) => k);
    const srcDef = srcKeysAll.filter((k) => k !== "cdc" && k !== "peer");
    const srcParse = (v) => {
      const xs = (v || "").split(",").filter((k) => srcKeysAll.includes(k));
      return xs.length ? srcKeysAll.filter((k) => xs.includes(k)) : srcDef;
    };
    const srcSet = srcParse(q.from === "cdc" ? "cdc" : q.src);
    const srcStr = (xs) =>
      xs.length === srcDef.length && xs.every((k) => srcDef.includes(k))
        ? ""
        : xs.join(",");
    const src = srcStr(srcSet);
    const qt = mode === "station" ? (LAB_QT[q.qt] ? q.qt : "mix") : "name";
    const am = labAm(mode);
    const pick = (o = {}) => {
      const gg = o.g ?? g,
        ss = srcParse(o.src ?? src);
      return all.filter(
        (it) =>
          (gg === "miss"
            ? miss.has(it.id)
            : !gg || labGroupOf(lab, it) === gg) && ss.includes(labSrcOf(it)),
      );
    };
    if (q.play) {
      const ids = q.ids ? q.ids.split(",") : null;
      let pool = shuffle(
        ids ? all.filter((it) => ids.includes(it.id)) : pick(),
      );
      const n = +q.n || 0;
      if (n && !ids) pool = pool.slice(0, n);
      return runLab(subj, lab, pool, q, missKey);
    }
    const href = (o) =>
      `#/s/${sid}/sheet/${labTab(mode)}?${qs({ g, src, qt: q.qt || "", sz: q.sz || "", ...o })}`;
    const groups = lab.groups.filter((x) =>
      all.some((it) => labGroupOf(lab, it) === x),
    );
    const chip = (key, val, label, n) =>
      `<a class="chip" href="${href({ [key]: val })}"${{ g, src, qt, sz: q.sz === "0" ? "0" : "" }[key] === val ? ' aria-current="true"' : ""}>${esc(label)}${n == null ? "" : `<span class="n">${n}</span>`}</a>`;
    const pool = pick();
    const missN = all.filter((it) => miss.has(it.id)).length;
    // 答案範圍：混合蟲卵＝學名表 25 種；跑台＝圖檔裡出現的所有學名，依類別
    const keyIds =
      mode === "ova"
        ? lab.ovaList
        : [...new Set(lab.station.map((it) => it.t))].sort(
            (a, b) =>
              lab.groups.indexOf(lab.taxa[a].group) -
                lab.groups.indexOf(lab.taxa[b].group) ||
              lab.taxa[a].sci.localeCompare(lab.taxa[b].sci),
          );
    const cnt = countBy(all, (it) => labTaxa(lab, it));
    const keyHTML = lab.groups
      .map((gr) => {
        const ids = keyIds.filter((t) => lab.taxa[t].group === gr);
        return ids.length
          ? `<section><h3>${esc(gr)}<span class="muted num"> ${ids.length}</span></h3><ul>${ids.map((t) => `<li><span class="sci">${labSci(lab.taxa[t])}</span><span class="muted num">${cnt.get(t) || 0} 張</span><span class="zh">${labZh(lab.taxa[t].zh)}</span></li>`).join("")}</ul></section>`
          : "";
      })
      .join("");
    const start = (n) => href({ play: 1, n });
    render(
      `<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><span>${M.label}</span></nav>
        <header class="section-head" style="padding-top:14px;align-items:end">
          <div><div class="eyebrow">Lab practice · ${M.label} · ${all.length} 張</div>
          <h1 class="display h-l" style="margin-top:12px">${M.label}圖片練習</h1>
          <p class="lede" style="margin-bottom:0">${M.lede}${am === "mc" ? "選完自動對答案。" : "看照片打出學名，送出後自動對答案；寫法有爭議時可以按「我其實答對了」。"}答錯的照片會記下來，之後可以只練這些。</p></div>
          <div class="toolbar noprint">${sheetTabs(sid, m, labTab(mode))}</div>
        </header>
        ${mode === "ova" ? `<div class="ovb-bar noprint">${ovaSubNav(sid, "ova")}</div>` : ""}
        <div class="note" style="margin-top:16px">${ic(M.icon)}<div><b>${esc(M.h)}</b><br>${M.rule}</div></div>
        <div class="card lab-setup">
          <div class="lab-filter"><span class="eyebrow">類別</span><div class="chips">${chip("g", "", "全部", pick({ g: "" }).length)}${groups.map((x) => chip("g", x, x, pick({ g: x }).length)).join("")}${missN ? chip("g", "miss", "答錯過", pick({ g: "miss" }).length) : ""}</div></div>
          ${mode === "ova" ? "" : ""}
          ${
            mode === "station"
              ? `<div class="lab-filter"><span class="eyebrow">題型</span><div class="chips">${Object.entries(
                  LAB_QT,
                )
                  .map(([k, x]) => chip("qt", k, x))
                  .join(
                    "",
                  )}</div><p class="muted lab-qt-note">${esc(LAB_QT_NOTE[qt])}</p></div>`
              : ""
          }
          <div class="lab-filter"><span class="eyebrow">圖檔來源 · 可複選</span><div class="chips">${M.srcs
            .map(([k, t]) => {
              const on = srcSet.includes(k);
              const next = on ? srcSet.filter((x) => x !== k) : [...srcSet, k];
              // 至少留一個來源：唯一勾著的那個不能取消
              const nx = next.length
                ? srcStr(srcKeysAll.filter((x) => next.includes(x)))
                : src;
              return `<a class="chip lab-src-chip" role="checkbox" aria-checked="${on}" href="${href({ src: nx })}"${on ? ' aria-current="true"' : ""}>${on ? ic("check") : ""}${esc(t)}<span class="n">${pick({ src: k }).length}</span></a>`;
            })
            .join(
              "",
            )}</div><p class="muted lab-qt-note">預設只勾老師給的圖檔（上課圖檔、考古照片${mode === "ova" ? "、Mixed ova 圖譜" : ""}），和考試最接近。疾管署圖譜（衛生福利部疾病管制署《人體腸道寄生蟲圖譜》${mode === "station" ? "《人體血液寄生蟲圖譜》" : ""}，只收會考的種類）和考試的玻片、標本不一定長得一樣，想多練再勾。${mode === "ova" ? `「同學上傳」是大家放在<a href="#/s/${sid}/sheet/ovabook">蟲卵尋寶遊戲！</a>的練習玻片照，答案是上傳者自己判斷的，可能有誤。${lab.peerErr ? "<b>（這次載入失敗，稍後重新整理再試）</b>" : ""}` : ""}</p></div>
          <div class="lab-filter"><span class="eyebrow">大小提示</span><div class="chips">${chip("sz", "", "顯示")}${chip("sz", "0", "不顯示")}</div><p class="muted lab-qt-note">照片看不出實際大小，作答時在照片上方標出${mode === "ova" ? "蟲卵的長 × 寬（μm）；下面的學名表附等比例大小圖" : "標本的實際大小（蟲體 cm／mm、原蟲 μm）"}。考試時看得到實體標本與固定倍率，所以預設顯示；想練更難就關掉。</p></div>
          <div class="toolbar" style="margin-top:6px">
            ${
              pool.length
                ? [10, 20, 50]
                    .filter((n) => n < pool.length)
                    .map(
                      (n) =>
                        `<a class="btn${n === 20 ? " accent" : ""}" href="${start(n)}">${ic("shuffle")}隨機 ${n} 張</a>`,
                    )
                    .join("") +
                  `<a class="btn${pool.length <= 20 ? " accent" : ""}" href="${start(0)}">${ic("cards")}全部 ${pool.length} 張</a>`
                : `<span class="muted">這個範圍沒有照片。</span>`
            }
          </div>
        </div>
        <details class="card lab-key"${mode === "ova" ? " open" : ""}>
          <summary><b>${mode === "ova" ? "Mixed ova 學名表（答案範圍）" : "跑台會出現的學名"}</b><span class="muted"> · ${keyIds.length} 種</span></summary>
          <div class="lab-key-body">${keyHTML}</div>
          ${mode === "ova" ? labEggChart(lab, subj.path) : ""}
        </details>
      </div>`,
    );
  }

  // ------------------------------------------------------------ 混合蟲卵・蟲卵尋寶遊戲！（#/s/<sid>/sheet/ovabook）
  // 學名表每種蟲卵一個區塊，放同學練習玻片時拍到的照片＋判斷方式。
  // 資料在 Supabase：表 ova_photos、公開 bucket ova-photos/<user id>/…（supabase/schema.sql 第 8 節）。
  // 任何人都能看；登入才能上傳；只能改、刪自己的。站長在 Table Editor 可刪任何一筆。
  // 倍率：100× 或 400×；記不得就選「忘記了」（存成空字串，照片上不標倍率）
  const OVA_MAGS = ["100×", "400×"];
  const OVA_MAG_FORGOT = "忘記了";
  const OVA_BUCKET = "ova-photos";
  const ovaSubNav = (sid, cur) =>
    `<nav class="seg ovb-sub" aria-label="混合蟲卵">${[
      ["ova", "/ova", "search", "圖片練習"],
      ["ovabook", "/ovabook", "image", "蟲卵尋寶遊戲！"],
    ]
      .map(
        ([k, h, i, l]) =>
          `<a href="#/s/${sid}/sheet${h}"${cur === k ? ' aria-current="page"' : ""}>${ic(i)}${l}</a>`,
      )
      .join("")}</nav>`;
  // 照片縮到長邊 1600px、轉 JPEG（順便去掉 EXIF 的 GPS 等資訊）
  async function ovaShrink(file) {
    if (!/^image\//.test(file.type) && !/\.(heic|heif)$/i.test(file.name))
      throw new Error("請選擇圖片檔");
    if (file.size > 30e6) throw new Error("照片太大（上限 30 MB）");
    let img;
    try {
      img = await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      throw new Error("讀不了這張照片，請換成 JPG 或 PNG");
    }
    const MAX = 1600,
      k = Math.min(1, MAX / Math.max(img.width, img.height)),
      w = Math.round(img.width * k),
      h = Math.round(img.height * k),
      cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    cv.getContext("2d").drawImage(img, 0, 0, w, h);
    const blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.86));
    if (!blob) throw new Error("照片轉檔失敗");
    return { blob, w, h };
  }
  async function pageOvaBook(subj, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const lab = await loadLab(subj);
    const ids = lab.ovaList.filter((t) => lab.taxa[t]);
    const groups = lab.groups.filter((g) =>
      ids.some((t) => lab.taxa[t].group === g),
    );
    render(
      `<div class="wrap ovb">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><a href="#/s/${sid}/sheet/ova">混合蟲卵</a><span class="sep">/</span><span>蟲卵尋寶遊戲！</span></nav>
        <header class="section-head" style="padding-top:14px;align-items:end">
          <div><div class="eyebrow">Mixed ova · 同學上傳 · ${ids.length} 種</div>
          <h1 class="display h-l" style="margin-top:12px">蟲卵尋寶遊戲！</h1>
          <p class="lede" style="margin-bottom:0">練習玻片時找到蟲卵，就拍下來放進對應的格子，附上你怎麼判斷、用幾倍看的。大家一起把每種卵在真正玻片裡的樣子收齊。</p></div>
          <div class="toolbar noprint">${sheetTabs(sid, m, "ova")}</div>
        </header>
        <div class="ovb-bar noprint">${ovaSubNav(sid, "ovabook")}<span class="spacer"></span><span class="ovb-me small muted"></span><button class="btn accent sm" type="button" data-ovb-up="">${ic("plus")}上傳照片</button></div>
        <nav class="ovb-toc card noprint" aria-label="跳到">${groups
          .map(
            (g) =>
              `<div><span class="eyebrow">${esc(g)}</span><div class="chips">${ids
                .filter((t) => lab.taxa[t].group === g)
                .map(
                  (t) =>
                    `<button class="chip" type="button" data-ovb-jump="${t}">${labSci(lab.taxa[t])}<span class="n" data-ovb-n="${t}">0</span></button>`,
                )
                .join("")}</div></div>`,
          )
          .join("")}</nav>
        <div class="ovb-status small muted" aria-live="polite">載入中⋯</div>
        ${groups
          .map(
            (g, gi) =>
              `<section class="ovb-group"><h2 class="ovb-gh">${["一", "二", "三", "四", "五"][gi]}、${esc(g)}蟲卵</h2>${ids
                .filter((t) => lab.taxa[t].group === g)
                .map((t) => {
                  const x = lab.taxa[t];
                  return `<section class="card ovb-block" id="ovb-${t}" data-t="${t}">
                    <header class="ovb-head"><h3>${labSci(x)}</h3><span class="ovb-zh">${labZh(x.zh)}</span>${x.eggTxt ? `<span class="ovb-size muted small">${esc(x.eggTxt)}</span>` : ""}<span class="ovb-count muted small"></span><span class="spacer"></span><button class="btn sm noprint" type="button" data-ovb-up="${t}">${ic("plus")}上傳</button>${x.ovaTip?.key ? `<p class="ovb-key">${esc(x.ovaTip.key)}</p>` : ""}</header>
                    <div class="ovb-car"><button type="button" class="ovb-nav prev noprint" data-ovb-scroll="-1" aria-label="上一張" hidden>${ic("chevL")}</button><div class="ovb-track"></div><button type="button" class="ovb-nav next noprint" data-ovb-scroll="1" aria-label="下一張" hidden>${ic("chevR")}</button></div>
                  </section>`;
                })
                .join("")}</section>`,
          )
          .join("")}
      </div>`,
    );
    const root = $(".ovb"),
      status = $(".ovb-status", root),
      meBox = $(".ovb-me", root);
    const rows = new Map();
    let alive = true;
    onLeave(() => {
      alive = false;
      removeEventListener("sh:cloud", onCloud);
      closeDlg();
      closeZoom();
    });
    const noTable = (msg) =>
      /ova_photos|ova_notes|ova-photos|ova_photo_/.test(msg) &&
      /exist|schema cache|not found/i.test(msg);
    const setupMsg =
      "還沒建立蟲卵尋寶遊戲的資料表：請在 Supabase SQL Editor 執行 supabase/schema.sql";
    const url = (p) =>
      Cloud.sb.storage.from(OVA_BUCKET).getPublicUrl(p).data.publicUrl;
    const bullets = (s) =>
      s
        .split(/\n+/)
        .map((l) => l.replace(/^\s*(?:[-*•➢>]|\d+[.、)])\s*/, "").trim())
        .filter(Boolean);
    const day = (s) => {
      const d = new Date(s);
      return `${d.getMonth() + 1}/${d.getDate()}`;
    };
    // 註解：notes.get(照片 id) = [註解]，依時間排
    const notes = new Map();
    // 訪客鑰匙（與留言板共用）的雜湊，用來認出自己上傳的照片與註解
    let myKey = "";
    boardKeyHash().then((h) => {
      myKey = h;
      if (alive && rows.size) paint();
    });
    const mineRow = (r) =>
      !!r &&
      ((!!Cloud.user && !!r.user_id && r.user_id === Cloud.user.id) ||
        (!!r.guest && !!myKey && r.owner_key === myKey));
    const noteHTML = (n, photo) =>
      `<li data-nid="${n.id}"${mineRow(n) ? ' class="mine"' : ""}><b>${esc(n.name || "同學")}</b><span class="ovb-note-body">${esc(n.body)}</span>${
        mineRow(n) || mineRow(photo)
          ? `<button type="button" class="board-act board-del" data-ovb-ndel="${n.id}" title="刪除註解" aria-label="刪除註解">${ic("trash")}</button>`
          : ""
      }</li>`;
    const notesHTML = (r) =>
      (notes.get(r.id) || []).map((n) => noteHTML(n, r)).join("");
    const card = (r) => {
      const bs = bullets(r.body || "");
      const mine = mineRow(r);
      return `<figure class="ovb-item${mine ? " mine" : ""}" data-id="${r.id}">
        <button type="button" class="ovb-photo" data-ovb-zoom="${r.id}" aria-label="放大照片">
          <img src="${esc(url(r.path))}" alt="${esc(`${lab.taxa[r.taxon]?.sci || r.taxon} 蟲卵，${r.mag || "倍率不確定"}，${r.name || "同學"} 上傳`)}" loading="lazy" decoding="async"${r.w ? ` width="${r.w}" height="${r.h}"` : ""}>
          ${r.mag ? `<span class="ovb-mag">${esc(r.mag)}</span>` : ""}
        </button>
        <figcaption>
          ${bs.length ? `<ul class="ovb-how">${bs.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          <div class="ovb-meta small muted">${ic("user")}<span>${esc(r.name || "同學")}</span>${r.guest ? '<span class="board-guest">訪客</span>' : ""}<time datetime="${esc(r.created_at)}">${day(r.created_at)}</time>${
            mine
              ? `<span class="spacer"></span><button type="button" class="board-act" data-ovb-edit="${r.id}" title="編輯" aria-label="編輯">${ic("pen")}</button><button type="button" class="board-act board-del" data-ovb-del="${r.id}" title="刪除" aria-label="刪除">${ic("trash")}</button>`
              : ""
          }</div>
          <div class="ovb-notes"><ul>${notesHTML(r)}</ul>
            <form class="ovb-note-form noprint" data-pid="${r.id}"><input class="input" name="note" maxlength="300" placeholder="留言⋯⋯" aria-label="留言" autocomplete="off"><button class="btn sm" type="submit" aria-label="送出留言">${ic("chat")}</button></form>
          </div>
        </figcaption>
      </figure>`;
    };
    // 輪播左右按鈕：放不下才出現，到頭／到尾就停用
    const updNav = (blk) => {
      const tr = $(".ovb-track", blk);
      const over = tr.scrollWidth > tr.clientWidth + 4;
      for (const b of blk.querySelectorAll(".ovb-nav")) {
        b.hidden = !over;
        b.disabled =
          +b.dataset.ovbScroll < 0
            ? tr.scrollLeft <= 2
            : tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2;
      }
    };
    const paintBlock = (t) => {
      const blk = $(`#ovb-${CSS.escape(t)}`, root);
      if (!blk) return;
      const list = [...rows.values()]
        .filter((r) => r.taxon === t)
        .sort((a, b) => a.id - b.id);
      const tr = $(".ovb-track", blk);
      const keep = tr.scrollLeft;
      tr.innerHTML = list.length
        ? list.map(card).join("")
        : `<p class="ovb-empty muted small">還沒有照片。找到這種卵的話，按「上傳」放進來吧！</p>`;
      tr.scrollLeft = keep;
      $(".ovb-count", blk).textContent = list.length
        ? `${list.length} 張${list.length > 1 ? " · 左右滑動" : ""}`
        : "";
      const n = $(`[data-ovb-n="${CSS.escape(t)}"]`, root);
      n.textContent = list.length;
      n.closest(".chip").classList.toggle("has", list.length > 0);
      requestAnimationFrame(() => updNav(blk));
    };
    const paint = () => {
      if (alive) ids.forEach(paintBlock);
    };
    const paintNotes = (pid) => {
      const r = rows.get(pid),
        ul = $(`.ovb-item[data-id="${pid}"] .ovb-notes ul`, root);
      if (r && ul) ul.innerHTML = notesHTML(r);
    };
    const myName = () => store.get("sh:ovb:name", "");
    const paintMe = () => {
      const n = myName();
      meBox.innerHTML = Cloud.user
        ? `以 <b>${esc(n || userName(Cloud.user) || "同學")}</b> 上傳`
        : `以 <b>${esc(n || "匿名")}</b>（訪客）上傳 · <a href="#/me">登入</a>`;
    };
    // 登入狀態改變才重畫，避免同步時把正在打的註解洗掉
    let lastUid = Cloud.user?.id || "";
    function onCloud() {
      const uid = Cloud.user?.id || "";
      if (uid === lastUid) return;
      lastUid = uid;
      paintMe();
      paint();
    }
    async function load() {
      await Cloud.ready;
      if (!alive) return;
      if (!Cloud.sb) {
        status.textContent = `載入失敗：${Cloud.error || "無法連線"}`;
        return;
      }
      const [P, N] = await Promise.all([
        Cloud.sb
          .from("ova_photos")
          .select("*")
          .eq("subject", sid)
          .order("id")
          .limit(2000),
        Cloud.sb
          .from("ova_notes")
          .select("*, ova_photos!inner(subject)")
          .eq("ova_photos.subject", sid)
          .order("id")
          .limit(10000),
      ]);
      if (!alive) return;
      const error = P.error || N.error;
      if (error) {
        status.textContent = noTable(error.message || "")
          ? setupMsg
          : `載入失敗：${error.message}`;
        return;
      }
      rows.clear();
      for (const r of P.data) rows.set(r.id, r);
      notes.clear();
      for (const n of N.data) {
        delete n.ova_photos;
        (
          notes.get(n.photo_id) || notes.set(n.photo_id, []).get(n.photo_id)
        ).push(n);
      }
      const nt = new Set(P.data.map((r) => r.taxon)).size;
      status.textContent = P.data.length
        ? `共 ${P.data.length} 張照片、${N.data.length} 則註解，${nt} / ${ids.length} 種有人找到`
        : "目前還沒有照片";
      paint();
    }

    // ---- 上傳／編輯視窗
    let dlg = null;
    function closeDlg() {
      dlg?.remove();
      dlg = null;
    }
    const taxonOpts = (cur) =>
      groups
        .map(
          (g) =>
            `<optgroup label="${esc(g)}">${ids
              .filter((t) => lab.taxa[t].group === g)
              .map(
                (t) =>
                  `<option value="${t}"${t === cur ? " selected" : ""}>${esc(lab.taxa[t].sci)}\u3000${esc(lab.taxa[t].zh.replace(/（.*$/, ""))}</option>`,
              )
              .join("")}</optgroup>`,
        )
        .join("");
    function openDlg(t, row = null) {
      closeDlg();
      const edit = !!row;
      const magNow = row ? row.mag : store.get("sh:ovb:mag", "");
      dlg = document.createElement("div");
      dlg.className = "ovb-dlg";
      dlg.innerHTML = `<form class="card ovb-form" role="dialog" aria-modal="true" aria-labelledby="ovbH">
        <header><h2 id="ovbH">${edit ? "編輯照片說明" : "上傳蟲卵照片"}</h2><span class="spacer"></span><button class="btn sm ghost" type="button" data-x aria-label="關閉">${ic("x")}</button></header>
        <label class="ovb-f"><span>這是哪一種卵</span><select class="input" name="taxon" required>${t || row ? "" : '<option value="" selected disabled>選擇學名⋯</option>'}${taxonOpts(row?.taxon || t)}</select></label>
        ${
          edit
            ? `<div class="ovb-pv"><img src="${esc(url(row.path))}" alt=""></div>`
            : `<label class="ovb-f"><span>照片</span><input class="input" type="file" name="file" accept="image/*" required><span class="muted small">照片會進混合蟲卵圖片練習，請不要在照片上寫學名或蟲名</span></label><div class="ovb-pv" hidden></div>`
        }
        <fieldset class="ovb-f"><legend>放大倍率</legend><div class="chips">${OVA_MAGS.map(
          (x) =>
            `<label class="chip"><input type="radio" name="mag" value="${x}"${magNow === x ? " checked" : ""}>${x}</label>`,
        ).join(
          "",
        )}<label class="chip"><input type="radio" name="mag" value="${OVA_MAG_FORGOT}"${edit && !OVA_MAGS.includes(row.mag) ? " checked" : ""}>${OVA_MAG_FORGOT}</label></div></fieldset>
        <label class="ovb-f"><span>判斷方式 <span class="muted small">（一行一點）</span></span><textarea class="input" name="body" rows="4" maxlength="600" placeholder="例如：&#10;小型、左右對稱&#10;卵蓋接縫處有肩峰突起&#10;背景乾淨時表面看起來髒髒的">${esc(row?.body || "")}</textarea></label>
        <label class="ovb-f"><span>上傳者</span><input class="input" name="name" maxlength="20" value="${esc(row ? row.name : myName())}" placeholder="${esc(Cloud.user ? userName(Cloud.user) || "同學" : "匿名")}"><span class="muted small">${Cloud.user ? "留空就用帳號名字；不想具名可以填「匿名」" : '留空就是「匿名」。沒登入也能上傳，但只有用這個瀏覽器才能再編輯或刪除；<a href="#/me">登入</a>後換裝置也可以'}</span></label>
        <div class="toolbar"><span class="small muted ovb-msg" aria-live="polite"></span><span class="spacer"></span><button class="btn sm" type="button" data-x>取消</button><button class="btn accent sm" type="submit">${edit ? ic("check") + "儲存" : ic("plus") + "上傳"}</button></div>
      </form>`;
      document.body.appendChild(dlg);
      const f = $("form", dlg),
        msg = $(".ovb-msg", dlg),
        pv = $(".ovb-pv", dlg);
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg || e.target.closest("[data-x]")) closeDlg();
      });
      dlg.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeDlg();
      });
      f.addEventListener("change", (e) => {
        if (e.target.name === "file") {
          const file = e.target.files[0];
          pv.hidden = !file;
          if (pv._u) URL.revokeObjectURL(pv._u);
          pv.innerHTML = file
            ? `<img src="${(pv._u = URL.createObjectURL(file))}" alt="預覽">`
            : "";
        }
      });
      if (!f.taxon.value) f.taxon.focus();
      f.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $("button[type=submit]", f);
        const magSel = f.querySelector("input[name=mag]:checked")?.value || "";
        if (!f.taxon.value) return (msg.textContent = "請選擇學名");
        if (!magSel)
          return (msg.textContent = "請選擇放大倍率（記不得就選「忘記了」）");
        const mag = OVA_MAGS.includes(magSel) ? magSel : "";
        const rec = {
          taxon: f.taxon.value,
          mag,
          body: f.body.value.trim(),
          name: f.name.value.trim(),
        };
        store.set("sh:ovb:name", rec.name);
        store.set("sh:ovb:mag", mag);
        btn.disabled = true;
        try {
          if (edit) {
            const { data, error } = row.guest
              ? await Cloud.sb.rpc("ova_photo_update_guest", {
                  p_id: row.id,
                  p_key: boardKey(),
                  p_taxon: rec.taxon,
                  p_mag: rec.mag,
                  p_body: rec.body,
                  p_name: rec.name,
                })
              : await Cloud.sb
                  .from("ova_photos")
                  .update(rec)
                  .eq("id", row.id)
                  .select();
            if (error) throw error;
            if (!data?.[0]) throw new Error("找不到這張照片，或不是你上傳的");
            rows.set(data[0].id, data[0]);
          } else {
            const file = f.file.files[0];
            if (!file) throw new Error("請選擇照片");
            msg.textContent = "處理照片⋯";
            const { blob, w, h } = await ovaShrink(file);
            msg.textContent = "上傳中⋯";
            const path = `${Cloud.user ? Cloud.user.id : "guest"}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
            const bucket = Cloud.sb.storage.from(OVA_BUCKET);
            const up = await bucket.upload(path, blob, {
              contentType: "image/jpeg",
              cacheControl: "31536000",
            });
            if (up.error)
              throw /bucket not found/i.test(up.error.message)
                ? new Error(setupMsg)
                : up.error;
            const { data, error } = await Cloud.sb
              .from("ova_photos")
              .insert({
                ...rec,
                subject: sid,
                path,
                w,
                h,
                ...(Cloud.user ? {} : { owner_key: boardKey() }),
              })
              .select()
              .single();
            if (error) {
              await bucket.remove([path]).catch(() => {});
              throw error;
            }
            rows.set(data.id, data);
          }
          lab.peerNext = 0; // 圖片練習的「同學上傳」下次重抓
          closeDlg();
          paint();
          paintMe();
          toast(edit ? "已儲存" : "已上傳，謝謝分享！");
          if (!edit) {
            const blk = $(`#ovb-${CSS.escape(rec.taxon)}`, root);
            blk?.scrollIntoView({ behavior: "smooth", block: "start" });
            const tr = blk && $(".ovb-track", blk);
            if (tr) tr.scrollLeft = tr.scrollWidth;
          }
        } catch (err) {
          const m = err.message || String(err);
          msg.textContent = noTable(m) ? setupMsg : `失敗：${m}`;
          btn.disabled = false;
        }
      });
    }

    // ---- 放大看
    let zoom = null;
    function closeZoom() {
      zoom?.remove();
      zoom = null;
      document.documentElement.style.overflow = "";
    }
    // 同一種卵的照片（區塊裡的順序）可以左右切換
    const sameTaxon = (r) =>
      [...rows.values()]
        .filter((y) => y.taxon === r.taxon)
        .sort((a, b) => a.id - b.id);
    let zoomAt = null,
      zoomTok = 0;
    // 左右切換：先在背景載好下一張，再原地換內容（不關掉重開，才不會閃）
    const zoomGo = async (d) => {
      if (!zoomAt || !zoom) return;
      const L = sameTaxon(zoomAt);
      if (L.length < 2) return;
      const i = L.findIndex((y) => y.id === zoomAt.id);
      const r = L[(i + d + L.length) % L.length];
      zoomAt = r;
      const tok = ++zoomTok;
      const im = new Image();
      im.src = url(r.path);
      await im.decode().catch(() => {});
      if (tok !== zoomTok || !zoom) return;
      fillZoom(r);
      $(`[data-go="${d}"]`, zoom)?.focus();
    };
    const zoomHTML = (r) => {
      const L = sameTaxon(r),
        at = L.findIndex((y) => y.id === r.id),
        multi = L.length > 1;
      const x = lab.taxa[r.taxon];
      return `<div class="figzoom-bar"><b>${x ? labSci(x) : esc(r.taxon)}</b><span class="muted small">${r.mag ? `${esc(r.mag)} · ` : ""}${esc(r.name || "同學")}</span>${multi ? `<span class="figzoom-pos num muted">${at + 1} / ${L.length}</span>` : ""}<span class="spacer"></span><a class="btn sm" href="${esc(url(r.path))}" target="_blank" rel="noopener">${ic("expand")}<span class="hide-s">原圖</span></a><button class="btn sm primary" type="button" data-close aria-label="關閉">${ic("x")}<span class="hide-s">關閉</span></button></div>
        <div class="ovb-zoom-stage"><img src="${esc(url(r.path))}" alt=""></div>
        ${multi ? `<button class="figzoom-go prev" type="button" data-go="-1" aria-label="上一張">${ic("chevL")}</button><button class="figzoom-go next" type="button" data-go="1" aria-label="下一張">${ic("chevR")}</button>` : ""}
        <div class="figzoom-cap">${[
          ...bullets(r.body || "").map((b) => `➢ ${esc(b)}`),
          ...(notes.get(r.id) || []).map(
            (x) => `💬 <b>${esc(x.name || "同學")}</b>：${esc(x.body)}`,
          ),
        ].join("<br>")}</div>`;
    };
    const fillZoom = (r) => {
      zoom.innerHTML = zoomHTML(r);
    };
    function openZoom(r) {
      closeZoom();
      zoomAt = r;
      zoomTok++;
      zoom = document.createElement("div");
      zoom.className = "figzoom ovb-zoom";
      zoom.setAttribute("role", "dialog");
      zoom.setAttribute("aria-modal", "true");
      fillZoom(r);
      document.body.appendChild(zoom);
      document.documentElement.style.overflow = "hidden";
      // 手機左右滑（綁在外框上，換內容後仍有效）
      let sx = 0,
        sy = 0;
      zoom.addEventListener(
        "touchstart",
        (e) => {
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        },
        { passive: true },
      );
      zoom.addEventListener(
        "touchend",
        (e) => {
          if (!e.target.closest(".ovb-zoom-stage")) return;
          const t = e.changedTouches[0],
            dx = t.clientX - sx,
            dy = t.clientY - sy;
          if (Math.abs(dx) > 60 && Math.abs(dy) < 50) zoomGo(dx < 0 ? 1 : -1);
        },
        { passive: true },
      );
      zoom.addEventListener("click", (e) => {
        const g = e.target.closest("[data-go]");
        if (g) return zoomGo(+g.dataset.go);
        if (e.target.closest("[data-close]") || zoomBlank(e, zoom)) closeZoom();
      });
      $("[data-close]", zoom).focus();
    }
    const onKey = (e) => {
      if (!zoom) return;
      if (e.key === "Escape") closeZoom();
      else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        zoomGo(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    addEventListener("keydown", onKey);
    onLeave(() => removeEventListener("keydown", onKey));

    root.addEventListener("click", async (e) => {
      const up = e.target.closest("[data-ovb-up]");
      if (up) return openDlg(up.dataset.ovbUp);
      const j = e.target.closest("[data-ovb-jump]");
      if (j)
        return $(`#ovb-${CSS.escape(j.dataset.ovbJump)}`, root)?.scrollIntoView(
          {
            behavior: "smooth",
            block: "start",
          },
        );
      const z = e.target.closest("[data-ovb-zoom]");
      if (z) return openZoom(rows.get(+z.dataset.ovbZoom));
      const ed = e.target.closest("[data-ovb-edit]");
      if (ed) return openDlg(null, rows.get(+ed.dataset.ovbEdit));
      const del = e.target.closest("[data-ovb-del]");
      if (del) {
        if (del.dataset.armed !== "1") {
          del.dataset.armed = "1";
          del.classList.add("armed");
          del.title = "再按一次刪除";
          return toast("再按一次刪除");
        }
        const r = rows.get(+del.dataset.ovbDel);
        if (r.guest) {
          // 訪客：只刪得掉資料列，Storage 的檔案留給站長清（schema.sql 文末查詢）
          const { data: ok, error } = await Cloud.sb.rpc(
            "ova_photo_delete_guest",
            { p_id: r.id, p_key: boardKey() },
          );
          if (error) return toast(`刪除失敗：${error.message}`);
          if (!ok) return toast("刪除失敗：找不到這張照片");
        } else {
          const { error } = await Cloud.sb
            .from("ova_photos")
            .delete()
            .eq("id", r.id);
          if (error) return toast(`刪除失敗：${error.message}`);
          await Cloud.sb.storage
            .from(OVA_BUCKET)
            .remove([r.path])
            .catch(() => {});
        }
        rows.delete(r.id);
        notes.delete(r.id);
        paintBlock(r.taxon);
        return toast("已刪除");
      }
      const nd = e.target.closest("[data-ovb-ndel]");
      if (nd) {
        if (nd.dataset.armed !== "1") {
          nd.dataset.armed = "1";
          nd.classList.add("armed");
          nd.title = "再按一次刪除";
          return toast("再按一次刪除");
        }
        const id = +nd.dataset.ovbNdel,
          pid = +nd.closest(".ovb-item").dataset.id;
        const { data, error } = Cloud.user
          ? await Cloud.sb.from("ova_notes").delete().eq("id", id).select("id")
          : await Cloud.sb.rpc("ova_note_delete_guest", {
              p_id: id,
              p_key: boardKey(),
            });
        if (error) return toast(`刪除失敗：${error.message}`);
        if (Cloud.user ? !data?.length : !data)
          return toast("刪除失敗：找不到這則註解");
        notes.set(
          pid,
          (notes.get(pid) || []).filter((n) => n.id !== id),
        );
        return paintNotes(pid);
      }
      const sc = e.target.closest("[data-ovb-scroll]");
      if (sc) {
        const tr = $(".ovb-track", sc.closest(".ovb-car"));
        const w = $(".ovb-item", tr)?.offsetWidth || tr.clientWidth * 0.8;
        tr.scrollBy({ left: +sc.dataset.ovbScroll * w, behavior: "smooth" });
      }
    });
    // 註解送出
    root.addEventListener("submit", async (e) => {
      const f = e.target.closest(".ovb-note-form");
      if (!f) return;
      e.preventDefault();
      const body = f.note.value.trim();
      if (!body) return;
      const pid = +f.dataset.pid;
      const btn = $("button", f);
      btn.disabled = true;
      const rec = { photo_id: pid, body, name: myName() };
      if (!Cloud.user) rec.owner_key = boardKey();
      const { data, error } = await Cloud.sb
        .from("ova_notes")
        .insert(rec)
        .select()
        .single();
      btn.disabled = false;
      if (error) {
        const m = error.message || "";
        return toast(
          noTable(m) || /ova_notes/.test(m) ? setupMsg : `送出失敗：${m}`,
        );
      }
      (notes.get(pid) || notes.set(pid, []).get(pid)).push(data);
      f.note.value = "";
      paintNotes(pid);
    });
    // 輪播捲動時更新左右按鈕（scroll 不會冒泡，用 capture）
    root.addEventListener(
      "scroll",
      (e) => {
        if (e.target.classList?.contains("ovb-track"))
          updNav(e.target.closest(".ovb-block"));
      },
      true,
    );
    const onResize = () => root.querySelectorAll(".ovb-block").forEach(updNav);
    addEventListener("resize", onResize);
    onLeave(() => removeEventListener("resize", onResize));
    addEventListener("sh:cloud", onCloud);
    paintMe();
    paint();
    if (!Cloud.on)
      status.textContent = "這個網站沒有開啟登入功能，無法使用蟲卵尋寶遊戲";
    else load();
    if (q.t && lab.taxa[q.t])
      setTimeout(
        () => $(`#ovb-${CSS.escape(q.t)}`, root)?.scrollIntoView(),
        50,
      );
  }

  function runLab(subj, lab, pool, q, missKey) {
    const sid = subj.meta.id;
    const mode = LAB_MODE[q.mode] ? q.mode : "station";
    const qt = mode === "station" ? (LAB_QT[q.qt] ? q.qt : "mix") : "name";
    const back = `#/s/${sid}/sheet/${labTab(mode)}?${qs({ g: q.g || "", src: q.from === "cdc" ? "cdc" : q.src || "", qt: q.qt || "", sz: q.sz || "" })}`;
    if (!pool.length) {
      render(
        emptyState(
          "沒有可以練的照片",
          "換個範圍試試看。",
          `<a class="btn primary" href="${back}">回練習首頁</a>`,
        ),
      );
      return;
    }
    autoHideTabbar();
    // res[i] = { typed: [..], marks: [{ok, why}], nameOk, over, cyc: {typed, shown, ok} }；ok＝學名與生活史都對
    let cycs = pool.map((it) => (qt === "name" ? null : labCycPick(lab, it)));
    if (qt === "cyc") {
      pool = pool.filter((_, k) => cycs[k]);
      cycs = cycs.filter(Boolean);
    }
    const mc = labAm(mode) === "mc";
    // 選擇題選項：每個標號一組（跑台一張照片只有一個答案；混合蟲卵工作坊的照片可能有好幾顆標號的卵）
    const nameOpts = pool.map((it) =>
      !mc
        ? null
        : mode === "ova"
          ? labTaxa(lab, it).map((t) => labOvaOpts(lab, t))
          : [labNameOpts(lab, it)],
    );
    const part = pool.map(() => []); // 多標號照片：還沒選完的部分作答
    const optsHTML = (list, right, picked, txt, attr, pre = "") =>
      `<div class="options lab-mc" role="group" aria-label="選項">${list
        .map((v, j) => {
          const cls =
            picked == null
              ? ""
              : v === right
                ? "correct"
                : j === picked
                  ? "wrong"
                  : "dim";
          return `<button type="button" class="option ${cls}" ${attr}="${pre}${j}"${picked == null ? "" : " disabled"}><span class="key">${LAB_ABC[j]}</span><span class="txt">${txt(v)}</span>${ic(cls === "wrong" ? "x" : "check", "mark")}</button>`;
        })
        .join("")}</div>`;
    const S = { i: 0, res: pool.map(() => null), t0: Date.now() };
    const done = (r) => r && (qt === "cyc" ? r.cyc.ok != null : !!r.marks);
    const okOf = (r) =>
      (qt === "cyc" || r.nameOk || r.over) && (!r.cyc || r.cyc.ok !== false);
    const tally = () =>
      S.res.reduce((a, r) => (done(r) ? (okOf(r) ? a.y++ : a.n++, a) : a), {
        y: 0,
        n: 0,
      });
    const setMiss = (it, bad) => {
      const s = new Set(store.get(missKey, []));
      s[bad ? "add" : "delete"](it.id);
      store.set(missKey, [...s]);
    };
    // 學習軌跡：每張照片「整題答完」時記一筆（學名答完、生活史也答完或自評完）；之後改判不再重記
    const logMode = mode === "ova" ? "ova" : "lab";
    const sync = (it, r) => {
      r.ok = okOf(r);
      setMiss(it, !r.ok);
      const full = (qt === "cyc" || !!r.marks) && (!r.cyc || r.cyc.ok != null);
      if (full && !r.logged) {
        r.logged = 1;
        const ms = Date.now() - S.t0;
        logAttempt([
          uuid(),
          sid,
          `${logMode}:${it.id}`,
          r.ok ? 1 : 0,
          Date.now(),
          ms > 0 && ms < 30 * 60e3 ? Math.round(ms) : null,
          logMode,
        ]);
      }
    };
    const cycHTML = (c, r) => {
      if (!c) return "";
      const y = r?.cyc;
      if (mc && c.opts)
        return `<div class="lab-cyc${y?.ok === true ? " ok" : y?.ok === false ? " ng" : ""}">
        <p class="lab-cyc-q"><span class="pill line">${qt === "cyc" ? "跑台題" : "生活史"}</span>${esc(c.q)}</p>
        ${optsHTML(c.opts, c.a, y?.shown ? y.pick : null, (v) => inlineMd(esc(v)), "data-cpick")}
        ${y?.shown ? `<div class="lab-cyc-a"><b>${y.ok ? "答對" : "答案"}</b>\u3000${inlineMd(esc(c.a))}</div>` : ""}
      </div>`;
      return `<div class="lab-cyc${y?.ok === true ? " ok" : y?.ok === false ? " ng" : ""}">
        <p class="lab-cyc-q"><span class="pill line">${qt === "cyc" ? "跑台題" : "生活史"}</span>${esc(c.q)}</p>
        <label class="lab-row"><span class="sr-only">你的答案</span><input class="input" name="cyc" type="text" autocomplete="off" placeholder="寫下答案（自己對）" value="${esc(y?.typed || "")}"${y?.shown ? " readonly" : ""}></label>
        ${
          y?.shown
            ? `<div class="lab-cyc-a"><b>答案</b>\u3000${inlineMd(esc(c.a))}</div>
          <div class="toolbar">${y.ok == null ? `<div class="self-grade"><button class="btn" type="button" data-self="1">${ic("check")}我答對了</button><button class="btn" type="button" data-self="0">${ic("rotate")}沒答對</button></div>` : `<span class="pill ${y.ok ? "good" : "bad"}">${y.ok ? "自評：答對" : "自評：沒答對"}</span><button class="btn ghost sm" type="button" data-self="${y.ok ? 0 : 1}">${ic("rotate")}改判</button>`}</div>`
            : `<div class="toolbar"><button class="btn accent" type="submit">${ic("eye")}看答案<span class="kbd-hint hide-touch"><kbd>Enter</kbd></span></button></div>`
        }
      </div>`;
    };
    const answerHTML = (it, r) => {
      const ts = labTaxa(lab, it);
      const ok = qt === "cyc" ? true : r.nameOk || r.over;
      return `<div class="lab-verdict ${qt === "cyc" ? "info" : ok ? "ok" : "ng"}" role="status">
        <div class="lab-verdict-head">${qt === "cyc" ? `${ic("target")}<b>這是</b>` : ok ? `${ic("check")}<b>學名答對</b>` : `${ic("x")}<b>學名答錯</b>`}${r.over ? '<span class="pill line">自己改判</span>' : ""}</div>
        <ul>${ts
          .map((t, k) => {
            const x = lab.taxa[t],
              mk = r.marks?.[k];
            return `<li>${it.labels ? `<span class="tag">${esc(it.labels[k])}</span>` : ""}<span class="sci">${labSci(x)}</span><span class="zh">${esc(x.zh)}</span>${mk && !mk.ok ? `<span class="you">${mc ? "你選" : "你寫"}：${r.typed[k] ? `<i>${esc(r.typed[k])}</i>` : mc ? "（沒選）" : "（空白）"}${mk.why ? `・${esc(mk.why)}` : ""}</span>` : ""}</li>`;
          })
          .join("")}</ul>
        <p class="muted lab-from">${it.stage ? `${esc(it.stage)} · ` : ""}出處：${esc(it.from)}</p>
        ${
          it.id.startsWith("peer-")
            ? `<p class="muted lab-from">${
                it.how
                  ? `上傳者的判斷方式：${esc(
                      it.how
                        .split(/\n+/)
                        .map((l) => l.trim())
                        .filter(Boolean)
                        .join("；"),
                    )}。`
                  : ""
              }答案是同學自己判斷的，可能有誤。<a href="#/s/${sid}/sheet/ovabook?${qs({ t: ts[0] })}">到蟲卵尋寶遊戲！看這種卵</a></p>`
            : ""
        }
        ${mode === "station" ? tipHTML(ts[0], r) : ovaTipHTML(ts, r)}
      </div>`;
    };
    // 跑台詳解：判斷方式＋分辨重點（taxa[].tip，來自 tools/lab_tips.py）；選錯時附上所選那隻的特徵，方便對照
    const tipHTML = (t, r) => {
      const x = lab.taxa[t];
      if (!x?.tip) return "";
      const md = (v) => inlineMd(esc(v));
      const wrong =
        r?.tid && r.tid !== t && lab.taxa[r.tid]?.tip ? lab.taxa[r.tid] : null;
      return `<div class="lab-tip">
        <p><span class="pill line">判斷方式</span>${md(x.tip.how)}</p>
        ${x.tip.vs ? `<p><span class="pill line">分辨重點</span>${md(x.tip.vs)}</p>` : ""}
        ${wrong ? `<p class="lab-tip-you"><span class="pill bad">你選的 <span class="sci">${labSci(wrong)}</span></span>${md(wrong.tip.how)}</p>` : ""}
      </div>`;
    };
    // 混合蟲卵詳解：每顆卵的觀念圖（示意圖＋特徵編號）、判斷方式、分辨重點；答錯時附上你寫／選的那種卵的重點
    const ovaTipHTML = (ts, r) => {
      const seen = [...new Set(ts)];
      const wrong = [];
      ts.forEach((t, k) => {
        if (r.marks?.[k]?.ok) return;
        const y =
          r.tids?.[k] ??
          lab.ovaList.find((o) =>
            lab.taxa[o]?.acc.includes(labNorm(r.typed?.[k])),
          );
        if (y && y !== t && lab.taxa[y]?.ovaTip && !wrong.includes(y))
          wrong.push(y);
      });
      const md = (v) => inlineMd(esc(v));
      return `<div class="lab-tip">${seen.map((t) => labEggConcept(lab, t, { full: true })).join("")}${wrong
        .map(
          (y) =>
            `<p class="lab-tip-you"><span class="pill bad">你${mc ? "選" : "寫"}的 <span class="sci">${labSci(lab.taxa[y])}</span></span>${md(lab.taxa[y].ovaTip.key)}。${md(lab.taxa[y].ovaTip.vs)}</p>`,
        )
        .join("")}</div>`;
    };
    const paint = () => {
      const it = pool[S.i];
      const r = S.res[S.i];
      const t = tally();
      const n = pool.length;
      const ts = labTaxa(lab, it);
      const c = cycs[S.i];
      const nameStep = qt !== "cyc";
      const named = !!r?.marks;
      const verb = mc ? "選出" : "寫出";
      const stem =
        ts.length > 1
          ? `圖中標號 ${it.labels.join("、")} 各是什麼蟲卵？${verb}學名。`
          : mode === "ova"
            ? `這是什麼蟲卵？${verb}學名。`
            : qt === "cyc"
              ? "看照片，回答下面的問題。"
              : "這是什麼？選出學名。";
      const canNext = qt === "cyc" ? r?.cyc?.ok != null : named;
      $app.innerHTML = `<div class="enter"><div class="wrap"><div class="flash lab-run">
        <div class="quiz-top">
          <a class="btn ghost sm" href="${back}" aria-label="結束練習">${ic("x")}<span class="hide-s">結束</span></a>
          <span class="prog"><b>${S.i + 1}</b> / ${n}</span>
          <div class="quiz-stats">
            <span title="答對" style="color:var(--good)">${ic("check")}<b class="num">${t.y}</b></span>
            <span title="答錯" style="color:var(--bad)">${ic("x")}<b class="num">${t.n}</b></span>
          </div>
        </div>
        <div class="flash-bar" aria-hidden="true"><i style="width:${(t.y / n) * 100}%;background:var(--good)"></i><i style="width:${(t.n / n) * 100}%;background:var(--bad)"></i></div>
        <section class="card lab-stage" data-sid="${esc(sid)}">
          <p class="q-stem">${stem}</p>
          ${q.sz === "0" ? "" : labSizeHint(lab, it)}
          <div class="lab-split">
          <button type="button" class="lab-photo" data-zoom="lab:${esc(it.id)}" aria-label="放大照片"><img src="${imgSrc(subj, it.src)}" width="${it.w}" height="${it.h}" alt="第 ${S.i + 1} 張練習照片" decoding="async"></button>
          <form class="lab-form" autocomplete="off">
            ${
              mc && nameStep
                ? ts
                    .map(
                      (t, k) =>
                        (it.labels
                          ? `<p class="lab-mc-label"><span class="tag">${esc(it.labels[k])}</span></p>`
                          : "") +
                        optsHTML(
                          nameOpts[S.i][k],
                          t,
                          named ? r.picks[k] : (part[S.i][k] ?? null),
                          (v) =>
                            `<span class="sci">${labSci(lab.taxa[v])}</span>`,
                          "data-pick",
                          `${k}:`,
                        ),
                    )
                    .join("") +
                  (named
                    ? answerHTML(it, r)
                    : `<div class="toolbar"><button class="btn ghost" type="button" id="giveup">${ic("eye")}不會，看答案</button></div>`)
                : ""
            }
            ${(nameStep && !mc ? ts : [])
              .map(
                (_, k) =>
                  `<label class="lab-row">${it.labels ? `<span class="tag">${esc(it.labels[k])}</span>` : `<span class="sr-only">學名</span>`}<input class="input" name="a${k}" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="輸入學名" value="${esc(r?.typed[k] || "")}"${r ? " readonly" : ""}></label>`,
              )
              .join("")}
            ${
              nameStep && !mc
                ? named
                  ? answerHTML(it, r) +
                    (r.nameOk && !r.over
                      ? ""
                      : `<div class="toolbar"><button class="btn ghost" type="button" id="override">${ic(r.over ? "rotate" : "check")}${r.over ? "改回答錯" : "我其實答對了"}</button></div>`)
                  : `<div class="toolbar"><button class="btn accent" type="submit">${ic("check")}送出<span class="kbd-hint hide-touch"><kbd>Enter</kbd></span></button><button class="btn ghost" type="button" id="giveup">${ic("eye")}不會，看答案</button></div>`
                : ""
            }
            ${!nameStep || named ? cycHTML(c, r) : ""}
            ${qt === "cyc" && r?.cyc?.shown ? answerHTML(it, r) : ""}
            ${
              (nameStep ? named : r?.cyc?.shown)
                ? `<div class="toolbar"><button class="btn primary" type="button" id="next">${S.i + 1 < n ? "下一張" : "看結果"}${ic("arrowR")}${canNext ? `<span class="kbd-hint hide-touch"><kbd>Enter</kbd></span>` : ""}</button></div>`
                : ""
            }
          </form>
          </div>
        </section>
        <div class="shortcut-hint" aria-hidden="true"><span><kbd>Enter</kbd> 送出／下一張</span><span>點照片放大</span></div>
      </div></div></div>`;
      const form = $(".lab-form");
      const grade = (typed) => {
        const marks = ts.map((t, k) => labGrade(lab, t, typed[k]));
        const x = (S.res[S.i] = {
          typed,
          marks,
          nameOk: marks.every((m) => m.ok),
          cyc: c ? { typed: "" } : null,
        });
        sync(it, x);
        paint();
        ($(".lab-form").elements.cyc || $("#next"))?.focus({
          preventScroll: true,
        });
        $(".lab-verdict")?.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      };
      const reveal = () => {
        const x = (S.res[S.i] ||= { typed: [], cyc: { typed: "" } });
        x.cyc.typed = form.elements.cyc.value.trim();
        x.cyc.shown = true;
        paint();
        $(".lab-cyc-a")?.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      };
      // k＝第幾個標號，j＝選項；j < 0＝不會，剩下沒選的全部算沒選
      const pickName = (k, j) => {
        const P = part[S.i];
        if (j < 0) ts.forEach((_, x) => (P[x] ??= -1));
        else P[k] = j;
        if (ts.some((_, x) => P[x] == null)) {
          paint();
          const nx = ts.findIndex((_, x) => P[x] == null);
          $app
            .querySelector(`[data-pick="${nx}:0"]`)
            ?.focus({ preventScroll: true });
          return;
        }
        const tids = ts.map((_, x) =>
          P[x] < 0 ? null : nameOpts[S.i][x][P[x]],
        );
        const marks = tids.map((y, x) => ({ ok: y === ts[x] }));
        S.res[S.i] = {
          typed: tids.map((y) => (y ? lab.taxa[y].sci : "")),
          tid: tids[0],
          tids,
          picks: ts.map((_, x) => (P[x] < 0 ? null : P[x])),
          marks,
          nameOk: marks.every((m) => m.ok),
          cyc: c ? { typed: "" } : null,
        };
        sync(it, S.res[S.i]);
        paint();
        ($(".lab-cyc .option") || $("#next"))?.focus({ preventScroll: true });
        $(".lab-verdict")?.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (mc) {
          if (canNext) go(S.i + 1);
          return;
        }
        if (nameStep && !named)
          return grade(ts.map((_, k) => form.elements[`a${k}`].value.trim()));
        if (c && !r?.cyc?.shown) return reveal();
        if (canNext || nameStep) go(S.i + 1);
      });
      $("#next")?.addEventListener("click", () => go(S.i + 1));
      $("#giveup")?.addEventListener("click", () =>
        mc ? pickName(0, -1) : grade(ts.map(() => "")),
      );
      $app.querySelectorAll("[data-pick]").forEach((b) =>
        b.addEventListener("click", () => {
          const [k, j] = b.dataset.pick.split(":").map(Number);
          pickName(k, j);
        }),
      );
      $app.querySelectorAll("[data-cpick]").forEach((b) =>
        b.addEventListener("click", () => {
          const j = +b.dataset.cpick;
          const x = (S.res[S.i] ||= { typed: [], cyc: { typed: "" } });
          x.cyc = {
            typed: c.opts[j],
            pick: j,
            shown: true,
            ok: c.opts[j] === c.a,
          };
          sync(it, x);
          paint();
          $("#next")?.focus({ preventScroll: true });
          $(".lab-cyc-a")?.scrollIntoView({
            block: "nearest",
            behavior: "smooth",
          });
        }),
      );
      $("#override")?.addEventListener("click", () => {
        const x = S.res[S.i];
        x.over = !x.over;
        sync(it, x);
        paint();
      });
      $app.querySelectorAll("[data-self]").forEach((b) =>
        b.addEventListener("click", () => {
          const x = S.res[S.i];
          x.cyc.ok = b.dataset.self === "1";
          sync(it, x);
          paint();
          $("#next")?.focus({ preventScroll: true });
        }),
      );
      if (mc) {
        if (!r) $(".lab-mc .option")?.focus({ preventScroll: true });
        else if (named && c && !r.cyc?.shown)
          $(".lab-cyc .option")?.focus({ preventScroll: true });
      } else if (!r)
        (nameStep ? form.elements.a0 : form.elements.cyc)?.focus({
          preventScroll: true,
        });
      else if (named && c && !r.cyc.shown)
        form.elements.cyc?.focus({ preventScroll: true });
    };
    const go = (k) => {
      if (k < 0) return;
      if (k >= pool.length) return finish();
      S.i = k;
      S.t0 = Date.now();
      paint();
      if (innerWidth < 760) scrollTo({ top: 0 });
    };
    const finish = () => {
      const t = tally();
      const bad = pool.filter((_, k) => done(S.res[k]) && !S.res[k].ok);
      const again = (o) =>
        `#/s/${sid}/sheet/${labTab(mode)}?${qs({ g: q.g || "", src: q.from === "cdc" ? "cdc" : q.src || "", qt: q.qt || "", sz: q.sz || "", n: q.n || "", play: 1, ...o })}`;
      render(`<div class="wrap"><div class="result">
        <div class="card result-hero">
          <div class="score-ring" style="--p:${pct(t.y, t.y + t.n)}"><div><b>${t.y}<small style="font-size:.4em"> / ${t.y + t.n}</small></b><span>答對</span></div></div>
          <div>
            <div class="eyebrow">${esc(LAB_MODE[mode].label)} · practice complete</div>
            <h1 class="display h-m" style="margin:10px 0 6px">${t.n ? `${t.n} 張要再看` : t.y ? "全部答對！" : "還沒有作答"}</h1>
            <p class="muted" style="margin:0 0 18px">答錯的照片已記下來，練習首頁選「答錯過」就能只練這些；之後答對會自動移除。</p>
            <div class="toolbar">
              ${bad.length ? `<a class="btn accent" href="${again({ ids: bad.map((it) => it.id).join(","), n: "" })}">${ic("rotate")}只練這 ${bad.length} 張</a>` : ""}
              <a class="btn primary" href="${again({})}">${ic("shuffle")}再一輪</a>
              <a class="btn" href="${back}">回練習首頁</a>
            </div>
          </div>
        </div>
        ${
          bad.length
            ? `<div class="lab-miss-grid" data-sid="${esc(sid)}">${bad
                .map((it) => {
                  const r = S.res[pool.indexOf(it)];
                  return `<article class="card lab-miss"><button type="button" class="lab-photo sm" data-zoom="lab:${esc(it.id)}" aria-label="放大照片"><img src="${imgSrc(subj, it.src)}" width="${it.w}" height="${it.h}" alt="答錯的照片" loading="lazy" decoding="async"></button>
                  <div>${labTaxa(lab, it)
                    .map(
                      (tid, k) =>
                        `<div>${it.labels ? `<span class="tag">${esc(it.labels[k])}</span> ` : ""}<span class="sci">${labSci(lab.taxa[tid])}</span> <span class="zh">${esc(lab.taxa[tid].zh)}</span>${!r.marks || r.marks[k].ok || r.over ? "" : `<br><span class="you">${mc ? "你選" : "你寫"}：${r.typed[k] ? `<i>${esc(r.typed[k])}</i>` : mc ? "（沒選）" : "（空白）"}</span>`}</div>`,
                    )
                    .join(
                      "",
                    )}${r.cyc?.ok === false ? `<p class="lab-cyc-miss"><b>${esc(cycs[pool.indexOf(it)].q)}</b><br>${inlineMd(esc(cycs[pool.indexOf(it)].a))}</p>` : ""}<p class="muted lab-from">${esc(it.from)}</p></div></article>`;
                })
                .join("")}</div>`
            : ""
        }
      </div></div>`);
    };
    paint();
  }

  // ------------------------------------------------------------ 比較大表（學長姐大表）
  // 資料在 subject.json 的 bigtable：tables[{ id, title, rows[{k,t,match?}], cols[{id,zh,sci,worms,group,imgs,cells}], notes }]
  // 儲存格每行一項；「✍️」開頭＝原表紅筆手寫、「⚠️」開頭＝和共筆不同。圖片由 tools/build_para_bigtable.py 裁切。
  async function loadBigTable(subj) {
    if (subj.bigtable !== undefined) return subj.bigtable;
    const bt = subj.meta.bigtable
      ? await fetchJSON(`${subj.path}/${subj.meta.bigtable}`).catch(() => null)
      : null;
    subj.btByWorm = {};
    for (const t of bt?.tables || [])
      for (const c of t.cols) {
        for (const w of c.worms || [])
          subj.btByWorm[w] ||= { t: t.id, col: c.id };
        for (const [kind, m] of Object.entries(c.imgs || {}))
          subj.figById[`bt:${t.id}:${c.id}:${kind}`] = {
            type: "slide",
            src: m.src,
            w: m.w,
            h: m.h,
            deck: "究極青眼白蟲大表",
            page: t.page,
            title: `${c.zh} · ${kind === "egg" ? "蟲卵" : "蟲體"}`,
          };
      }
    return (subj.bigtable = bt);
  }
  const BT_IMG = [
    ["body", "蟲體圖"],
    ["egg", "蟲卵圖"],
  ];
  const btLine = (s) => {
    const cls = s.startsWith("✍️") ? "hand" : s.startsWith("⚠️") ? "warn" : "";
    const html = wmd(s).replace(
      /（✍️([^）]*)）/g,
      '<span class="hand-in">（✍️$1）</span>',
    );
    return `<li${cls ? ` class="${cls}"` : ""}>${html}</li>`;
  };
  // 配合題用的答案：第一行（略過 ⚠️）去掉手寫註、括號補充與 Markdown
  // full：整格（例：蟲卵描述只看第一行會太像）
  const btAnswer = (lines, full) => {
    const ok = (lines || []).filter((x) => !x.startsWith("⚠️"));
    if (!ok.length || /^同|^—/.test(ok[0])) return "";
    return (full ? ok : ok.slice(0, 1))
      .map((s) =>
        s
          .replace(/^✍️\s*/, "")
          .replace(/（[^）]*(✍️|原表|共用)[^）]*）/g, "")
          .replace(/\*\*(.+?)\*\*/g, "$1")
          .replace(/\*(.+?)\*/g, "$1")
          .trim(),
      )
      .join("；");
  };

  async function pageBigTable(subj, q) {
    const sid = subj.meta.id;
    const m = subj.meta;
    const bt = await loadBigTable(subj);
    if (!bt?.tables?.length)
      return render(emptyState("沒有比較大表", "這個科目還沒有整理比較大表。"));
    const t = bt.tables.find((x) => x.id === q.t) || bt.tables[0];
    const groups = [...new Set(t.cols.map((c) => c.group).filter(Boolean))];
    const g = groups.includes(q.g) ? q.g : "";
    const cols = g ? t.cols.filter((c) => c.group === g) : t.cols;
    const href = (o) => `#/s/${sid}/sheet/table?${qs({ t: t.id, g, ...o })}`;
    if (q.mode === "match") return runBtMatch(subj, bt, t, cols, q, href);

    const unsureKey = `sh:${sid}:bt-unsure`;
    const unsure = new Set(store.get(unsureKey, []));
    const ukey = (c, r) => `${t.id}:${c}:${r}`;
    const nUnsure = [...unsure].filter((k) => k.startsWith(`${t.id}:`)).length;
    const hide = new Set((q.hide || "").split(",").filter(Boolean));
    const onlyUnsure = q.hide === "unsure";
    const chip = (o, label, n, on) =>
      `<a class="chip" href="${href(o)}"${on ? ' aria-current="true"' : ""}>${esc(label)}${n != null ? `<span class="n">${n}</span>` : ""}</a>`;
    const hasImg = BT_IMG.filter(([k]) => cols.some((c) => c.imgs?.[k]));
    const cell = (c, r) => {
      const lines = c.cells[r.k] || [];
      const masked = onlyUnsure ? unsure.has(ukey(c.id, r.k)) : hide.has(r.k);
      return `<td data-c="${esc(c.id)}" data-r="${esc(r.k)}"${masked ? ' class="masked"' : ""}${q.col === c.id ? ' data-hl=""' : ""}>${
        lines.length
          ? `<ul>${lines.map(btLine).join("")}</ul>`
          : '<span class="muted">—</span>'
      }${masked && lines.length ? `<button class="bt-unsure${unsure.has(ukey(c.id, r.k)) ? " on" : ""}" type="button">${unsure.has(ukey(c.id, r.k)) ? "還不熟" : "標成還不熟"}</button>` : ""}</td>`;
    };
    render(
      `<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><span>比較大表</span></nav>
        <header class="section-head" style="padding-top:14px;align-items:end">
          <div><div class="eyebrow">Comparison table · ${esc(bt.credit || "")}</div>
          <h1 class="display h-l" style="margin-top:12px">${esc(bt.title || "比較大表")}</h1>
          <p class="lede" style="margin-bottom:0">${esc(bt.lede || "把同一個屬性橫著比完所有蟲，最適合考前快速過一遍。點左邊的列名可以把整列遮住，再一格一格點開回想；想不起來的格子標成「還不熟」，之後只複習這些格子。「配合題練習」會從大表隨機出 5 組，練期中考的配合題。")}</p></div>
          <div class="toolbar noprint">${sheetTabs(sid, m, "table")}</div>
        </header>
        <div class="worm-bar noprint">
          <div class="chips">${bt.tables.map((x) => `<a class="chip" href="#/s/${sid}/sheet/table?${qs({ t: x.id })}"${x.id === t.id ? ' aria-current="true"' : ""}>${esc(x.title)}<span class="n">${x.cols.length}</span></a>`).join("")}</div>
          <div class="toolbar">
            ${t.rows.some((r) => r.match) ? `<a class="btn accent" href="${href({ mode: "match" })}">${ic("target")}配合題練習</a>` : ""}
            <button class="btn" type="button" id="bt-rand">${ic("shuffle")}隨機遮一列</button>
            <button class="btn" type="button" id="bt-open">${ic("eye")}全部翻開</button>
          </div>
        </div>
        ${groups.length ? `<div class="chips noprint" style="margin-top:12px">${chip({ g: "" }, "全部", t.cols.length, !g)}${groups.map((x) => chip({ g: x }, x, t.cols.filter((c) => c.group === x).length, g === x)).join("")}${nUnsure ? chip({ hide: "unsure" }, "只遮還不熟", nUnsure, onlyUnsure) : ""}</div>` : ""}
        <p class="bt-legend">${wmd(bt.legend || "")}</p>
        <div class="bt-scroll" data-sid="${esc(sid)}">
          <table class="bt">
            <thead><tr><th class="corner" scope="col">${esc(t.title)}<small>${esc(t.en || "")}</small></th>${cols
              .map((c) => {
                const w = (c.worms || [])[0];
                return `<th scope="col" id="bt-${esc(c.id)}"${q.col === c.id ? " data-hl" : ""}><b>${esc(c.zh)}</b><i class="sci">${esc(c.sci)}</i>${c.group && !g ? `<span class="grp">${esc(c.group)}</span>` : ""}${w ? `<a class="noprint" href="#/s/${sid}/sheet/worms?${qs({ play: "name", ids: c.worms.join(",") })}">翻蟲卡 →</a>` : ""}${subj.chMap[c.ch] ? `<a class="noprint" href="#/s/${sid}/c/${c.ch}/summary">Ch.${pad2(subj.chMap[c.ch].idx)} 重點 →</a>` : ""}</th>`;
              })
              .join("")}</tr></thead>
            <tbody>${t.rows
              .map(
                (r) =>
                  `<tr data-row="${esc(r.k)}"><th scope="row"><button type="button" class="bt-row" aria-pressed="${hide.has(r.k) && !onlyUnsure}" title="遮住／翻開這一列">${esc(r.t)}</button></th>${cols.map((c) => cell(c, r)).join("")}</tr>`,
              )
              .join("")}${hasImg
              .map(
                ([k, label]) =>
                  `<tr class="bt-imgs"><th scope="row"><span class="bt-row">${label}</span></th>${cols
                    .map((c) =>
                      c.imgs?.[k]
                        ? `<td><button type="button" class="bt-img" data-zoom="bt:${esc(t.id)}:${esc(c.id)}:${k}" aria-label="放大${esc(c.zh)}${label}"><img src="${esc(subj.path)}/${esc(c.imgs[k].src)}" width="${c.imgs[k].w}" height="${c.imgs[k].h}" loading="lazy" decoding="async" alt="${esc(c.zh)}${label}（究極青眼白蟲大表 p.${t.page}）"></button></td>`
                        : '<td><span class="muted">—</span></td>',
                    )
                    .join("")}</tr>`,
              )
              .join("")}</tbody>
          </table>
        </div>
        ${(t.notes || []).length ? `<section class="card bt-notes"><h2>表下整理</h2><ul>${t.notes.map(btLine).join("")}</ul></section>` : ""}
      </div>`,
      () => {
        const tbl = $(".bt");
        const setRow = (k, on) => {
          $$(`tr[data-row="${k}"] td`, tbl).forEach((td) => {
            td.classList.toggle("masked", on);
            td.classList.remove("shown");
            if (on && !$(".bt-unsure", td) && td.querySelector("ul")) {
              const key = ukey(td.dataset.c, k);
              td.insertAdjacentHTML(
                "beforeend",
                `<button class="bt-unsure${unsure.has(key) ? " on" : ""}" type="button">${unsure.has(key) ? "還不熟" : "標成還不熟"}</button>`,
              );
            }
          });
          const b = $(`tr[data-row="${k}"] .bt-row`, tbl);
          if (b) b.setAttribute("aria-pressed", on);
        };
        tbl.addEventListener("click", (e) => {
          const rb = e.target.closest("button.bt-row");
          if (rb) {
            const k = rb.closest("tr").dataset.row;
            return setRow(k, rb.getAttribute("aria-pressed") !== "true");
          }
          const ub = e.target.closest(".bt-unsure");
          if (ub) {
            const td = ub.closest("td");
            const key = ukey(td.dataset.c, td.dataset.r);
            unsure.has(key) ? unsure.delete(key) : unsure.add(key);
            store.set(unsureKey, [...unsure]);
            ub.classList.toggle("on", unsure.has(key));
            ub.textContent = unsure.has(key) ? "還不熟" : "標成還不熟";
            return;
          }
          const td = e.target.closest("td.masked");
          if (td) td.classList.toggle("shown");
        });
        $("#bt-rand").addEventListener("click", () => {
          t.rows.forEach((r) => setRow(r.k, false));
          const pick = shuffle(t.rows.filter((r) => r.k !== "cycle"))[0];
          setRow(pick.k, true);
          $(`tr[data-row="${pick.k}"]`, tbl).scrollIntoView({
            block: "center",
            behavior: "smooth",
          });
          toast(`遮住「${pick.t}」：點格子翻開`);
        });
        $("#bt-open").addEventListener("click", () =>
          $$("td.masked", tbl).forEach((td) => td.classList.add("shown")),
        );
        if (q.col) {
          const th = $(`#bt-${CSS.escape(q.col)}`);
          const sc = $(".bt-scroll");
          if (th && sc) {
            sc.scrollLeft +=
              th.getBoundingClientRect().left -
              sc.getBoundingClientRect().left -
              $(".bt .corner").offsetWidth -
              8;
            scrollTo({ top: sc.getBoundingClientRect().top + scrollY - 80 });
          }
        }
      },
    );
  }

  // 配合題：選一個屬性，隨機挑 5 隻答案互不相同的蟲，左邊學名、右邊 A–E
  function runBtMatch(subj, bt, t, cols, q, href) {
    const sid = subj.meta.id;
    const rows = t.rows.filter((r) => r.match);
    // 欄位的 m[row] 可覆寫答案（null＝這格有歧義，不出題）
    const answerOf = (c, r) =>
      c.m && r.k in c.m ? c.m[r.k] || "" : btAnswer(c.cells[r.k], r.full);
    // 去掉括號補充、標點後互相包含（例：「淡水魚」和「淡水魚、蛙」）就不放進同一組，避免一題兩解
    const norm = (a) =>
      a
        .replace(/（[^）]*）|\([^)]*\)/g, "")
        .replace(/[\s、，,：:；;＋+/／.]/g, "")
        .toLowerCase();
    const usable = (r) => {
      const seen = [];
      return shuffle(cols).filter((c) => {
        const a = norm(answerOf(c, r));
        if (!a || seen.some((b) => a.includes(b) || b.includes(a)))
          return false;
        seen.push(a);
        return true;
      });
    };
    const ok = rows.filter((r) => usable(r).length >= 4);
    const row = ok.find((r) => r.k === q.row) || shuffle(ok)[0];
    const back = href({});
    if (!row)
      return render(
        emptyState(
          "這個範圍湊不出配合題",
          `選的${bt.unit || "蟲"}太少，換成「全部」再試一次。`,
          `<a class="btn primary" href="${back}">回大表</a>`,
        ),
      );
    const items = usable(row).slice(0, 5);
    const L = "ABCDE";
    const opts = shuffle(items);
    const ans = items.map((c) => L[opts.indexOf(c)]);
    const rchip = (r) =>
      `<a class="chip" href="${href({ mode: "match", row: r.k, n: Date.now() % 1e5 })}"${r.k === row.k ? ' aria-current="true"' : ""}>${esc(r.match)}</a>`;
    render(
      `<div class="wrap">
        <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(subj.meta.title)}</a><span class="sep">/</span><a href="${back}">比較大表</a><span class="sep">/</span><span>配合題練習</span></nav>
        <header style="padding-top:14px">
          <div class="eyebrow">Matching · ${esc(t.title)}${q.g ? ` · ${esc(q.g)}` : ""}</div>
          <h1 class="display h-l" style="margin-top:12px">配合題：${esc(row.match)}</h1>
          <p class="lede">${esc(bt.matchLede || "期中考的配合題用英文學名出題。每隻蟲選一個代號，選完按「對答案」")}；答案取自大表「${esc(row.t)}」那一列。</p>
        </header>
        <div class="chips noprint" style="margin-top:4px">${ok.map(rchip).join("")}</div>
        <div class="card bt-match" style="margin-top:18px">
          <ol class="bt-opts">${opts.map((c, i) => `<li><b class="mono">${L[i]}</b><span>${esc(answerOf(c, row))}</span></li>`).join("")}</ol>
          <ol class="bt-qs">${items
            .map(
              (c, i) =>
                `<li data-i="${i}"><i class="sci">${esc(c.sci)}</i><select aria-label="${esc(c.sci)} 的答案"><option value="">—</option>${opts.map((_, j) => `<option>${L[j]}</option>`).join("")}</select><span class="bt-res" aria-live="polite"></span></li>`,
            )
            .join("")}</ol>
          <div class="toolbar" style="margin-top:16px">
            <button class="btn primary" type="button" id="bt-check">${ic("check")}對答案</button>
            <a class="btn" href="${href({ mode: "match", row: row.k, n: Date.now() % 1e5 })}">${ic("shuffle")}換一組</a>
            <a class="btn ghost" href="${back}">回大表</a>
          </div>
        </div>
      </div>`,
      () => {
        $("#bt-check").addEventListener("click", () => {
          let right = 0;
          $$(".bt-qs li").forEach((li) => {
            const i = +li.dataset.i;
            const v = $("select", li).value;
            const good = v === ans[i];
            right += good;
            li.classList.toggle("good", good);
            li.classList.toggle("bad", !good);
            $(".bt-res", li).innerHTML = good
              ? `${ic("check")}${esc(items[i].zh)}`
              : `${ic("x")}答案 ${ans[i]}：${esc(items[i].zh)}`;
          });
          toast(`答對 ${right} / ${items.length}`);
        });
      },
    );
  }

  // ------------------------------------------------------------ analysis
  async function pageAnalysis(sid) {
    const subj = await loadSubject(sid);
    setChrome(sid, "analysis");
    const m = subj.meta;
    const exam = subj.questions.filter(isExam);
    const srcs = [...new Set(exam.map((q) => q.source))];
    const colors = Object.fromEntries(srcs.map((x) => [x, srcColor(subj, x)]));
    const series = srcs.map((s) => ({
      name: s,
      color: colors[s] || "var(--ink-3)",
    }));
    const chRows = m.chapters
      .map((c) => ({
        label: `${pad2(subj.chMap[c.id].idx)} ${c.title}`,
        href: `#/s/${sid}/c/${c.id}/exam`,
        segs: srcs.map((s) => ({
          name: s,
          color: colors[s],
          v: exam.filter((q) => q.chapter === c.id && q.source === s).length,
        })),
      }))
      .filter((r) => r.segs.some((s) => s.v))
      .sort(
        (a, b) =>
          b.segs.reduce((x, s) => x + s.v, 0) -
          a.segs.reduce((x, s) => x + s.v, 0),
      );
    const topics = [
      ...countBy(exam, (q) => (q.topics || []).filter((t) => t !== "其他")),
    ]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15);
    const patterns = [...countBy(exam, (q) => q.pattern || "其他")].sort(
      (a, b) => b[1] - a[1],
    );
    const taught = new Set(m.chapters.filter((c) => c.slides).map((c) => c.id));
    const taughtN = exam.filter((q) => taught.has(q.chapter)).length;
    const neg = exam.filter((q) => q.pattern === "選錯誤（否定）題").length;
    const en = exam.filter((q) => /^[A-Za-z]/.test(q.stem)).length;
    render(
      `<div class="wrap">
      <nav class="crumbs" aria-label="路徑"><a href="#/s/${sid}">${esc(m.title)}</a><span class="sep">/</span><span>考題分析</span></nav>
      <header style="padding-top:14px">
        <div class="eyebrow">Analysis · ${srcs.join(" + ")}</div>
        <h1 class="display h-l" style="margin-top:12px">去年考了什麼，<br>怎麼考。</h1>
        <p class="lede">統計 ${exam.length} 題考古題。考點標籤依題目關鍵字自動歸類後人工校正；點任一列可以直接進入該章考點分析或開始練習。</p>
      </header>
      <div class="tiles" style="margin-top:32px">
        <div class="tile"><div class="v">${exam.length}</div><div class="l">考古總題數</div></div>
        <div class="tile"><div class="v">${pct(taughtN, exam.length)}<small>%</small></div><div class="l">落在已上課章節（${taughtN} 題）</div></div>
        <div class="tile"><div class="v">${pct(neg, exam.length)}<small>%</small></div><div class="l">「何者錯誤」否定題</div></div>
        <div class="tile"><div class="v">${pct(en, exam.length)}<small>%</small></div><div class="l">英文題幹</div></div>
      </div>
      <div class="card panel" style="margin-top:14px"><h3>各章考古題數</h3><p class="sub">題數越多，代表這章在期中考的份量越重</p>${barChart(chRows, { series, tableCaption: "各章題數" })}</div>
      <div class="grid2" style="margin-top:14px">
        <div class="card panel"><h3>最常考的 15 個考點</h3><p class="sub">點一列就練這個考點</p>${barChart(
          topics.map(([t, n]) => ({
            label: t,
            href: `#/s/${sid}/practice?${qs({ topic: t, start: 1, n: 0, mode: "random" })}`,
            segs: [{ name: "題數", color: "var(--series-1)", v: n }],
          })),
          { tableCaption: "考點" },
        )}</div>
        <div class="card panel"><h3>題型分布</h3><p class="sub">熟悉題型，比較不會被選項繞進去</p>${barChart(
          patterns.map(([p, n]) => ({
            label: p,
            segs: [{ name: "題數", color: "var(--ink-2)", v: n }],
          })),
          { tableCaption: "題型" },
        )}
          ${
            (m.insights || []).length
              ? `<h3 style="margin-top:28px">出題模式觀察</h3><ol class="insights">${m.insights.map(([b, t]) => `<li><span><b>${esc(b)}</b>${esc(t)}</span></li>`).join("")}</ol>`
              : ""
          }</div>
      </div>
    </div>`,
      () => bindTips($app),
    );
  }

  // ------------------------------------------------------------ 學習軌跡 / 登入
  // 答對率長條：rows = [{ label, n, c, href? }]，樣本少於 min 的列淡化
  function pctChart(rows, { caption = "", min = 5 } = {}) {
    const body = rows
      .map((r) => {
        const p = pct(r.c, r.n);
        const v = r.n ? `${p}%` : "—";
        const tip = `<b>${esc(r.label)}</b><div class="row">答對率 ${v}</div><div class="row" style="opacity:.7">${r.n} 次作答${r.n && r.n < min ? "（樣本少，僅供參考）" : ""}</div>`;
        const tag = r.href ? "a" : "div";
        return `<${tag} class="chart-row${r.n < min ? " few" : ""}" ${r.href ? `href="${r.href}"` : ""} tabindex="0" data-tip="${esc(tip)}" style="color:inherit;text-decoration:none"><span class="lab">${esc(r.label)}</span><span style="display:block"><span class="track" style="width:${p}%">${p ? `<i style="flex:1;background:var(--series-1)"></i>` : ""}</span></span><span class="val">${v}</span></${tag}>`;
      })
      .join("");
    const table = `<details class="data-table"><summary>以表格檢視${caption ? `（${esc(caption)}）` : ""}</summary><table><thead><tr><th>項目</th><th>作答次數</th><th>答對</th><th>答對率</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="n">${r.n}</td><td class="n">${r.c}</td><td class="n">${r.n ? `${pct(r.c, r.n)}%` : "—"}</td></tr>`).join("")}</tbody></table></details>`;
    return `<div class="chart">${body}</div>${table}`;
  }

  const DAY = 864e5;
  const dayKey = (t) => {
    const d = new Date(t);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  };
  const fmtWhen = (t) => {
    const d = new Date(t);
    return `${d.getMonth() + 1}/${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  };

  function acctPanel() {
    const pend = store.get(PENDING, []).length;
    if (!Cloud.on)
      return `<div class="card panel acct"><div class="acct-ico">${ic("cloud")}</div><div><h3>雲端同步尚未設定</h3><p class="sub" style="margin:0">目前紀錄只存在這台裝置。在 <span class="mono">config.js</span> 填入 Supabase 設定後，這裡會出現登入按鈕，作答紀錄就能跨裝置保存。</p></div></div>`;
    const u = Cloud.user;
    if (!u) {
      const prov = CFG.authProviders || ["google", "email"];
      const LBL = { google: "Google", github: "GitHub", apple: "Apple" };
      const oauth = prov
        .filter((p) => p !== "email")
        .map((p) =>
          p === "google" && CFG.googleClientId
            ? `<div id="gsiBtn" class="gsi-btn"><span class="btn primary" aria-hidden="true">${ic("user")}用 Google 登入</span><div class="gsi-hit"></div></div>`
            : `<button class="btn primary" type="button" data-login="${esc(p)}">${ic("user")}用 ${esc(LBL[p] || p)} 登入</button>`,
        )
        .join("");
      const email = prov.includes("email")
        ? `<form class="acct-email" id="emailLogin"><label class="sr-only" for="loginEmail">Email</label><input id="loginEmail" type="email" required autocomplete="email" placeholder="Email"><label class="sr-only" for="loginPw">密碼</label><input id="loginPw" type="password" required minlength="6" autocomplete="current-password" placeholder="密碼（至少 6 個字元）"><div class="acct-email-btns"><button class="btn" type="submit" value="in">${ic("user")}登入</button><button class="btn ghost" type="submit" value="up">註冊新帳號</button></div></form>
          <p class="small acct-alt"><button class="linkish" type="button" id="magicBtn">忘記密碼？改用 Email 登入連結</button></p>`
        : "";
      return `<div class="card panel acct"><div class="acct-ico">${ic("cloud")}</div><div style="min-width:0;flex:1"><h3>登入，保存你的學習軌跡</h3><p class="sub">登入後，每一題的作答紀錄會存到你的帳號，換手機或電腦也看得到。${pend ? `這台裝置有 <b>${pend}</b> 筆紀錄還沒上傳，登入後會自動存到你的帳號。` : ""}</p>
        <div class="acct-actions">${oauth}</div>${email}
        ${Cloud.status === "error" ? `<p class="small" style="color:var(--bad);margin:12px 0 0">${ic("alert")} ${esc(Cloud.error)}</p>` : ""}</div></div>`;
    }
    const av = userAvatar(u);
    const st =
      Cloud.status === "syncing"
        ? "同步中…"
        : Cloud.status === "error"
          ? `<span style="color:var(--bad)">${ic("alert")} 同步失敗：${esc(Cloud.error)}</span>`
          : Cloud.lastSync
            ? `${ic("check")} 已同步 · ${fmtWhen(Cloud.lastSync)}${pend ? ` · ${pend} 筆待上傳` : ""}`
            : "尚未同步";
    return `<div class="card panel acct"><button class="acct-ico acct-av" type="button" id="avatarBtn" title="更換頭像" aria-label="更換頭像">${av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ic("user")}<span class="acct-av-badge">${ic("pen")}</span></button><input type="file" id="avatarFile" accept="image/*" hidden><div style="min-width:0;flex:1">
      <h3>${esc(userName(u))}</h3><p class="sub" style="margin:0">${u.email && u.email !== userName(u) ? `${esc(u.email)} · ` : ""}<span class="acct-status">${st}</span></p></div>
      <div class="acct-actions"><button class="btn sm" type="button" id="syncBtn"${Cloud.busy ? " disabled" : ""}>${ic("rotate")}立即同步</button><button class="btn sm ghost" type="button" id="nameBtn" aria-expanded="false" aria-controls="nameForm">${ic("user")}更改名稱</button><button class="btn sm ghost" type="button" id="pwBtn" aria-expanded="false" aria-controls="pwForm">${ic("pen")}設定密碼</button>${u.user_metadata?.custom_avatar ? `<button class="btn sm ghost" type="button" id="avatarReset">${ic("rotate")}恢復預設頭像</button>` : ""}<button class="btn sm ghost" type="button" id="logoutBtn">${ic("logout")}登出</button></div>
      <form class="acct-email" id="nameForm" hidden><label class="sr-only" for="newName">顯示名稱</label><input id="newName" type="text" maxlength="40" autocomplete="nickname" value="${esc(userName(u))}" placeholder="顯示名稱（留空恢復預設）"><button class="btn" type="submit">${ic("check")}儲存名稱</button></form>
      <form class="acct-email" id="pwForm" hidden><label class="sr-only" for="newPw">新密碼</label><input type="email" autocomplete="username" value="${esc(u.email || "")}" hidden><input id="newPw" type="password" required minlength="6" autocomplete="new-password" placeholder="新密碼（至少 6 個字元）"><button class="btn" type="submit">${ic("check")}儲存密碼</button></form></div>`;
  }

  function heatmap(days, weeks = 26) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const at = (i) =>
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const start = at(today.getDay() + 7 * (weeks - 1)); // 第一欄的星期日
    const rows = [...days.entries()]
      .filter(([k]) => k >= dayKey(start))
      .sort((a, b) => (a[0] < b[0] ? 1 : -1));
    // 依使用者自己的每日題數分佈（四分位數）分級，而不是固定題數
    const ns = rows
      .map(([, x]) => x.n)
      .filter(Boolean)
      .sort((a, b) => a - b);
    const q = (p) =>
      ns[Math.min(ns.length - 1, Math.floor(p * ns.length))] || 0;
    const c1 = Math.max(q(0.25), 1),
      c2 = Math.max(q(0.5), c1 + 1),
      c3 = Math.max(q(0.75), c2 + 1);
    const lv = (n) => (!n ? 0 : n <= c1 ? 1 : n <= c2 ? 2 : n <= c3 ? 3 : 4);
    let cols = "",
      months = "",
      lastM = -1;
    for (let w = 0; w < weeks; w++) {
      let cells = "";
      const first = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + w * 7,
      );
      const m = first.getMonth();
      months += `<span>${m !== lastM ? `${m + 1}月` : ""}</span>`;
      lastM = m;
      for (let d = 0; d < 7; d++) {
        const day = new Date(
          first.getFullYear(),
          first.getMonth(),
          first.getDate() + d,
        );
        if (day > today) {
          cells += `<i class="off"></i>`;
          continue;
        }
        const k = dayKey(day);
        const x = days.get(k) || { n: 0, c: 0 };
        const tip = `<b>${day.getMonth() + 1}/${day.getDate()}（${"日一二三四五六"[day.getDay()]}）</b><div class="row">${x.n ? `${x.n} 題 · 答對 ${pct(x.c, x.n)}%` : "沒有練習"}</div>`;
        cells += `<i class="l${lv(x.n)}" tabindex="0" data-tip="${esc(tip)}" aria-label="${k}：${x.n} 題"></i>`;
      }
      cols += `<span class="heat-col">${cells}</span>`;
    }
    return `<div class="heat-scroll"><div class="heat">
      <div class="heat-months" aria-hidden="true"><span></span>${months}</div>
      <div class="heat-body"><span class="heat-days" aria-hidden="true"><span></span><span>一</span><span></span><span>三</span><span></span><span>五</span><span></span></span>${cols}</div>
    </div></div>
    <div class="heat-legend" aria-hidden="true">少<i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>多<span class="muted"></span></div>
    <details class="data-table"><summary>以表格檢視（每日練習）</summary><table><thead><tr><th>日期</th><th>題數</th><th>答對率</th></tr></thead><tbody>${rows.map(([k, x]) => `<tr><td>${k}</td><td class="n">${x.n}</td><td class="n">${pct(x.c, x.n)}%</td></tr>`).join("") || `<tr><td colspan="3" class="muted">還沒有紀錄</td></tr>`}</tbody></table></details>`;
  }

  function downloadLogCSV(log) {
    const cell = (v) => {
      const t = v == null ? "" : String(v);
      return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
    };
    const csv =
      "﻿id,subject,qid,ok,answered_at,ms,mode\n" +
      log
        .map((e) =>
          [e[0], e[1], e[2], e[3], new Date(e[4]).toISOString(), e[5], e[6]]
            .map(cell)
            .join(","),
        )
        .join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `study-hub-log-${dayKey(Date.now())}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function pageMe() {
    const subs = await loadLight();
    setChrome(null, "me");
    const byId = Object.fromEntries(subs.map((s) => [s.meta.id, s]));
    const log = getLog();
    // 「最近作答」要顯示題目文字：只有這幾科載入完整題庫
    await Promise.all(
      [...new Set(log.slice(-12).map((e) => e[1]))].map(async (id) => {
        if (byId[id]?.light)
          byId[id] = await loadSubject(id).catch(() => byId[id]);
      }),
    );
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const at = (i) =>
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);

    const days = new Map();
    for (const e of log) {
      const k = dayKey(e[4]);
      const d = days.get(k) || { n: 0, c: 0 };
      d.n++;
      d.c += e[3];
      days.set(k, d);
    }
    let streak = 0;
    for (let i = days.has(dayKey(today)) ? 0 : 1; days.has(dayKey(at(i))); i++)
      streak++;
    const wk = log.filter((e) => e[4] >= +at(6));
    const wkC = wk.reduce((a, e) => a + e[3], 0);

    // 每週答對 / 答錯
    const W = 12;
    const sun = at(today.getDay());
    const weekRows = [];
    for (let w = W - 1; w >= 0; w--) {
      const a = new Date(
        sun.getFullYear(),
        sun.getMonth(),
        sun.getDate() - 7 * w,
      );
      const b = +a + 7 * DAY;
      const es = log.filter((e) => e[4] >= +a && e[4] < b);
      const c = es.reduce((x, e) => x + e[3], 0);
      weekRows.push({
        label: w ? `${a.getMonth() + 1}/${a.getDate()} 那週` : "本週",
        segs: [
          { name: "答對", color: "var(--series-1)", v: c },
          { name: "答錯", color: "var(--series-2)", v: es.length - c },
        ],
      });
    }

    // 記憶曲線（距上次做同一題多久 → 答對率）與學習曲線（第幾次做 → 答對率）
    // sid 為空＝全部科目
    const curves = (sid) => {
      const byQ = new Map();
      for (const e of log) {
        if (sid && e[1] !== sid) continue;
        const k = `${e[1]}|${e[2]}`;
        if (!byQ.has(k)) byQ.set(k, []);
        byQ.get(k).push(e);
      }
      const GAPS = [
        ["不到 1 天", 1],
        ["1–3 天", 3],
        ["3–7 天", 7],
        ["7–14 天", 14],
        ["14–30 天", 30],
        ["30 天以上", Infinity],
      ];
      const gap = GAPS.map(([label]) => ({ label, n: 0, c: 0 }));
      const NTH = ["第 1 次", "第 2 次", "第 3 次", "第 4 次", "第 5 次以上"];
      const nth = NTH.map((label) => ({ label, n: 0, c: 0 }));
      let reviewed = 0;
      for (const arr of byQ.values()) {
        arr.sort((a, b) => a[4] - b[4]);
        if (arr.length > 1) reviewed++;
        arr.forEach((e, i) => {
          const r = nth[Math.min(i, NTH.length - 1)];
          r.n++;
          r.c += e[3];
          if (!i) return;
          const g = (e[4] - arr[i - 1][4]) / DAY;
          const b = gap[GAPS.findIndex(([, lim]) => g < lim)];
          b.n++;
          b.c += e[3];
        });
      }
      return { gap, nth, reviewed };
    };
    const curveCards = (sid) => {
      const { gap, nth, reviewed } = curves(sid);
      return `<div class="card panel"><h3>記憶曲線</h3><p class="sub">同一題隔多久再做，答對率是多少。越往下掉得少，代表記得越牢。已重複練習 ${reviewed} 題；淡色列樣本少於 5 次。</p>${pctChart(gap, { caption: "記憶曲線" })}</div>
        <div class="card panel"><h3>學習曲線</h3><p class="sub">同一題做到第幾次時的答對率。越往下越高，代表重複練習有效。</p>${pctChart(nth, { caption: "學習曲線" })}</div>`;
    };
    const curveSubs = subs.filter((s) => log.some((e) => e[1] === s.meta.id));
    const curveChip = (sid, label) =>
      `<button type="button" class="chip" data-csid="${esc(sid)}"${sid ? "" : ' aria-current="true"'}>${esc(label)}<span class="n">${log.filter((e) => !sid || e[1] === sid).length}</span></button>`;
    const curveFilter =
      curveSubs.length > 1
        ? `<div class="chips" id="curveFilter" role="group" aria-label="記憶曲線與學習曲線的科目" style="margin-top:14px">${curveChip("", "全部科目")}${curveSubs.map((s) => curveChip(s.meta.id, s.meta.short || s.meta.title)).join("")}</div>`
        : "";

    const subjRows = subs
      .map((s) => {
        const es = log.filter((e) => e[1] === s.meta.id);
        return {
          label: s.meta.short || s.meta.title,
          href: `#/s/${s.meta.id}`,
          n: es.length,
          c: es.reduce((a, e) => a + e[3], 0),
        };
      })
      .filter((r) => r.n);

    // 跑台／混合蟲卵圖片練習的紀錄：qid＝lab:<照片 id>／ova:<照片 id>
    const labRe = /^(lab|ova):(.+)$/;
    const recentLog = log.slice(-12).reverse();
    const labs = {};
    for (const e of recentLog)
      if (labRe.test(e[2]) && byId[e[1]]?.meta.labId && !labs[e[1]])
        labs[e[1]] = await loadLab(byId[e[1]]).catch(() => null);
    for (const e of recentLog)
      if (/^ova:peer-/.test(e[2]) && labs[e[1]])
        await loadOvaPeer(byId[e[1]], labs[e[1]]);
    const recent = recentLog
      .map((e) => {
        const s = byId[e[1]];
        const lm = e[2].match(labRe);
        if (lm) {
          const lab = labs[e[1]];
          const it = (
            lm[1] === "ova"
              ? [...(lab?.ova || []), ...(lab?.peer || [])]
              : lab?.station || []
          ).find((x) => x.id === lm[2]);
          const names = it
            ? labTaxa(lab, it)
                .map((t) => lab.taxa[t].sci)
                .join("、")
            : lm[2];
          return `<a class="recent-row" href="#/s/${esc(e[1])}/sheet/${lm[1] === "ova" ? "ova" : "lab"}?${qs({ play: 1, ids: lm[2] })}">
          <span class="res ${e[3] ? "ok" : "no"}">${ic(e[3] ? "check" : "x")}${e[3] ? "答對" : "答錯"}</span>
          <span class="stem">${lm[1] === "ova" ? "混合蟲卵" : "跑台"}圖片練習：${esc(names)}</span>
          <span class="meta">${esc(s?.meta.short || e[1])} · ${fmtWhen(e[4])}</span></a>`;
        }
        const q = s?.qById?.[e[2]];
        const stem = q ? q.stem.replace(/\s+/g, " ").slice(0, 160) : e[2];
        return `<a class="recent-row" href="#/s/${esc(e[1])}/q/${esc(e[2])}">
          <span class="res ${e[3] ? "ok" : "no"}">${ic(e[3] ? "check" : "x")}${e[3] ? "答對" : "答錯"}</span>
          <span class="stem">${esc(stem)}</span>
          <span class="meta">${esc(s?.meta.short || e[1])} · ${fmtWhen(e[4])}</span></a>`;
      })
      .join("");

    const legacy = subs.reduce((a, s) => a + subjectStats(s).done, 0);
    const empty = !log.length;
    render(
      `<div class="wrap">
      <header style="padding-top:14px">
        <div class="eyebrow">Learning log · 學習軌跡</div>
        <h1 class="display h-l" style="margin-top:12px">每一題，<br>都留下痕跡。</h1>
        <p class="lede">每次作答都會記下時間與對錯。累積下來就能看到自己哪天讀最多、隔多久會忘、哪一科最需要複習。</p>
      </header>
      <div id="acct" style="margin-top:28px">${acctPanel()}</div>
      ${
        empty
          ? `<div class="card empty" style="margin-top:14px"><div class="eyebrow">還沒有逐筆紀錄</div><h2 class="display">從下一題開始記錄</h2><p>學習軌跡從這次更新後開始累積${legacy ? `；之前做過的 ${legacy} 題只有「最後一次對錯」，沒有每次的時間，所以不會出現在圖表裡` : ""}。</p><a class="btn primary" href="#/practice">${ic("pen")}去練習</a></div>`
          : `
      <div class="tiles" style="margin-top:14px">
        <div class="tile"><div class="v">${log.length}</div><div class="l">總作答次數</div></div>
        <div class="tile"><div class="v">${days.size}<small>天</small></div><div class="l">有練習的日子</div></div>
        <div class="tile"><div class="v">${streak}<small>天</small></div><div class="l">目前連續練習</div></div>
        <div class="tile"><div class="v">${wk.length ? pct(wkC, wk.length) : "—"}${wk.length ? "<small>%</small>" : ""}</div><div class="l">近 7 天答對率（${wk.length} 題）</div></div>
      </div>
      <div class="card panel" style="margin-top:14px"><h3>練習日曆</h3><p class="sub">最近半年，每一格是一天，顏色越深代表那天比你平常做越多題</p>${heatmap(days)}</div>
      <div class="card panel" style="margin-top:14px"><h3>每週作答</h3><p class="sub">最近 12 週，答對與答錯的題數</p>${barChart(weekRows, { series: weekRows[0].segs.map(({ name, color }) => ({ name, color })), tableCaption: "每週作答" })}</div>
      ${curveFilter}
      <div class="grid2" id="curves" style="margin-top:14px">${curveCards("")}</div>
      <div class="grid2" style="margin-top:14px">
        <div class="card panel"><h3>各科答對率</h3><p class="sub">所有作答次數合計，點一列進入該科</p>${pctChart(subjRows, { caption: "各科" })}</div>
        <div class="card panel"><h3>最近作答</h3><p class="sub">點一題可以再做一次</p><div class="recent">${recent}</div></div>
      </div>`
      }
      <p class="small muted" style="margin-top:28px;display:flex;gap:14px;flex-wrap:wrap;align-items:center">
        ${log.length ? `<button class="btn sm" type="button" id="csvBtn">${ic("download")}下載作答紀錄（CSV）</button>` : ""}
        <span>這台裝置保留最近 ${LOG_MAX.toLocaleString()} 筆${Cloud.user ? "；完整紀錄在雲端，可在 Supabase 用 SQL 分析" : ""}。</span>
      </p>
    </div>`,
      () => {
        bindTips($app);
        bindAcct();
        const hs = $(".heat-scroll");
        if (hs) hs.scrollLeft = hs.scrollWidth; // 手機上先看到最近幾週
        $("#csvBtn")?.addEventListener("click", () => downloadLogCSV(getLog()));
        $("#curveFilter")?.addEventListener("click", (ev) => {
          const b = ev.target.closest("[data-csid]");
          if (!b) return;
          $$("#curveFilter [data-csid]").forEach((x) =>
            x === b
              ? x.setAttribute("aria-current", "true")
              : x.removeAttribute("aria-current"),
          );
          const box = $("#curves");
          box.innerHTML = curveCards(b.dataset.csid);
          bindTips(box);
        });
      },
    );
  }
  function bindLogin(b) {
    b.addEventListener("click", async () => {
      b.disabled = true;
      try {
        await Cloud.signIn(b.dataset.login);
      } catch (e) {
        b.disabled = false;
        toast(`登入失敗：${e.message || e}`);
      }
    });
  }
  function bindAcct() {
    const gb = $("#gsiBtn");
    if (gb)
      Cloud.renderGoogle(gb).catch((e) => {
        console.error(e);
        // Google 按鈕載入失敗（例如被擋）時退回 Supabase 轉址登入
        gb.innerHTML = `<button class="btn primary" type="button" data-login="google">${ic("user")}用 Google 登入</button>`;
        bindLogin($("button", gb));
      });
    $$("[data-login]").forEach(bindLogin);
    $("#emailLogin")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const v = $("#loginEmail", f).value.trim();
      const pw = $("#loginPw", f).value;
      const up = e.submitter?.value === "up";
      const btns = $$("button", f);
      btns.forEach((b) => (b.disabled = true));
      try {
        if (!up) {
          await Cloud.signInPassword(v, pw);
          toast("登入成功");
        } else if (await Cloud.signUp(v, pw)) toast("註冊完成，已登入");
        else
          f.outerHTML = `<p class="small" style="margin:14px 0 0">${ic("mail")} 確認信已寄到 <b>${esc(v)}</b>。點信裡的連結完成註冊，之後就能用 Email 和密碼登入。</p>`;
      } catch (err) {
        btns.forEach((b) => (b.disabled = false));
        toast(`${up ? "註冊" : "登入"}失敗：${err.message || err}`);
      }
    });
    // 沒設過密碼（以前用登入連結）或忘記密碼：寄登入連結，登入後再到「設定密碼」改
    $("#magicBtn")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      const inp = $("#loginEmail");
      const v = inp.value.trim();
      if (!v || !inp.checkValidity()) {
        inp.focus();
        return toast("請先在上方輸入 Email");
      }
      btn.disabled = true;
      try {
        await Cloud.signIn("email", v);
        btn.parentElement.innerHTML = `${ic("mail")} 登入連結已寄到 <b>${esc(v)}</b>。請用<b>這個瀏覽器</b>打開信裡的連結（在其他瀏覽器或 App 內開啟會登入失敗），登入後可以按「設定密碼」。`;
      } catch (err) {
        btn.disabled = false;
        toast(`寄送失敗：${err.message || err}`);
      }
    });
    $("#nameBtn")?.addEventListener("click", (e) => {
      const f = $("#nameForm");
      f.hidden = !f.hidden;
      e.currentTarget.setAttribute("aria-expanded", String(!f.hidden));
      if (!f.hidden) $("#newName", f).select();
    });
    $("#nameForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const btn = $("button", f);
      btn.disabled = true;
      try {
        await Cloud.setName($("#newName", f).value.trim());
        toast("名稱已更新");
      } catch (err) {
        toast(`更改失敗：${err.message || err}`);
        btn.disabled = false;
      }
    });
    $("#pwBtn")?.addEventListener("click", (e) => {
      const f = $("#pwForm");
      f.hidden = !f.hidden;
      e.currentTarget.setAttribute("aria-expanded", String(!f.hidden));
      if (!f.hidden) $("#newPw", f).focus();
    });
    $("#avatarBtn")?.addEventListener("click", () => $("#avatarFile").click());
    $("#avatarFile")?.addEventListener("change", async (e) => {
      const file = e.currentTarget.files[0];
      if (!file) return;
      const btn = $("#avatarBtn");
      btn.classList.add("busy");
      btn.disabled = true;
      try {
        await Cloud.setAvatar(file);
        toast("頭像已更新");
      } catch (err) {
        console.error(err);
        toast(`更換失敗：${err.message || err}`);
        btn.classList.remove("busy");
        btn.disabled = false;
      }
    });
    $("#avatarReset")?.addEventListener("click", async (e) => {
      e.currentTarget.disabled = true;
      try {
        await Cloud.clearAvatar();
        toast("已恢復預設頭像");
      } catch (err) {
        e.currentTarget.disabled = false;
        toast(`操作失敗：${err.message || err}`);
      }
    });
    $("#pwForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const btn = $("button", f);
      btn.disabled = true;
      try {
        await Cloud.setPassword($("#newPw", f).value);
        f.hidden = true;
        f.reset();
        toast("密碼已設定，下次可以用 Email 和密碼登入");
      } catch (err) {
        toast(`設定失敗：${err.message || err}`);
      } finally {
        btn.disabled = false;
      }
    });
    $("#syncBtn")?.addEventListener("click", () => Cloud.sync());
    $("#logoutBtn")?.addEventListener("click", async () => {
      await Cloud.signOut();
      toast("已登出；這台裝置上的紀錄仍會保留");
    });
  }
  // 登入狀態或同步結果改變時：學習軌跡頁重畫；首頁在資料有變時重畫
  addEventListener("sh:cloud", (e) => {
    const { seg } = parseHash();
    if (seg[0] === "me") {
      if (e.detail.changed) {
        const y = scrollY;
        pageMe().then(() => scrollTo({ top: y }));
      } else {
        const box = $("#acct");
        if (box) {
          box.innerHTML = acctPanel();
          bindAcct();
        }
      }
    } else if (!seg.length && e.detail.changed) pageHome();
  });

  // ------------------------------------------------------------ report
  async function pageReport(q) {
    let subj = null;
    if (q.sid) {
      try {
        subj = await loadSubject(q.sid);
      } catch {
        subj = null;
      }
    }
    setChrome(subj ? q.sid : null, "report");
    const qq = subj && q.qid ? subj.qById[q.qid] : null;
    const mail = CFG.contactEmail;
    const line = CFG.lineUrl;
    const formUrl = CFG.feedbackFormUrl;
    render(
      `<div class="wrap">
      <div class="report">
        <div>
          <div class="eyebrow" style="padding-top:28px">Report · Feedback</div>
          <h1 class="display h-l" style="margin-top:12px">回報 / 回饋</h1>
          <p class="lede">答案錯、詳解不清楚、錯字、網站壞掉，或是用起來的感想、想要的功能，都歡迎告訴我。</p>
          ${formUrl ? `<a class="btn accent" style="margin-top:20px" href="${esc(formUrl)}" target="_blank" rel="noopener">${ic("file")}用 Google 表單回報${ic("arrowUR")}</a>` : ""}
          <ul class="channels">
            ${formUrl ? `<li><span class="ico">${ic("file")}</span><span><b>用 Google 表單</b>最簡單：<a href="${esc(formUrl)}" target="_blank" rel="noopener">打開表單</a>直接填寫送出，不需要 LINE 或 Email。</span></li>` : ""}
            ${mail ? `<li><span class="ico">${ic("mail")}</span><span><b>用 Email 寄送</b>會開啟你的郵件程式，內容自動帶入。</span></li>` : ""}
            <li><span class="ico">${ic("chat")}</span><span><b>用 LINE 傳送</b>${line ? "會開啟（我的） LINE；填了說明的話，內容會先複製好，貼上送出就好。" : "填了說明的話，內容會先複製好，貼到 LINE 傳給我。"}</span></li>
          </ul>
        </div>
        <form class="card form" id="rf" style="margin-top:28px">
          ${qq ? `<div class="q-ref"><div class="mono">${esc(qq.source)} · ${esc(qq.id)} · 目前答案 ${esc((qq.answer || []).join("/") || "—")}</div><div style="margin-top:6px">${esc(qq.stem.slice(0, 180))}${qq.stem.length > 180 ? "…" : ""}</div></div>` : ""}
          <div class="opts-grid">
            <label>類型<select class="input" name="type"><option>答案錯誤</option><option>詳解有誤或不清楚</option><option>題目文字錯誤 / 缺漏</option><option>內容整理／上課重點內容錯誤</option><option>網站功能問題</option><option>使用回饋 / 功能建議</option><option>其他</option></select></label>
            <label>位置<input class="input" type="text" name="where" value="${esc(q.where || (qq ? `${qq.source} ${qq.id}` : ""))}" placeholder="例如：先天免疫／內容整理"></label>
          </div>
          <label>說明<textarea class="input" name="desc" placeholder="回報錯誤：寫下你認為正確的內容，可以再附上出處或 slides 頁碼。使用回饋：哪裡好用、哪裡卡卡的、想要什麼功能都可以許願看看！"></textarea></label>
          <div class="toolbar">
            ${mail ? `<button class="btn accent" type="submit" id="mailBtn">${ic("mail")}用 Email 寄送</button>` : ""}
            <button class="btn${mail ? "" : " accent"}" type="button" id="lineBtn">${ic("chat")}用 LINE 傳送</button>
          </div>
        </form>
      </div>
    </div>`,
      () => {
        const form = $("#rf");
        const compose = () => {
          const fd = new FormData(form);
          const type = fd.get("type"),
            where = fd.get("where"),
            desc = fd.get("desc");
          const title = `[${type}] ${qq ? qq.id : where || "一般回報"}`;
          const body = [
            `**類型**：${type}`,
            `**科目**：${subj ? subj.meta.title : "—"}`,
            `**位置**：${where || "—"}`,
            qq
              ? `**題號**：${qq.id}（${qq.source}）\n**題目**：${qq.stem}\n**選項**：\n${(qq.options || []).map((o) => `- (${o.k}) ${o.t}`).join("\n")}\n**網站目前答案**：${(qq.answer || []).join("/") || "—"}`
              : "",
            `\n**說明**：\n${desc}`,
            `\n---\n頁面：${location.href}`,
          ]
            .filter(Boolean)
            .join("\n");
          return { title, body: body.replace(/\*\*/g, "") };
        };
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!form.reportValidity() || !mail) return;
          const { title, body } = compose();
          location.href = `mailto:${mail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
        });
        $("#lineBtn").addEventListener("click", async () => {
          // LINE 無法預先帶入訊息給特定好友：有寫說明就先複製內容，再開啟 LINE
          if (String(new FormData(form).get("desc") || "").trim()) {
            const { title, body } = compose();
            try {
              await navigator.clipboard.writeText(`${title}\n\n${body}`);
              toast(
                line
                  ? "已複製，開啟 LINE 後貼上送出"
                  : "已複製，貼到 LINE 傳給我",
              );
            } catch {
              /* 複製失敗不影響開啟 LINE */
            }
          }
          if (line) window.open(line, "_blank", "noopener");
        });
      },
    );
  }

  // ------------------------------------------------------------ 目前在線人數
  // 分頁在前景時每 10 分鐘呼叫 online_ping()：回報匿名 ID，同時拿回最近 12 分鐘內有回報的人數。
  // 不用 Realtime Presence，免得每個訪客都占一條即時連線。資料表與函式見 supabase/schema.sql 第 9 段。
  const Online = (() => {
    const EVERY = 10 * 60e3;
    let n = 0, // 0＝還不知道或查不到，不顯示
      last = 0,
      timer = 0,
      off = false;
    const text = () => (n ? `目前 ${n} 人在線` : "");
    const html = () =>
      `<span class="online" data-online title="最近約 10 分鐘內開著網站的人數"${n ? "" : " hidden"}>${text()}</span>`;
    const paint = () =>
      $$("[data-online]").forEach((el) => {
        el.textContent = text();
        el.hidden = !n;
      });
    // 隨機匿名 ID：同一個瀏覽器的多個分頁共用，只算一人；和帳號、留言板鑰匙無關
    const id = () => {
      let k = store.get("sh:online:id", "");
      if (!/^[0-9a-f]{32}$/.test(k)) {
        k = [...crypto.getRandomValues(new Uint8Array(16))]
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        store.set("sh:online:id", k);
      }
      return k;
    };
    async function ping() {
      clearTimeout(timer);
      if (off || document.hidden) return;
      const wait = last + EVERY - Date.now();
      if (wait > 0) return void (timer = setTimeout(ping, wait));
      last = Date.now();
      timer = setTimeout(ping, EVERY);
      try {
        await Cloud.ready;
        if (!Cloud.sb) return;
        const { data, error } = await Cloud.sb.rpc("online_ping", {
          p_id: id(),
        });
        // 資料庫還沒建這個函式：這次開站就不再問
        if (error?.code === "PGRST202") off = true;
        n = error ? 0 : Number(data) || 0;
      } catch {
        n = 0;
      }
      paint();
    }
    return {
      html,
      init() {
        if (!Cloud.on) return;
        document.addEventListener("visibilitychange", ping);
        ping();
      },
    };
  })();

  // ------------------------------------------------------------ 留言板（點開時用 Realtime Broadcast 即時連線；沒點開時每 10 分鐘查一次有沒有新留言）
  // 資料表與權限見 supabase/schema.sql 第 6 段。任何人可看，登入後可留言、刪自己的。
  const boardTime = (iso) => {
    const d = new Date(iso),
      diff = (Date.now() - d) / 1000;
    if (diff < 60) return "剛剛";
    if (diff < 3600) return `${Math.floor(diff / 60)} 分鐘前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} 小時前`;
    return d.toLocaleString("zh-TW", {
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };
  // 留言內文：跳脫 HTML，並把 http(s):// 與 www. 開頭的網址變成連結。
  // 只收 ASCII 網址字元，所以後面直接接中文或全形標點也不會被吃進去。
  const BOARD_URL =
    /(?:https?:\/\/|www\.)[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/gi;
  const linkify = (text) => {
    const s = String(text ?? "");
    let out = "",
      last = 0;
    for (const m of s.matchAll(BOARD_URL)) {
      let u = m[0];
      // 前面緊接英數字或 @ 的（例如 email）不算
      if (/[A-Za-z0-9@./_-]/.test(s[m.index - 1] || "")) continue;
      // 句尾標點與沒有成對的右括號不算網址的一部分
      for (;;) {
        const c = u.at(-1);
        if (
          /[.,;:!?'*]/.test(c) ||
          (c === ")" && u.split(")").length > u.split("(").length) ||
          (c === "]" && u.split("]").length > u.split("[").length)
        )
          u = u.slice(0, -1);
        else break;
      }
      const href = /^www\./i.test(u) ? `https://${u}` : u;
      if (!/^https?:\/\/[^/]/i.test(href)) continue;
      try {
        new URL(href);
      } catch {
        continue;
      }
      out += `${esc(s.slice(last, m.index))}<a href="${esc(href)}" target="_blank" rel="noopener noreferrer nofollow">${esc(u)}</a>`;
      last = m.index + u.length;
    }
    return out + esc(s.slice(last));
  };
  // 在 root 裡畫出留言區（發言框＋列表），回傳 cleanup。#/board 頁與右下角浮動面板共用。
  // 即時連線只傳「有變動」的通知（Broadcast，不用 postgres_changes，不會一直輪詢 WAL），收到才去抓資料。
  const BOARD_POLL = 20e3; // 即時連線斷掉時的備援輪詢
  const BOARD_SAFETY = 60e3; // 連線中也每分鐘對一次，補上漏掉的通知
  const BOARD_CHECK = 10 * 60e3; // 沒點開留言板時多久查一次新留言
  let boardOpen = 0; // 目前開著幾個留言區（頁面或浮動面板）
  const BOARD_SEEN = "sh:board:seen";
  const markBoardSeen = (id) => {
    if (id > (store.get(BOARD_SEEN, 0) || 0)) store.set(BOARD_SEEN, id);
    $$("#bdFab").forEach((b) => b.classList.remove("ping"));
  };
  // 訪客鑰匙：沒登入時用來認領、刪除自己的留言；資料庫只存它的 sha256
  const boardKey = () => {
    let k = store.get("sh:board:key", "");
    if (!k) {
      k = [...crypto.getRandomValues(new Uint8Array(16))]
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      store.set("sh:board:key", k);
    }
    return k;
  };
  let boardKeyHashP = null;
  const boardKeyHash = () =>
    (boardKeyHashP ||= crypto.subtle
      .digest("SHA-256", new TextEncoder().encode(boardKey()))
      .then((d) =>
        [...new Uint8Array(d)]
          .map((b) => b.toString(16).padStart(2, "0"))
          .join(""),
      )
      .catch(() => ""));
  const BOARD_REACTS = [
    ["heart", "rxHeart", "愛心"],
    ["cry", "rxCry", "哭哭"],
    ["fire", "rxFire", "加油"],
  ];
  function mountBoard(root, { limit = 100, rows = 3 } = {}) {
    root.innerHTML = `<div class="board-compose"></div>
      <div class="board-status small muted" aria-live="polite">連線中⋯</div>
      <ol class="board-list"></ol>`;
    const box = $(".board-compose", root),
      status = $(".board-status", root),
      list = $(".board-list", root);
    const msgs = new Map();
    // 心情：reacts.get(留言 id) = { kind: Set(reactor) }
    const reacts = new Map();
    const me = () =>
      Cloud.user ? `u:${Cloud.user.id}` : myKey ? `g:${myKey}` : "";
    const addReact = (r, on) => {
      const o = reacts.get(r.message_id) || {};
      (o[r.kind] ||= new Set())[on ? "add" : "delete"](r.reactor);
      reacts.set(r.message_id, o);
    };
    const reactBar = (m) => {
      const o = reacts.get(m.id) || {},
        who = me();
      return `<div class="board-reacts" role="group" aria-label="心情">${BOARD_REACTS.map(
        ([k, e, t]) => {
          const n = o[k]?.size || 0,
            on = !!who && !!o[k]?.has(who);
          return `<button type="button" class="board-react${on ? " on" : ""}${n ? " has" : ""}" data-react="${k}" data-mid="${m.id}" aria-pressed="${on}" title="${t}" aria-label="${t}${n ? ` ${n}` : ""}" data-kind="${k}">${ic(e)}${n ? `<b class="num">${n}</b>` : ""}</button>`;
        },
      ).join("")}</div>`;
    };
    const byFloor = (f) => {
      for (const m of msgs.values()) if (m.floor === f) return m;
      return null;
    };
    // 比目前載入最舊那樓還早的，不知道是被刪了還是沒載入，就只顯示樓層號
    const oldestFloor = () => {
      let lo = Infinity;
      for (const m of msgs.values()) if (m.floor && m.floor < lo) lo = m.floor;
      return lo;
    };
    let replyTo = null;
    // 正在編輯的留言 id；編輯中那一則的 DOM 不重畫，免得打到一半（含注音選字）被洗掉
    let editing = null;
    let alive = true,
      tick = 0,
      myKey = "";
    boardOpen++;
    boardKeyHash().then((h) => {
      myKey = h;
      if (alive && msgs.size) paint();
    });
    const onCloud = () => {
      paintCompose();
      paint();
    };
    const cleanup = () => {
      alive = false;
      clearInterval(tick);
      removeEventListener("sh:cloud", onCloud);
      document.removeEventListener("visibilitychange", onVis);
      clearTimeout(pollT);
      disconnect();
      boardOpen--;
    };
    // 分頁藏到背景超過 30 秒就斷線，切回來重新連線並馬上補抓。
    const HIDE_MS = 30e3;
    let ch = null,
      live = false,
      lost = false,
      hideT = 0,
      hintT = 0;
    const disconnect = () => {
      clearTimeout(hideT);
      clearTimeout(hintT);
      hintT = 0;
      const c = ch;
      ch = null;
      live = false;
      if (c) Cloud.sb?.removeChannel(c);
    };
    const connect = () => {
      if (!alive || ch) return;
      const c = (ch = Cloud.sb.channel("board"));
      c.on("broadcast", { event: "changed" }, () => {
        // 短時間內的多則通知併成一次；加一點隨機，避免所有人同一瞬間去抓
        if (c !== ch || hintT) return;
        hintT = setTimeout(
          () => {
            hintT = 0;
            poll();
          },
          200 + Math.random() * 400,
        );
      }).subscribe((st) => {
        if (c !== ch) return;
        const was = live;
        live = st === "SUBSCRIBED";
        lost = !live;
        // 剛連上：補抓連線前的變動；剛斷線：改走備援輪詢
        if (live !== was && !document.hidden) poll();
      });
    };
    // 自己寫入成功後通知其他開著留言板的人
    const notify = () =>
      ch
        ?.send({ type: "broadcast", event: "changed", payload: {} })
        .catch(() => {});
    // rev／writing：自己送出、編輯、刪除、按心情期間抓到的可能是舊資料，丟掉重抓，免得畫面跳回去
    let pollT = 0,
      polling = false,
      again = false,
      lastSig = null,
      rev = 0,
      writing = 0;
    const write = async (req) => {
      rev++;
      writing++;
      try {
        const res = await req;
        if (!res.error) notify();
        return res;
      } finally {
        writing--;
        rev++;
      }
    };
    const onVis = () => {
      clearTimeout(pollT);
      clearTimeout(hideT);
      if (document.hidden) {
        hideT = setTimeout(disconnect, HIDE_MS);
        return;
      }
      if (!live) disconnect(); // 藏在背景時斷掉的，重新連
      connect();
      poll();
    };
    const noTable = (m) =>
      /board_messages/.test(m) || /exist|schema cache/.test(m);
    const item = (m) => {
      const mine =
        (m.user_id && Cloud.user?.id === m.user_id) ||
        (m.guest && myKey && m.owner_key === myKey);
      const rt = m.reply_to,
        tgt = rt ? byFloor(rt) : null;
      const quote = rt
        ? `<a class="board-quote" href="#" data-jump="${rt}" title="跳到 #${rt}">${ic("reply")}<span class="board-floor">#${rt}</span>${
            tgt
              ? `<b>${esc(tgt.name || "同學")}</b><span class="board-quote-body">${esc(tgt.body.replace(/\s+/g, " ").slice(0, 60))}</span>`
              : rt >= oldestFloor()
                ? `<span class="board-quote-body muted">（已刪除）</span>`
                : ""
          }</a>`
        : "";
      return `<li data-id="${m.id}"${m.floor ? ` data-floor="${m.floor}"` : ""}${mine ? ' class="mine"' : ""}>
        <span class="board-av">${m.avatar ? `<img src="${esc(m.avatar)}" alt="" referrerpolicy="no-referrer" loading="lazy">` : ic("user")}</span>
        <div><div class="board-meta"><b>${esc(m.name || "同學")}</b>${m.admin ? '<span class="board-admin">admin</span>' : ""}${m.guest ? '<span class="board-guest">訪客</span>' : ""}<span class="board-sub">${m.floor ? `<span class="board-floor">#${m.floor}</span>` : ""}<time datetime="${esc(m.created_at)}" title="${esc(new Date(m.created_at).toLocaleString("zh-TW"))}">${boardTime(m.created_at)}</time>${m.edited_at ? `<span class="board-edited" title="${esc(new Date(m.edited_at).toLocaleString("zh-TW"))} 編輯">已編輯</span>` : ""}</span>${
          editing === m.id
            ? `</div>
        ${quote}<form class="board-edit"><textarea class="input" name="body" maxlength="500" rows="3" required aria-label="編輯留言">${esc(m.body)}</textarea>
          <div class="toolbar"><span class="small muted board-count">${m.body.length} / 500</span><span class="spacer"></span><button class="btn sm ghost" type="button" data-edit-cancel>取消</button><button class="btn accent sm" type="submit">儲存</button></div></form></div></li>`
            : `<span class="board-acts">${m.floor ? `<button type="button" class="board-act" data-reply="${m.floor}" aria-label="回覆 #${m.floor}" title="回覆">${ic("reply")}</button>` : ""}${mine ? `<button type="button" class="board-act" data-edit="${m.id}" aria-label="編輯這則留言" title="編輯">${ic("pen")}</button><button type="button" class="board-act board-del" data-del="${m.id}" aria-label="刪除這則留言" title="刪除">${ic("trash")}</button>` : ""}</span></div>
        ${quote}<p>${linkify(m.body)}</p>${reactBar(m)}</div></li>`
        }`;
    };
    const paint = () => {
      const arr = [...msgs.values()].sort((a, b) => b.id - a.id);
      if (editing && !msgs.has(editing)) editing = null; // 編輯到一半被刪掉
      const form = editing && $(".board-edit", list);
      if (form) {
        // 只換掉前後的留言，編輯中那一則留在原地
        const li = form.closest("li");
        for (const x of [...list.children]) if (x !== li) x.remove();
        const html = (f) => arr.filter(f).map(item).join("");
        li.insertAdjacentHTML(
          "beforebegin",
          html((m) => m.id > editing),
        );
        li.insertAdjacentHTML(
          "afterend",
          html((m) => m.id < editing),
        );
      } else
        list.innerHTML = arr.length
          ? arr.map(item).join("")
          : `<li class="board-empty muted">還沒有人留言，來當第一個吧！</li>`;
      if (arr.length) markBoardSeen(arr[0].id);
    };
    const paintCompose = () => {
      const u = Cloud.user;
      const mode = u ? `u:${u.id}` : "guest";
      if (box.dataset.mode === mode) return;
      box.dataset.mode = mode;
      box.innerHTML = `<form class="board-form">
        <div class="board-guest-row"><input class="input" name="name" maxlength="20" placeholder="${u ? "暱稱" : "暱稱"}" value="${esc(store.get("sh:board:name", ""))}">${u ? "" : `<a class="small" href="#/me">登入</a>`}</div>
        <div class="board-replying" hidden></div>
        <textarea class="input" name="body" maxlength="500" rows="${rows}" required></textarea>
        <div class="toolbar"><span class="small muted board-count">0 / 500</span><span class="spacer"></span><button class="btn accent sm" type="submit">${ic("chat")}送出</button></div>
      </form>`;
      const f = $("form", box),
        ta = f.body,
        cnt = $(".board-count", box);
      // 登入狀態改變重畫發言框時，保留正在回覆的樓層
      if (replyTo) setReply(replyTo);
      const nameNow = () => f.name.value.trim();
      const setHint = () => {
        const n = nameNow() || (u ? userName(u) : "");
        ta.placeholder = n ? `以 ${n} 留言⋯` : "以訪客身分留言⋯";
      };
      f.name.addEventListener("input", setHint);
      setHint();
      ta.addEventListener("input", () => {
        cnt.textContent = `${ta.value.length} / 500`;
      });
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) f.requestSubmit();
      });
      f.addEventListener("submit", async (e) => {
        e.preventDefault();
        const body = ta.value.trim();
        if (!body) return;
        const btn = f.querySelector("button[type=submit]");
        btn.disabled = true;
        const row = { body, name: nameNow() };
        if (replyTo) row.reply_to = replyTo;
        store.set("sh:board:name", row.name);
        if (!Cloud.user) row.owner_key = boardKey();
        const { data, error } = await write(
          Cloud.sb.from("board_messages").insert(row).select().single(),
        );
        btn.disabled = false;
        if (error) {
          const m = error.message || "";
          return toast(
            noTable(m) && !/太快/.test(m)
              ? "還沒建立留言板資料表：請在 Supabase SQL Editor 執行 supabase/schema.sql"
              : `送出失敗：${m}`,
          );
        }
        ta.value = "";
        cnt.textContent = "0 / 500";
        setReply(null);
        msgs.set(data.id, data);
        paint();
      });
    };
    // 「回覆 #N」提示列：顯示在發言框上方，可按 × 取消
    const setReply = (f) => {
      replyTo = f;
      const bar = $(".board-replying", box);
      if (!bar) return;
      bar.hidden = !f;
      if (!f) return (bar.innerHTML = "");
      const t = byFloor(f);
      bar.innerHTML = `${ic("reply")}<span>回覆 <span class="board-floor">#${f}</span>${t ? ` <b>${esc(t.name || "同學")}</b>` : ""}</span><button type="button" class="board-act" data-unreply aria-label="取消回覆" title="取消回覆">${ic("x")}</button>`;
    };
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-unreply]")) {
        setReply(null);
        $("textarea", box)?.focus();
      }
    });
    const setEdit = (id) => {
      const cur = $(".board-edit", list);
      if (id && cur && cur.body.value.trim() !== msgs.get(editing)?.body) {
        toast("先儲存或取消正在編輯的留言");
        return cur.body.focus();
      }
      editing = null;
      paint();
      if (!id) return;
      editing = id;
      paint();
      const ta = $(".board-edit textarea", list);
      if (!ta) return;
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    };
    list.addEventListener("input", (e) => {
      const f = e.target.closest(".board-edit");
      if (f) $(".board-count", f).textContent = `${f.body.value.length} / 500`;
    });
    list.addEventListener("keydown", (e) => {
      const f = e.target.closest(".board-edit");
      if (!f || e.isComposing) return;
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) f.requestSubmit();
      else if (e.key === "Escape") {
        e.stopPropagation(); // 只取消編輯，不關浮動面板
        setEdit(null);
      }
    });
    list.addEventListener("submit", async (e) => {
      const f = e.target.closest(".board-edit");
      if (!f) return;
      e.preventDefault();
      const id = editing,
        body = f.body.value.trim(),
        btn = $("button[type=submit]", f);
      if (!body || btn.disabled) return;
      if (body === msgs.get(id)?.body) return setEdit(null);
      btn.disabled = true;
      const { data, error } = await write(
        Cloud.sb.rpc("board_edit", {
          p_id: id,
          p_body: body,
          p_key: msgs.get(id)?.guest ? boardKey() : null,
        }),
      );
      btn.disabled = false;
      if (error)
        return toast(
          /board_edit|schema cache/.test(error.message)
            ? "還沒建立編輯功能：請在 Supabase SQL Editor 執行 supabase/schema.sql 第 6 段"
            : `儲存失敗：${error.message}`,
        );
      if (!data?.length) return toast("儲存失敗：找不到這則留言，或不是你留的");
      if (msgs.has(id)) msgs.set(id, data[0]);
      if (editing === id) setEdit(null);
      else paint();
    });
    const jump = (f) => {
      const li = $(`li[data-floor="${f}"]`, list);
      if (!li) return toast(`#${f} 不在目前載入的留言裡`);
      li.scrollIntoView({ behavior: "smooth", block: "center" });
      li.classList.remove("board-flash");
      void li.offsetWidth;
      li.classList.add("board-flash");
    };
    list.addEventListener("click", async (e) => {
      const rb = e.target.closest("[data-react]");
      if (rb) {
        const mid = +rb.dataset.mid,
          kind = rb.dataset.react,
          who = me();
        if (!who) return;
        const on = !reacts.get(mid)?.[kind]?.has(who);
        addReact({ message_id: mid, kind, reactor: who }, on); // 先畫，失敗再還原
        paint();
        const { error } = await write(
          Cloud.sb.rpc("board_react", {
            p_id: mid,
            p_kind: kind,
            p_key: Cloud.user ? null : boardKey(),
          }),
        );
        if (error) {
          addReact({ message_id: mid, kind, reactor: who }, !on);
          paint();
          toast(
            /board_react|function/.test(error.message)
              ? "還沒建立心情功能：請在 Supabase SQL Editor 執行 supabase/schema.sql 第 7 段"
              : `沒按到：${error.message}`,
          );
        }
        return;
      }
      const r = e.target.closest("[data-reply]");
      if (r) {
        setReply(+r.dataset.reply);
        const ta = $("textarea", box);
        ta?.scrollIntoView({ behavior: "smooth", block: "center" });
        ta?.focus({ preventScroll: true });
        return;
      }
      const j = e.target.closest("[data-jump]");
      if (j) {
        e.preventDefault();
        return jump(+j.dataset.jump);
      }
      const ed = e.target.closest("[data-edit]");
      if (ed) return setEdit(+ed.dataset.edit);
      if (e.target.closest("[data-edit-cancel]")) return setEdit(null);
      const b = e.target.closest("[data-del]");
      if (!b) return;
      if (b.dataset.armed !== "1") {
        b.dataset.armed = "1";
        b.classList.add("armed");
        b.title = "再按一次刪除";
        toast("再按一次刪除");
        return;
      }
      const id = +b.dataset.del;
      const m = msgs.get(id);
      const { data: ok, error } = await write(
        m?.guest
          ? Cloud.sb.rpc("board_delete_guest", {
              p_id: id,
              p_key: boardKey(),
            })
          : Cloud.sb.from("board_messages").delete().eq("id", id),
      );
      if (error) return toast(`刪除失敗：${error.message}`);
      if (m?.guest && !ok) return toast("刪除失敗：找不到這則留言");
      msgs.delete(id);
      paint();
    });
    (async () => {
      await Cloud.ready;
      const sb = Cloud.sb;
      if (!alive) return;
      if (!sb) {
        status.textContent = `載入失敗：${Cloud.error || "無法連線"}`;
        return;
      }
      paintCompose();
      addEventListener("sh:cloud", onCloud);
      document.addEventListener("visibilitychange", onVis);
      // 「幾分鐘前」每分鐘更新
      tick = setInterval(paint, 60e3);
      if (!document.hidden) connect();
      poll();
    })();
    async function poll() {
      if (!alive) return;
      if (polling) return void (again = true); // 抓到一半又有變動：抓完再抓一次
      clearTimeout(pollT);
      polling = true;
      let retry = false;
      try {
        retry = (await load()) === false;
        if (!alive) return;
        status.textContent = live
          ? "即時連線中"
          : lost
            ? `即時連線中斷，每 ${BOARD_POLL / 1000} 秒自動更新`
            : "連線中⋯";
        status.classList.toggle("live", live);
      } catch (e) {
        if (!alive) return;
        const m = e?.message || String(e);
        status.classList.remove("live");
        status.textContent = noTable(m)
          ? "還沒建立留言板資料表：請在 Supabase SQL Editor 執行 supabase/schema.sql"
          : `載入失敗，稍後自動重試：${m}`;
      } finally {
        polling = false;
        const wait =
          again || retry ? 1000 : live ? BOARD_SAFETY : BOARD_POLL;
        again = false;
        if (alive && !document.hidden) pollT = setTimeout(poll, wait);
      }
    }
    // 先抓輕量清單（id、編輯時間、心情），只有新的或編輯過的才抓全文。回傳 false＝期間有自己的寫入，要重抓
    async function load() {
      const sb = Cloud.sb,
        at = rev;
      const stale = () => writing > 0 || rev !== at;
      const { data: heads, error } = await sb
        .from("board_messages")
        .select("id, edited_at, board_reactions(message_id, kind, reactor)")
        .order("id", { ascending: false })
        .limit(limit);
      if (error) throw error;
      const need = heads
        .filter((h) => {
          const m = msgs.get(h.id);
          return !m || m.edited_at !== h.edited_at;
        })
        .map((h) => h.id);
      let full = [];
      if (need.length) {
        const r = await sb.from("board_messages").select("*").in("id", need);
        if (r.error) throw r.error;
        full = r.data;
      }
      if (!alive) return;
      if (stale()) return false;
      const ids = new Set(heads.map((h) => h.id));
      let gone = false;
      for (const id of [...msgs.keys()])
        if (!ids.has(id)) gone = msgs.delete(id);
      for (const m of full) msgs.set(m.id, m);
      const rs = heads.flatMap((h) => h.board_reactions || []);
      reacts.clear();
      for (const r of rs) addReact(r, true);
      const sig = rs
        .map((r) => `${r.message_id}|${r.kind}|${r.reactor}`)
        .sort()
        .join();
      // 沒有變動就不重畫
      if (gone || full.length || sig !== lastSig) paint();
      lastSig = sig;
    }
    return cleanup;
  }
  async function pageBoard() {
    setChrome(null, "board");
    if (!Cloud.on) return render(emptyState("留言板未啟用"));
    render(
      `<div class="wrap board">
        <div class="eyebrow" style="padding-top:28px">Board · Live${Online.html()}</div>
        <h1 class="display h-l" style="margin-top:12px">留言板</h1>
        <p class="lede">心得、提醒、討論、聊天⋯⋯，歡迎來到留言板！新留言會即時出現。</p>
        <div class="card board-main" id="bdRoot"></div>
      </div>`,
    );
    onLeave(mountBoard($("#bdRoot")));
  }
  // 右下角留言板按鈕（在音樂扭蛋上方）：點開浮動面板。面板關著的時候不維持即時連線。
  function mountBoardFab() {
    if (!Cloud.on) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      `<button type="button" class="bd-fab" id="bdFab" title="留言板" aria-label="留言板" aria-expanded="false" aria-controls="bdPop">${ic("chat")}</button>
      <aside class="card bd-pop" id="bdPop" role="dialog" aria-labelledby="bdH" hidden>
        <header class="mx-pop-head">
          <div><div class="eyebrow">Board · Live${Online.html()}</div><h2 class="display" id="bdH">留言板</h2></div>
          <span><a class="btn sm ghost" href="#/board" aria-label="開啟完整留言板" title="開啟完整頁面">${ic("arrowUR")}</a><button class="btn sm ghost" type="button" id="bdClose" aria-label="關閉">${ic("x")}</button></span>
        </header>
        <div id="bdPopBody"></div>
      </aside>`,
    );
    const fab = $("#bdFab"),
      pop = $("#bdPop");
    let stop = null;
    const close = () => {
      if (pop.hidden) return;
      stop?.();
      stop = null;
      pop.hidden = true;
      fab.hidden = false;
      fab.setAttribute("aria-expanded", "false");
    };
    const open = () => {
      $("#mxClose")?.click();
      pop.hidden = false;
      fab.hidden = true;
      fab.setAttribute("aria-expanded", "true");
      stop = mountBoard($("#bdPopBody"), { limit: 50, rows: 2 });
      setTimeout(() => $("textarea", pop)?.focus(), 50);
    };
    fab.addEventListener("click", open);
    $("#bdClose").addEventListener("click", close);
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    addEventListener("pointerdown", (e) => {
      if (!pop.hidden && !e.target.closest?.(".bd-pop, .bd-fab")) close();
    });
    // 在 #/board 頁時不需要浮動按鈕
    const sync = () => {
      const on = location.hash.startsWith("#/board");
      if (on) close();
      document.body.classList.toggle("on-board", on);
    };
    addEventListener("hashchange", sync);
    sync();
  }
  // 右下角的留言板 icon：有沒看過的新留言時亮紅點。
  // 載入時查一次最新一則，之後分頁在前景且沒點開留言板時每 10 分鐘查一次；切回分頁時隔滿 10 分鐘也查。
  let boardChecked = 0;
  async function checkBoardUnread() {
    const idle = () => !boardOpen && !document.hidden;
    if (!Cloud.on || !idle()) return;
    if (Date.now() - boardChecked < BOARD_CHECK - 5000) return;
    if ($("#bdFab.ping")) return; // 已經亮著就不用再查
    boardChecked = Date.now();
    await Cloud.ready;
    const { data } =
      (await Cloud.sb
        ?.from("board_messages")
        .select("id")
        .order("id", { ascending: false })
        .limit(1)) || {};
    const last = data?.[0]?.id || 0;
    if (last > (store.get(BOARD_SEEN, 0) || 0) && idle())
      $$("#bdFab").forEach((b) => b.classList.add("ping"));
  }
  function watchBoardUnread() {
    const check = () => checkBoardUnread().catch(() => {});
    check();
    setInterval(check, BOARD_CHECK);
    document.addEventListener("visibilitychange", check);
  }

  // ------------------------------------------------------------ command palette
  const cmdk = $("#cmdk");
  // cmdIndex：全部科目都建好的索引；建立途中 cmdPart 是目前已建好的部分（可以先搜），
  // 每多一科就呼叫 cmdProgress 讓開著的面板重畫
  let cmdIndex = null,
    cmdIndexP = null,
    cmdPart = null,
    cmdProgress = null,
    cmdGen = 0; // 登入狀態改變時 +1：舊的建立中索引作廢
  // 面板重複開啟時共用同一個 promise，失敗就清掉讓下次重試
  const buildIndex = () =>
    (cmdIndexP ||= makeIndex().catch((e) => {
      cmdIndexP = null;
      throw e;
    }));
  // 各科並行載入、各自建索引，載完一科就先放進 cmdPart，不用等最慢的科目（題庫最大的、私人科目）
  async function makeIndex() {
    const gen = cmdGen;
    const head = eggItems();
    const slots = [];
    let done = 0,
      total = 0;
    const publish = () => {
      if (gen !== cmdGen) return;
      cmdPart = { items: head.concat(...slots.filter(Boolean)), done, total };
      cmdProgress?.();
    };
    publish();
    const run = (ents, base) => {
      total += ents.length;
      return Promise.all(
        ents.map(async (x, i) => {
          const s = await loadSubject(x.id).catch(() => null);
          if (s && !s.meta.hidden)
            slots[base + i] = await subjectItems(s).catch(() => null);
          done++;
          publish();
        }),
      );
    };
    // 公開科目馬上開始；私人科目的名單（要等登入狀態）回來後接在後面
    const pub = await loadIndex();
    await Promise.all([
      run(pub, 0),
      Private.entries()
        .catch(() => [])
        .then((ents) => run(ents, pub.length)),
    ]);
    const items = head.concat(...slots.filter(Boolean));
    if (gen !== cmdGen) return items;
    cmdPart = null;
    return (cmdIndex = items);
  }
  // 彩蛋：只有搜「遊戲 / 數獨 / 數織 / game…」才會出現
  function eggItems() {
    return [
      {
        g: "彩蛋",
        icon: "grid",
        t: "🎮 讀累了？來玩小遊戲",
        s: "你發現了隱藏頁面",
        k: "遊戲 小遊戲 玩 休息 game games play puzzle 彩蛋 egg",
        href: "#/play",
      },
      ...GAMES.map((g) => ({
        g: "彩蛋",
        icon: "grid",
        t: `${g.name} ${g.en}`,
        s: "Expert · 隱藏小遊戲",
        k: `${g.blurb} 遊戲 game`,
        href: `#/play/${g.id}`,
      })),
    ];
  }
  async function subjectItems(s) {
    const items = [];
    const sid = s.meta.id;
    // 內容檔與速記表、字根表一起抓
    const [blocks, sheetCards, rootCards] = await Promise.all([
      Promise.all(
        s.meta.chapters.map(async (c) => [c, await loadContent(s, c.id)]),
      ),
      loadSheet(s),
      loadSheet(s, "roots"),
    ]);
    {
      items.push({
        g: "頁面",
        icon: "home",
        t: `${s.meta.title} 總覽`,
        s: s.meta.term || "",
        href: `#/s/${sid}`,
      });
      items.push({
        g: "頁面",
        icon: "pen",
        t: "練習區",
        s: s.meta.title,
        href: `#/s/${sid}/practice`,
      });
      if (s.meta.mock)
        items.push({
          g: "頁面",
          icon: "clock",
          t: "模擬考",
          s: s.meta.title,
          k: "mock exam 期中 考試",
          href: `#/s/${sid}/mock`,
        });
      items.push({
        g: "頁面",
        icon: "chart",
        t: "考題分析",
        s: s.meta.title,
        href: `#/s/${sid}/analysis`,
      });
      items.push({
        g: "頁面",
        icon: "rotate",
        t: "錯題本",
        s: s.meta.title,
        href: `#/s/${sid}/practice?${qs({ filter: "wrong", start: 1, n: 0, mode: "random" })}`,
      });
      items.push({
        g: "頁面",
        icon: "grid",
        t: "考前速記表",
        s: s.meta.title,
        href: `#/s/${sid}/sheet`,
        k: "cheatsheet 速記 列印",
      });
      if (s.meta.worms)
        items.push({
          g: "頁面",
          icon: "cards",
          t: "蟲蟲記憶卡",
          s: s.meta.title,
          href: `#/s/${sid}/sheet/worms`,
          k: "蟲卡 記憶卡 學名 蟲卵 蟲體 worm cards flashcards",
        });
      if (s.meta.labId)
        items.push(
          {
            g: "頁面",
            icon: "target",
            t: "跑台圖片練習",
            s: s.meta.title,
            href: `#/s/${sid}/sheet/lab`,
            k: "跑台 實驗考 標本 學名 顯微鏡 lab practical station",
          },
          {
            g: "頁面",
            icon: "search",
            t: "混合蟲卵圖片練習",
            s: s.meta.title,
            href: `#/s/${sid}/sheet/ova`,
            k: "混合蟲卵 mixed ova 蟲卵 學名 玻片 實驗考",
          },
        );
      if (s.meta.bigtable)
        items.push({
          g: "頁面",
          icon: "layers",
          t: "比較大表",
          s: s.meta.title,
          href: `#/s/${sid}/sheet/table`,
          k: "大表 比較表 究極青眼白蟲 配合題 中間宿主 細菌 球菌 易混淆 comparison table",
        });
      if (s.meta.roots)
        items.push({
          g: "頁面",
          icon: "book",
          t: "字根字首背誦表",
          s: s.meta.title,
          href: `#/s/${sid}/sheet/roots`,
          k: "字根 字首 字尾 roots prefix suffix 專有名詞 背誦",
        });
      items.push({
        g: "頁面",
        icon: "image",
        t: "觀念圖庫",
        s: s.meta.title,
        href: `#/s/${sid}/sheet/figs`,
        k: "figures 圖解 diagram",
      });
      items.push({
        g: "頁面",
        icon: "cards",
        t: "翻卡模式",
        s: s.meta.title,
        href: `#/s/${sid}/practice?${qs({ view: "cards", n: 20, mode: "random" })}`,
        k: "flashcards 閃卡 翻卡",
      });
      for (const f of s.figs || [])
        items.push(
          f.url
            ? {
                // 外部來源的圖（例如 YouTube 截圖）放在上課重點分頁的內文裡
                g: "觀念圖",
                icon: "image",
                t: `${f.title}（${f.deck || "外部圖解"}）`,
                s: s.chMap[f.chapter]?.title || "",
                href: `#/s/${sid}/c/${f.chapter}/slides?${qs({ find: f.title })}`,
                k: `${f.keywords || ""} ${(f.topics || []).join(" ")}`,
              }
            : isSlide(f)
              ? {
                  g: "觀念圖",
                  icon: "slides",
                  t: `${f.title}（上課 slides）`,
                  s: `${f.deck} · p.${f.page}`,
                  href: `#/s/${sid}/c/${f.chapter}/slides?${qs({ fig: f.id })}`,
                  k: (f.topics || []).join(" "),
                }
              : {
                  g: "觀念圖",
                  icon: "image",
                  t: f.title,
                  s: `Fig. ${pad2(s.figById[f.id].n)} · ${s.chMap[f.chapter]?.title || ""}`,
                  href: `#/s/${sid}/c/${f.chapter}/summary?${qs({ find: f.title })}`,
                  k: `${f.keywords || ""} ${(f.topics || []).join(" ")}`,
                },
        );
      for (const [c, parts] of blocks)
        for (const tab of ["summary", "slides", "exam"]) {
          let sec = "";
          for (const raw of (parts[tab] || "").split("\n")) {
            const line = raw.trim();
            if (!line || (/^(\||-{3,}|===|<)/.test(line) && !/^\|/.test(line)))
              continue;
            if (/^\|[\s|:-]+\|?$/.test(line)) continue;
            const plain = mdPlain(line);
            if (plain.length < 4) continue;
            const hd = line.match(/^(#{2,3})\s+/);
            if (hd) sec = plain;
            if (/^#\s/.test(line)) continue;
            const first = /^\|/.test(line)
              ? mdPlain(line.split("|")[1] || "")
              : plain;
            items.push({
              g: hd ? "段落" : "重點",
              icon: hd ? "list" : "file",
              t: plain,
              s: `Ch.${pad2(s.chMap[c.id].idx)} ${c.title}${sec && !hd ? ` › ${sec}` : ""} · ${{ summary: "內容整理", slides: "上課重點", exam: "考點分析" }[tab]}`,
              href: `#/s/${sid}/c/${c.id}/${tab}?${qs({ find: first.slice(0, 40) })}`,
            });
          }
        }
      for (const card of sheetCards)
        items.push({
          g: "段落",
          icon: "grid",
          t: `速記：${card.title}`,
          s: s.meta.title,
          href: `#/s/${sid}/sheet?${qs({ find: card.title })}`,
          k: mdPlain(card.md).slice(0, 600),
        });
      // 字根表：每一列（字根｜意思｜例字）各是一筆
      for (const card of rootCards)
        for (const line of card.md.split("\n")) {
          const cells = line
            .split("|")
            .slice(1, -1)
            .map((x) => mdPlain(x).trim());
          if (
            cells.length < 3 ||
            cells[0] === "字根" ||
            /^[-:\s]+$/.test(cells[0])
          )
            continue;
          items.push({
            g: "重點",
            icon: "book",
            t: `字根 ${cells[0]}：${cells[1]}`,
            s: `${s.meta.title} · ${cells[2]}`,
            href: `#/s/${sid}/sheet/roots?${qs({ find: cells[0].slice(0, 40) })}`,
          });
        }
      for (const c of s.meta.chapters)
        items.push({
          g: "章節",
          icon: "book",
          t: `${pad2(s.chMap[c.id].idx)}\u3000${c.title}`,
          s: `${c.en || ""} · ${c.teacher || ""}`,
          href: `#/s/${sid}/c/${c.id}/summary`,
          k: `${c.title} ${c.en} ${c.teacher} ${c.id}`,
        });
      for (const [t, n] of countBy(s.questions, (q) =>
        (q.topics || []).filter((x) => x !== "其他"),
      ))
        items.push({
          g: "考點",
          icon: "tag",
          t,
          s: `練習 ${n} 題 · ${s.meta.short || s.meta.title}`,
          href: `#/s/${sid}/practice?${qs({ topic: t, start: 1, n: 0, mode: "random" })}`,
        });
      for (const q of s.questions)
        if (!q.imageOnly)
          items.push({
            g: "題目",
            icon: "help",
            t: q.stem,
            s: `${q.source} · ${s.chMap[q.chapter]?.title || ""}`,
            href: `#/s/${sid}/q/${q.id}`,
            k: `${q.stem} ${(q.options || []).map((o) => o.t).join(" ")}`,
          });
    }
    return items;
  }
  const mdPlain = (t) =>
    String(t || "")
      .replace(/^#{1,6}\s+/, "")
      .replace(/^[-*]\s+|^\d+\.\s+|^>\s*/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<br\s*\/?>/g, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\\(?=[*_`#|])/g, "")
      .replace(/[*_`]/g, "")
      .replace(/\|/g, " · ")
      .replace(/^\s*·\s*|\s*·\s*$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const hl = (text, terms) => {
    let h = esc(text);
    for (const t of terms) {
      if (!t) continue;
      h = h.replace(
        new RegExp(
          t
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;"),
          "gi",
        ),
        (m) => `<mark>${m}</mark>`,
      );
    }
    return h;
  };
  async function openPalette() {
    // 先開面板，索引還沒好就先搜已建好的科目，每多一科重畫一次
    const cur = () => cmdIndex || cmdPart?.items || [];
    let items = cur();
    cmdk.hidden = false;
    cmdk.innerHTML = `<div class="cmdk" role="dialog" aria-modal="true" aria-label="搜尋">
      <div class="cmdk-input">${ic("search")}<input id="cmdkIn" type="text" placeholder="搜尋章節、重點、觀念圖或題目，例如 TLR4、CLIP…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmdkList"><kbd>Esc</kbd></div>
      <div class="cmdk-list" id="cmdkList" role="listbox"></div>
      <div class="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> 選擇</span><span><kbd>Enter</kbd> 開啟</span><span><kbd>Esc</kbd> 關閉</span></div></div>`;
    const input = $("#cmdkIn");
    const list = $("#cmdkList");
    let results = [];
    let sel = 0;
    const draw = () => {
      const qv = input.value.trim().toLowerCase();
      const terms = qv.split(/\s+/).filter(Boolean);
      if (!terms.length)
        results = items
          .filter((x) => x.g === "頁面" || x.g === "章節")
          .slice(0, 14);
      else {
        // 英數關鍵字用字邊界比對（避免 IgA 命中 ligand），並依命中位置排序
        // 使用者打全大寫縮寫（MAC、TAP、CLIP）時要求完整字詞，避免 MAC 命中 macrophage
        const raw = input.value.trim().split(/\s+/).filter(Boolean);
        const res = terms.map((t, i) =>
          /^[\w-]+$/.test(t)
            ? /^[A-Z0-9-]{2,6}$/.test(raw[i] || "") && /[A-Z]/.test(raw[i])
              ? new RegExp(
                  `(^|[^A-Za-z0-9])${raw[i].replace(/[-]/g, "\\-")}($|[^A-Za-z])`,
                )
              : new RegExp(`(^|[^a-z0-9])${t.replace(/[-]/g, "\\-")}`, "i")
            : null,
        );
        const has = (text, t, i) =>
          res[i] ? res[i].test(text) : text.toLowerCase().includes(t);
        const score = (x) => {
          let s = 0;
          for (let i = 0; i < terms.length; i++) {
            if (has(x.t, terms[i], i)) s += 3;
            else if (has(x.s, terms[i], i)) s += 2;
            else if (x.k && has(x.k, terms[i], i)) s += 1;
            else return 0;
          }
          return s;
        };
        const lim = {
          頁面: 4,
          章節: 5,
          觀念圖: 5,
          段落: 5,
          重點: 8,
          考點: 5,
          題目: 20,
          彩蛋: 4,
        };
        const byG = {};
        for (const x of items) {
          const sc = score(x);
          if (sc) (byG[x.g] = byG[x.g] || []).push([sc, x]);
        }
        results = [
          "頁面",
          "章節",
          "觀念圖",
          "段落",
          "重點",
          "考點",
          "題目",
          "彩蛋",
        ].flatMap((g) =>
          (byG[g] || [])
            .sort((a, b) => b[0] - a[0])
            .slice(0, lim[g])
            .map((p) => p[1]),
        );
      }
      sel = Math.min(sel, Math.max(0, results.length - 1));
      let lastG = "";
      const part = !cmdIndex && cmdPart;
      const more = part
        ? `<div class="cmdk-group">其他科目載入中（${part.done}／${part.total || "…"}）…</div>`
        : "";
      list.innerHTML = !cmdIndex && !items.length
        ? `<div class="cmdk-empty">建立搜尋索引中…</div>`
        : results.length
          ? results
              .map((x, i) => {
                const head =
                  x.g !== lastG ? `<div class="cmdk-group">${x.g}</div>` : "";
                lastG = x.g;
                return `${head}<a class="cmdk-item" href="${x.href}" role="option" id="ci${i}" aria-selected="${i === sel}" data-i="${i}"><span class="ico">${ic(x.icon)}</span><span style="min-width:0"><div class="t">${hl(x.t, terms)}</div><div class="s">${esc(x.s)}</div></span><span class="r">↵</span></a>`;
              })
              .join("") + more
          : part
            ? `<div class="cmdk-empty">已載入的科目裡還沒找到「${esc(input.value)}」，其他科目載入中（${part.done}／${part.total || "…"}）…</div>`
            : `<div class="cmdk-empty">找不到「${esc(input.value)}」。試試英文名稱或中文關鍵字。</div>`;
      input.setAttribute(
        "aria-activedescendant",
        results.length ? `ci${sel}` : "",
      );
    };
    const move = (d) => {
      if (!results.length) return;
      sel = (sel + d + results.length) % results.length;
      $$(".cmdk-item", list).forEach((el) =>
        el.setAttribute("aria-selected", +el.dataset.i === sel),
      );
      $(`#ci${sel}`)?.scrollIntoView({ block: "nearest" });
    };
    input.addEventListener("input", () => {
      sel = 0;
      draw();
    });
    input.addEventListener("keydown", (e) => {
      // 中文輸入法選字中：Enter／方向鍵是給輸入法用的，不要送出或移動選取
      // （Safari 在選字確認的 Enter 時 isComposing 已是 false，要再看 keyCode 229）
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        move(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const r = results[sel];
        if (r) {
          closePalette();
          location.hash = r.href;
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      }
    });
    list.addEventListener("click", (e) => {
      if (e.target.closest(".cmdk-item")) closePalette();
    });
    list.addEventListener("pointermove", (e) => {
      const it = e.target.closest(".cmdk-item");
      if (it && +it.dataset.i !== sel) {
        sel = +it.dataset.i;
        $$(".cmdk-item", list).forEach((el) =>
          el.setAttribute("aria-selected", +el.dataset.i === sel),
        );
      }
    });
    draw();
    input.focus();
    if (!cmdIndex) {
      // 每載完一科重畫（最多每 200 ms 一次）；等待期間面板可能已關掉或重開
      let tm = 0;
      const redraw = () => {
        if (cmdk.hidden || !input.isConnected) return;
        items = cur();
        draw();
      };
      cmdProgress = () => {
        if (!tm)
          tm = setTimeout(() => {
            tm = 0;
            redraw();
          }, 200);
      };
      buildIndex()
        .then(() => {
          clearTimeout(tm);
          tm = 0;
          redraw();
        })
        .catch(() => {})
        .finally(() => (cmdProgress = null));
    }
  }
  function closePalette() {
    cmdk.hidden = true;
    cmdk.innerHTML = "";
  }
  // 搜尋索引預先在背景建好：滑鼠移到搜尋按鈕就開始；桌機在頁面閒置幾秒後也先建
  // （手機不預先抓，避免沒開搜尋也下載所有科目的題庫）
  $("#searchBtn").addEventListener("pointerenter", () =>
    buildIndex().catch(() => {}),
  );
  if (!IS_TOUCH)
    setTimeout(
      () =>
        (window.requestIdleCallback || ((f) => setTimeout(f, 0)))(
          () => buildIndex().catch(() => {}),
          { timeout: 5000 },
        ),
      4000,
    );
  cmdk.addEventListener("mousedown", (e) => {
    if (e.target === cmdk) closePalette();
  });
  $("#searchBtn").addEventListener("click", openPalette);
  addEventListener("keydown", (e) => {
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      cmdk.hidden ? openPalette() : closePalette();
    } else if (
      e.key === "/" &&
      cmdk.hidden &&
      !e.target.matches("input, textarea, select")
    ) {
      e.preventDefault();
      openPalette();
    } else if (e.key === "Escape" && !cmdk.hidden) closePalette();
  });

  // ------------------------------------------------------------ easter eggs → #/play
  // 入口：連點首頁培養皿 5 下、連點頁尾「Study Hub」3 下、連點左上 logo 7 下、在頁面上直接打 play、
  // Konami code（↑↑↓↓←→←→BA）、連續切換深淺色 6 次、搜尋「遊戲」、404 頁的骰子、
  // 練習全對（10 題以上）或模擬考 90 分以上的結果頁
  function findEgg(msg) {
    toast(msg);
    setTimeout(() => (location.hash = "#/play"), 700);
  }
  // 在 ms 內連續觸發 times 次就開彩蛋
  const rapid = (el, times, ms, msg) => {
    let n = 0,
      h = 0;
    el?.addEventListener("click", () => {
      clearTimeout(h);
      h = setTimeout(() => (n = 0), ms);
      if (++n === times) {
        n = 0;
        findEgg(msg);
      }
    });
  };
  {
    const KONAMI =
      "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";
    let typed = "",
      keys = [];
    addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!cmdk.hidden || e.target.matches?.("input, textarea, select")) return;
      if (location.hash.startsWith("#/play") || $("#qslot")) return;
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(
        -10,
      );
      if (keys.join(" ") === KONAMI) {
        keys = [];
        return findEgg("🕹️ ↑↑↓↓←→←→BA，老玩家喔");
      }
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "play") findEgg("🎮 被你發現了！");
    });
    rapid($(".site-footer .sig"), 3, 600, "✨ 你找到彩蛋了");
    rapid($(".masthead .logo"), 7, 700, "🔬 菌落太多了，出去透透氣吧");
    rapid(themeBtn, 6, 900, "🌗 眼睛累了嗎？來玩點別的");
  }

  // ------------------------------------------------------------ 更新通知
  // news.json 的 items[0].id 就是目前的網站版本（用 no-store 讀，繞過瀏覽器快取）。
  // 1. 舊版分頁開著時：每 5 分鐘（分頁在前景時）＋切回分頁時檢查，兩次至少隔 5 分鐘；版本變了就跳小卡提醒「重新整理」。
  //    跳出提醒後仍繼續檢查：又有更新時小卡換成最新一則，並註明「共 N 則更新」。
  // 2. 重新整理後：沒看過的更新（上次已讀那則之後的全部）跳一個小視窗，最多列 5 則，其餘註明則數；
  //    按「知道了」記為已讀，只記在本機（sh:newsSeen），不寫雲端。
  //    → news.json 舊的不要刪，否則上次已讀那則找不到，只會顯示最新一則。
  const News = {
    items: [],
    boot: null,
    seenKey: "sh:newsSeen",
    async fetch() {
      const r = await fetch(`news.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      return (await r.json()).items || [];
    },
    async init() {
      try {
        this.items = await this.fetch();
      } catch {
        return;
      }
      this.boot = this.items[0]?.id || null;
      // 第一次來的人不用看舊的更新說明；用過網站（有任何 sh: 紀錄）的人才補看最新一則
      if (store.get(this.seenKey, null) === null) {
        let returning = false;
        try {
          returning = Object.keys(localStorage).some(
            (k) => k.startsWith("sh:") && k !== "sh:theme",
          );
        } catch {
          /* */
        }
        if (!returning && this.boot) store.set(this.seenKey, this.boot);
      }
      this.showWhatsNew();
      // 分頁在前景時每 5 分鐘查一次；切回分頁時也查。兩次檢查至少隔 5 分鐘。
      setInterval(
        () => document.visibilityState === "visible" && this.check(),
        this.every,
      );
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") this.check();
      });
      addEventListener("hashchange", () =>
        setTimeout(
          () => (this.pending ? this.showUpdate() : this.showWhatsNew()),
          400,
        ),
      );
    },
    unseen() {
      const seen = store.get(this.seenKey, null);
      const i = this.items.findIndex((x) => x.id === seen);
      return i < 0 ? this.items.slice(0, 1) : this.items.slice(0, i);
    },
    // 作答中不打擾：模擬考、國考模式（全螢幕 z-index 60，小卡 96 會壓在上面）、
    // 練習區（設定頁的「開始練習」固定列、作答／翻卡／瀏覽都在 /practice 底下）
    busy: () => /\/(mock|cbt|practice)(?:[?/]|$)/.test(location.hash),
    every: 5 * 60 * 1000,
    lastCheck: Date.now(),
    async check() {
      if (!this.boot || Date.now() - this.lastCheck < this.every - 5000) return;
      this.lastCheck = Date.now();
      let items;
      try {
        items = await this.fetch();
      } catch {
        return;
      }
      const top = items[0]?.id;
      if (!top || top === this.boot || top === this.pending?.[0]?.id) return;
      // 又有新的更新：換掉舊的小卡（按過關閉的也會再跳，因為關閉是記在那一則的 id 上）
      this.pending = items;
      if ($("#newsPop.news-pop")) $("#newsPop").remove();
      this.showUpdate();
    },
    showUpdate() {
      if (!this.pending || this.busy() || $("#newsPop")) return;
      const n = this.pending[0];
      if (sessionStorage.getItem("sh:updDismiss") === n.id) return;
      const behind = Math.max(
        1,
        this.pending.findIndex((x) => x.id === this.boot),
      );
      const el = this.mount(
        "news-pop",
        `<button class="news-x" type="button" aria-label="關閉">${ic("x")}</button>
        <div class="eyebrow">有新版本${behind > 1 ? ` · 共 ${behind} 則更新` : ""}</div><b>${esc(n.title)}</b>
        <p>重新整理看看有什麼更新吧！</p>
        <div class="news-act"><button class="btn primary sm" type="button" data-act="reload">${ic("rotate")}重新整理</button></div>`,
      );
      el.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.act === "reload") return location.reload();
        sessionStorage.setItem("sh:updDismiss", n.id);
        el.remove();
      });
    },
    showWhatsNew() {
      if (this.busy() || $("#newsPop")) return;
      const u = this.unseen();
      if (!u.length) return;
      const block = (n) => `<section>
          <div class="eyebrow">${esc(n.date.slice(5).replace("-", "/"))}${n.subjectLabel ? ` · ${esc(n.subjectLabel)}` : ""}</div>
          <h3>${esc(n.title)}</h3>
          ${n.points?.length ? `<ul>${n.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${n.href ? `<a class="news-link" href="${esc(n.href)}" data-act="go">前往 ${ic("arrowR")}</a>` : ""}
        </section>`;
      const el = this.mount(
        "news-modal",
        `<div class="news-box" role="dialog" aria-modal="true" aria-labelledby="newsTtl">
          <button class="news-x" type="button" aria-label="關閉">${ic("x")}</button>
          <div class="eyebrow"><b>Study Hub</b> · 更新內容</div>
          <h2 class="display h-m" id="newsTtl">網站更新了</h2>
          <div class="news-items">${u.slice(0, 5).map(block).join("")}</div>
          ${u.length > 5 ? `<p class="news-more">還有 ${u.length - 5} 則較早的更新</p>` : ""}
          <div class="news-act"><button class="btn primary" type="button" data-act="ok">知道了</button></div>
        </div>`,
      );
      // 列表還能往下捲時加 .more（底部淡出），提示下面還有更新
      const list = el.querySelector(".news-items");
      const fade = () =>
        list.classList.toggle(
          "more",
          list.scrollTop + list.clientHeight < list.scrollHeight - 4,
        );
      list.addEventListener("scroll", fade, { passive: true });
      addEventListener("resize", fade);
      requestAnimationFrame(fade);
      const close = () => {
        if (this.items[0]) store.set(this.seenKey, this.items[0].id);
        el.remove();
        removeEventListener("keydown", esc_);
        removeEventListener("resize", fade);
      };
      const esc_ = (e) => e.key === "Escape" && close();
      addEventListener("keydown", esc_);
      el.addEventListener("click", (e) => {
        if (e.target === el || e.target.closest("button,a")) close();
      });
      el.querySelector("[data-act=ok]").focus();
    },
    mount(cls, html) {
      const el = document.createElement("div");
      el.id = "newsPop";
      el.className = cls;
      el.innerHTML = html;
      document.body.appendChild(el);
      requestAnimationFrame(() => el.classList.add("show"));
      return el;
    },
  };

  // boot: wait for marked (deferred) then route
  const boot = () => {
    News.init();
    route();
    paintAcct();
    Cloud.init();
    watchBoardUnread();
    Online.init();
    MoodWatch.init();
    PlayLimit.init();
    // 搜尋索引等打開搜尋時才建（openPalette）：建索引要下載所有科目的全部章節，
    // 私人科目還會逐檔向 Supabase 下載，不能每次開站都做
  };
  if (window.marked) boot();
  else addEventListener("load", boot, { once: true });
})();
