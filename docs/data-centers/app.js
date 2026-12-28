/* Gráficos e lista de discursos. Os números vêm todos de data.js. */
{
  const D = window.DADOS;
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#2B35E3", PAPER = "#F6E6EC", PERI = "#AAB6F4", RED = "#E5432D", REDT = "#C5301C";
  const POS = { C: ["crítica", RED], R: ["com condições", PERI], N: ["neutra ou técnica", "url(#hx)"], F: ["favorável", INK] };
  const CATS = {
    A: ["Moratória ou proibição", RED], B: ["Cortar apoios ou tributar", RED],
    C: ["Conta da luz e rede elétrica", PERI], D: ["Medir e divulgar consumos", PERI],
    E: ["Território e regras locais", PERI], F: ["Promover ou proteger", INK],
  };
  const TEMAS = { invest: "Investimento e emprego", just: "Justiça e transparência", amb: "Ambiente e território", habit: "Habitação", energia: "Energia e água", sober: "Soberania e privacidade", publico: "Dinheiro público" };
  const MES = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];
  const $ = (s, r = document) => r.querySelector(s);
  const data = (iso) => { const [y, m, d] = iso.split("-"); return `${+d} ${MES[m - 1]} ${y}`; };

  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) n.setAttribute(k, v);
    n.append(...kids.filter((k) => k != null));
    return n;
  }
  function s(tag, attrs = {}, txt) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (txt != null) n.textContent = txt;
    return n;
  }
  function svg(w, h, label) {
    const r = s("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": label });
    const defs = s("defs");
    const p = s("pattern", { id: "hx", width: 5, height: 5, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    p.append(s("rect", { width: 5, height: 5, fill: PAPER }), s("line", { x1: 0, y1: 0, x2: 0, y2: 5, stroke: INK, "stroke-width": 1.6 }));
    defs.append(p); r.append(defs);
    return r;
  }

  /* legenda flutuante */
  const tip = $("#tip");
  function showTip(x, y, title, body) {
    tip.replaceChildren(el("b", {}, title), body || "");
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)) + "px";
    tip.style.top = (y - h - 16 < 60 ? y + 20 : y - h - 16) + "px";
    tip.style.opacity = 1;
  }
  const hideTip = () => { tip.style.opacity = 0; };
  addEventListener("scroll", hideTip, { passive: true });
  function hover(node, fn) {
    node.addEventListener("pointermove", (e) => { const r = fn(e); r ? showTip(e.clientX, e.clientY, r[0], r[1]) : hideTip(); });
    node.addEventListener("pointerdown", (e) => { const r = fn(e); if (r) showTip(e.clientX, e.clientY, r[0], r[1]); });
    node.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hideTip(); });
  }
  const local = (e, svgNode) => { const b = svgNode.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

  /* desenha à largura real e volta a desenhar quando ela muda */
  function plot(id, draw) {
    const host = document.getElementById(id);
    if (!host) return;
    let last = 0;
    const go = () => { const w = Math.floor(host.clientWidth); if (w && w !== last) { last = w; host.replaceChildren(draw(w)); } };
    go();
    new ResizeObserver(go).observe(host);
  }
  function tabela(id, cols, rows) {
    const host = document.getElementById(id);
    const t = el("table", {}, el("thead", {}, el("tr", {}, ...cols.map((c, i) => el("th", { class: i ? "n" : null, scope: "col" }, c)))),
      el("tbody", {}, ...rows.map((r) => el("tr", {}, ...r.map((c, i) => el("td", { class: i ? "n" : null }, String(c)))))));
    host.append(el("summary", {}, "Ver os números em tabela"), el("div", { class: "scroll" }, t));
  }

  /* ---------- hemiciclos da abertura ---------- */
  function lugares(n, passo) {
    const k = Math.sqrt((2 * n) / (Math.PI * (1 - 0.35 ** 2)));
    const R = k * passo, r0 = 0.35 * R, filas = Math.max(2, Math.round((R - r0) / passo) + 1);
    const raios = Array.from({ length: filas }, (_, i) => r0 + ((R - r0) * i) / (filas - 1));
    const soma = raios.reduce((a, b) => a + b, 0);
    const cont = raios.map((r) => Math.floor((n * r) / soma));
    let falta = n - cont.reduce((a, b) => a + b, 0);
    for (let i = filas - 1; falta > 0; i = (i - 1 + filas) % filas, falta--) cont[i]++;
    const pts = [];
    raios.forEach((r, i) => { for (let j = 0; j < cont[i]; j++) pts.push([Math.PI * (1 - (j + 0.5) / cont[i]), r]); });
    pts.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    return { R, raios, pts };
  }
  plot("hemi", (W) => {
    const ord = ["C", "R", "N", "F"];
    const us = [...D.seats].sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    const pt = [...D.pt25].map((r) => [r.pos, r.w, r.p, "", r.d]).sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    const probeU = lugares(us.length, 1).R, probeP = lugares(pt.length, 1).R;
    const passo = W / (2 * probeU + 2 * probeP + 3.4), raio = passo * 0.4;
    const A = lugares(us.length, passo), B = lugares(pt.length, passo);
    const H = A.R + raio * 1.5 + 8, y0 = H - 4;
    const g = svg(W, H, "Dois hemiciclos à mesma escala. Congresso dos EUA, 2025 e 2026: 250 intervenções, 71 críticas, 68 com condições, 80 neutras e 31 favoráveis. Assembleia da República, 2021 a 2026: 25 intervenções, 9 críticas, 5 com condições, 3 neutras e 8 favoráveis.");
    const all = [];
    for (const [L, seats, cx] of [[A, us, A.R + raio + 2], [B, pt, W - B.R - raio - 2]]) {
      L.raios.forEach((r) => g.append(s("path", { d: `M${cx - r},${y0} A${r},${r} 0 0 1 ${cx + r},${y0}`, fill: "none", stroke: PERI, "stroke-width": 1 })));
      L.pts.forEach(([t, r], i) => {
        const x = cx + r * Math.cos(t), y = y0 - r * Math.sin(t) - raio * 0.4, q = seats[i];
        g.append(s("circle", { cx: x, cy: y, r: raio, fill: q[0] === "N" ? PAPER : POS[q[0]][1], stroke: INK, "stroke-width": W < 600 ? 0.8 : 1.5 }));
        all.push([x, y, q]);
      });
    }
    hover(g, (e) => {
      const [mx, my] = local(e, g); let best = null, bd = (passo * 1.1) ** 2;
      for (const p of all) { const d = (p[0] - mx) ** 2 + (p[1] - my) ** 2; if (d < bd) { bd = d; best = p[2]; } }
      return best && [best[1], `${best[2]}${best[3] ? "-" + best[3] : ""} · ${data(best[4])} · ${POS[best[0]][0]}`];
    });
    return g;
  });

  /* ---------- barras anuais ---------- */
  const eixoAnos = (g, x, h, y0, y1, step) => { for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) g.append(s("text", { x: x(y), y: h, "text-anchor": "middle" }, y)); };
  plot("g-ano", (W) => {
    const H = W < 600 ? 300 : 360, m = { l: 0, r: 4, t: 26, b: 26 }, base = H - m.b, max = 282;
    const g = svg(W, H, "Intervenções por ano no Congresso dos EUA com a expressão data center, de 1957 a 2026. Menos de 50 por ano até 2024, 93 em 2025 e 282 em 2026.");
    const bw = (W - m.l - m.r) / D.us_year.length, x = (y) => m.l + (y - 1957 + 0.5) * bw, yy = (v) => base - (v / max) * (base - m.t);
    [100, 200].forEach((v) => { g.append(s("line", { x1: 0, x2: W, y1: yy(v), y2: yy(v), stroke: PERI, "stroke-width": 1 }), s("text", { x: 0, y: yy(v) - 5 }, v)); });
    D.us_year.forEach(([y, n]) => { if (n) g.append(s("rect", { x: x(y) - Math.max(1.5, bw * 0.36), y: yy(n), width: Math.max(3, bw * 0.72), height: base - yy(n), fill: y === 2026 ? RED : INK })); });
    g.append(s("line", { x1: 0, x2: W, y1: base, y2: base, stroke: INK, "stroke-width": 2 }));
    const t26 = s("text", { x: W - bw - 8, y: m.t + 10, "text-anchor": "end", class: "sf" }, "282"); t26.style.fontSize = "30px"; t26.style.fill = REDT; g.append(t26);
    const notas = W < 600 ? [[1974, 32, "1974", "middle"], [2014, 45, "2014", "middle"], [2025, 93, "93", "end"]]
      : [[1957, 1, "1957: ciência", "start"], [1967, 17, "1966–67: National Data Center", "start"], [1974, 32, "1974: Privacy Act", "start"], [2007, 35, "2007: servidores", "middle"], [2014, 45, "2014: consolidação", "middle"], [2025, 93, "93", "end"]];
    const alt = { 1957: 88, 1967: 62, 1974: 28, 2007: 58, 2014: 20, 2025: 6 };
    notas.forEach(([y, n, t, a]) => {
      const up = W < 600 ? 8 : alt[y], yt = yy(n) - up;
      if (up > 12) g.append(s("line", { x1: x(y), x2: x(y), y1: yy(n) - 2, y2: yt + 4, stroke: INK, "stroke-width": 1 }));
      g.append(s("text", { x: a === "end" ? x(y) + bw * 0.4 : a === "start" ? x(y) - 1 : x(y), y: yt, "text-anchor": a }, t));
    });
    eixoAnos(g, x, H - 6, 1960, 2020, W < 600 ? 20 : 10);
    hover(g, (e) => { const [mx] = local(e, g); const i = Math.floor((mx - m.l) / bw), r = D.us_year[i]; return r && [String(r[0]), `${r[1]} ${r[1] === 1 ? "intervenção" : "intervenções"}`]; });
    return g;
  });
  tabela("t-ano", ["Ano", "Intervenções"], D.us_year.filter((r) => r[1]).reverse());

  /* ---------- sentidos ---------- */
  function empilhado(id, linhas, series, rotulo) {
    plot(id, (W) => {
      const lh = 30, gap = 32, lw = W < 600 ? 0 : 118, top = W < 600 ? 20 : 0, step = lh + gap - (W < 600 ? 0 : 12);
      const H = linhas.length * step + 4;
      const g = svg(W, H, rotulo);
      linhas.forEach(([nome, vals, n], i) => {
        const y = i * step + top, tot = Object.values(vals).reduce((a, b) => a + b, 0);
        const t = s("text", { x: 0, y: W < 600 ? y - 6 : y + 20, class: "sf" }, nome); t.style.fontSize = W < 600 ? "17px" : "19px"; g.append(t);
        let x = lw; const w = W - lw - 2;
        series.forEach(([k, lab, fill, tc]) => {
          const v = vals[k] || 0; if (!v) return;
          const ww = (v / tot) * w;
          const r = s("rect", { x, y, width: ww, height: lh, fill, stroke: INK, "stroke-width": 1.5 }); g.append(r);
          hover(r, () => [`${nome}: ${lab}`, `${v} de ${tot} (${Math.round((100 * v) / tot)}%)`]);
          const pc = Math.round((100 * v) / tot);
          if (ww > 44) {
            if (fill.startsWith("url")) g.append(s("rect", { x: x + ww / 2 - 19, y: y + 6, width: 38, height: 18, fill: PAPER }));
            const q = s("text", { x: x + ww / 2, y: y + 20, "text-anchor": "middle" }, pc + "%"); q.style.fill = tc; q.style.fontWeight = 500; q.style.pointerEvents = "none"; g.append(q);
          }
          x += ww;
        });
      });
      return g;
    });
  }
  const S_US = [["ciencia", "arquivo de ciência", PERI, INK], ["vigilancia", "vigilância e privacidade", RED, "#fff"], ["estado", "informática do Estado", "url(#hx)", INK], ["infra", "infraestrutura e energia", INK, PAPER]];
  empilhado("g-sent", Object.entries(D.us_senses).map(([k, v]) => [k, v]), S_US, "O que significava data center em cada época no Congresso dos EUA. Até 2009 dominam a ciência e a informática do Estado; em 2025 e 2026, 95% das menções são sobre infraestrutura e energia.");
  tabela("t-sent", ["Época", "Ciência", "Vigilância", "Estado", "Infraestrutura"], Object.entries(D.us_senses).map(([k, v]) => [k, v.ciencia, v.vigilancia, v.estado, v.infra]));
  const S_PT = [["vigilancia", "serviços de informações e vigilância", RED, "#fff"], ["sigilo", "sigilo de militares e polícias", PERI, INK], ["estado", "informática do Estado", "url(#hx)", INK], ["infra", "infraestrutura e investimento", INK, PAPER]];
  empilhado("g-ptsent", Object.entries(D.pt_senses).map(([k, v]) => [k, v]), S_PT, "O que significava centro de dados em cada época na Assembleia da República. Até 2020 dominam os serviços de informações; de 2021 em diante, a infraestrutura.");

  /* ---------- palavras ---------- */
  const keys = $("#keys");
  Object.entries(D.key).forEach(([era, ws]) => {
    const dd = el("dd");
    ws.forEach(([w, n], i) => { const q = el("span", { title: `${n} intervenções` }, w); q.style.fontSize = Math.max(17, 34 - i * 2.7) + "px"; dd.append(q); });
    keys.append(el("div", {}, el("dt", {}, era), dd));
  });

  /* ---------- por mês ---------- */
  plot("g-mes", (W) => {
    const peq = W < 640, H = peq ? 330 : 400, base = H - 28, topo = peq ? 86 : 96, max = 63;
    const g = svg(W, H, "Intervenções por mês, de janeiro de 2024 a dezembro de 2026. Máximos em setembro de 2026, com 63, novembro, com 42, e dezembro, com 57.");
    const x = (i) => 6 + (i / 35) * (W - 16), y = (v) => base - (v / max) * (base - topo);
    const pts = D.us_month.map((r, i) => [x(i), y(r[1])]);
    [20, 40, 60].forEach((v) => g.append(s("line", { x1: 0, x2: W, y1: y(v), y2: y(v), stroke: PERI, "stroke-width": 1 }), s("text", { x: 0, y: y(v) - 5 }, v)));
    g.append(s("path", { d: `M${pts[0][0]},${base} L${pts.map((p) => p.join()).join(" L")} L${pts[35][0]},${base}Z`, fill: PERI, opacity: 0.55 }));
    g.append(s("path", { d: `M${pts.map((p) => p.join()).join(" L")}`, fill: "none", stroke: INK, "stroke-width": 2.2, "stroke-linejoin": "round" }));
    g.append(s("line", { x1: 0, x2: W, y1: base, y2: base, stroke: INK, "stroke-width": 2 }));
    [[0, "2024"], [12, "2025"], [24, "2026"]].forEach(([i, t]) => { g.append(s("text", { x: x(i), y: H - 8 }, t)); if (i) g.append(s("line", { x1: x(i), x2: x(i), y1: base, y2: base + 7, stroke: INK, "stroke-width": 1.5 })); });
    const N = peq ? [[29, "junho", 28, "end"], [32, "set.: Ratepayer", 16, "end"], [35, "dez.: a lei", 58, "end"]]
      : [[26, "25 mar.: moratória de Sanders", 92, "end"], [29, "24 jun.: moratória na Câmara", 58, "end"], [32, "16 e 30 set.: Ratepayer Protection Act", 18, "end"], [35, "3 dez.: a lei é assinada", 68, "end"]];
    N.forEach(([i, t, up, a]) => {
      const [px, py] = pts[i], ty = Math.max(14, py - up);
      g.append(s("line", { x1: px, x2: px, y1: py - 5, y2: ty + 4, stroke: INK, "stroke-width": 1 }), s("circle", { cx: px, cy: py, r: 5, fill: RED, stroke: PAPER, "stroke-width": 1.5 }), s("text", { x: a === "end" ? px + 3 : px, y: ty, "text-anchor": a }, t));
    });
    const cur = s("line", { y1: topo - 10, y2: base, stroke: RED, "stroke-width": 1.5, opacity: 0 }); g.append(cur);
    hover(g, (e) => { const [mx] = local(e, g); const i = Math.max(0, Math.min(35, Math.round(((mx - 6) / (W - 16)) * 35))); cur.setAttribute("x1", x(i)); cur.setAttribute("x2", x(i)); cur.setAttribute("opacity", 1); const [k, n] = D.us_month[i]; return [`${MES[+k.slice(5) - 1]} ${k.slice(0, 4)}`, `${n} ${n === 1 ? "intervenção" : "intervenções"}`]; });
    g.addEventListener("pointerleave", () => cur.setAttribute("opacity", 0));
    return g;
  });
  tabela("t-mes", ["Mês", "Intervenções"], [...D.us_month].reverse());

  /* ---------- posição por semestre e partido ---------- */
  const SEM = [["2025a", "1.º sem. 25"], ["2025b", "2.º sem. 25"], ["2026a", "1.º sem. 26"], ["2026b", "2.º sem. 26"]];
  function semestres(id, partido, nome) {
    plot(id, (W) => {
      const H = 350, base = H - 44, max = 76, k = (base - 24) / max, cw = W / 4, bw = Math.min(74, cw * 0.72);
      const g = svg(W, H, `${nome}: posição das intervenções por semestre. ` + SEM.map(([q, t]) => `${t}: ` + ["F", "R", "C", "N"].map((p) => `${D.per[partido][q][p] || 0} ${POS[p][0]}`).join(", ")).join(". "));
      SEM.forEach(([q, t], i) => {
        const v = D.per[partido][q], cx = cw * (i + 0.5); let y = base, tot = 0;
        ["C", "R", "F", "N"].forEach((p) => {
          const n = v[p] || 0; if (!n) return; tot += n; const h = n * k; y -= h;
          const r = s("rect", { x: cx - bw / 2, y, width: bw, height: h, fill: POS[p][1], stroke: INK, "stroke-width": 1.5 }); g.append(r);
          hover(r, () => [`${nome}, ${t}`, `${n} ${POS[p][0]}`]);
          if (h > 17) {
            if (p === "N") g.append(s("rect", { x: cx - 14, y: y + h / 2 - 9, width: 28, height: 18, fill: PAPER }));
            const q2 = s("text", { x: cx, y: y + h / 2 + 5, "text-anchor": "middle" }, n); q2.style.fill = p === "F" ? PAPER : p === "C" ? "#fff" : INK; q2.style.fontWeight = 500; q2.style.pointerEvents = "none"; g.append(q2);
          }
        });
        g.append(s("text", { x: cx, y: y - 8, "text-anchor": "middle", class: "sf" }, tot));
        const [a, b] = [t.slice(0, 8), t.slice(9)];
        g.append(s("text", { x: cx, y: base + 18, "text-anchor": "middle" }, a), s("text", { x: cx, y: base + 34, "text-anchor": "middle" }, "20" + b));
      });
      g.append(s("line", { x1: 0, x2: W, y1: base, y2: base, stroke: INK, "stroke-width": 2 }));
      return g;
    });
  }
  semestres("g-rep", "R", "Republicanos"); semestres("g-dem", "D", "Democratas");
  tabela("t-pos", ["Partido e semestre", "Crítica", "Com condições", "Favorável", "Neutra"], [["R", "Republicanos"], ["D", "Democratas"], ["I", "Independente"]].flatMap(([p, n]) => SEM.map(([q, t]) => [`${n}, ${t}`, ...["C", "R", "F", "N"].map((c) => D.per[p][q][c] || 0)])));

  /* ---------- vocabulário por partido ---------- */
  plot("g-voc", (W) => {
    const NM = { agua: "Água", fiscal: "Benefícios fiscais", ambiente: "Ambiente e poluição", territorio: "Comunidades e terra", custos: "Conta da luz", emprego: "Emprego e investimento", energia: "Energia e rede", ia: "IA e China", seguranca: "Segurança e vigilância" };
    const rows = Object.entries(NM).map(([k, n]) => [n, D.voc[k].D, D.voc[k].R]).sort((a, b) => b[1] - b[2] - (a[1] - a[2]));
    const peq = W < 600, lw = peq ? 0 : 220, step = peq ? 56 : 42, H = rows.length * step + 30, x = (v) => lw + 14 + (v / 70) * (W - lw - 30);
    const g = svg(W, H, "Percentagem de intervenções de cada partido em que aparece vocabulário de cada tema, 2025 e 2026. " + rows.map((r) => `${r[0]}: democratas ${Math.round(r[1])}%, republicanos ${Math.round(r[2])}%`).join(". "));
    [0, 20, 40, 60].forEach((v) => g.append(s("line", { x1: x(v), x2: x(v), y1: 0, y2: H - 24, stroke: PERI, "stroke-width": 1 }), s("text", { x: x(v), y: H - 6, "text-anchor": "middle" }, v + "%")));
    rows.forEach(([n, d, r], i) => {
      const y = i * step + (peq ? 38 : 22);
      const t = s("text", { x: 0, y: peq ? y - 18 : y + 5, class: "sa" }, n); if (peq) { t.style.paintOrder = "stroke"; t.style.stroke = PAPER; t.style.strokeWidth = "5px"; } g.append(t);
      g.append(s("line", { x1: x(d), x2: x(r), y1: y, y2: y, stroke: INK, "stroke-width": 2 }));
      [["R", r], ["D", d]].forEach(([p, v]) => {
        const c = s("circle", { cx: x(v), cy: y, r: 12, fill: p === "D" ? INK : PAPER, stroke: INK, "stroke-width": 2 }); g.append(c);
        const q = s("text", { x: x(v), y: y + 4.5, "text-anchor": "middle" }, p); q.style.fill = p === "D" ? PAPER : INK; q.style.fontWeight = 500; q.style.pointerEvents = "none"; g.append(q);
        hover(c, () => [n, `${p === "D" ? "Democratas" : "Republicanos"}: ${Math.round(v)}% das intervenções`]);
      });
    });
    return g;
  });

  /* ---------- as 58 propostas ---------- */
  const lista = $("#bills"), painel = $("#bill-panel");
  function mostra(b, btn) {
    document.querySelectorAll(".bl[aria-pressed=true]").forEach((q) => q.setAttribute("aria-pressed", "false"));
    if (btn) btn.setAttribute("aria-pressed", "true");
    const quem = `${b.s} (${b.p})` + (b.co.length ? ` com ${b.co.length === 1 ? `${b.co[0][0]} (${b.co[0][1]})` : `${b.co.length} subscritores iniciais`}` : "");
    painel.replaceChildren(
      el("p", { class: "mono" }, `${b.n} · ${data(b.d)} · ${CATS[b.c][0].toLowerCase()}`),
      el("p", { class: "t", lang: "en" }, b.t.charAt(0).toUpperCase() + b.t.slice(1) + "."),
      el("p", {}, quem + ". ", el("a", { href: b.u, target: "_blank", rel: "noopener" }, "Ver no Congressional Record")));
  }
  Object.entries(CATS).forEach(([k, [nome, cor]]) => {
    const lado = (ps, cls) => {
      const bs = D.bills.filter((b) => b.c === k && ps.includes(b.p));
      const nodes = bs.map((b) => { const q = el("button", { class: "bl", type: "button", "aria-pressed": "false", "aria-label": `${b.n}, ${b.s}: ${b.t}` }); q.style.background = cor; q.addEventListener("click", () => mostra(b, q)); hover(q, () => [b.n, `${b.s} (${b.p})`]); b.btn = q; return q; });
      const n = el("span", { class: "n" }, String(bs.length));
      return el("div", { class: "side " + cls }, ...(cls === "l" ? [n, ...nodes] : [...nodes, n]));
    };
    lista.append(el("div", { class: "bill-row" }, el("div", { class: "nm" }, nome), el("div", { class: "sides" }, lado("DI", "l"), lado("R", "r"))));
  });
  { const b = D.bills.find((q) => q.n === "S.5889"); mostra(b, b.btn); }

  /* ---------- rede de assinaturas ---------- */
  plot("g-rede", (W) => {
    const peq = W < 640, H = peq ? W * 1.55 : Math.min(760, W * 0.7), m = peq ? 14 : 26;
    const P = {}; for (const [k, [a, b]] of Object.entries(D.netpos)) P[k] = [m + a * (W - 2 * m), m + b * (H - 2 * m)];
    const g = svg(W, H, "Rede de quem assina com quem nas propostas de 2026. O maior grupo junta 63 congressistas em 24 propostas, quase todos democratas; as ligações entre partidos passam por propostas sobre medição, conta da luz e regras locais.");
    const viz = {}, E = [], by = Object.fromEntries(D.bills.map((b) => ["#" + b.n, b]));
    D.bills.forEach((b) => { if (!P["#" + b.n]) return; for (const n of [b.s, ...b.co.map((c) => c[0])]) { E.push(["#" + b.n, n]); (viz["#" + b.n] ||= []).push(n); (viz[n] ||= []).push("#" + b.n); } });
    const ls = E.map(([a, b]) => { const l = s("line", { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: by[a].b ? RED : INK, "stroke-width": by[a].b ? 2.2 : 0.9, opacity: by[a].b ? 0.9 : 0.4 }); g.append(l); return [l, a, b]; });
    const marks = {};
    Object.keys(P).forEach((k) => {
      let c;
      if (k[0] === "#") { const z = peq ? 9 : 12; c = s("rect", { x: P[k][0] - z / 2, y: P[k][1] - z / 2, width: z, height: z, fill: CATS[by[k].c][1], stroke: INK, "stroke-width": 1.5 }); }
      else { const r = (peq ? 3.2 : 4.2) + viz[k].length * (peq ? 0.9 : 1.5), dem = D.people[k] !== "R"; c = s("circle", { cx: P[k][0], cy: P[k][1], r, fill: dem ? INK : PAPER, stroke: dem ? PAPER : INK, "stroke-width": dem ? 1.2 : 2.4 }); }
      g.append(c); marks[k] = c;
    });
    const caixas = Object.keys(P).map((k) => [P[k][0] - 6, P[k][1] - 6, P[k][0] + 6, P[k][1] + 6]);
    const livre = (b) => b[0] > 2 && b[2] < W - 2 && b[1] > 2 && b[3] < H - 2 && !caixas.some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
    const quer = Object.keys(P).filter((k) => k[0] !== "#").sort((a, b) => viz[b].length - viz[a].length || (D.people[b] === "R") - (D.people[a] === "R"));
    let postos = 0; const lim = peq ? 14 : 40;
    for (const k of quer) {
      if (postos >= lim) break;
      const w = k.length * (peq ? 6.2 : 6.7), r = 5 + viz[k].length * 1.5, [px, py] = P[k];
      const longe = viz[k].length > 4 ? [[34, -34, "start"], [-34, -34, "end"], [40, 44, "start"], [-40, 44, "end"], [70, -60, "start"], [-70, -60, "end"], [70, 74, "start"], [30, 96, "start"], [96, 30, "start"], [96, -90, "start"]] : [];
      for (const [dx, dy, a] of [[r + 3, 4, "start"], [-r - 3, 4, "end"], [0, -r - 5, "middle"], [0, r + 13, "middle"], [r, -r - 1, "start"], [-r, -r - 1, "end"], [r, r + 10, "start"], [-r, r + 10, "end"], ...longe]) {
        const x0 = px + dx - (a === "end" ? w : a === "middle" ? w / 2 : 0), b = [x0, py + dy - 10, x0 + w, py + dy + 3];
        if (livre(b)) { if (Math.abs(dy) > 28) g.append(s("line", { x1: px, y1: py, x2: px + dx, y2: py + dy - (dy > 0 ? 9 : -1), stroke: INK, "stroke-width": 1.4 })); const t = s("text", { x: px + dx, y: py + dy, "text-anchor": a, class: "sa" }, k); t.style.fontSize = "12.5px"; t.style.paintOrder = "stroke"; t.style.stroke = PAPER; t.style.strokeWidth = "3px"; t.style.pointerEvents = "none"; g.append(t); caixas.push(b); postos++; break; }
      }
    }
    const perto = (e) => { const [x, y] = local(e, g); let best = null, bd = 26 ** 2; for (const k in P) { const d = (P[k][0] - x) ** 2 + (P[k][1] - y) ** 2; if (d < bd) { bd = d; best = k; } } return best; };
    const luz = (k) => { ls.forEach(([l, a, b]) => l.setAttribute("opacity", k ? (a === k || b === k || (k[0] !== "#" && viz[k].includes(a)) ? 1 : 0.08) : by[a].b ? 0.9 : 0.4)); };
    hover(g, (e) => { const k = perto(e); luz(k); if (!k) return null; return k[0] === "#" ? [k.slice(1), `${CATS[by[k].c][0]}. ${viz[k].length} ${viz[k].length === 1 ? "assinatura" : "assinaturas"}: ${viz[k].slice(0, 6).join(", ")}${viz[k].length > 6 ? "…" : ""}`] : [k, `${D.people[k]} · ${viz[k].map((q) => q.slice(1)).join(", ")}`]; });
    g.addEventListener("pointerleave", () => luz(null));
    return g;
  });

  /* ---------- quem fala mais ---------- */
  D.top.forEach((t) => {
    const u = el("div", { class: "units", "aria-hidden": "true" });
    ["C", "R", "F", "N"].forEach((p) => { for (let i = 0; i < t[p]; i++) { const q = el("i"); q.className = "s" + p; u.append(q); } });
    const d = ["C", "R", "F", "N"].filter((p) => t[p]).map((p) => `${t[p]} ${POS[p][0]}`).join(", ");
    $("#quem").append(el("div", { class: "who-row", title: d }, el("div", { class: "n" }, t.who, el("span", {}, `${t.party}-${t.state}`)), u));
  });
  D.ndc.slice(0, 5).forEach(([n, p, st, k]) => {
    const u = el("div", { class: "units", "aria-label": `${k} intervenções` }); for (let i = 0; i < k; i++) u.append(el("i"));
    $("#ndc").append(el("div", { class: "who-row" }, el("div", { class: "n" }, n, el("span", {}, `${p}-${st}`)), u));
  });

  /* ---------- Portugal por ano ---------- */
  plot("g-pt", (W) => {
    const H = W < 600 ? 310 : 370, base = H - 28, max = 165, topo = 30, bw = W / 43, x = (y) => (y - 1984 + 0.5) * bw, k = (base - topo) / max;
    const g = svg(W, H, "Passagens por ano nos diários da Assembleia da República, de 1984 a 2026. Máximos em 1984, com 165, e em 2015, com 140.");
    [50, 100, 150].forEach((v) => g.append(s("line", { x1: 0, x2: W, y1: base - v * k, y2: base - v * k, stroke: PERI, "stroke-width": 1 }), s("text", { x: W, y: base - v * k - 5, "text-anchor": "end" }, v)));
    const cor = [RED, PERI, "url(#hx)", INK], nm = S_PT.map((q) => q[1]);
    D.pt_year.forEach(([y, ...v]) => { let yy = base; v.forEach((n, i) => { if (!n) return; yy -= n * k; g.append(s("rect", { x: x(y) - bw * 0.38, y: yy, width: bw * 0.76, height: n * k, fill: cor[i], stroke: INK, "stroke-width": W < 600 ? 0.6 : 1.1 })); }); });
    g.append(s("line", { x1: 0, x2: W, y1: base, y2: base, stroke: INK, "stroke-width": 2 }));
    const N = W < 600 ? [[1984, 165, "1984: SIS", "start", 8], [2015, 140, "2014–15", "middle", 8], [2023, 18, "Sines", "end", 12]]
      : [[1984, 165, "1984: lei dos serviços de informações", "start", 8], [1994, 35, "1993–94: Schengen, revisão da lei", "middle", 14], [2007, 51, "2007: orgânica do SIS e do SIED", "middle", 14], [2015, 140, "2014–15: revisões do SIRP", "middle", 10], [2023, 18, "2023: Sines", "end", 26]];
    N.forEach(([y, n, t, a, up]) => { const yt = base - n * k - up; if (up > 20) g.append(s("line", { x1: x(y), x2: x(y), y1: base - n * k - 2, y2: yt + 4, stroke: INK })); g.append(s("text", { x: a === "start" ? x(y) - bw * 0.38 : a === "end" ? x(y) + bw * 3.5 : x(y), y: yt, "text-anchor": a }, t)); });
    [1990, 2000, 2010, 2020].forEach((y) => g.append(s("text", { x: x(y), y: H - 8, "text-anchor": "middle" }, y)));
    hover(g, (e) => { const [mx] = local(e, g); const r = D.pt_year[Math.floor(mx / bw)]; if (!r) return null; const p = r.slice(1).map((n, i) => (n ? `${n} ${nm[i]}` : "")).filter(Boolean).join("; "); return [String(r[0]), p || "nenhuma passagem"]; });
    return g;
  });
  tabela("t-pt", ["Ano", "Informações", "Sigilo", "Estado", "Infraestrutura"], D.pt_year.filter((r) => r.slice(1).some(Boolean)).reverse());

  /* 1984: quem fala */
  { const host = $("#p84"); Object.entries(D.p84).sort((a, b) => b[1] - a[1]).forEach(([p, n]) => {
      const u = el("div", { class: "units p84", "aria-label": `${n} menções` }); u.style.flexWrap = "wrap"; u.style.maxWidth = "min(62vw,400px)"; for (let i = 0; i < n; i++) { const q = el("i"); q.style.width = "12px"; q.style.height = "16px"; u.append(q); }
      host.append(el("div", { class: "who-row" }, el("div", { class: "n" }, p, el("span", {}, String(n))), u)); }); }

  /* ---------- Portugal: partido e tema ---------- */
  plot("g-pttema", (W) => {
    const peq = W < 600, gov = (p) => (p.startsWith("Gov.") ? (peq ? "Governo" : p) : p);
    const L = {}, T = {}, E = {};
    D.pt25.forEach((r) => { const p = gov(r.p); (L[p] ||= { n: 0, C: 0, R: 0, F: 0, N: 0 }).n++; L[p][r.pos]++; r.th.forEach((t) => { T[t] = (T[t] || 0) + 1; const k = p + "|" + t; (E[k] ||= { n: 0, C: 0, R: 0, F: 0, N: 0 }).n++; E[k][r.pos]++; }); });
    const dom = (o) => ["C", "R", "F", "N"].sort((a, b) => o[b] - o[a])[0];
    const ps = Object.keys(L).sort((a, b) => "FRNC".indexOf(dom(L[a])) - "FRNC".indexOf(dom(L[b])) || L[b].n - L[a].n);
    const ord = ["invest", "energia", "sober", "amb", "just", "habit", "publico"].filter((t) => T[t]);
    const H = peq ? 470 : 520, xl = peq ? 88 : 208, xr = W - (peq ? 122 : 215), yl = (i) => 26 + (i * (H - 52)) / (ps.length - 1), yr = (i) => 26 + (i * (H - 52)) / (ord.length - 1);
    const g = svg(W, H, "Ligação entre partidos e temas nas 25 intervenções de 2021 a 2026. PS, governos e IL ligam-se sobretudo a investimento; CH, BE, PAN e PCP a justiça, ambiente e habitação.");
    const cs = [];
    Object.entries(E).forEach(([k, o]) => { const [p, t] = k.split("|"), a = yl(ps.indexOf(p)), b = yr(ord.indexOf(t)), mx = (xl + xr) / 2, q = dom(o); const c = s("path", { d: `M${xl + 10},${a} C${mx},${a} ${mx},${b} ${xr - 10},${b}`, fill: "none", stroke: q === "N" ? INK : POS[q][1], "stroke-width": 1.5 + o.n * 2.4, "stroke-dasharray": q === "N" ? "2 5" : "none", opacity: 0.92 }); g.append(c); cs.push([c, p, t]); hover(c, () => [`${p} e ${TEMAS[t].toLowerCase()}`, `${o.n} ${o.n === 1 ? "intervenção" : "intervenções"}`]); });
    ps.forEach((p, i) => { const q = dom(L[p]); g.append(s("circle", { cx: xl, cy: yl(i), r: 7 + L[p].n * 1.5, fill: q === "N" ? PAPER : POS[q][1], stroke: INK, "stroke-width": 2 })); const t = s("text", { x: xl - 14 - L[p].n * 1.5, y: yl(i) + 6, "text-anchor": "end", class: "sf" }, p.replace("Gov. ", "Governo ")); t.style.fontSize = peq ? "15px" : "18px"; g.append(t); });
    ord.forEach((t, i) => { const y = yr(i); g.append(s("rect", { x: xr - 6, y: y - 6, width: 12, height: 12, fill: PAPER, stroke: INK, "stroke-width": 2, transform: `rotate(45 ${xr} ${y})` })); const pal = TEMAS[t].split(" "), lin = peq && TEMAS[t].length > 13 ? [pal.slice(0, 2).join(" "), pal.slice(2).join(" ")].filter(Boolean) : [TEMAS[t]]; lin.forEach((q, j) => { const n = s("text", { x: xr + 16, y: y + 5 + (j - (lin.length - 1) / 2) * 16, class: "sa" }, q); n.style.fontSize = peq ? "13.5px" : "15.5px"; g.append(n); }); });
    return g;
  });
  D.pt25.forEach((r) => {
    const sw = el("i", { class: "sw o s" + (r.pos === "N" ? "P" : r.pos) });
    $("#pt25").append(el("div", { class: "sp" },
      el("div", {}, el("div", { class: "who" }, r.w), el("div", { class: "mono" }, `${r.p} · ${data(r.d)}`)),
      el("div", {}, el("p", {}, r.t.charAt(0).toUpperCase() + r.t.slice(1) + (/[?.»]$/.test(r.t) && r.t.endsWith("?") ? "" : ".")),
        el("p", { class: "mono" }, el("span", { class: "tag" }, sw, POS[r.pos][0].replace(" ou técnica", "")), " · ", el("a", { href: r.url, target: "_blank", rel: "noopener" }, `DAR, I Série, n.º ${r.n}${r.pag ? ", p. " + r.pag : ""}`)))));
  });

  /* ---------- lista dos discursos dos EUA ---------- */
  { let tudo = null, mostrar = 12; const out = $("#sp-list"), n = $("#sp-n"), mais = $("#sp-mais");
    const f = { p: $("#f-p"), q: $("#f-q"), t: $("#f-t") };
    const LINK = /^https:\/\/www\.govinfo\.gov\//;
    function lista2() {
      if (!tudo) return;
      const txt = f.t.value.trim().toLowerCase();
      const r = tudo.filter((d) => (!f.p.value || d[2] === f.p.value) && (!f.q.value || d[5] === f.q.value) && (!txt || (d[1] + " " + d[6]).toLowerCase().includes(txt)));
      n.textContent = `${r.length} de ${tudo.length} intervenções`;
      out.replaceChildren(...r.slice(0, mostrar).map((d) => el("div", { class: "sp" },
        el("div", {}, el("div", { class: "who" }, d[1]), el("div", { class: "mono" }, `${d[2] === "P" ? "Casa Branca" : d[2] + "-" + d[3]} · ${data(d[0])}`)),
        el("div", {}, el("p", { lang: "en" }, d[6]), el("p", { class: "mono" }, el("span", { class: "tag" }, el("i", { class: "sw o s" + (d[5] === "N" ? "P" : d[5]) }), POS[d[5]][0]), LINK.test(d[7]) ? " · " : "", LINK.test(d[7]) ? el("a", { href: d[7], target: "_blank", rel: "noopener" }, "fonte") : "")))));
      mais.hidden = r.length <= mostrar;
    }
    Object.values(f).forEach((q) => q.addEventListener("input", () => { mostrar = 12; lista2(); }));
    mais.addEventListener("click", () => { mostrar += 24; lista2(); });
    fetch("dados/eua_discursos.json").then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => { tudo = d.reverse(); lista2(); }).catch(() => { n.textContent = "Não foi possível carregar a lista agora. As mesmas linhas estão no ficheiro CSV, na secção «Dados»."; });
  }

  /* ---------- descarregar e copiar ---------- */
  let guardar = null;
  const csv = [...document.querySelectorAll("[data-csv]")];
  if (window.claude && window.claude.use) window.claude.use("downloads").then((dl) => { if (dl) { guardar = dl; csv.forEach((b) => { b.textContent = "Guardar CSV"; }); } }).catch(() => {});
  csv.forEach((b) => b.addEventListener("click", async () => {
    const nome = b.dataset.csv; let msg;
    if (!guardar) {
      /* Fora do Claude: descarrega o ficheiro diretamente. */
      const a = document.createElement("a"); a.href = "dados/" + nome; a.download = nome;
      document.body.appendChild(a); a.click(); a.remove(); return;
    }
    try {
      const t = await (await fetch("dados/" + nome)).text();
      await guardar.save({ filename: nome, data: "\ufeff" + t }); msg = "Guardado";
    } catch { msg = "Não foi possível"; }
    b.textContent = msg;
    setTimeout(() => { b.textContent = "Guardar CSV"; }, 2200);
  }));
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const alvo = document.getElementById(b.dataset.copy);
    try { await navigator.clipboard.writeText(alvo.textContent.trim()); b.textContent = "Copiado"; }
    catch { const r = document.createRange(); r.selectNodeContents(alvo); const q = getSelection(); q.removeAllRanges(); q.addRange(r); b.textContent = "Texto selecionado"; }
    setTimeout(() => { b.textContent = "Copiar"; }, 2200);
  }));

  /* ---------- índice ---------- */
  const menu = $(".top details");
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  const nav = [...document.querySelectorAll(".top nav a")];
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) nav.forEach((a) => (a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))); }), { rootMargin: "-45% 0px -50% 0px" });
  nav.forEach((a) => { const t = document.querySelector(a.hash); if (t) io.observe(t); });
}
