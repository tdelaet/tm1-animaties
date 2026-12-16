/* TM1-animaties — gedeelde tekenfuncties.
   Gebruik in een pagina:  <script src="../gedeeld/tm1.js"></script>
   en daarna bv.  const { setup, arrow, tipLabel, frame, curve, dot } = TM1;
   Alles tekent op een <canvas> in schermcoördinaten (pixels, y naar beneden). */
(function (global) {
  'use strict';

  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /** Kleuren uit tm1.css, zodat vectoren overal dezelfde kleur hebben. */
  function kleuren() {
    return {
      ink: css('--ink'), muted: css('--muted'), grid: css('--grid'), line: css('--line'), accent: css('--accent'),
      r: css('--cr'), v: css('--cv'), vx: css('--cvx'), vy: css('--cvy'),
      a: css('--ca'), at: css('--cat'), an: css('--can'), F: css('--cf'), M: css('--cm'),
      // schakels van een vectoriële ketting (hoofdstuk 2): elke schakel een eigen kleur
      ka: css('--cka'), kb: css('--ckb'), kc: css('--ckc'), kd: css('--ckd'), ke: css('--cke')
    };
  }

  /** Getal met vaste breedte: spatie voor positieve waarden, echt minteken voor negatieve. */
  function fmt(x, d = 3) {
    const v = Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x;
    return (v >= 0 ? ' ' : '−') + Math.abs(v).toFixed(d);
  }
  const deg = r => r * 180 / Math.PI;
  const rad = d => d * Math.PI / 180;

  /** Maakt een canvas scherp op elk scherm. Roep o.resize() aan bij een venstergrootte-wijziging. */
  function setup(cv) {
    const o = { c: cv, ctx: cv.getContext('2d'), w: 0, h: 0 };
    o.resize = () => {
      const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      o.w = r.width; o.h = r.height; o.ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    return o;
  }

  /** Pijl van (x0,y0) naar (x1,y1). Geeft false terug als ze te kort is om te tekenen. */
  function arrow(ctx, x0, y0, x1, y1, color, opt = {}) {
    const w = opt.w ?? 2.6, head = opt.head ?? 11, dash = opt.dash, alpha = opt.alpha ?? 1;
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
    if (L < 2) return false;
    const ux = dx / L, uy = dy / L, hl = Math.min(head, L * 0.5), hw = hl * 0.42;
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - ux * hl * 0.85, y1 - uy * hl * 0.85); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - ux * hl - uy * hw, y1 - uy * hl + ux * hw);
    ctx.lineTo(x1 - ux * hl + uy * hw, y1 - uy * hl - ux * hw);
    ctx.closePath(); ctx.fill(); ctx.restore();
    return true;
  }

  /** Symboollabel zoals in het handboek: cursieve letter, optioneel vectorpijl erboven, subscript. */
  function label(ctx, base, sub, x, y, color, opt = {}) {
    const size = opt.size ?? 16, vec = opt.vec ?? true, align = opt.align ?? 'left';
    const serif = '"Source Serif 4", Georgia, serif';
    ctx.save();
    ctx.font = `italic 600 ${size}px ${serif}`;
    const wb = ctx.measureText(base).width;
    ctx.font = `italic 500 ${size * 0.68}px ${serif}`;
    const ws = sub ? ctx.measureText(sub).width + 1 : 0;
    if (align === 'center') x -= (wb + ws) / 2; else if (align === 'right') x -= wb + ws;
    ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.font = `italic 600 ${size}px ${serif}`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.strokeText(base, x, y);
    ctx.fillStyle = color; ctx.fillText(base, x, y);
    if (vec) {
      const ay = y - size * 0.82;
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x + 1, ay); ctx.lineTo(x + wb + 2, ay); ctx.stroke();
      ctx.strokeStyle = color; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(x + 1, ay); ctx.lineTo(x + wb + 2, ay);
      ctx.moveTo(x + wb - 2, ay - 2.5); ctx.lineTo(x + wb + 2, ay); ctx.lineTo(x + wb - 2, ay + 2.5); ctx.stroke();
    }
    if (sub) {
      ctx.font = `italic 500 ${size * 0.68}px ${serif}`;
      ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.strokeText(sub, x + wb + 1, y + size * 0.28); ctx.fillStyle = color; ctx.fillText(sub, x + wb + 1, y + size * 0.28);
    }
    ctx.restore();
  }

  /** Tekst met wiskunde in LaTeX-stijl, bv. '$|\\vec{v}_P|$ [m/s]' of '$a_{Pt}$ [m/s²]'.
      Tussen $…$: cursieve serif, \vec{…} (pijl erboven), _x of _{…} (subscript), ^x of ^{…} (superscript),
      en Griekse letters (\theta, \omega, \alpha, \beta, …). Buiten $…$: gewone tekst.
      opt: size (px, standaard 12), color, align ('left' | 'center' | 'right'). Basislijn op y. */
  const GRIEKS = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', theta: 'θ', omega: 'ω', Omega: 'Ω',
    phi: 'φ', varphi: 'φ', rho: 'ρ', pi: 'π', mu: 'μ', tau: 'τ', psi: 'ψ', cdot: '·',
    infty: '∞', to: '→', le: '≤', ge: '≥', neq: '≠' };
  /** Getal met 3 beduidende cijfers (afspraak in de cursus), met een echt minteken; vanaf 1000 zonder decimalen. */
  function drie(x) {
    if (!isFinite(x)) return x > 0 ? "∞" : "−∞";
    const s = Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) < 1e-12 ? "0.00" : x.toPrecision(3);
    return s.replace("-", "−");
  }

  function formule(ctx, src, x, y, opt = {}) {
    const size = opt.size ?? 12, color = opt.color ?? css('--muted'), align = opt.align ?? 'left';
    const serif = '"Source Serif 4", Georgia, serif', sans = 'Inter, sans-serif', ms = size + 2;
    const runs = [];
    String(src).split('$').forEach((seg, i) => {
      if (!seg) return;
      if (i % 2 === 0) { runs.push({ t: seg, f: `${size}px ${sans}`, dy: 0 }); return; }
      let k = 0;
      const groep = () => {
        if (seg[k] === '{') {
          let d = 1, j = k + 1;
          while (j < seg.length && d) { if (seg[j] === '{') d++; else if (seg[j] === '}') d--; j++; }
          const s = seg.slice(k + 1, j - 1); k = j; return s;
        }
        if (seg[k] === '\\') {
          const m = /^\\[a-zA-Z]+/.exec(seg.slice(k));
          if (m) { k += m[0].length; return m[0]; }
          // backslash gevolgd door een leesteken: \| is de dubbele norm ‖, anders het teken zelf
          const ch = seg[k + 1] || ''; k += 2; return ch === '|' ? '‖' : ch;
        }
        return seg[k++];
      };
      const sym = s => s.replace(/\\([a-zA-Z]+)/g, (m, n) => GRIEKS[n] ?? n);
      const stuk = (s, niveau, vec) => {
        const sz = niveau ? ms * 0.7 : ms, dy = niveau === 'sub' ? ms * 0.3 : niveau === 'sup' ? -ms * 0.42 : 0;
        const tekst = sym(s);
        if (vec) { runs.push({ t: tekst, f: `italic 600 ${sz}px ${serif}`, dy, vec: true, sz }); return; }
        for (const ch of tekst) {
          const cursief = /[A-Za-zͰ-Ͽ]/.test(ch);
          runs.push({ t: ch, f: `${cursief ? 'italic ' : ''}500 ${sz}px ${serif}`, dy });
        }
      };
      while (k < seg.length) {
        const c = seg[k];
        if (seg.startsWith('\\vec', k)) { k += 4; stuk(groep(), 0, true); continue; }
        if (c === '_' || c === '^') { k++; stuk(groep(), c === '_' ? 'sub' : 'sup'); continue; }
        if (c === '\\') { stuk(groep(), 0); continue; }
        if (c === ' ') { k++; runs.push({ t: ' ', f: `${ms * 0.6}px ${serif}`, dy: 0 }); continue; }
        stuk(c, 0); k++;
      }
    });
    ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    let W = 0;
    runs.forEach(r => { ctx.font = r.f; r.w = ctx.measureText(r.t).width + (r.vec ? 1 : 0); W += r.w; });
    let cx = align === 'center' ? x - W / 2 : align === 'right' ? x - W : x;
    ctx.fillStyle = color; ctx.strokeStyle = color;
    runs.forEach(r => {
      ctx.font = r.f; ctx.fillText(r.t, cx, y + r.dy);
      if (r.vec) {
        const ay = y + r.dy - r.sz * 0.82, x0 = cx + 1, x1 = cx + r.w + 1;
        ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x0, ay); ctx.lineTo(x1, ay);
        ctx.moveTo(x1 - 3.5, ay - 2.3); ctx.lineTo(x1, ay); ctx.lineTo(x1 - 3.5, ay + 2.3); ctx.stroke();
      }
      cx += r.w;
    });
    ctx.restore();
    return W;
  }

  /** Label net voorbij de punt van een pijl. */
  function tipLabel(ctx, x0, y0, x1, y1, base, sub, color, vec = true) {
    const L = Math.hypot(x1 - x0, y1 - y0); if (L < 6) return;
    const ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    label(ctx, base, sub, x1 + ux * 12, y1 + uy * 12 + 6, color,
      { vec, align: ux < -0.35 ? 'right' : (ux > 0.35 ? 'left' : 'center') });
  }

  function niceStep(span, target) {
    const raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }
  function niceNum(x) {
    const p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
  }

  /** Assen, raster en asbijschriften voor een grafiek. Geeft omzetfuncties X(x), Y(y) terug. */
  function frame(G, xr, yr, xl, yl, xfmt, xstap) {   // xstap: vaste afstand tussen de getallen op de x-as (optioneel)
    const C = kleuren();
    const ctx = G.ctx, w = G.w, h = G.h, m = { l: 44, r: 10, t: 10, b: 34 };
    ctx.clearRect(0, 0, w, h);
    ctx.font = '11px Inter, sans-serif'; ctx.lineWidth = 1;
    const sx = xstap || niceStep(xr[1] - xr[0], 6), sy = niceStep(yr[1] - yr[0], 5);
    const dx = Math.max(0, -Math.floor(Math.log10(sx) + 1e-9)), dy = Math.max(0, -Math.floor(Math.log10(sy) + 1e-9));
    // linkermarge zo breed dat het asbijschrift niet over de getallen van de y-as valt (bv. 0.25, −0.05)
    let wy = 0;
    for (let y = Math.ceil(yr[0] / sy - 1e-9) * sy; y <= yr[1] + 1e-9; y += sy) wy = Math.max(wy, ctx.measureText((Math.abs(y) < 1e-9 ? 0 : y).toFixed(dy).replace('-', '−')).width);
    m.l = Math.max(44, Math.ceil(wy) + 36);
    const X = x => m.l + (x - xr[0]) / (xr[1] - xr[0]) * (w - m.l - m.r);
    const Y = y => h - m.b - (y - yr[0]) / (yr[1] - yr[0]) * (h - m.t - m.b);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let x = Math.ceil(xr[0] / sx - 1e-9) * sx; x <= xr[1] + 1e-9; x += sx) {
      ctx.strokeStyle = C.grid; ctx.beginPath(); ctx.moveTo(X(x), m.t); ctx.lineTo(X(x), h - m.b); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.fillText(xfmt ? xfmt(x) : (Math.abs(x) < 1e-9 ? 0 : x).toFixed(dx).replace('-', '−'), X(x), h - m.b + 4);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let y = Math.ceil(yr[0] / sy - 1e-9) * sy; y <= yr[1] + 1e-9; y += sy) {
      ctx.strokeStyle = Math.abs(y) < 1e-9 ? '#b9bec5' : C.grid;
      ctx.beginPath(); ctx.moveTo(m.l, Y(y)); ctx.lineTo(w - m.r, Y(y)); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.fillText((Math.abs(y) < 1e-9 ? 0 : y).toFixed(dy).replace('-', '−'), m.l - 6, Y(y));
    }
    ctx.strokeStyle = '#b9bec5'; ctx.beginPath(); ctx.moveTo(m.l, m.t); ctx.lineTo(m.l, h - m.b); ctx.lineTo(w - m.r, h - m.b); ctx.stroke();
    // asbijschriften: mogen wiskunde in LaTeX-stijl bevatten, zie formule()
    formule(ctx, xl, w - m.r, h - 7, { align: 'right', color: C.muted });
    ctx.save(); ctx.translate(15, m.t + (h - m.t - m.b) / 2); ctx.rotate(-Math.PI / 2);
    formule(ctx, yl, 0, 0, { align: 'center', color: C.muted }); ctx.restore();
    return { X, Y, m, xr, yr };
  }

  /** Parametrische kromme (fx(u), fy(u)) voor u van a tot b, in n stappen. */
  function curve(ctx, F, n, a, b, fx, fy, color, w = 2) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const u = a + (b - a) * i / n, X = F.X(fx(u)), Y = F.Y(fy(u));
      i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.stroke(); ctx.restore();
  }

  function dot(ctx, x, y, color, r = 5) {
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
  }

  /** Verticale cursorlijn in een grafiek op x. */
  function cursor(ctx, F, x) {
    ctx.save(); ctx.strokeStyle = kleuren().ink; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(F.X(x), F.Y(F.yr[0])); ctx.lineTo(F.X(x), F.Y(F.yr[1])); ctx.stroke(); ctx.restore();
  }

  /**
   * Grafiek voor de interpretatie (stap 5) in een canvas dat in de stapkaart staat.
   * krommen: [{ f: x => y, kleur, naam?, stippel?, bolletje? }]; waarden buiten het bereik of NaN worden niet getekend.
   * xNu: de gekozen waarde (cursorlijn en bolletjes op de krommen); legende rechtsboven met de namen.
   */
  function grafiekIn(cv, xr, yr, xl, yl, krommen, xNu) {
    if (!cv) return null;
    const r = cv.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return null;
    const d = window.devicePixelRatio || 1; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    const ctx = cv.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0);
    const G = { c: cv, ctx, w: r.width, h: r.height }, F = frame(G, xr, yr, xl, yl);
    ctx.save(); ctx.beginPath(); ctx.rect(F.m.l, F.m.t, G.w - F.m.l - F.m.r, G.h - F.m.t - F.m.b); ctx.clip();
    for (const k of krommen) {
      ctx.save(); ctx.strokeStyle = k.kleur; ctx.lineWidth = k.dik ?? 2.2; ctx.lineJoin = 'round'; if (k.stippel) ctx.setLineDash([6, 4]);
      ctx.beginPath(); let aan = false;
      for (let i = 0; i <= 300; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / 300, y = k.f(x);
        if (!isFinite(y) || y < yr[0] - 10 * (yr[1] - yr[0]) || y > yr[1] + 10 * (yr[1] - yr[0])) { aan = false; continue; }
        aan ? ctx.lineTo(F.X(x), F.Y(y)) : ctx.moveTo(F.X(x), F.Y(y)); aan = true;
      }
      ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    if (xNu != null && xNu >= xr[0] && xNu <= xr[1]) {
      cursor(ctx, F, xNu);
      for (const k of krommen) { if (k.bolletje === false) continue; const y = k.f(xNu); if (isFinite(y) && y >= yr[0] && y <= yr[1]) dot(ctx, F.X(xNu), F.Y(y), k.kleur); }
    }
    ctx.save(); ctx.font = '11.5px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    krommen.filter(k => k.naam).forEach((k, i) => { ctx.fillStyle = k.kleur; ctx.fillText(k.naam, G.w - F.m.r - 4, F.m.t + 12 + 14 * i); });
    ctx.restore();
    return { F, ctx, G };
  }

  /**
   * Blok "Versnelling" onder de verbinding (stap 2 van de dynamicavoorbeelden).
   * Twee vragen over de snelheid: verandert haar grootte (→ a_t) en verandert haar richting (→ a_n)?
   * cfg = {
   *   na: element waaronder het blok komt (de proeftabel), titel,
   *   soort: 'cirkel' | 'recht',
   *   grootte: 'constant' | 'toe' | 'af' | 'rust' | 'trilling',
   *   zin: 1 (wijzerzin) of -1 (cirkel), hoek: bewegingsrichting op het scherm in rad (recht, 0 = naar rechts, π/2 = naar beneden),
   *   fase: plaats op de cirkel in rad vanaf de top, in wijzerzin (cirkel), straal: naam van de straal ('R', 'L', …), midden: naam van het middelpunt,
   *   rijen: { grootte: { uit, kop }, richting: { uit, kop } }   (uit: html in de tabel; kop: formule boven de figuur, zie formule()),
   *   kleur, bijKlik(): de pagina wist haar eigen oplichten en hertekent, tik(): hertekent het vrijlichaamsdiagram tijdens de animatie
   * }
   * Teruggegeven: toon(zichtbaar), reset(), licht() (id die oplicht), gloed(id) (0..1, pulserend tijdens de animatie), mk(id, tex) (kader rond een formuledeel).
   */
  function versnelling(cfg) {
    const C = kleuren(), KA = cfg.kleur || '#1c7ed6';
    const blok = document.createElement('div'); blok.style.display = 'none';
    blok.innerHTML = `<h3 style="margin:16px 0 4px">${cfg.titel || 'Versnelling'}</h3>${cfg.intro ? `<p class="noot" style="margin:2px 0 6px">${cfg.intro}</p>` : ''}<canvas style="width:100%;height:${cfg.hoogte || 210}px;display:block;touch-action:pan-y;cursor:default"></canvas><table class="proef"></table>`;
    cfg.na.insertAdjacentElement('afterend', blok);
    const G = setup(blok.querySelector('canvas')), tab = blok.querySelector('table');
    let anim = null, licht = null, zicht = false; const gezien = {}, KANTEL_T = 1.8;   // KANTEL_T: duur van het kantelen (cfg.kantel) in s
    // star lichaam (cfg.lichaam = { naam, punt, rij: { uit, kop } }): de vragen gaan over de snelheid van het punt (bv. het
    // massacentrum C) en er komt een derde vraag bij over de hoeksnelheid van het lichaam (→ hoekversnelling α)
    const LB = cfg.lichaam, vVan = LB ? ` van ${LB.punt}` : '';
    // soort 'stil': het punt (massacentrum) ligt op een vaste as en blijft stil; enkel de vraag naar de snelheid van het punt
    // (→ a_C = 0) en die naar de hoeksnelheid (→ α); getekend in bovenaanzicht (ring rond de as; zin -1 = tegen de wijzers in)
    // cfg.as3d (bij 'stil'): een derde vraag naar de richting van de draaias (vast → α_x = α_y = 0), in cfg.rijen.richting
    // optioneel bij 'stil': LB.afremmen (het lichaam draait al en remt af: α tegen de draaizin in), LB.wieken (aantal wieken
    // in plaats van een ring), cfg.priem (accent bij de asnamen, bv. "'" voor x', y', z'), cfg.alfaZin (−1: α_z naar −z in het zijaanzicht)
    const VRAGEN = (cfg.soort === 'stil' ? [['grootte', 'snelheid' + vVan]] : [['grootte', 'grootte van de snelheid' + vVan], ['richting', 'richting van de snelheid' + vVan]])
      .concat(LB ? [['rotatie', LB.vraag || `hoeksnelheid van ${LB.lidwoord || 'de'} ${LB.naam}`]] : [])
      .concat(cfg.soort === 'stil' && cfg.as3d ? [['richting', cfg.as3dVraag || 'richting van de draaias']] : []);
    if (LB) cfg.rijen.rotatie = LB.rij;
    function tabel() {
      tab.innerHTML = VRAGEN.map(([id, t]) => `<tr><td><button data-v="${id}">▶ bekijk</button></td><td>${t}</td><td>${gezien[id] ? `<span class="uit vrij">✓</span> ${cfg.rijen[id].uit}` : '<span class="uit nog">nog niet bekeken</span>'}</td></tr>`).join('');
      tab.querySelectorAll('button').forEach(b => b.onclick = () => {
        const id = b.dataset.v; gezien[id] = true; licht = id; anim = { id, t: 0, T: 3 + (cfg.kantel ? KANTEL_T + 0.4 : 0) };
        if (cfg.bijKlik) cfg.bijKlik();
        let last = null; const f = ts => { if (!anim) return; if (last !== null) anim.t += Math.min((ts - last) / 1000, 0.05); last = ts;
          if (anim.t >= anim.T) anim = null; teken(); if (cfg.tik) cfg.tik(); if (anim) requestAnimationFrame(f); };
        requestAnimationFrame(f);
      });
    }
    // pijl met dubbele lijn (versnelling)
    function dubbel(ctx, x0, y0, x1, y1, w = 2) {
      const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); if (l < 4) return false;
      const ux = dx / l, uy = dy / l, nx = -uy, ny = ux, h = 12, s = 3.5;
      ctx.save(); ctx.strokeStyle = KA; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x0 + k * s * nx, y0 + k * s * ny); ctx.lineTo(x1 - ux * h * 0.55 + k * s * nx, y1 - uy * h * 0.55 + k * s * ny); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(x1 - ux * h + nx * h * 0.75, y1 - uy * h + ny * h * 0.75); ctx.lineTo(x1, y1); ctx.lineTo(x1 - ux * h - nx * h * 0.75, y1 - uy * h - ny * h * 0.75); ctx.stroke();
      ctx.restore(); return true;
    }
    const blokje = (ctx, x, y, ang, alfa) => { ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#c9ddf0'; ctx.strokeStyle = '#2f5d80'; ctx.lineWidth = 1.5; ctx.fillRect(-8, -8, 16, 16); ctx.strokeRect(-8, -8, 16, 16); ctx.restore(); };
    const snel = (ctx, x, y, ux, uy, L, alfa, naam) => { if (L < 3) return; ctx.save(); ctx.globalAlpha = alfa; arrow(ctx, x, y, x + ux * L, y + uy * L, C.ink, { w: 2, head: 9 }); ctx.restore(); if (naam) label(ctx, 'v', '', x + ux * (L + 8) - 2, y + uy * (L + 8) - 3, C.ink, { size: 14 }); };
    function teken() {
      const ctx = G.ctx, W = G.w, H = G.h; ctx.clearRect(0, 0, W, H);
      if (!zicht || W < 40 || H < 40) return;
      const id = anim ? anim.id : licht, u = anim ? Math.min(anim.t / anim.T, 1) : 1, gr = cfg.grootte;
      const toonT = id === 'grootte' || gezien.grootte, toonN = id === 'richting' || gezien.richting;
      if (cfg.soort === 'stil') {
        const Rp = Math.min(W * 0.22, (H - 84) / 2), o = { x: W * 0.4, y: 48 + Rp + 4 }, zin = cfg.zin || -1;
        // de hoek van het lichaam: tijdens de vraag naar de hoeksnelheid draait het steeds sneller vanuit rust
        const rem = !!(LB && LB.afremmen), th = id === 'rotatie' && anim ? zin * 2.4 * (rem ? u * (2 - u) : u * u) : 0, zA = rem ? -zin : zin, pr = cfg.priem || '', [aN, bN, cN] = cfg.asNamen || ['z', 'x', 'y'];   // cfg.asNamen: naam van de draaias en van de twee andere assen
        ctx.save(); ctx.fillStyle = '#c9ddf0'; ctx.strokeStyle = '#2f5d80'; ctx.lineWidth = 1.5;
        if (LB && LB.wieken) {   // rotor: LB.wieken wieken (smalle ellipsen) rond o, met een naaf
          ctx.fillStyle = '#5b86c9'; ctx.strokeStyle = '#1d3f5c'; ctx.lineWidth = 1.2;
          for (let i = 0; i < LB.wieken; i++) { const h = th - Math.PI / 2 + i * 2 * Math.PI / LB.wieken; ctx.beginPath(); ctx.ellipse(o.x + 0.5 * Rp * Math.cos(h), o.y + 0.5 * Rp * Math.sin(h), 0.5 * Rp, 0.07 * Rp, h, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
          ctx.fillStyle = '#c9cfd6'; ctx.beginPath(); ctx.arc(o.x, o.y, 0.12 * Rp, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        } else if (LB && LB.halter) {   // halter: staaf met twee bolletjes op afstanden LB.halter = [r1, r2] (fracties van de straal), draait rond o
          const [r1, r2] = LB.halter, p1 = { x: o.x - r1 * Rp * Math.cos(th), y: o.y - r1 * Rp * Math.sin(th) }, p2 = { x: o.x + r2 * Rp * Math.cos(th), y: o.y + r2 * Rp * Math.sin(th) };
          ctx.strokeStyle = '#5d6672'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          for (const [p, kl, r] of [[p1, LB.kleuren ? LB.kleuren[0] : '#1d6fd6', 9], [p2, LB.kleuren ? LB.kleuren[1] : '#2b8a3e', 12]]) { ctx.fillStyle = kl; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#1c2430'; ctx.lineWidth = 1.2; ctx.stroke(); }
        } else {
          ctx.beginPath(); ctx.arc(o.x, o.y, Rp, 0, 2 * Math.PI); ctx.arc(o.x, o.y, 0.6 * Rp, 0, 2 * Math.PI, true); ctx.fill('evenodd'); ctx.stroke();
          ctx.beginPath(); ctx.arc(o.x, o.y, 0.6 * Rp, 0, 2 * Math.PI); ctx.stroke();
          ctx.strokeStyle = '#1d3f5c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o.x + 0.6 * Rp * Math.cos(th), o.y + 0.6 * Rp * Math.sin(th)); ctx.lineTo(o.x + Rp * Math.cos(th), o.y + Rp * Math.sin(th)); ctx.stroke();
        }
        // tijdens de vraag naar de snelheid "trilt" C ter plaatse: het punt komt niet van zijn plaats (v_C = 0)
        const tril = id === 'grootte' && anim ? { x: 2.5 * Math.sin(anim.t * 47), y: 2.5 * Math.cos(anim.t * 61) } : { x: 0, y: 0 };
        if (tril.x || tril.y) { ctx.strokeStyle = 'rgba(29,92,150,0.5)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(o.x, o.y, 9, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]); }
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(o.x + tril.x, o.y + tril.y, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
        if (LB) label(ctx, LB.punt, '', o.x + 8, o.y - 8, C.ink, { vec: false, size: 13 });
        formule(ctx, (LB && LB.aanzicht) || 'bovenaanzicht', 12, H - 10, { color: C.muted, size: 11 });
        if (toonT) { formule(ctx, `$v_${LB ? LB.punt : ''} = 0$`, o.x + Rp + 16, o.y - 4, { color: C.ink, size: 12 }); formule(ctx, `$a_${LB ? LB.punt : ''} = 0$`, o.x + Rp + 16, o.y + 12, { color: KA, size: 12 }); }
        if (LB && (id === 'rotatie' || gezien.rotatie)) {
          const a0 = -0.3, a1 = a0 + zA * 1.5, e = boogPijl(ctx, o.x, o.y, 1.18 * Rp, a0, a1, KA, { dubbel: true, w: 1.8 });
          if (e) label(ctx, 'α', '', e.x + 6, e.y - 4, KA, { size: 14 });
          if (!rem && (!anim || id !== 'rotatie' || u < 0.05)) formule(ctx, '$\\omega = 0$', o.x - Rp - 12, o.y - Rp, { align: 'right', color: C.ink, size: 12 });
        }
        if (cfg.as3d && toonN) {   // zijaanzicht van de draaias: ze ligt vast en kantelt niet → α enkel volgens z
          const ax = W * 0.8, y0 = 40, y1 = H - 24, ym = (y0 + y1) / 2;
          formule(ctx, 'zijaanzicht', ax, H - 8, { align: 'center', color: C.muted, size: 11 });
          ctx.save(); ctx.strokeStyle = '#6b737d'; ctx.lineWidth = 1.3; ctx.setLineDash([8, 3, 2, 3]); ctx.beginPath(); ctx.moveTo(ax, y0); ctx.lineTo(ax, y1); ctx.stroke(); ctx.restore();
          label(ctx, aN + pr, '', ax + 6, y0 + 8, '#6b737d', { vec: false, size: 13 });
          // poging tot kantelen (rond x of y): verhinderd door de lagering
          const kant = id === 'richting' && anim ? 0.35 * Math.sin(2 * Math.PI * u) : 0.3;
          ctx.save(); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.globalAlpha = 0.8;
          ctx.beginPath(); ctx.moveTo(ax - Math.sin(kant) * (ym - y0), ym - Math.cos(kant) * (ym - y0)); ctx.lineTo(ax + Math.sin(kant) * (ym - y0), ym + Math.cos(kant) * (ym - y0)); ctx.stroke(); ctx.restore();
          formule(ctx, '✕ kantelt niet', ax + 10, y1 - 4, { color: '#c0392b', size: 11 });
          const az = cfg.alfaZin === -1 ? -1 : 1;   // zin van α_z in het zijaanzicht (−1: volgens −z, bv. afremmen in vooraanzicht)
          if (dubbel(ctx, ax, ym + 6 * az, ax, ym - az * 0.32 * (y1 - y0))) label(ctx, 'α', aN + pr, ax + 8, ym - az * 0.2 * (y1 - y0), KA, { vec: false, size: 14 });
          formule(ctx, `$\\alpha_{${bN}${pr}} = 0$`, ax - 14, ym + 30, { align: 'right', color: KA, size: 12 });
          formule(ctx, `$\\alpha_{${cN}${pr}} = 0$`, ax - 14, ym + 46, { align: 'right', color: KA, size: 12 });
        }
      } else if (cfg.soort === 'cirkel') {
        // helft 'onder': enkel de onderste helft van de cirkel (als de bestudeerde stand onder het middelpunt ligt)
        const onder = cfg.helft === 'onder';
        let Rp = LB ? Math.min(W * 0.3, (H - 64) / 2) : onder ? Math.min(W * 0.3, H - 74) : Math.min(W * 0.2, (H - 56) / 2), o = { x: W * (LB ? 0.2 : 0.42), y: onder ? (LB && cfg.grootte !== 'rust' ? 30 + 0.75 * Rp : 52) : 34 + Rp + 6 };   // star lichaam met snelheid: plaats boven O voor de snelheidspijl
        if (cfg.plaats) ({ o, Rp } = cfg.plaats(W, H));   // eigen plaats en straal van de cirkel: cfg.plaats(W, H) → { o, Rp }
        const zin = cfg.zin || 1;
        const P = f => ({ x: o.x + Rp * Math.sin(f), y: o.y - Rp * Math.cos(f) }), T = f => ({ x: zin * Math.cos(f), y: zin * Math.sin(f) });
        ctx.save(); ctx.strokeStyle = '#9fb7cc'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(o.x, o.y, Rp, 0, onder ? Math.PI : 2 * Math.PI); ctx.stroke(); ctx.restore();
        if (onder) { ctx.save(); ctx.strokeStyle = '#d0d6dc'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(o.x - Rp - 8, o.y); ctx.lineTo(o.x + Rp + 8, o.y); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(o.x, o.y, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
        if (cfg.midden) label(ctx, cfg.midden, '', o.x + 7, o.y + (onder ? -6 : 16), '#4f5862', { vec: false, size: 13 });
        const f0 = cfg.fase || 0, d = (cfg.stapHoek ?? 0.55) * zin, Lv = 0.7 * Rp;   // stapHoek: hoek tussen de spookstanden
        // snelheid langs de baan: na = later (bij 'rust' bewegen we vanuit rust), voor = vroeger
        const vRel = k => cfg.vooruit ? 0.4 + 0.3 * k : gr === 'toe' ? 1 + 0.35 * k : gr === 'af' ? 1 - 0.25 * k : gr === 'rust' ? 0.45 * k : 1;   // k < 0: vroeger, k > 0: later
        const ks = gr === 'rust' || cfg.vooruit ? [1, 2] : [-2, -1];   // vooruit: zoals bij 'rust' de latere standen, maar met een beginsnelheid
        // star lichaam: een staaf van het middelpunt door het punt (tot op twee keer de straal), het punt als bolletje
        const staaf = (f, alfa) => { const q = P(f); ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = '#3d454f'; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(2 * q.x - o.x, 2 * q.y - o.y); ctx.stroke(); ctx.strokeStyle = '#c9ddf0'; ctx.lineWidth = 5; ctx.stroke();
          ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(q.x, q.y, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore(); };
        // LB.teken(ctx, q, f, alfa, o, Rp): eigen tekening van het lichaam (bv. een ladder), met q het punt op de cirkel
        const lichaam = LB ? (LB.teken ? (c, x, y, f, alfa) => LB.teken(ctx, P(f), f, alfa, o, Rp) : (c, x, y, f, alfa) => staaf(f, alfa)) : blokje;
        // kantel (bij 'rust' met een eigen lichaam): na een klik eerst het lichaam zien kantelen vanuit rust (constante α: hoek ∝ t²),
        // daarna terug naar de beginstand voor de analyse met de pijlen
        if (cfg.kantel && LB && anim && anim.t < KANTEL_T + 0.4) {
          const fK = f0 + 2.4 * d * Math.min(anim.t / KANTEL_T, 1) ** 2;
          lichaam(ctx, 0, 0, f0, 0.25); lichaam(ctx, 0, 0, fK, 1);
          if (cfg.hulpDuidelijk) { ctx.save(); ctx.strokeStyle = '#4d7aa6'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(o.x, o.y, Rp, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
          ctx.save(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(o.x, o.y, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
          const qK = P(fK); label(ctx, LB.punt, '', qK.x - 4, qK.y - 10, C.ink, { vec: false, size: 13 });
          formule(ctx, cfg.kantelTekst || 'het lichaam begint te draaien vanuit rust', W / 2, 18, { align: 'center', color: C.ink, size: 13 });
          return;
        }
        if (cfg.spoor !== false) for (const k of ks) { const f = f0 + k * d, q = P(f), t = T(f); lichaam(ctx, q.x, q.y, f, 0.25); snel(ctx, q.x, q.y, t.x, t.y, Lv * vRel(k) * (gr === 'rust' ? 1 : 1), 0.35, false); }
        const fNu = gr === 'rust' || cfg.vooruit ? f0 : f0 - (1 - u) * d, q = P(fNu), t = T(fNu);
        const vn = cfg.vNaast ? { x: (q.x - o.x) / Rp * cfg.vNaast, y: (q.y - o.y) / Rp * cfg.vNaast } : { x: 0, y: 0 };   // vNaast: v iets naar buiten, naast a_t vanuit het punt
        lichaam(ctx, q.x, q.y, fNu, 1);
        if (cfg.hulpDuidelijk) {   // hulpDuidelijk: cirkel en middelpunt nog eens, donkerder, vóór het (eigen getekende) lichaam
          ctx.save(); ctx.strokeStyle = '#4d7aa6'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(o.x, o.y, Rp, 0, onder ? Math.PI : 2 * Math.PI); ctx.stroke();
          ctx.setLineDash([]); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(o.x, o.y, 3.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore(); }
        snel(ctx, q.x + vn.x, q.y + vn.y, t.x, t.y, gr === 'rust' ? 0 : Lv * vRel(cfg.vooruit ? 0 : -(1 - u)), 1, true);
        if (LB) label(ctx, LB.punt, '', q.x - 4, q.y - 10, C.ink, { vec: false, size: 13 });
        if (LB && (id === 'rotatie' || gezien.rotatie)) {   // hoekversnelling van het lichaam rond het middelpunt
          const za = LB.alfaZin || zin;   // α kan tegengesteld aan de beweging zijn (vertragende rotatie)
          const m = LB.alfaRond === 'punt' ? q : o, ra = LB.alfaRond === 'punt' ? 0.3 * Rp : 0.42 * Rp;   // alfaRond 'punt': boog rond het punt zelf (het lichaam draait niet rond het middelpunt)
          const a0 = LB.alfaA0 ?? Math.PI * 0.08, e = boogPijl(ctx, m.x, m.y, ra, za > 0 ? a0 : a0 + 0.9, za > 0 ? a0 + 0.9 : a0, KA, { dubbel: true, w: 1.8 });
          if (e) label(ctx, 'α', '', e.x - 18, e.y + 6, KA, { size: 14 });
          if (gr === 'rust') { const pl = LB.omegaPlek ? LB.omegaPlek(o, q, Rp) : { x: LB.alfaRond === 'punt' ? m.x - 22 : o.x - 10, y: LB.alfaRond === 'punt' ? m.y - 10 : o.y - 14, align: 'right' };   // omegaPlek: eigen plaats voor "ω = 0"
            formule(ctx, '$\\omega = 0$', pl.x, pl.y, { align: pl.align || 'right', color: C.ink, size: 12 }); }
        }
        const links = q.x < o.x;
        if (gr === 'rust') formule(ctx, '$v = 0$', q.x + (links ? -14 : 14), q.y - 22, { align: links ? 'right' : 'left', color: C.ink, size: 12 });
        if (toonN) {
          const nx = (o.x - q.x) / Rp, ny = (o.y - q.y) / Rp;
          ctx.save(); ctx.strokeStyle = cfg.hulpDuidelijk ? '#4d7aa6' : '#9aa1a9'; ctx.lineWidth = cfg.hulpDuidelijk ? 2 : 1; ctx.setLineDash(cfg.hulpDuidelijk ? [6, 4] : [4, 3]); ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(o.x, o.y); ctx.stroke(); ctx.restore();
          if (cfg.straal) label(ctx, cfg.straal, '', (q.x + o.x) / 2 - 14 * ny, (q.y + o.y) / 2 + 14 * nx + 4, cfg.hulpDuidelijk ? '#2f5b85' : '#4f5862', { vec: false, size: 13 });
          if (gr === 'rust') formule(ctx, '$a_n = 0$', q.x + (links ? -14 : 14), q.y - 22 + 15, { align: links ? 'right' : 'left', color: KA, size: 12 });
          else if (dubbel(ctx, q.x + nx * 10, q.y + ny * 10, q.x + nx * (10 + 0.5 * Rp), q.y + ny * (10 + 0.5 * Rp))) label(ctx, 'a', 'n', q.x + nx * (10 + 0.62 * Rp) + 8, q.y + ny * (10 + 0.62 * Rp) + 4 + (LB && Math.abs(ny) < 0.3 ? 22 : 0), KA, { size: 14 });   // star lichaam, horizontale a_n: label onder de pijl
        }
        if (toonT && gr !== 'constant') {
          const s = gr === 'af' ? -1 : 1, L = 0.45 * Rp, b = LB ? { x: q.x, y: q.y } : { x: q.x - t.y * 16, y: q.y + t.x * 16 };   // star lichaam: vanuit het massacentrum; anders iets naast de baan
          if (dubbel(ctx, b.x, b.y, b.x + s * t.x * L, b.y + s * t.y * L)) label(ctx, 'a', 't', b.x + s * t.x * (L + 8) - 4, b.y + s * t.y * (L + 8) + 14, KA, { size: 14 });
        }
      } else {   // rechtlijnig
        const ang = cfg.hoek || 0, ux = Math.cos(ang), uy = Math.sin(ang), c = { x: W * 0.45, y: 34 + (H - 34) * 0.5 }, Ls = Math.min(W * 0.7, Math.abs(uy) > 0.5 ? H - 60 : W * 0.8);
        ctx.save(); ctx.strokeStyle = '#9fb7cc'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(c.x - ux * Ls / 2, c.y - uy * Ls / 2); ctx.lineTo(c.x + ux * Ls / 2, c.y + uy * Ls / 2); ctx.stroke(); ctx.restore();
        const pos = s => ({ x: c.x + ux * s * Ls / 2, y: c.y + uy * s * Ls / 2 });
        let standen, nu;
        if (gr === 'trilling') {   // harmonische trilling: x = A cos ωt; snelheid nul in de uitersten, maximaal in het midden
          const vAt = ph => -Math.sin(ph), xAt = ph => 0.8 * Math.cos(ph);
          standen = [0.6, 1.3, 2.0].map(ph => ({ s: xAt(ph), v: vAt(ph) })); const ph = 0.4 + 2 * Math.PI * u * (anim ? 1 : 0) + (anim ? 0 : 2.4); nu = { s: xAt(ph), v: vAt(ph), a: -xAt(ph) };
        } else {
          // versnellend: snelheid neemt toe in de zin van de beweging; 'af' (vertragend): snelheid neemt af, a tegen de beweging in
          const fv = gr === 'af' ? s => 1 - 0.5 * (s + 0.8) / 1.6 : s => 0.35 + 0.65 * (s + 0.8) / 1.6;
          standen = [-0.8, -0.45].map(s => ({ s, v: fv(s) })); const sN = -0.45 + 0.6 * u; nu = { s: sN, v: fv(sN), a: gr === 'af' ? -1 : 1 };
        }
        const Lv = 0.22 * Ls, rr = 15;
        // star lichaam dat rolt (cfg.lichaam): een schijf met een merkstreep die meedraait (draaihoek = afgelegde weg / straal)
        const schijf = (x, y, s, alfa) => { ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = '#c9ddf0'; ctx.strokeStyle = '#2f5d80'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(x, y, rr, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); const f = s * Ls / 2 / rr * (cfg.zin || 1);
          ctx.strokeStyle = '#1d3f5c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rr * Math.cos(f), y + rr * Math.sin(f)); ctx.stroke();
          ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore(); };
        // LB.tekenRecht(ctx, q, alfa, hoek): eigen tekening van een lichaam dat zonder draaien meebeweegt (bv. een kast)
        const lich = (q, s, alfa) => (LB ? (LB.tekenRecht ? LB.tekenRecht(ctx, q, alfa, ang) : schijf(q.x, q.y, s, alfa)) : blokje(ctx, q.x, q.y, 0, alfa));
        for (const st of standen) { const q = pos(st.s); lich(q, st.s, 0.25); snel(ctx, q.x, q.y, ux * Math.sign(st.v || 1), uy * Math.sign(st.v || 1), Lv * Math.abs(st.v), 0.35, false); }
        const q = pos(nu.s); lich(q, nu.s, 1); snel(ctx, q.x, q.y, ux * Math.sign(nu.v || 1), uy * Math.sign(nu.v || 1), Lv * Math.abs(nu.v), 1, true);
        if (LB) label(ctx, LB.punt, '', q.x - uy * 22 - 4, q.y + ux * 22 + 4, C.ink, { vec: false, size: 13 });
        if (LB && LB.geenRotatie && (id === 'rotatie' || gezien.rotatie)) formule(ctx, '$\\omega = 0,\\ \\vec\\alpha = \\vec 0$', q.x + 26, q.y - 34, { color: KA, size: 12 });   // het lichaam draait niet
        else if (LB && (id === 'rotatie' || gezien.rotatie)) {   // hoekversnelling van het rollende lichaam (zin: cfg.zin, 1 = wijzerzin)
          const z = cfg.zin || 1, a0 = -Math.PI / 2 - z * 0.9, e = boogPijl(ctx, q.x, q.y, rr + 9, a0, a0 + z * 1.6, KA, { dubbel: true, w: 1.8 });
          if (e) label(ctx, 'α', '', e.x + 6, e.y - 2, KA, { size: 14 });
        }
        if (toonT) { const s = Math.sign(nu.a) || 1, L = gr === 'trilling' ? 0.3 * Ls * Math.abs(nu.a) : 0.18 * Ls, b = LB ? { x: q.x, y: q.y } : { x: q.x - uy * 18, y: q.y + ux * 18 };   // star lichaam: vanuit het massacentrum
          if (dubbel(ctx, b.x, b.y, b.x + s * ux * L, b.y + s * uy * L)) label(ctx, 'a', LB && LB.aSub ? LB.punt : '', b.x + s * ux * (L + 8) - 2, b.y + s * uy * (L + 8) + 12, KA, { size: 14 }); }
        if (toonN) {   // star lichaam: aan de andere kant van de baan (boven de schijf staat de boog van α), en als vector
          if (LB) formule(ctx, '$\\vec{a}_n = \\vec{0}$', q.x - uy * 30 - 10, q.y + ux * 30 + 12, { color: KA, size: 12 });
          else formule(ctx, '$a_n = 0$', q.x + uy * 22 + 6, q.y - ux * 22 - 4, { color: KA, size: 12 });
        }
      }
      if (id && cfg.rijen[id].kop) formule(ctx, cfg.rijen[id].kop, cfg.kopRechts ? W - 10 : W / 2, cfg.kopRechts ? H - 8 : 18, { align: cfg.kopRechts ? 'right' : 'center', color: KA, size: 13 });   // kopRechts: tekst rechtsonder, weg van een verticale snelheidspijl bovenaan
    }
    return {
      toon(z) { zicht = z; blok.style.display = z ? '' : 'none'; if (z) { G.resize(); tabel(); teken(); } },
      reset() { anim = null; licht = null; teken(); },
      licht: () => licht,
      gloed: id => (licht === id ? (anim ? 0.5 + 0.5 * Math.sin(anim.t * 9) : 1) : 0),
      mk: (id, s) => (licht === id ? `\\colorbox{#ffe08a}{$${s}$}` : s)
    };
  }

  /** Klikken of slepen in een grafiek: callback krijgt de x-waarde op de horizontale as. */
  function scrub(G, getFrame, onX) {
    let down = false;
    const set = e => {
      const F = getFrame(); if (!F) return;
      const r = G.c.getBoundingClientRect(), px = e.clientX - r.left;
      const f = Math.min(Math.max((px - F.m.l) / (G.w - F.m.l - F.m.r), 0), 0.9999);
      onX(F.xr[0] + f * (F.xr[1] - F.xr[0]));
    };
    G.c.addEventListener('pointerdown', e => { down = true; G.c.setPointerCapture(e.pointerId); set(e); });
    G.c.addEventListener('pointermove', e => { if (down) set(e); });
    G.c.addEventListener('pointerup', () => { down = false; });
    G.c.addEventListener('pointercancel', () => { down = false; });
  }

  /** Numerieke afgeleide van een vectorfunctie f(t) -> {x, y}. Handig als je enkel r(t) kent. */
  function afgeleide(f, t, h = 1e-4) {
    const a = f(t + h), b = f(t - h);
    return { x: (a.x - b.x) / (2 * h), y: (a.y - b.y) / (2 * h) };
  }
  function tweedeAfgeleide(f, t, h = 1e-3) {
    const a = f(t + h), b = f(t), c = f(t - h);
    return { x: (a.x - 2 * b.x + c.x) / (h * h), y: (a.y - 2 * b.y + c.y) / (h * h) };
  }

  /** Animatielus. stap(dt) wordt elke frame opgeroepen zolang isPlaying() true is; render() altijd na een stap. */
  function lus(stap, isPlaying) {
    let last = null;
    function f(ts) {
      if (last !== null && isPlaying()) stap(Math.min((ts - last) / 1000, 0.05));
      last = ts; requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }

  /** Hertekent alle canvassen als de pagina van grootte verandert, en opnieuw als de lettertypes geladen zijn. */
  /**
   * Bedieningsbalk (afspelen, opnieuw, toon-knoppen) tussen de situatie (bovenste helft) en het
   * vrijlichaamsdiagram (onderste helft) van een dynamicavoorbeeld: de knoppen horen bij de animatie.
   * De figuur wordt even veel hoger als de balk, zodat beide helften hun grootte houden.
   * Gebruik: in render() `BALK = TM1.balkTussen(sc)`; in de tekenfunctie `let H = (Hall - BALK) * 0.5`
   * voor de situatie en `H += BALK` vóór het vrijlichaamsdiagram. Geeft de hoogte van de balk terug.
   */
  function balkTussen(G, f = 0.5) {   // f: deel van (hoogte − balk) boven de balk; gebruik dezelfde f als in de tekenfunctie (H = (Hall − BALK)·f)
    const doek = G.c.closest('.doek'), bed = doek && doek.parentElement.querySelector('.bediening');
    if (!doek || !bed) return 0;
    if (bed.parentElement !== doek) doek.appendChild(bed);
    Object.assign(bed.style, { position: 'absolute', left: '0', right: '0', zIndex: '1', background: '#fff',
      borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', boxSizing: 'border-box' });
    const h = bed.offsetHeight;
    if (!G.c.dataset.ar) G.c.dataset.ar = getComputedStyle(G.c).aspectRatio;   // oorspronkelijke verhouding, bv. "98 / 112"
    const [a, b] = G.c.dataset.ar.split('/').map(Number), w = G.c.clientWidth;
    if (a && b && w) { const ar = `${w} / ${Math.round(w * b / a + h)}`; if (G.c.style.aspectRatio !== ar) G.c.style.aspectRatio = ar; }
    G.c.style.maxHeight = `calc(var(--h, 680px) + ${80 + h}px)`;   // ook de bovengrens van de figuur (werkblad) groeit met de balk
    if (Math.abs(G.c.clientHeight - G.h) > 0.5) G.resize();
    bed.style.top = `${G.c.offsetTop + (G.c.clientHeight - h) * f}px`;
    return h;
  }

  /** Dubbele pijl (⇒) voor een versnelling. Geeft false terug als ze te kort is om te tekenen. */
  function dubbelPijl(ctx, x0, y0, x1, y1, kleur, w = 2) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 4) return false;
    const ux = dx / L, uy = dy / L, nx = -uy, ny = ux, h = 13, s = 4;
    ctx.save(); ctx.strokeStyle = kleur; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x0 + k * s * nx, y0 + k * s * ny); ctx.lineTo(x1 - ux * h * 0.55 + k * s * nx, y1 - uy * h * 0.55 + k * s * ny); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x1 - ux * h + nx * h * 0.75, y1 - uy * h + ny * h * 0.75); ctx.lineTo(x1, y1); ctx.lineTo(x1 - ux * h - nx * h * 0.75, y1 - uy * h - ny * h * 0.75); ctx.stroke();
    ctx.restore(); return true;
  }

  /**
   * Gebogen pijl rond (x, y) met straal r, van schermhoek a0 naar a1 (rad, y naar beneden: a1 > a0 is in wijzerzin);
   * de pijlpunt staat bij a1. opt.dubbel: dubbele lijn (hoekversnelling α), anders enkel (hoeksnelheid ω, moment).
   * Geeft het eindpunt { x, y } terug (voor een label), of false als de boog te kort is.
   */
  function boogPijl(ctx, x, y, r, a0, a1, kleur, opt = {}) {
    const w = opt.w ?? 2, zin = a1 >= a0 ? 1 : -1, span = Math.abs(a1 - a0);
    if (span * r < 8) return false;
    const h = 12, kop = Math.min(h / r, 0.6 * span), aK = a1 - zin * kop;   // de lijn stopt waar de pijlpunt begint
    ctx.save(); ctx.strokeStyle = kleur; ctx.fillStyle = kleur; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const rr = opt.dubbel ? [r - 3.5, r + 3.5] : [r];
    for (const q of rr) { ctx.beginPath(); ctx.arc(x, y, q, a0, opt.dubbel ? aK + zin * 0.45 * kop : aK, zin < 0); ctx.stroke(); }
    // pijlpunt: raaklijn in a1 (in de zin van de beweging)
    const ex = x + r * Math.cos(a1), ey = y + r * Math.sin(a1), tx = -Math.sin(a1) * zin, ty = Math.cos(a1) * zin, nx = Math.cos(a1), ny = Math.sin(a1);
    const bx = ex - tx * h, by = ey - ty * h, s = opt.dubbel ? 0.75 * h : 0.42 * h;
    ctx.beginPath(); ctx.moveTo(bx + nx * s, by + ny * s); ctx.lineTo(ex, ey); ctx.lineTo(bx - nx * s, by - ny * s);
    if (opt.dubbel) ctx.stroke(); else { ctx.closePath(); ctx.fill(); }
    ctx.restore(); return { x: ex, y: ey };
  }

  /**
   * Vinkjes om in de situatie de snelheid en de versnelling(en) te tonen (dynamica). Ze staan bij het laden uit.
   * soorten: deelverzameling van ['v', 'a', 'at', 'an', 'w', 'al'] (a_t en a_n enkel als die opsplitsing relevant is;
   * 'w' = hoeksnelheid ω en 'al' = hoekversnelling α, voor een star lichaam).
   * De vinkjes komen in de bediening, na de afspeelknoppen; opnieuw() wordt opgeroepen bij elke wijziging.
   * Geeft een object terug met per soort true/false (lees het in de tekenfunctie, samen met TM1.vaPijlen).
   */
  function vaKnoppen(soorten, opnieuw, kleur = {}) {   // kleur: optioneel een eigen kleur per soort (dezelfde als in de tekening)
    // enkel het symbool (vector met pijl, componenten cursief), zonder woorden
    const namen = { v: ['--cv', '<span class="v">v</span>'], a: ['--ca', '<span class="v">a</span>'],
      at: ['--cat', '<span class="i">a<sub>t</sub></span>'], an: ['--can', '<span class="i">a<sub>n</sub></span>'],
      w: ['--cv', '<span class="v">ω</span>'], al: ['--ca', '<span class="v">α</span>'] };   // hoeksnelheid en hoekversnelling als vector (met pijl)
    if (kleur.sub) for (const s of ['v', 'a']) namen[s][1] = `<span class="v">${s}</span><sub>${kleur.sub}</sub>`;   // bv. v_C en a_C (massacentrum)
    const toon = {}; soorten.forEach(s => { toon[s] = false; });
    const box = document.createElement('div'); box.className = 'toggles'; box.id = 'toon';
    box.innerHTML = soorten.map(s => `<label><input type="checkbox" data-t="${s}"> <span class="sw" style="background:${kleur[s] || `var(${namen[s][0]})`}${s === 'w' || s === 'al' ? ';border-radius:50%' : ''}"></span><span>${namen[s][1]}</span></label>`).join('');
    const bed = document.querySelector('.scene .bediening') || document.querySelector('.side .panel');
    const rij = bed && bed.querySelector('.btnrow'); if (rij) rij.after(box); else if (bed) bed.appendChild(box);
    box.querySelectorAll('input').forEach(i => { i.onchange = () => { toon[i.dataset.t] = i.checked; opnieuw(); }; });
    return toon;
  }

  /**
   * Teken de aangevinkte snelheid (enkele pijl) en versnellingen (dubbele pijlen) in het punt (x, y) van de situatie.
   * d = { v, a, at, an }: verschuivingen op het scherm in pixels ({x, y}); een te korte vector wordt "= 0".
   * Star lichaam: d.w en d.al = { x, y, s, r? } met (x, y) het middelpunt van de gebogen pijl (r: straal) en s de hoek van de boog
   * in rad (s > 0: tegen de wijzers in, zoals ω_z > 0); d.sub is het subscript van v en a (bv. 'C').
   */
  function vaPijlen(ctx, x, y, d, toon) {
    const C = kleuren(), kl = { a: C.a, at: C.at, an: C.an }, sub = d.sub || '';
    const lab = (q, naam, sub, k) => { const L = Math.hypot(q.x, q.y) || 1; label(ctx, naam, sub, x + q.x + 12 * q.x / L - 5, y + q.y + 12 * q.y / L + 6, k, { size: 15 }); };
    let nul = 0; const nulTekst = (s, k) => { formule(ctx, s, x + 16, y - 16 + 15 * nul++, { color: k, size: 12 }); };
    // hoeksnelheid (enkele gebogen pijl) en hoekversnelling (dubbele gebogen pijl), boven het middelpunt beginnend
    for (const [s, r, kleur, naam, dub] of [['w', 20, C.v, 'ω', false], ['al', 34, C.a, 'α', true]]) {
      if (!toon[s] || !d[s]) continue;
      const q = d[s], rr = q.r || r, a0 = -Math.PI / 2 + (q.s > 0 ? 0.35 : -0.35), e = Math.abs(q.s) > 0.12 ? boogPijl(ctx, q.x, q.y, rr, a0, a0 - q.s, kleur, { dubbel: dub, w: dub ? 1.8 : 2.4 }) : false;
      if (e) label(ctx, naam, '', e.x + (q.s > 0 ? -16 : 6), e.y - 6, kleur, { size: 15 });   // ω en α als vector (met pijl)
      else formule(ctx, `$\\vec{${naam === 'ω' ? '\\omega' : '\\alpha'}} = \\vec{0}$`, q.x + 16, q.y - rr - 4, { color: kleur, size: 12 });
    }
    for (const s of ['a', 'at', 'an']) {
      if (!toon[s] || !d[s]) continue;
      if (dubbelPijl(ctx, x, y, x + d[s].x, y + d[s].y, kl[s], 2)) lab(d[s], 'a', s === 'a' ? sub : s.slice(1), kl[s]);
      else nulTekst(s === 'a' ? `$\\vec{a}${sub ? '_' + sub : ''} = \\vec{0}$` : `$a_${s.slice(1)} = 0$`, kl[s]);   // de vector a (met pijl); a_t en a_n zijn componenten
    }
    if (toon.v && d.v) {
      if (Math.hypot(d.v.x, d.v.y) >= 4) { arrow(ctx, x, y, x + d.v.x, y + d.v.y, C.v, { w: 2.6, head: 11 }); lab(d.v, 'v', sub, C.v); }
      else nulTekst(`$\\vec{v}${sub ? '_' + sub : ''} = \\vec{0}$`, C.v);
    }
  }

  function bijGrootte(canvassen, render) {
    const doe = () => { canvassen.forEach(o => o.resize()); render(); };
    const ro = new ResizeObserver(doe);
    ro.observe(document.body);
    canvassen.forEach(o => ro.observe(o.c));   // ook als enkel een canvas van grootte verandert (werkblad-indeling)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
    doe();
  }

  /** Vectorschaal-legende linksonder in een scène. balken: [[lengte_px, kleur, tekst], ...]
      Met opt.rechtsboven = { w, y } komt ze rechtsboven (w = breedte van de scène, y = bovenkant). */
  function schaalLegende(ctx, h, balken, opt = {}) {
    const C = kleuren();
    if (opt.rechtsboven && balken.length) {
      const { w, y = 44 } = opt.rechtsboven, xr = w - 70;
      ctx.save(); ctx.font = '12px Inter, sans-serif'; ctx.fillStyle = C.muted; ctx.textBaseline = 'middle';
      let yb = y; ctx.textAlign = 'right'; ctx.fillText('vectorschaal', w - 14, yb); yb += 18;
      balken.forEach(([len, col, txt]) => {
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xr - len, yb); ctx.lineTo(xr, yb); ctx.stroke();
        ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xr - len, yb - 5); ctx.lineTo(xr - len, yb + 5); ctx.moveTo(xr, yb - 5); ctx.lineTo(xr, yb + 5); ctx.stroke();
        ctx.textAlign = 'left'; ctx.fillText(txt, xr + 6, yb); yb += 18;
      });
      ctx.restore();
      return;
    }
    if (opt.linksboven && balken.length) {   // opt.linksboven = { y }: titel bovenaan links, balken eronder
      const { y = 44 } = opt.linksboven;
      ctx.save(); ctx.font = '12px Inter, sans-serif'; ctx.fillStyle = C.muted; ctx.textBaseline = 'middle';
      let yb = y; ctx.fillText('vectorschaal', 14, yb); yb += 18;
      balken.forEach(([len, col, txt]) => {
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, yb); ctx.lineTo(14 + len, yb); ctx.stroke();
        ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(14, yb - 5); ctx.lineTo(14, yb + 5); ctx.moveTo(14 + len, yb - 5); ctx.lineTo(14 + len, yb + 5); ctx.stroke();
        ctx.fillText(txt, 22 + len, yb); yb += 18;
      });
      ctx.restore();
      return;
    }
    ctx.save(); ctx.font = '12px Inter, sans-serif'; ctx.fillStyle = C.muted; ctx.textBaseline = 'middle';
    let yb = h - 18;
    balken.slice().reverse().forEach(([len, col, txt]) => {
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, yb); ctx.lineTo(14 + len, yb); ctx.stroke();
      ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(14, yb - 5); ctx.lineTo(14, yb + 5); ctx.moveTo(14 + len, yb - 5); ctx.lineTo(14 + len, yb + 5); ctx.stroke();
      ctx.fillText(txt, 22 + len, yb); yb -= 20;
    });
    if (balken.length) ctx.fillText('vectorschaal', 14, yb);
    ctx.restore();
  }

  /** Uitleestabel: cellen = [[sleutel(html), waarde, breed?], ...] */
  function uitlezing(el, cellen) {
    el.innerHTML = cellen.map(([k, v, w]) =>
      `<div class="ro${w ? ' wide' : ''}"><div class="k">${k}</div><div class="val">${v}</div></div>`).join('');
  }

  /** Formules in TeX: elk element met class "tex" wordt met KaTeX gezet (class "tex inline" voor in de lopende tekst).
      Kleurmacro's, met dezelfde kleuren als de vectoren in de animatie:
        \kr{…} positie, \kv{…} snelheid, \ka{…} versnelling, \kat{…} tangentieel, \kan{…} normaal, \ke{…} eenheidsvector,
        \kvx, \kvy (componenten), \kF, \kM, en paginakleuren \kvl, \kw als --cvl / --cw bestaan.
      Accolade in kleur, inhoud zwart: \ubv{inhoud}{naam}, \ubat{…}{…}, \uban{…}{…}, \ube{…}{…}, enz.
      Vereist KaTeX in de pagina (zie README); zonder KaTeX blijft de TeX-code als tekst staan. */
  function texMacros() {
    const C = kleuren(), m = {};
    const k = { r: C.r, v: C.v, a: C.a, at: C.at, an: C.an, e: '#4f5862', vx: C.vx, vy: C.vy, F: C.F, M: C.M,
      vl: css('--cvl'), w: css('--cw'), vm: css('--cvm'),     // paginakleuren voor extra (deel)snelheden
      ka: C.ka, kb: C.kb, kc: C.kc, kd: C.kd, ke: C.ke };     // schakels van een vectoriële ketting: \kka … \kke
    // in een macro is # het argumentteken: een kleurcode #rrggbb moet daarom als ##rrggbb geschreven worden
    const kl = hex => hex.replace(/^#/, '##');
    for (const [n, hex] of Object.entries(k)) {
      if (!hex) continue;
      m['\\k' + n] = `\\textcolor{${kl(hex)}}{#1}`;
      m['\\ub' + n] = `\\textcolor{${kl(hex)}}{\\underbrace{\\textcolor{${kl(C.ink)}}{#1}}_{#2}}`;
    }
    return m;
  }
  // Een formule die breder is dan haar kader, krijgt de klasse "scrollbaar" (zichtbare schuifbalk en een
  // vervaging rechts zolang er nog iets verborgen is); aan het einde van het schuiven verdwijnt de vervaging.
  function markeerScroll(el) {
    const kan = el.scrollWidth > el.clientWidth + 1;
    el.classList.toggle('scrollbaar', kan);
    el.classList.toggle('eind', !kan || el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }
  const scrollWacht = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(es => es.forEach(e => markeerScroll(e.target))) : null;
  /** Vergelijkingslabels zoals (T_x), (R_z), (W_r), (K), (V) in een TeX-string grijs maken.
      Ook voor eigen katex.render-aanroepen: katex.render(TM1.labels(s), el, …). */
  const LABELKLEUR = '#868e96';
  function labels(s) {
    const grijs = t => `\\textcolor{${LABELKLEUR}}{${t}}`;
    return String(s)
      // (T_x), (T_{x'}), (W_r), (K), (K_x), (V) en rotatie/momenten mét punt: (R_{C,z}), (R_{A,z}), (R_{C,z'})
      .replace(/\(((?:T|W)_(?:[a-z]|\{[a-z]'\})|R_\{[A-Z0-9]+,[a-z]'?\}|K(?:_[a-z])?|V)\)/g, m => grijs(m))
      .replace(/(\\quad\s*)\((\d+)\)/g, (m, q, n) => q + grijs(`(${n})`));               // genummerd: \quad (1)
  }
  /** Hetzelfde label in de lopende tekst (HTML), grijs via .lbl in tm1.css:
      label('T', 'x') → (T_x), label('R', 'A,z') → (R_{A,z}), label('K') → (K), label('T', "x'") → (T_x′). */
  function label(a, i = '') {
    const sub = String(i).replace(/'/g, '′');
    return `<span class="lbl">(<i>${a}${sub ? `<sub>${sub}</sub>` : ''}</i>)</span>`;
  }

  function tex(root = document) {
    if (!global.katex) return;
    const macros = texMacros();
    root.querySelectorAll('.tex').forEach(el => {
      if (el.dataset.tex === undefined) el.dataset.tex = el.textContent;
      try {
        global.katex.render(labels(el.dataset.tex), el, { displayMode: !el.classList.contains('inline'), throwOnError: false, macros: { ...macros } });
      } catch (e) { /* laat de TeX-code staan */ }
      if (!el.classList.contains('inline')) {
        markeerScroll(el);
        if (!el.dataset.scrollWacht) { el.dataset.scrollWacht = '1'; el.addEventListener('scroll', () => markeerScroll(el), { passive: true }); if (scrollWacht) scrollWacht.observe(el); }
      }
    });
  }
  if (document.readyState === 'complete') tex(); else global.addEventListener('load', () => tex());

  /** Werkblad-indeling: zet de figuur en de grafieken naast elkaar, zodat een student ze samen ziet.
      De pagina's zelf blijven eenvoudig opgebouwd (scène, zijpanelen, grafieken eronder); deze functie
      verhuist de onderdelen bij het laden, nog vóór het paginascript de canvassen opmeet:
        - de toon-opties (paneel "Tonen") komen als uitklapbaar kader linksboven in de figuur,
        - de overige panelen (Bediening, Spring naar …) komen als balk onder de figuur,
        - de uitleestabel komt dichtgeklapt onder die balk,
        - de grafieken komen in een kolom rechts van de figuur,
        - korte toelichtingen (.note, .hint) en de doorverwijzing komen onder het werkblad.
      Een pagina die al een .werkblad heeft, wordt niet aangepast. */
  function werkblad() {
    const main = document.querySelector('.wrap > .main');
    if (!main || document.querySelector('.werkblad')) return;
    const scene = main.querySelector('.scene'), side = main.querySelector('.side');
    const graphs = document.querySelector('.wrap > .graphs');
    const maak = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
    const blad = maak('div', 'werkblad'), toel = maak('div', 'card toelichting');

    // figuur: alles vóór de uitleestabel gaat in een .doek (positie-anker voor de toon-opties)
    const doek = maak('div', 'doek'), readout = scene.querySelector('.readout');
    [...scene.children].forEach(el => { if (el !== readout) doek.appendChild(el); });
    scene.insertBefore(doek, readout);
    // vaste hints gaan naar de toelichting; een hint met een id wordt door de pagina bijgewerkt en blijft in de figuur
    doek.querySelectorAll('.hint').forEach(h => { if (!h.id) { toel.appendChild(maak('p', 'note', h.innerHTML)); h.remove(); } });
    // canvassen met een vaste verhouding (page-CSS aspect-ratio) houden die; de andere krijgen de werkbladhoogte
    doek.querySelectorAll('canvas').forEach(c => { if (getComputedStyle(c).aspectRatio === 'auto') c.classList.add('vrij'); });

    const bed = maak('div', 'bediening');
    [...(side ? side.children : [])].forEach(p => {
      const h2 = p.querySelector(':scope > h2'), titel = h2 ? h2.textContent.trim() : '';
      p.querySelectorAll('.note').forEach(n => toel.appendChild(n));   // het element zelf verhuist (een id blijft werken)
      if (h2) h2.remove();
      if (/^Tonen/.test(titel)) {
        const lagen = maak('div', 'lagen');
        lagen.appendChild(maak('span', 'titel', 'Tonen'));
        const t = p.querySelector('.toggles'); if (t) { t.removeAttribute('style'); lagen.appendChild(t); }
        doek.appendChild(lagen);
        if (p.children.length) { const g = maak('div', 'groep'); [...p.children].forEach(el => g.appendChild(el)); bed.appendChild(g); }
      } else if (/^Bediening/.test(titel)) {
        [...p.children].forEach(el => bed.appendChild(el));
      } else {
        const g = maak('div', 'groep'); if (titel) g.appendChild(maak('span', 'groeptitel', h2.innerHTML));
        [...p.children].forEach(el => g.appendChild(el));
        bed.appendChild(g);
      }
    });
    // de eerste schuifregelaar blijft in de balk; de overige gaan in een uitklapbaar "Meer instellingen".
    // Schuifregelaars met class "vast" blijven altijd in de balk (dan gaan alle andere naar "Meer instellingen").
    const alle = [...bed.querySelectorAll(':scope > .slider')], vast = alle.filter(s => s.classList.contains('vast'));
    const extra = vast.length ? alle.filter(s => !vast.includes(s)) : alle.slice(1);
    if (extra.length) {
      const d = maak('details', 'meer'); d.appendChild(maak('summary', '', side && side.dataset.meer || 'Meer instellingen'));
      const r = maak('div', 'rij'); extra.forEach(s => r.appendChild(s)); d.appendChild(r); bed.appendChild(d);
    }
    scene.insertBefore(bed, readout);
    if (readout) {
      const d = maak('details', 'waarden'); d.appendChild(maak('summary', '', 'Waarden in deze stand'));
      scene.insertBefore(d, readout); d.appendChild(readout);
    }
    blad.appendChild(scene);

    // grafieken in een kolom rechts
    const kaarten = graphs ? [...graphs.querySelectorAll(':scope > .graph')] : [];
    if (kaarten.length) {
      const kol = maak('div', 'grafiekkolom n' + Math.min(kaarten.length, 6));
      kaarten.forEach(k => kol.appendChild(k));
      blad.appendChild(kol);
      graphs.remove();
    } else blad.classList.add('zonder-grafieken');

    main.replaceWith(blad);
    const vervolg = document.querySelector('.wrap > .vervolg');
    if (vervolg) blad.after(vervolg);
    if (toel.children.length) (vervolg || blad).after(toel);

    // hoogte van de figuur: wat er op het scherm overblijft naast de kop en onder de bedieningsbalk
    const waarden = scene.querySelector('details.waarden');
    const kol = blad.querySelector('.grafiekkolom');
    const pas = () => {
      const kaarten = kol ? [...kol.children] : [];
      if (global.innerWidth <= 900) {
        blad.style.removeProperty('--h');
        kaarten.forEach(k => { const c = k.querySelector('canvas'); if (c) c.style.removeProperty('height'); });
        return;
      }
      const boven = blad.getBoundingClientRect().top + global.scrollY;
      const lagen = doek.querySelector('.lagen');
      const onder = bed.offsetHeight + (lagen ? lagen.offsetHeight : 0) + (waarden ? waarden.querySelector('summary').offsetHeight + 2 : 0);
      const beschikbaar = Math.max(420, global.innerHeight - boven - 14);
      blad.style.setProperty('--h', Math.max(260, Math.min(680, beschikbaar - onder)) + 'px');
      // grafieken: de kolom is even hoog als de figuur met haar bediening (niet hoger)
      if (kaarten.length) {
        const rijen = kaarten.length <= 3 ? kaarten.length : Math.ceil(kaarten.length / 2), gap = 12;
        const totaal = Math.min(beschikbaar, scene.offsetHeight), netto = totaal - gap * (rijen - 1);
        // in één kolom kan een grafiek meer hoogte krijgen met data-gewicht="2" (standaard 1)
        const gew = k => (rijen === kaarten.length ? +(k.dataset.gewicht || 1) : 1);
        const som = rijen === kaarten.length ? kaarten.reduce((s, k) => s + gew(k), 0) : rijen;
        kaarten.forEach(k => {
          const c = k.querySelector('canvas'); if (!c) return;
          const rest = k.offsetHeight - c.offsetHeight;
          // data-minhoogte="…" op een kaart: die grafiek wordt nooit lager (de kolom mag dan iets hoger worden);
          // in px ("210") of als fractie van de breedte van de grafiek ("0.62w")
          const mh = k.dataset.minhoogte || '90', min = mh.endsWith('w') ? parseFloat(mh) * c.clientWidth : +mh;
          c.style.height = Math.max(min, Math.floor(netto * gew(k) / som - rest)) + 'px';
        });
      }
    };
    pas();
    global.addEventListener('resize', pas);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pas);
  }
  werkblad();

  /**
   * Terugzetknopje bij elke schuifknop (.slider met een input[type=range]): een compact knopje "↺ ‹waarde›" naast de naam,
   * dat de variabele terugzet naar de waarde uit de opgave (de waarde en de uitlezing bij de eerste keer dat de schuifknop
   * verschijnt). Werkt automatisch, ook als een pagina haar kaart opnieuw opbouwt; een schuifknop die al een knop in zijn
   * label heeft, wordt overgeslagen. Het knopje stuurt een 'input'-gebeurtenis, zodat de pagina alles bijwerkt.
   */
  const beginWaarde = {};
  function terugzetKnoppen() {
    document.querySelectorAll('.slider').forEach((sl, i) => {
      const inp = sl.querySelector('input[type=range]'), lab = sl.querySelector('.lab'); if (!inp || !lab || lab.querySelector('button')) return;
      const sleutel = inp.id || 'sl' + i, uit = lab.querySelector('b');
      if (!beginWaarde[sleutel] && uit && !uit.textContent.trim()) return;   // uitlezing nog leeg: later opnieuw proberen
      if (!beginWaarde[sleutel]) beginWaarde[sleutel] = { v: inp.value, t: uit ? uit.textContent.trim() : inp.value };
      const bw = beginWaarde[sleutel], kn = document.createElement('button');
      kn.type = 'button'; kn.className = 'terugzet'; kn.textContent = '↺ ' + bw.t; kn.title = 'terug naar de waarde uit de opgave';
      kn.style.cssText = 'padding:1px 8px;font-size:12px;margin-left:6px';
      (lab.querySelector('span') || lab).appendChild(kn);
      kn.onclick = () => { inp.value = bw.v; inp.dispatchEvent(new Event('input', { bubbles: true })); };
    });
  }
  let tzGepland = false;
  new MutationObserver(() => { if (tzGepland) return; tzGepland = true; requestAnimationFrame(() => { tzGepland = false; terugzetKnoppen(); }); })
    .observe(document.documentElement, { childList: true, subtree: true });

  /** Vaste schaal voor een snelheidsdriehoek/-veelhoek. reeksen = lijst van puntenlijsten (één per bemonsterd
      tijdstip, telkens met de oorsprong en de hoekpunten); het vak omvat ze allemaal, zodat de schaal tijdens de
      beweging niet verandert. Geeft { k (px per m/s), Pp(p) → schermpunt }. */
  function vastVak(reeksen) {
    const b = { xmin: 0, xmax: 0, ymin: 0, ymax: 0 };
    for (const pts of reeksen) for (const p of pts) {
      b.xmin = Math.min(b.xmin, p.x); b.xmax = Math.max(b.xmax, p.x); b.ymin = Math.min(b.ymin, p.y); b.ymax = Math.max(b.ymax, p.y);
    }
    return b;
  }
  function vasteSchaal(G, vak, m = 46, extra = 30) {
    m = Math.min(m, 0.14 * Math.min(G.w, G.h));            // in een lage grafiek: kleinere marge
    const bw = Math.max(vak.xmax - vak.xmin, 1e-9), bh = Math.max(vak.ymax - vak.ymin, 1e-9);
    const k = Math.min((G.w - 2 * m - extra) / bw, (G.h - 2 * m) / bh);
    const cx = (G.w - bw * k) / 2 - vak.xmin * k, cy = (G.h + bh * k) / 2 + vak.ymin * k;
    return { k, Pp: p => ({ x: cx + p.x * k, y: cy - p.y * k }) };
  }
  /** Vectorschaal rechtsboven in een driehoek-grafiek: een rond getal (1, 2, 5 × 10ⁿ m/s) van ongeveer 70 px. */
  function driehoekLegende(G, k, kleur) {
    const waarde = niceNum(70 / k), tekst = `${+waarde.toPrecision(3)} m/s`;
    schaalLegende(G.ctx, G.h, [[waarde * k, kleur, tekst]], { rechtsboven: { w: G.w, y: 6 } });
  }

  /** Breuk op het canvas, bv. een afgeleide d|AB|/dt: teller boven een breukstreep, noemer eronder. De differentiaal
      "d" vooraan staat recht, letters cursief, andere tekens (|, cijfers) recht. y = hoogte van de breukstreep;
      align 'left' (x = linkerrand), 'right' (x = rechterrand) of 'center'. Geeft de breedte terug. */
  function breuk(ctx, teller, noemer, x, y, opt = {}) {
    const size = opt.size ?? 13, kleur = opt.kleur ?? css('--ink'), align = opt.align ?? 'left', halo = opt.halo ?? true;
    const serif = '"Source Serif 4", Georgia, serif', fRecht = `500 ${size}px ${serif}`, fCurs = `italic 500 ${size}px ${serif}`;
    const delen = s => [...s].map((ch, i) => ({ ch, f: (i === 0 && ch === 'd') || !/[A-Za-zͰ-Ͽ]/.test(ch) ? fRecht : fCurs }));
    const breedte = d => d.reduce((w, p) => { ctx.font = p.f; return w + ctx.measureText(p.ch).width; }, 0);
    ctx.save();
    const T = delen(teller), N = delen(noemer), wT = breedte(T), wN = breedte(N), w = Math.max(wT, wN) + 4;
    const x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    const schrijf = (d, wd, yy, basis) => {
      let cx = x0 + (w - wd) / 2; ctx.textAlign = 'left'; ctx.textBaseline = basis;
      d.forEach(p => { ctx.font = p.f; if (halo) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.strokeText(p.ch, cx, yy); }
        ctx.fillStyle = kleur; ctx.fillText(p.ch, cx, yy); cx += ctx.measureText(p.ch).width; });
    };
    ctx.strokeStyle = kleur; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke();
    schrijf(T, wT, y - 3, 'alphabetic'); schrijf(N, wN, y + 2, 'top');
    ctx.restore();
    return w;
  }

  global.TM1 = Object.assign(global.TM1 || {}, {
    tex, labels, label, werkblad, vastVak, vasteSchaal, driehoekLegende, breuk,
    kleuren, fmt, deg, rad, setup, arrow, label, formule, tipLabel, niceStep, niceNum,
    frame, curve, dot, cursor, grafiekIn, versnelling, drie, balkTussen, dubbelPijl, boogPijl, vaKnoppen, vaPijlen, scrub, afgeleide, tweedeAfgeleide, lus, bijGrootte, schaalLegende, uitlezing
  });
})(window);
