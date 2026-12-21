/* Study Hub — 小遊戲的出題與解題（純邏輯，不碰 DOM）
 * window.SH_GAMES = { sudoku, killer, nonogram, minesweeper }；也可當 Web Worker 在背景出題
 * 四種都只出 expert：
 *   數獨      唯一解、只用唯一候選數 / 隱性唯一解不能解完；挖到最少後再補回幾格（約 30 格提示）
 *   殺手數獨  開局不給數字、籠子 2–5 格；唯一解，且基本技巧解不完、要用 45 法則（不用猜）
 *   數織      15×15，唯一解且只靠逐行推理就能解完（不用猜），取推理輪數偏少的那盤
 *   踩地雷    30×16、99 顆雷，先翻開一塊起始區，之後只靠單格 / 子集推理就能掃完（不用猜）
 */
(() => {
  "use strict";
  const rand = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const popc = (m) => {
    let c = 0;
    for (; m; c++) m &= m - 1;
    return c;
  };
  const digitsOf = (m) => {
    const out = [];
    for (let d = 1; d <= 9; d++) if (m & (1 << d)) out.push(d);
    return out;
  };
  const ALL = 0b1111111110;

  // ------------------------------------------------------------ 9×9 共用
  const ROW = (i) => (i / 9) | 0;
  const COL = (i) => i % 9;
  const BOX = (i) => ((ROW(i) / 3) | 0) * 3 + ((COL(i) / 3) | 0);
  const UNITS = [];
  for (let r = 0; r < 9; r++)
    UNITS.push([...Array(9)].map((_, c) => r * 9 + c));
  for (let c = 0; c < 9; c++)
    UNITS.push([...Array(9)].map((_, r) => r * 9 + c));
  for (let b = 0; b < 9; b++)
    UNITS.push(
      [...Array(9)].map(
        (_, k) =>
          (((b / 3) | 0) * 3 + ((k / 3) | 0)) * 9 + (b % 3) * 3 + (k % 3),
      ),
    );
  const PEERS = [...Array(81)].map((_, i) => {
    const s = new Set();
    for (let j = 0; j < 81; j++)
      if (
        j !== i &&
        (ROW(j) === ROW(i) || COL(j) === COL(i) || BOX(j) === BOX(i))
      )
        s.add(j);
    return [...s];
  });
  const NB4 = (i) => {
    const r = ROW(i),
      c = COL(i),
      out = [];
    if (r > 0) out.push(i - 9);
    if (r < 8) out.push(i + 9);
    if (c > 0) out.push(i - 1);
    if (c < 8) out.push(i + 1);
    return out;
  };

  // COMBOS[size][sum] = 所有 size 個不同數字加起來是 sum 的組合（bitmask）
  const COMBOS = [...Array(10)].map(() => [...Array(46)].map(() => []));
  for (let m = 2; m <= ALL; m += 2) {
    const ds = digitsOf(m);
    COMBOS[ds.length][ds.reduce((a, b) => a + b, 0)].push(m);
  }
  // 籠子已用了 used 這些數字，剩下的格子還能放哪些數字
  function cageAllow(c) {
    let m = 0;
    for (const combo of COMBOS[c.size][c.sum])
      if ((combo & c.used) === c.used) m |= combo;
    return m & ~c.used;
  }

  // cages: [{ sum, cells }]；回傳每格的候選數 bitmask（已填的格子為 0）
  function makeState(grid, cages) {
    const rowM = new Int32Array(9),
      colM = new Int32Array(9),
      boxM = new Int32Array(9);
    const cageOf = new Int16Array(81).fill(-1);
    const cs = cages
      ? cages.map((c, k) => {
          c.cells.forEach((i) => (cageOf[i] = k));
          return { sum: c.sum, size: c.cells.length, used: 0 };
        })
      : null;
    const g = Int8Array.from(grid);
    const st = { g, rowM, colM, boxM, cageOf, cs, ok: true };
    if (cages) st.cells = cages.map((c) => c.cells);
    for (let i = 0; i < 81; i++)
      if (g[i]) {
        const b = 1 << g[i];
        if ((rowM[ROW(i)] | colM[COL(i)] | boxM[BOX(i)]) & b) st.ok = false;
        g[i] = 0;
        place(st, i, Math.abs(grid[i]));
      }
    return st;
  }
  function place(st, i, d) {
    const b = 1 << d;
    st.g[i] = d;
    st.rowM[ROW(i)] |= b;
    st.colM[COL(i)] |= b;
    st.boxM[BOX(i)] |= b;
    if (st.cs && st.cageOf[i] >= 0) {
      const c = st.cs[st.cageOf[i]];
      if (c.used & b) st.ok = false;
      c.used |= b;
    }
  }
  function unplace(st, i) {
    const d = st.g[i],
      b = 1 << d;
    st.g[i] = 0;
    st.rowM[ROW(i)] &= ~b;
    st.colM[COL(i)] &= ~b;
    st.boxM[BOX(i)] &= ~b;
    if (st.cs && st.cageOf[i] >= 0) {
      const c = st.cs[st.cageOf[i]];
      c.used &= ~b;
    }
  }
  function cand(st, i) {
    let m = ALL & ~(st.rowM[ROW(i)] | st.colM[COL(i)] | st.boxM[BOX(i)]);
    if (st.cs && st.cageOf[i] >= 0) {
      m &= cageAllow(st.cs[st.cageOf[i]]);
    }
    return m;
  }

  // 回溯解題：limit 解就停；maxNodes 超過就丟 "abort"
  function solve(
    grid,
    { cages = null, limit = 2, random = false, maxNodes = Infinity } = {},
  ) {
    const st = makeState(grid, cages);
    const sols = [];
    if (!st.ok) return sols;
    let nodes = 0;
    const order = (m) => (random ? shuffle(digitsOf(m)) : digitsOf(m));
    const cm = new Int32Array(81);
    // 每一步挑分支最少的選擇：某格的候選數，或某數字在某列 / 行 / 宮 / 籠子裡能放的格子
    const rec = () => {
      if (++nodes > maxNodes) throw new Error("abort");
      let best = -1,
        bm = 0,
        bc = 10;
      for (let i = 0; i < 81; i++)
        if (!st.g[i])
          cm[i] = ALL & ~(st.rowM[ROW(i)] | st.colM[COL(i)] | st.boxM[BOX(i)]);
      // 籠子：只留「剩下的數字都還有格子可放」的組合
      if (st.cs)
        for (let k = 0; k < st.cs.length; k++) {
          const c = st.cs[k];
          let room = 0,
            allow = 0,
            must = ALL;
          for (const i of st.cells[k]) if (!st.g[i]) room |= cm[i];
          for (const combo of COMBOS[c.size][c.sum])
            if ((combo & c.used) === c.used && !(combo & ~c.used & ~room))
              ((allow |= combo), (must &= combo));
          if (!allow) return false;
          c.allow = allow & ~c.used;
          c.must = must & ~c.used;
          for (const i of st.cells[k]) if (!st.g[i]) cm[i] &= c.allow;
        }
      for (let i = 0; i < 81; i++) {
        if (st.g[i]) continue;
        const c = popc(cm[i]);
        if (!c) return false;
        if (c < bc) ((bc = c), (bm = cm[i]), (best = i));
      }
      if (best < 0) {
        sols.push(Array.from(st.g));
        return sols.length >= limit;
      }
      let digit = 0,
        spots = null;
      const scan = (cells, need) => {
        for (let d = 1; d <= 9 && bc > 1; d++) {
          if (!(need & (1 << d))) continue;
          const at = [];
          for (const i of cells) if (!st.g[i] && cm[i] & (1 << d)) at.push(i);
          if (!at.length) return false;
          if (at.length < bc) ((bc = at.length), (digit = d), (spots = at));
        }
        return true;
      };
      if (bc > 1)
        for (const u of UNITS) {
          let have = 0;
          for (const i of u) if (st.g[i]) have |= 1 << st.g[i];
          if (!scan(u, ALL & ~have)) return false;
        }
      if (bc > 1 && st.cs)
        for (let k = 0; k < st.cs.length; k++) {
          if (!scan(st.cells[k], st.cs[k].must)) return false;
        }
      if (spots) {
        for (const i of random ? shuffle(spots) : spots) {
          place(st, i, digit);
          const done = rec();
          unplace(st, i);
          if (done) return true;
        }
        return false;
      }
      for (const d of order(bm)) {
        place(st, best, d);
        const done = rec();
        unplace(st, best);
        if (done) return true;
      }
      return false;
    };
    rec();
    return sols;
  }

  const fullGrid = () =>
    solve(Array(81).fill(0), { limit: 1, random: true })[0];

  // 只用唯一候選數（naked single）與隱性唯一解（hidden single）能不能解完
  function singlesSolve(grid) {
    const st = makeState(grid, null);
    for (let progress = true; progress; ) {
      progress = false;
      for (let i = 0; i < 81; i++) {
        if (st.g[i]) continue;
        const m = cand(st, i);
        if (!m) return false;
        if (popc(m) === 1) {
          place(st, i, digitsOf(m)[0]);
          progress = true;
        }
      }
      for (const u of UNITS)
        for (let d = 1; d <= 9; d++) {
          let at = -1,
            n = 0,
            have = false;
          for (const i of u) {
            if (st.g[i] === d) have = true;
            else if (!st.g[i] && cand(st, i) & (1 << d)) ((at = i), n++);
          }
          if (!have && n === 1) {
            place(st, at, d);
            progress = true;
          }
        }
    }
    return st.g.every((v) => v);
  }

  // 提示：依目前盤面（只含正確數字）找下一步；回傳 { i, d, why }
  function sudokuHint(grid, solution, cages, prefer = -1) {
    const st = makeState(grid, cages);
    for (let i = 0; i < 81; i++) {
      if (st.g[i]) continue;
      const m = cand(st, i);
      if (popc(m) === 1) return { i, d: solution[i], why: "naked" };
    }
    const names = ["橫列", "直行", "宮"];
    for (let k = 0; k < 27; k++)
      for (let d = 1; d <= 9; d++) {
        let at = -1,
          n = 0,
          have = false;
        for (const i of UNITS[k]) {
          if (st.g[i] === d) have = true;
          else if (!st.g[i] && cand(st, i) & (1 << d)) ((at = i), n++);
        }
        if (!have && n === 1)
          return { i: at, d, why: "hidden", unit: names[(k / 9) | 0] };
      }
    let best = -1,
      bc = 10;
    if (prefer === -2) return { why: "reveal" };
    if (prefer >= 0 && !st.g[prefer]) best = prefer;
    else
      for (let i = 0; i < 81; i++) {
        if (st.g[i]) continue;
        const c = popc(cand(st, i));
        if (c < bc) ((bc = c), (best = i));
      }
    return best < 0 ? null : { i: best, d: solution[best], why: "reveal" };
  }

  // ------------------------------------------------------------ 殺手數獨：邏輯解題（分級、提示用）
  // 總和限制 { cells, sum, cage }：真的籠子（cage: true），或 45 法則推出來的虛擬籠子
  const sameUnit = (a, b) =>
    ROW(a) === ROW(b) || COL(a) === COL(b) || BOX(a) === BOX(b);
  const UNIT_NAME = (k) =>
    `第 ${(k % 9) + 1} ${["橫列", "直行", "宮"][(k / 9) | 0]}`;
  // 45 法則：區域（1 個單位，或 2–3 條相鄰的橫列 / 直行）總和 = 45 × 單位數
  //   innies：區域裡、不屬於「完整落在區域內的籠子」的格子，總和 = 45k − 內部籠子總和
  //   outies：跨出區域的籠子伸出去的格子，總和 = 這些籠子總和 − innies 總和
  function rule45(cages) {
    const regions = [];
    for (let k = 0; k < 27; k++)
      regions.push({ cells: UNITS[k], n: 1, name: UNIT_NAME(k) });
    for (const base of [0, 9])
      for (const len of [2, 3])
        for (let a = 0; a + len <= 9; a++) {
          const cells = [];
          for (let k = a; k < a + len; k++) cells.push(...UNITS[base + k]);
          const kind = base ? "直行" : "橫列";
          regions.push({
            cells,
            n: len,
            name: `第 ${a + 1}–${a + len} ${kind}`,
          });
        }
    const out = [],
      seen = new Set();
    for (const R of regions) {
      const inR = new Set(R.cells);
      let sin = 0,
        spart = 0;
      const innies = [],
        outies = [];
      for (const c of cages) {
        const k = c.cells.filter((i) => inR.has(i)).length;
        if (!k) continue;
        if (k === c.cells.length) sin += c.sum;
        else {
          spart += c.sum;
          for (const i of c.cells) (inR.has(i) ? innies : outies).push(i);
        }
      }
      const isum = 45 * R.n - sin;
      for (const [cells, sum, kind] of [
        [innies, isum, "in"],
        [outies, spart - isum, "out"],
      ]) {
        if (!cells.length || cells.length > 4) continue;
        const key = cells
          .slice()
          .sort((a, b) => a - b)
          .join(",");
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          cells,
          sum,
          cage: false,
          kind,
          region: R.name,
          n: R.n,
          inner: sin,
        });
      }
    }
    return out;
  }
  // 依候選數列出某個總和限制所有可能的填法（同一單位的兩格不能相同）；回傳每格可用數字與必含數字
  function consScan(con, cand) {
    const cells = con.cells
        .slice()
        .sort((a, b) => popc(cand[a]) - popc(cand[b])),
      n = cells.length,
      can = new Int32Array(n),
      pick = new Int8Array(n);
    let must = ALL,
      any = false;
    const lo = cells.map((i) => digitsOf(cand[i])[0] || 10),
      hi = cells.map((i) => digitsOf(cand[i]).pop() || 0);
    const rest = (j, f) => {
      let t = 0;
      for (let k = j; k < n; k++) t += f[k];
      return t;
    };
    const rec = (j, sum) => {
      if (j === n) {
        if (sum !== con.sum) return;
        any = true;
        let m = 0;
        for (let k = 0; k < n; k++)
          ((can[k] |= 1 << pick[k]), (m |= 1 << pick[k]));
        must &= m;
        return;
      }
      const left = con.sum - sum;
      if (left < rest(j, lo) || left > rest(j, hi)) return;
      for (const d of digitsOf(cand[cells[j]])) {
        let ok = true;
        for (let k = 0; k < j; k++)
          if (pick[k] === d && (con.cage || sameUnit(cells[k], cells[j]))) {
            ok = false;
            break;
          }
        if (!ok) continue;
        pick[j] = d;
        rec(j + 1, sum + d);
      }
    };
    rec(0, 0);
    const allow = new Map();
    cells.forEach((i, k) => allow.set(i, any ? can[k] : 0));
    return { allow, must: any ? must : 0, cells };
  }
  // 邏輯解題：level 1 = 唯一候選 / 隱性唯一 / 籠子組合 / 區塊排除 / 數對；level 2 再加 45 法則
  function killerLogic(cages, level, grid = null, virt = null) {
    const cand = new Int32Array(81).fill(ALL);
    const cons = cages.map((c) => ({ cells: c.cells, sum: c.sum, cage: true }));
    if (level >= 2) cons.push(...(virt || rule45(cages)));
    let bad = false;
    const elim = (i, m) => {
      if (!(cand[i] & m)) return false;
      cand[i] &= ~m;
      if (!cand[i]) bad = true;
      return true;
    };
    const set = (i, d) => {
      cand[i] = 1 << d;
    };
    if (grid) for (let i = 0; i < 81; i++) if (grid[i]) set(i, grid[i]);
    for (let changed = true; changed && !bad; ) {
      changed = false;
      // 唯一候選：從同列 / 行 / 宮 / 籠子刪掉
      for (let i = 0; i < 81; i++)
        if (popc(cand[i]) === 1)
          for (const j of PEERS[i]) changed = elim(j, cand[i]) || changed;
      for (const c of cages)
        for (const i of c.cells)
          if (popc(cand[i]) === 1)
            for (const j of c.cells)
              if (j !== i) changed = elim(j, cand[i]) || changed;
      if (bad) break;
      // 隱性唯一
      for (const u of UNITS)
        for (let d = 1; d <= 9; d++) {
          const at = u.filter((i) => cand[i] & (1 << d));
          if (!at.length) bad = true;
          else if (at.length === 1 && popc(cand[at[0]]) > 1)
            (set(at[0], d), (changed = true));
        }
      if (bad) break;
      // 籠子組合（含 45 法則的虛擬籠子）＋必含數字的區塊排除
      for (const con of cons) {
        const r = consScan(con, cand);
        for (const [i, m] of r.allow) changed = elim(i, ALL & ~m) || changed;
        if (bad) break;
        if (
          !con.cage &&
          !con.cells.every((a) =>
            con.cells.every((b) => a === b || sameUnit(a, b)),
          )
        )
          continue;
        for (const d of digitsOf(r.must)) {
          const at = con.cells.filter((i) => cand[i] & (1 << d));
          for (const u of UNITS)
            if (at.every((i) => u.includes(i)))
              for (const j of u)
                if (!con.cells.includes(j))
                  changed = elim(j, 1 << d) || changed;
        }
      }
      if (bad) break;
      // 區塊排除（pointing / claiming）
      for (let b = 18; b < 27; b++)
        for (let d = 1; d <= 9; d++) {
          const at = UNITS[b].filter(
            (i) => cand[i] & (1 << d) && popc(cand[i]) > 1,
          );
          if (at.length < 2) continue;
          for (const k of [ROW, COL]) {
            if (!at.every((i) => k(i) === k(at[0]))) continue;
            const line = k === ROW ? UNITS[ROW(at[0])] : UNITS[9 + COL(at[0])];
            for (const j of line)
              if (BOX(j) !== b - 18) changed = elim(j, 1 << d) || changed;
          }
        }
      for (let l = 0; l < 18; l++)
        for (let d = 1; d <= 9; d++) {
          const at = UNITS[l].filter((i) => cand[i] & (1 << d));
          if (at.length < 2 || !at.every((i) => BOX(i) === BOX(at[0])))
            continue;
          for (const j of UNITS[18 + BOX(at[0])])
            if (!UNITS[l].includes(j)) changed = elim(j, 1 << d) || changed;
        }
      // 數對（naked pair）
      for (const u of UNITS)
        for (let a = 0; a < 9; a++) {
          const m = cand[u[a]];
          if (popc(m) !== 2) continue;
          for (let b = a + 1; b < 9; b++)
            if (cand[u[b]] === m)
              for (const j of u)
                if (j !== u[a] && j !== u[b]) changed = elim(j, m) || changed;
        }
    }
    return { solved: !bad && cand.every((m) => popc(m) === 1), bad, cand };
  }

  // 殺手數獨的提示：籠子組合 → 隱性唯一 → 45 法則 → 直接揭曉
  function killerHint(grid, solution, cages, prefer = -1) {
    const simple = sudokuHint(grid, solution, cages, -2);
    if (simple && simple.why !== "reveal") return simple;
    const r1 = killerLogic(cages, 1, grid);
    if (!r1.bad) {
      const order =
        prefer >= 0 ? [prefer, ...Array(81).keys()] : [...Array(81).keys()];
      for (const i of order)
        if (
          !grid[i] &&
          popc(r1.cand[i]) === 1 &&
          r1.cand[i] === 1 << solution[i]
        )
          return { i, d: solution[i], why: "cage" };
    }
    for (const v of rule45(cages)) {
      const open = v.cells.filter((i) => !grid[i]);
      if (open.length !== 1) continue;
      const i = open[0];
      const known = v.cells.reduce((t, j) => t + (grid[j] || 0), 0);
      return {
        i,
        d: solution[i],
        why: "rule45",
        region: v.region,
        kind: v.kind,
        n: v.n,
        inner: v.inner,
        total: v.sum,
        known,
      };
    }
    return sudokuHint(grid, solution, cages, prefer);
  }

  // ------------------------------------------------------------ 數獨
  function genSudoku() {
    let best = null;
    for (let tries = 0; tries < 12; tries++) {
      const sol = fullGrid();
      const p = sol.slice();
      for (const i of shuffle([...Array(81).keys()])) {
        const v = p[i];
        p[i] = 0;
        if (solve(p, { limit: 2 }).length !== 1) p[i] = v;
      }
      const clues = p.filter(Boolean).length;
      const hard = !singlesSolve(p);
      if (
        !best ||
        (hard && !best.hard) ||
        (hard === best.hard && clues < best.clues)
      )
        best = { puzzle: p, solution: sol, clues, hard };
      if (hard && clues <= 25) break;
    }
    // 稍微放水：在「仍然不能只靠 singles 解完」的前提下補回提示，直到約 30 格
    const p = best.puzzle;
    for (const i of shuffle([...Array(81).keys()])) {
      if (p.filter(Boolean).length >= 30) break;
      if (p[i]) continue;
      p[i] = best.solution[i];
      if (best.hard && singlesSolve(p)) p[i] = 0;
    }
    return { puzzle: p, solution: best.solution };
  }

  // ------------------------------------------------------------ 殺手數獨
  // 在 free 的格子上長出新籠子（2–5 格、籠內數字不重複），寫回 cageOf
  function growCages(sol, cageOf, free, next) {
    const sizes = [2, 2, 2, 2, 3, 3, 3, 3, 4, 5];
    const cages = new Map();
    for (const start of shuffle(free)) {
      if (cageOf[start] >= 0) continue;
      const k = next++,
        target = sizes[rand(sizes.length)];
      const cells = [start];
      let used = 1 << sol[start];
      cageOf[start] = k;
      while (cells.length < target) {
        const opts = [];
        for (const c of cells)
          for (const n of NB4(c))
            if (cageOf[n] < 0 && !(used & (1 << sol[n]))) opts.push(n);
        if (!opts.length) break;
        const n = opts[rand(opts.length)];
        cells.push(n);
        cageOf[n] = k;
        used |= 1 << sol[n];
      }
      cages.set(k, cells);
    }
    return next;
  }
  function cagesFrom(sol, cageOf) {
    const m = new Map();
    for (let i = 0; i < 81; i++) {
      if (!m.has(cageOf[i])) m.set(cageOf[i], []);
      m.get(cageOf[i]).push(i);
    }
    // 單格籠子盡量併進隔壁的籠子
    for (const [k, cells] of m) {
      if (cells.length !== 1) continue;
      const i = cells[0];
      const host = shuffle(NB4(i))
        .map((n) => cageOf[n])
        .find((h) => {
          const hc = m.get(h);
          return (
            h !== k &&
            hc.length &&
            hc.length < 6 &&
            !hc.some((c) => sol[c] === sol[i])
          );
        });
      if (host === undefined) continue;
      m.get(host).push(i);
      cageOf[i] = host;
      m.set(k, []);
    }
    return [...m.values()]
      .filter((c) => c.length)
      .map((cells) => ({
        cells: cells.sort((a, b) => a - b),
        sum: cells.reduce((s, i) => s + sol[i], 0),
      }));
  }
  // expert（參考 sudoku.com）：開局一個數字都不給；只靠基本技巧解不完，加上 45 法則就能解完（不用猜）
  function genKiller() {
    let fallback = null;
    const t0 = Date.now();
    for (let tries = 0; tries < 400 && Date.now() - t0 < 20000; tries++) {
      const sol = fullGrid();
      const cageOf = new Int16Array(81).fill(-1);
      let next = growCages(sol, cageOf, [...Array(81).keys()], 0);
      // 有兩組解 → 把兩解不同的格子所在的籠子拆掉重長，直到唯一解
      for (let fix = 0; fix < 30; fix++) {
        const cages = cagesFrom(sol, cageOf);
        let sols;
        try {
          sols = solve(Array(81).fill(0), { cages, limit: 2, maxNodes: 40000 });
        } catch {
          break; // 解太久 → 換一盤
        }
        if (sols.length === 1) {
          const game = { cages, puzzle: Array(81).fill(0), solution: sol };
          if (!killerLogic(cages, 2).solved) break; // 要猜才解得完 → 換一盤
          if (!killerLogic(cages, 1).solved) return game;
          fallback = fallback || game;
          break;
        }
        const diff = new Set();
        for (let i = 0; i < 81; i++)
          if (sols[0][i] !== sols[1][i]) diff.add(cageOf[i]);
        const free = [];
        for (let i = 0; i < 81; i++)
          if (diff.has(cageOf[i])) (free.push(i), (cageOf[i] = -1));
        next = growCages(sol, cageOf, free, next);
      }
    }
    if (fallback) return fallback;
    throw new Error("killer generation failed");
  }

  // ------------------------------------------------------------ 數織
  // line: -1 未知 / 0 空 / 1 塗黑；回傳推得的新 line，矛盾回傳 null
  function lineSolve(clue, line) {
    const n = line.length,
      k = clue.length;
    const canE = (i) => line[i] !== 1,
      canF = (i) => line[i] !== 0;
    const runF = new Int32Array(n + 1); // runF[i] = 從 i 往右連續可塗格數
    for (let i = n - 1; i >= 0; i--) runF[i] = canF(i) ? runF[i + 1] + 1 : 0;
    const fw = [...Array(n + 1)].map(() => new Uint8Array(k + 1));
    const bw = [...Array(n + 2)].map(() => new Uint8Array(k + 1));
    fw[0][0] = 1;
    for (let i = 1; i <= n; i++)
      for (let j = 0; j <= k; j++) {
        let v = canE(i - 1) && fw[i - 1][j];
        if (!v && j > 0) {
          const L = clue[j - 1],
            s = i - L;
          if (s >= 0 && runF[s] >= L)
            v = s === 0 ? j === 1 : canE(s - 1) && fw[s - 1][j - 1];
        }
        fw[i][j] = v ? 1 : 0;
      }
    if (!fw[n][k]) return null;
    bw[n][k] = 1;
    bw[n + 1][k] = 1;
    for (let i = n - 1; i >= 0; i--)
      for (let j = k; j >= 0; j--) {
        let v = canE(i) && bw[i + 1][j];
        if (!v && j < k) {
          const L = clue[j],
            e = i + L;
          if (e <= n && runF[i] >= L)
            v = e === n ? j + 1 === k : canE(e) && bw[e + 1][j + 1];
        }
        bw[i][j] = v ? 1 : 0;
      }
    const empt = new Uint8Array(n),
      fill = new Int32Array(n + 1);
    for (let i = 0; i < n; i++)
      if (canE(i))
        for (let j = 0; j <= k; j++) if (fw[i][j] && bw[i + 1][j]) empt[i] = 1;
    for (let j = 0; j < k; j++) {
      const L = clue[j];
      for (let s = 0; s + L <= n; s++) {
        if (runF[s] < L) continue;
        const pre = s === 0 ? j === 0 : canE(s - 1) && fw[s - 1][j];
        const e = s + L;
        const suf = e === n ? j + 1 === k : canE(e) && bw[e + 1][j + 1];
        if (pre && suf) (fill[s]++, fill[e]--);
      }
    }
    const out = line.slice();
    for (let i = 0, run = 0; i < n; i++) {
      run += fill[i];
      const f = run > 0,
        e = empt[i] === 1;
      if (!f && !e) return null;
      out[i] = f && e ? -1 : f ? 1 : 0;
    }
    return out;
  }
  const runsOf = (cells) => {
    const out = [];
    let r = 0;
    for (const v of cells) {
      if (v === 1) r++;
      else if (r) (out.push(r), (r = 0));
    }
    if (r) out.push(r);
    return out;
  };
  const rowOf = (g, W, r) => g.slice(r * W, r * W + W);
  const colOf = (g, W, H, c) => [...Array(H)].map((_, r) => g[r * W + c]);
  // 逐行推理到不能再推；step=true 時只推一行就停（給提示用）
  function nonoPropagate(rows, cols, grid, step = false) {
    const H = rows.length,
      W = cols.length,
      g = grid.slice();
    nonoPropagate.rounds = 0;
    for (let changed = true; changed; nonoPropagate.rounds++) {
      changed = false;
      for (let r = 0; r < H; r++) {
        const cur = rowOf(g, W, r),
          nx = lineSolve(rows[r], cur);
        if (!nx) return null;
        const diff = nx.findIndex((v, c) => v !== cur[c]);
        if (diff < 0) continue;
        nx.forEach((v, c) => (g[r * W + c] = v));
        if (step)
          return { grid: g, line: { kind: "row", idx: r }, at: r * W + diff };
        changed = true;
      }
      for (let c = 0; c < W; c++) {
        const cur = colOf(g, W, H, c),
          nx = lineSolve(cols[c], cur);
        if (!nx) return null;
        const diff = nx.findIndex((v, r) => v !== cur[r]);
        if (diff < 0) continue;
        nx.forEach((v, r) => (g[r * W + c] = v));
        if (step)
          return { grid: g, line: { kind: "col", idx: c }, at: diff * W + c };
        changed = true;
      }
    }
    return step ? null : g;
  }
  // 填色比例略低、多出幾盤，挑「推理輪數」排第五多的那盤：仍要推幾輪，但不會太卡
  function genNonogram(W = 15, H = 15) {
    const found = [];
    for (let tries = 0; found.length < 8 && tries < 4000; tries++) {
      const p = 0.53 + Math.random() * 0.06;
      const sol = [...Array(W * H)].map(() => (Math.random() < p ? 1 : 0));
      const rows = [...Array(H)].map((_, r) => runsOf(rowOf(sol, W, r)));
      const cols = [...Array(W)].map((_, c) => runsOf(colOf(sol, W, H, c)));
      const g = nonoPropagate(rows, cols, Array(W * H).fill(-1));
      if (!g || g.some((v) => v < 0)) continue;
      found.push({
        W,
        H,
        rows,
        cols,
        solution: sol,
        rounds: nonoPropagate.rounds,
      });
    }
    if (!found.length) throw new Error("nonogram generation failed");
    found.sort((a, b) => b.rounds - a.rounds);
    const best = found[Math.min(4, found.length - 1)];
    delete best.rounds;
    return best;
  }

  // ------------------------------------------------------------ 踩地雷
  const msNbrs = (W, H, i) => {
    const r = (i / W) | 0,
      c = i % W,
      out = [];
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        const y = r + dr,
          x = c + dc;
        if ((dr || dc) && y >= 0 && y < H && x >= 0 && x < W)
          out.push(y * W + x);
      }
    return out;
  };
  const msNumbers = (W, H, mines) =>
    mines.map((m, i) =>
      m ? -1 : msNbrs(W, H, i).filter((j) => mines[j]).length,
    );
  // 從目前已知（open 已翻開、known 已確定是雷）找出能確定的格子
  // 回傳 [{ i, mine, from }]；from 是推出這格的數字格（全盤雷數推得的為空陣列）；all=false 找到一個就停
  function msDeduce(W, H, N, num, open, known, all = false) {
    const out = [],
      seen = new Set();
    const push = (i, mine, from) => {
      if (seen.has(i)) return;
      seen.add(i);
      out.push({ i, mine, from });
    };
    const cons = [],
      consOf = new Map();
    for (let i = 0; i < W * H; i++) {
      if (!open[i] || num[i] <= 0) continue;
      const nb = msNbrs(W, H, i),
        unk = nb.filter((j) => !open[j] && !known[j]);
      if (!unk.length) continue;
      const need = num[i] - nb.filter((j) => known[j]).length;
      if (need === 0 || need === unk.length) {
        unk.forEach((j) => push(j, need > 0, [i]));
        if (!all) return out;
        continue;
      }
      const k = cons.length;
      cons.push({ i, unk, need, set: new Set(unk) });
      for (const j of unk) {
        if (!consOf.has(j)) consOf.set(j, []);
        consOf.get(j).push(k);
      }
    }
    if (out.length) return out;
    // 子集：A 的未知格全都在 B 裡 → B 多出來的格子有 B.need − A.need 顆雷
    for (const A of cons) {
      const near = new Set(A.unk.flatMap((j) => consOf.get(j)));
      for (const kb of near) {
        const B = cons[kb];
        if (
          B === A ||
          B.unk.length <= A.unk.length ||
          !A.unk.every((j) => B.set.has(j))
        )
          continue;
        const rest = B.unk.filter((j) => !A.set.has(j)),
          d = B.need - A.need;
        if (d === 0 || d === rest.length) {
          rest.forEach((j) => push(j, d > 0, [A.i, B.i]));
          if (!all) return out;
        }
      }
    }
    if (out.length) return out;
    // 全盤雷數：雷都找到了 → 其他都安全；剩下的格子數剛好等於剩下的雷數 → 全是雷
    let unk = [],
      found = 0;
    for (let i = 0; i < W * H; i++)
      if (known[i]) found++;
      else if (!open[i]) unk.push(i);
    if (unk.length && (found === N || unk.length === N - found))
      unk.forEach((i) => push(i, found < N, []));
    return out;
  }
  // 翻開一格；是 0 就往外擴散。回傳新翻開的格子
  function msOpen(W, H, num, open, i) {
    const got = [],
      st = [i];
    while (st.length) {
      const j = st.pop();
      if (open[j]) continue;
      open[j] = 1;
      got.push(j);
      if (num[j] === 0)
        for (const n of msNbrs(W, H, j)) if (!open[n]) st.push(n);
    }
    return got;
  }
  function genMinesweeper(W = 30, H = 16, N = 99) {
    for (let tries = 0; tries < 20000; tries++) {
      // 起始格不靠邊，周圍 3×3 沒有雷 → 一開始就會翻開一塊
      const start = (1 + rand(H - 2)) * W + 1 + rand(W - 2);
      const safe = new Set([start, ...msNbrs(W, H, start)]);
      const mines = Array(W * H).fill(0);
      for (const i of shuffle(
        [...Array(W * H).keys()].filter((i) => !safe.has(i)),
      ).slice(0, N))
        mines[i] = 1;
      const num = msNumbers(W, H, mines),
        open = new Uint8Array(W * H),
        known = new Uint8Array(W * H);
      let left = W * H - N - msOpen(W, H, num, open, start).length;
      for (
        let ds;
        left > 0 && (ds = msDeduce(W, H, N, num, open, known, true)).length;
      )
        for (const d of ds)
          if (d.mine) known[d.i] = 1;
          else left -= msOpen(W, H, num, open, d.i).length;
      if (!left) return { W, H, N, mines, start };
    }
    throw new Error("minesweeper generation failed");
  }

  const G = {
    sudoku: {
      generate: genSudoku,
      hint: (g, s, p) => sudokuHint(g, s, null, p),
    },
    killer: {
      generate: genKiller,
      hint: killerHint,
      logic: killerLogic,
    },
    nonogram: {
      generate: genNonogram,
      propagate: nonoPropagate,
      runsOf,
      lineSolve,
    },
    minesweeper: {
      generate: genMinesweeper,
      nbrs: msNbrs,
      numbers: msNumbers,
      deduce: msDeduce,
      open: msOpen,
    },
    peers: PEERS,
    box: BOX,
  };
  // 一般 <script> 載入時掛在 window；當 Web Worker 跑時，收到遊戲名稱就出題回傳
  if (typeof window !== "undefined") window.SH_GAMES = G;
  else
    self.onmessage = (e) => {
      try {
        self.postMessage({ ok: true, game: G[e.data].generate() });
      } catch (err) {
        self.postMessage({ ok: false, error: String(err.message || err) });
      }
    };
})();
