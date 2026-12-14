/* Falgo Trading — site do Modelo Golden Zone 70% */
(function () {
  "use strict";

  // Dados simulados (ilustração)
  var D = {"o":[99.6,99.0,98.33,97.77,96.9,96.02,95.51,95.0,95.12,95.95,96.4,94.9,92.28,90.27,88.69,86.67,84.61,82.6,83.23,84.51,85.72,85.97,87.4,86.49,85.23,84.7,83.76,83.57,82.5,82.3,82.9,83.7,86.8,87.6,88.6,89.2,89.0,88.1,87.2,87.3,87.4,88.7,90.4,90.1,92.2,93.9,95.0,94.8,93.4,91.9,92.2,89.9,88.1,88.6,86.1,86.3,87.4,88.3,87.8,89.5,90.2,91.1,92.0,91.6,92.9],"h":[99.85,99.09,98.54,98.02,97.12,96.1,95.77,95.3,96.26,96.55,96.62,95.15,92.39,90.49,88.91,86.81,84.76,83.58,84.9,85.97,86.23,88.0,87.59,86.83,85.5,85.01,83.87,83.9,83.0,83.1,83.8,87.0,87.8,88.9,89.4,89.7,89.2,88.4,87.6,87.5,88.9,90.6,91.0,92.4,94.1,95.2,96.0,95.1,93.8,92.5,92.4,90.3,88.9,88.7,86.6,87.6,88.5,88.6,89.7,90.4,91.3,92.2,92.5,93.1,93.6],"l":[98.91,98.11,97.44,96.69,95.87,95.38,94.87,94.92,95.0,95.64,94.59,92.0,90.04,88.37,86.43,84.42,82.0,82.42,83.0,84.21,85.55,85.82,86.33,85.05,84.54,83.5,83.26,82.58,79.5,82.1,82.7,83.5,85.6,87.3,88.2,88.8,87.9,87.0,86.5,86.2,87.2,88.5,89.8,89.9,92.0,93.6,94.6,93.2,91.6,90.8,89.6,87.8,87.4,85.9,84.45,86.0,87.1,87.5,87.6,89.1,89.9,90.8,91.4,91.4,92.5],"c":[99.0,98.33,97.77,96.9,96.02,95.51,95.0,95.12,95.95,96.4,94.9,92.28,90.27,88.69,86.67,84.61,82.6,83.23,84.51,85.72,85.97,87.4,86.49,85.23,84.7,83.76,83.57,82.9,82.9,82.9,83.6,86.8,87.6,88.6,89.2,89.0,88.1,87.2,87.3,87.4,88.7,90.4,90.1,92.2,93.9,95.0,94.8,93.4,91.9,92.2,89.9,88.1,88.6,86.1,86.3,87.4,88.3,87.8,89.5,90.2,91.1,92.0,91.6,92.9,93.4]};
  var N = 65, LO = 78.2, HI = 101.2;
  var K1 = { x: 28, p: 79.5 }, K2X = 33;
  var ENTRY = { x: 54, p: 84.45 }, TARGET_X = 60, K3 = { x: 46, p: 96 };
  var C = { bull: "#2DD4BF", bear: "#FB923C", cyan: "#22D3EE", text: "#E8EEF6", muted: "#8FA3B8", grid: "rgba(27,54,80,.55)", red: "#F87171", green: "#34D399" };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function Chart(canvas) {
    var ctx = canvas.getContext("2d"), W = 0, H = 0, pad = { l: 14, r: 24, t: 22, b: 18 };
    function size() {
      var r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      pad.r = W < 520 ? 14 : 24;
    }
    size();
    var X = function (i) { return pad.l + (i + 0.5) * (W - pad.l - pad.r) / N; };
    var Y = function (p) { return pad.t + (HI - p) / (HI - LO) * (H - pad.t - pad.b); };
    var bw = function () { return Math.max(2, (W - pad.l - pad.r) / N * 0.62); };
    var font = function (s, w) { ctx.font = (w || 500) + " " + s + "px 'JetBrains Mono', ui-monospace, monospace"; };

    function grid() {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
      for (var p = 80; p <= 100; p += 4) { var y = Math.round(Y(p)) + 0.5; ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r + 10, y); ctx.stroke(); }
    }
    function candles(n, dim) {
      var w = bw(), full = Math.floor(n), part = n - full;
      for (var i = 0; i < Math.min(N, full + 1); i++) {
        var a = i < full ? 1 : part; if (a <= 0) break;
        var up = D.c[i] >= D.o[i], col = up ? C.bull : C.bear;
        ctx.globalAlpha = a * (dim ? dim(i) : 1);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(X(i), Y(D.h[i])); ctx.lineTo(X(i), Y(D.l[i])); ctx.stroke();
        var y1 = Y(Math.max(D.o[i], D.c[i])), y2 = Y(Math.min(D.o[i], D.c[i]));
        ctx.fillRect(X(i) - w / 2, y1, w, Math.max(1.5, y2 - y1));
      }
      ctx.globalAlpha = 1;
    }
    function hline(p, x0, x1, col, a, dash, lw) {
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw || 1.4; ctx.setLineDash(dash || []);
      ctx.beginPath(); ctx.moveTo(X(x0), Y(p)); ctx.lineTo(x1 === "end" ? W - pad.r + 6 : X(x1), Y(p)); ctx.stroke(); ctx.restore();
    }
    function tag(txt, x, y, col, a, align, filled) {
      if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha = a; font(W < 520 ? 9.5 : 11, 600);
      var tw = ctx.measureText(txt).width + 14, th = W < 520 ? 18 : 21, bx = align === "right" ? x - tw : align === "center" ? x - tw / 2 : x;
      ctx.fillStyle = filled ? col : "rgba(5,11,20,.85)"; ctx.strokeStyle = col; ctx.lineWidth = 1;
      roundRect(bx, y - th / 2, tw, th, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = filled ? "#031623" : col; ctx.textBaseline = "middle"; ctx.fillText(txt, bx + 7, y + 0.5); ctx.restore();
    }
    function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function rlabel(txt, p, col, a) {
      if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha = a; font(W < 520 ? 9 : 10.5, 600); ctx.fillStyle = col; ctx.textBaseline = "middle"; ctx.fillText(txt, W - pad.r + 10, Y(p)); ctx.restore();
    }
    function pulse(x, y, t, a) {
      ctx.save(); ctx.globalAlpha = a;
      for (var k = 0; k < 2; k++) { var ph = ((t / 1400) + k * 0.5) % 1; ctx.strokeStyle = "rgba(34,211,238," + (1 - ph) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6 + ph * 22, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    return { ctx: ctx, size: size, grid: grid, candles: candles, hline: hline, tag: tag, pulse: pulse, X: X, Y: Y, get W() { return W; } };
  }

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };

  /* ---------- marcador neutro (não revela a regra) ---------- */
  function ring(ch, x, y, a, t) {
    if (a <= 0.01) return;
    var ctx = ch.ctx, ph = (t / 1600) % 1;
    ctx.save(); ctx.globalAlpha = a;
    ctx.strokeStyle = "rgba(34,211,238," + (0.9 - ph * 0.9) + ")"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 10 + ph * 18, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  /* ---------- HERO: animação em loop ---------- */
  var hc = document.getElementById("heroChart"), status = document.getElementById("heroStatus");
  if (hc) {
    var hero = Chart(hc), t0 = performance.now(), LOOP = 11000, lastMsg = "";
    var setStatus = function (m) { if (m !== lastMsg) { status.textContent = m; lastMsg = m; } };
    var frame = function (now) {
      var t = reduce ? 8000 : (now - t0) % LOOP;
      var n = t < 4700 ? t / 100 : t < 5500 ? 47 : t < 7400 ? 47 + (t - 5500) / 100 : N;
      var fade = 1 - seg(t, 10300, 10900);
      hero.grid();
      hero.candles(Math.min(n, N), function () { return fade; });
      var off = 1 - seg(t, 4700, 5300);
      var a1 = seg(n, 28.2, 29.2) * fade * off, a2 = seg(n, K2X + 0.2, K2X + 1.2) * fade * off, a3 = seg(n, 46.2, 47) * fade * (1 - seg(t, 5600, 6200));
      ring(hero, hero.X(K1.x), hero.Y(K1.p), a1, now);
      hero.tag("CRITÉRIO 1 ✓", hero.X(K1.x) + 16, hero.Y(K1.p) + 2, C.cyan, a1, "left");
      ring(hero, hero.X(K2X), hero.Y(D.h[K2X]), a2, now);
      hero.tag("CRITÉRIO 2 ✓", hero.X(K2X) + 16, hero.Y(D.h[K2X]) + 2, "#fff", a2, "left");
      ring(hero, hero.X(K3.x), hero.Y(K3.p), a3, now);
      hero.tag("CRITÉRIO 3 ✓", hero.X(K3.x) - 16, hero.Y(K3.p) + 2, "#fff", a3, "right");
      if (n >= 54.2) { hero.pulse(hero.X(ENTRY.x), hero.Y(ENTRY.p), now, fade); hero.tag("ENTRADA", hero.X(ENTRY.x) + 14, hero.Y(ENTRY.p) + 20, C.cyan, fade * (1 - seg(n, 59, 60)), "left"); }
      if (n >= 60.2) hero.tag("ALVO ATINGIDO", hero.X(TARGET_X) - 8, hero.Y(D.h[TARGET_X]) - 20, C.green, seg(t, 6950, 7300) * fade, "right", true);
      if (t < 2800) setStatus("Aguardando o critério 1…");
      else if (n < K2X + 1) setStatus("Critério 1 confirmado");
      else if (n < 46.5) setStatus("Critério 2 confirmado");
      else if (n < 54.2) setStatus("Critérios 1, 2 e 3 confirmados · aguardando o ponto exato");
      else if (n < 60.2) setStatus("Critérios 4 e 5 confirmados · entrada executada");
      else setStatus("Alvo atingido");
      if (!reduce) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    window.addEventListener("resize", function () { hero.size(); if (reduce) requestAnimationFrame(frame); });
  }

  /* ---------- MODELO: gráfico por critério ---------- */
  var mc = document.getElementById("modelChart"), cap = document.getElementById("modelCap");
  if (mc) {
    var mch = Chart(mc), stage = 0;
    var target = function (s) {
      return { n: [31, 37, 47, 55, N][s], c1: s === 0 ? 1 : 0, c2: s === 1 ? 1 : 0, c3: s === 2 ? 1 : 0, en: s >= 3 ? 1 : 0, tg: s === 4 ? 1 : 0 };
    };
    var cur = target(0), names = ["Critério 1 · o gatilho", "Critério 2 · a confirmação", "Critério 3 · a estrutura", "Critério 4 · o ponto exato", "Critério 5 · o filtro final"];
    var draw = function (now) {
      var tg = target(stage), k = reduce ? 1 : 0.09;
      for (var key in tg) cur[key] += (tg[key] - cur[key]) * k;
      mch.grid();
      mch.candles(cur.n);
      ring(mch, mch.X(K1.x), mch.Y(K1.p), cur.c1, now);
      mch.tag("CRITÉRIO 1", mch.X(K1.x) + 16, mch.Y(K1.p) + 2, C.cyan, cur.c1, "left");
      ring(mch, mch.X(K2X), mch.Y(D.h[K2X]), cur.c2, now);
      mch.tag("CRITÉRIO 2", mch.X(K2X) + 16, mch.Y(D.h[K2X]) + 2, C.cyan, cur.c2, "left");
      ring(mch, mch.X(K3.x), mch.Y(K3.p), cur.c3, now);
      mch.tag("CRITÉRIO 3", mch.X(K3.x) - 16, mch.Y(K3.p) + 2, C.cyan, cur.c3, "right");
      if (cur.en > 0.05) { mch.pulse(mch.X(ENTRY.x), mch.Y(ENTRY.p), now, cur.en); mch.tag(stage === 4 ? "CRITÉRIO 5 ✓" : "CRITÉRIO 4 · ENTRADA", mch.X(ENTRY.x) - 14, mch.Y(ENTRY.p) + 22, C.cyan, cur.en, "right"); }
      mch.tag("ALVO ATINGIDO", mch.X(TARGET_X) - 8, mch.Y(D.h[TARGET_X]) - 20, C.green, cur.tg, "right", true);
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
    window.addEventListener("resize", function () { mch.size(); });
    var steps = [].slice.call(document.querySelectorAll(".step"));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          stage = +e.target.dataset.stage; cap.textContent = names[stage];
          steps.forEach(function (s) { s.classList.toggle("on", s === e.target); });
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { io.observe(s); });
  }


  /* ---------- checkout: repassa UTMs/fbclid e marca o clique no Pixel ---------- */
  (function () {
    var keep = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"];
    var qs = new URLSearchParams(location.search), extra = [];
    keep.forEach(function (k) { if (qs.get(k)) extra.push([k, qs.get(k)]); });
    if (qs.get("utm_source") && !qs.get("src")) extra.push(["src", qs.get("utm_source")]);
    if (qs.get("utm_campaign") && !qs.get("sck")) extra.push(["sck", [qs.get("utm_campaign"), qs.get("utm_content")].filter(Boolean).join("|")]);
    document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function (a) {
      if (extra.length) { var u = new URL(a.href); extra.forEach(function (p) { u.searchParams.set(p[0], p[1]); }); a.href = u.toString(); }
      a.addEventListener("click", function () { if (window.fbq) fbq("trackCustom", "CliqueComprar", { value: 47, currency: "BRL" }); });
    });
  })();

  /* ---------- reveal, contadores, nav, barra de compra ---------- */
  var rv = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } });
  }, { threshold: 0.12 });
  [].forEach.call(document.querySelectorAll(".rv"), function (el) { rv.observe(el); });

  var cnt = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), st = performance.now(), dur = reduce ? 1 : 1400;
      var tick = function (now) {
        var p = Math.min(1, (now - st) / dur), v = to * (1 - Math.pow(1 - p, 3));
        el.textContent = v.toFixed(dec).replace(".", ",");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); cnt.unobserve(el);
    });
  }, { threshold: 0.6 });
  [].forEach.call(document.querySelectorAll("[data-count]"), function (el) { cnt.observe(el); });

  var nav = document.getElementById("nav"), bar = document.getElementById("buybar"), offer = document.getElementById("oferta");
  var offerVisible = false;
  new IntersectionObserver(function (es) { offerVisible = es[0].isIntersecting; onScroll(); }, { threshold: 0.2 }).observe(offer);
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("solid", y > 30);
    bar.classList.toggle("show", y > window.innerHeight * 0.9 && !offerVisible);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  [].forEach.call(document.querySelectorAll(".card"), function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- vídeo: carrega o YouTube só no clique ---------- */
  var poster = document.getElementById("ytPoster");
  if (poster) poster.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube.com/embed/" + poster.dataset.id + "?autoplay=1&rel=0&playsinline=1";
    f.title = "Vídeo da Falgo Trading"; f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"; f.allowFullscreen = true;
    poster.replaceWith(f);
  });
})();
