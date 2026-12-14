/* Slow Register — one seeded drawing system for three posters.
   Classic script (no modules) so file:// and the render server behave the same.
   Deterministic: every mark derives from the seed; the same seed always draws
   the same plate. Exposes window.SlowRegister = { hashSeed, rng, field, ledger }. */
(function () {
  const NS = "http://www.w3.org/2000/svg";

  function hashSeed(value) {
    const s = String(value == null ? "" : value);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function el(name, attrs, parent) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) if (attrs[k] != null) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  const HARMONICS = [
    [1, 1.0],
    [2, 0.36],
    [3, 0.15],
  ];

  /* One register: `count` passes across the same water, each pass phase-shifted
     by `spread` and drifted by `drift`. Values are normalised 0..1, 0 = low. */
  function registerPoints(opts) {
    const seed = hashSeed(opts.seed);
    const r = rng(seed);
    const count = opts.count || 26;
    const samples = opts.samples || 180;
    const amp = opts.amp == null ? 0.26 : opts.amp;
    const spread = opts.spread == null ? 0.05 : opts.spread;
    const jitter = opts.jitter == null ? 0.02 : opts.jitter;
    const drift = opts.drift || 0;
    const weights = HARMONICS.reduce((s, h) => s + h[1], 0);
    const out = [];

    for (let i = 0; i < count; i++) {
      const phase = (opts.phase || 0) + i * spread + (r() - 0.5) * jitter;
      const ampI = amp * (1 + (r() - 0.5) * 0.35);
      const driftI = drift * (i / Math.max(1, count - 1) - 0.5);
      const wobble = (r() - 0.5) * 0.02;
      const pts = [];
      for (let k = 0; k < samples; k++) {
        const t = k / (samples - 1);
        let v = 0;
        for (const [f, w] of HARMONICS) v += w * Math.sin(2 * Math.PI * f * t + phase * f);
        v /= weights;
        let y = 0.5 + ampI * v + driftI * (t - 0.5) + wobble;
        y = Math.min(0.955, Math.max(0.045, y));
        pts.push([t, y]);
      }
      out.push(pts);
    }
    return out;
  }

  function pathFrom(points, rect) {
    return points
      .map(([u, v], i) => {
        const x = rect.x + u * rect.w;
        const y = rect.y + (1 - v) * rect.h;
        return `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join("");
  }

  /* Draw the field into an <svg>. Returns the SVG element. */
  function field(container, opts) {
    const w = opts.width;
    const h = opts.height;
    const pad = opts.pad || { l: 52, r: 12, t: 14, b: 40 };
    const rect = { x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b };
    const ink = opts.ink || "#1A211F";
    const accent = opts.accent || "#B9892F";
    const dim = opts.dim || 0.42;
    const datum = opts.datum == null ? 0.62 : opts.datum;
    const bands = opts.bands || 5;
    const ticks = opts.ticks || 7;
    const fs = opts.fontScale || 1;
    const labelEvery = opts.labelEvery || 4;

    const svg = el("svg", {
      viewBox: `0 0 ${w} ${h}`,
      width: w,
      height: h,
      role: "img",
      "aria-label": opts.label || "Seeded tidal register plate",
    });
    container.appendChild(svg);

    const points = registerPoints(opts);
    const datumY = rect.y + (1 - datum) * rect.h;

    /* the envelope of every pass, washed in — the range is the mass that survives
       at thumbnail size, where single hairlines disappear */
    if (opts.wash !== false) {
      const upper = [];
      const lower = [];
      for (let k = 0; k < points[0].length; k++) {
        let hi = 0;
        let lo = 1;
        for (const pts of points) {
          hi = Math.max(hi, pts[k][1]);
          lo = Math.min(lo, pts[k][1]);
        }
        upper.push([points[0][k][0], hi]);
        lower.push([points[0][k][0], lo]);
      }
      const ring = upper.concat(lower.slice().reverse().map(([u, v]) => [u, v]));
      el(
        "path",
        { d: pathFrom(ring, rect) + "Z", fill: opts.washColor || ink, opacity: opts.washOpacity == null ? 0.07 : opts.washOpacity, stroke: "none" },
        svg,
      );
    }

    /* level labels + hairlines: the ladder the register is measured against */
    for (let b = 0; b <= bands; b++) {
      const y = rect.y + (b / bands) * rect.h;
      el("line", { x1: rect.x, x2: rect.x + rect.w, y1: y, y2: y, stroke: ink, "stroke-width": 0.6, opacity: b === 0 || b === bands ? 0.22 : 0.1 }, svg);
      if (opts.levels !== false) {
        el(
          "text",
          { x: rect.x - 9, y: y + 4 * fs, "text-anchor": "end", "font-family": "DM Mono, monospace", "font-size": 12.5 * fs, fill: ink, opacity: 0.55 },
          svg,
        ).textContent = String(((bands - b) * 2).toString().padStart(2, "0"));
      }
    }

    /* time ruler: one tick per hour, labelled every `labelEvery` */
    const hours = opts.hours || 24;
    for (let t = 0; t <= hours; t++) {
      const x = rect.x + (t / hours) * rect.w;
      const major = t % labelEvery === 0;
      el("line", { x1: x, x2: x, y1: rect.y + rect.h, y2: rect.y + rect.h + (major ? 7 * fs : 3.5 * fs), stroke: ink, "stroke-width": major ? 0.9 : 0.55, opacity: major ? 0.5 : 0.26 }, svg);
      if (major) {
        el(
          "text",
          { x, y: rect.y + rect.h + 20 * fs, "text-anchor": "middle", "font-family": "DM Mono, monospace", "font-size": 12 * fs, fill: ink, opacity: 0.55 },
          svg,
        ).textContent = String(t).padStart(2, "0");
      }
    }

    /* the passes */
    points.forEach((pts, i) => {
      const isAccent = i === (opts.accentIndex == null ? -1 : opts.accentIndex);
      el(
        "path",
        {
          d: pathFrom(pts, rect),
          fill: "none",
          stroke: isAccent ? accent : ink,
          "stroke-width": isAccent ? 2 : 0.9,
          opacity: isAccent ? 0.95 : dim,
          "stroke-linecap": "round",
        },
        svg,
      );
    });

    /* crossings of the datum — each mark is a real crossing, never decoration */
    const crossTicks = [];
    points.forEach((pts) => {
      for (let k = 1; k < pts.length; k++) {
        const a = pts[k - 1][1] - datum;
        const b = pts[k][1] - datum;
        if ((a <= 0 && b > 0) || (a >= 0 && b < 0)) {
          const f = Math.abs(a) / (Math.abs(a) + Math.abs(b) || 1);
          crossTicks.push(rect.x + (pts[k - 1][0] + f / (pts.length - 1)) * rect.w);
        }
      }
    });
    crossTicks.forEach((x) => {
      el("line", { x1: x, x2: x, y1: datumY - 3, y2: datumY + 3, stroke: ink, "stroke-width": 0.7, opacity: 0.38 }, svg);
    });
    el("line", { x1: rect.x, x2: rect.x + rect.w, y1: datumY, y2: datumY, stroke: ink, "stroke-width": 1.2, opacity: 0.9 }, svg);
    if (opts.datumLabel) {
      el(
        "text",
        { x: rect.x + 6, y: datumY - 6, "text-anchor": "start", "font-family": "DM Mono, monospace", "font-size": 11.5, fill: ink, opacity: 0.6 },
        svg,
      ).textContent = opts.datumLabel;
    }

    /* measurement dots only on the accent pass, where it peaks above datum */
    if (opts.accentIndex != null && opts.accentIndex >= 0) {
      const pts = points[opts.accentIndex];
      for (let k = 2; k < pts.length - 2; k++) {
        const [u, v] = pts[k];
        if (v > datum + 0.12 && v > pts[k - 1][1] && v > pts[k + 1][1]) {
          el("circle", { cx: rect.x + u * rect.w, cy: rect.y + (1 - v) * rect.h, r: 2.4, fill: accent, opacity: 0.9 }, svg);
        }
      }
    }

    /* registration corners: the plate was printed, so it carries its marks */
    [[rect.x, rect.y], [rect.x + rect.w, rect.y], [rect.x, rect.y + rect.h], [rect.x + rect.w, rect.y + rect.h]].forEach(([x, y]) => {
      el("line", { x1: x - 8, x2: x + 8, y1: y, y2: y, stroke: accent, "stroke-width": 0.8, opacity: 0.4 }, svg);
      el("line", { x1: x, x2: x, y1: y - 8, y2: y + 8, stroke: accent, "stroke-width": 0.8, opacity: 0.4 }, svg);
    });

    return svg;
  }

  /* A day ledger: three banks of hourly bars, one bank accented. */
  function ledger(container, opts) {
    const w = opts.width;
    const h = opts.height;
    const pad = opts.pad || { l: 52, r: 12, t: 14, b: 40 };
    const rect = { x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b };
    const ink = opts.ink || "#1A211F";
    const accent = opts.accent || "#B9892F";
    const dim = opts.dim || 0.6;
    const datum = opts.datum == null ? 0.58 : opts.datum;
    const days = opts.days || 3;
    const perDay = opts.perDay || 24;

    const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: "img", "aria-label": opts.label || "Seeded day ledger" });
    container.appendChild(svg);

    const r = rng(hashSeed(opts.seed));
    const datumY = rect.y + (1 - datum) * rect.h;
    const groupGap = 22;
    const barGap = 1.2;
    const groupW = (rect.w - groupGap * (days - 1)) / days;
    const barW = groupW / perDay;

    for (let b = 0; b <= 4; b++) {
      const y = rect.y + (b / 4) * rect.h;
      el("line", { x1: rect.x, x2: rect.x + rect.w, y1: y, y2: y, stroke: ink, "stroke-width": 0.6, opacity: 0.12 }, svg);
    }
    el("line", { x1: rect.x, x2: rect.x + rect.w, y1: datumY, y2: datumY, stroke: ink, "stroke-width": 1.2, opacity: 0.85 }, svg);

    const rhythm = (hour, day) => {
      const tide = 0.5 + 0.34 * Math.sin((hour / 24) * Math.PI * 2 * 1.93 + day * 0.7);
      return Math.min(0.94, Math.max(0.08, tide + (r() - 0.5) * 0.12));
    };

    for (let d = 0; d < days; d++) {
      const gx = rect.x + d * (groupW + groupGap);
      for (let hour = 0; hour < perDay; hour++) {
        const v = rhythm(hour, d);
        const x = gx + hour * barW + 0.6;
        const bh = v * rect.h;
        const isLast = d === days - 1;
        el("rect", { x, y: rect.y + rect.h - bh, width: Math.max(1.4, barW - barGap), height: bh, fill: isLast ? accent : ink, opacity: isLast ? 0.9 : dim }, svg);
      }
      el(
        "text",
        { x: gx + groupW / 2, y: rect.y + rect.h + 20, "text-anchor": "middle", "font-family": "DM Mono, monospace", "font-size": 12, fill: ink, opacity: 0.6 },
        svg,
      ).textContent = `D${d + 1}`;
    }

    return svg;
    return svg;
  }

  /* A basin survey: nested closed contours whose lobes come from the same
     harmonic family as the register — one body of water drawn two ways. */
  function contours(container, opts) {
    const w = opts.width;
    const h = opts.height;
    const pad = opts.pad || { l: 0, r: 0, t: 0, b: 0 };
    const rect = { x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b };
    const ink = opts.ink || "#1A211F";
    const accent = opts.accent || "#B9892F";
    const rings = opts.rings || 9;
    const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: "img", "aria-label": opts.label || "Seeded contour plate" });
    container.appendChild(svg);

    const r = rng(hashSeed(opts.seed));
    const cx = rect.x + rect.w * (opts.cx == null ? 0.5 : opts.cx);
    const cy = rect.y + rect.h * (opts.cy == null ? 0.5 : opts.cy);
    const maxR = Math.min(rect.w, rect.h) * 0.47;
    const lobes = [];
    for (let k = 2; k <= 5; k++) lobes.push([k, 0.05 + r() * 0.12, r() * Math.PI * 2]);

    const ringPath = (base, weight) => {
      const pts = [];
      for (let i = 0; i <= 260; i++) {
        const th = (i / 260) * Math.PI * 2;
        let rr = 1;
        for (const [k, a, ph] of lobes) rr += a * weight * Math.sin(k * th + ph);
        const rad = base * rr;
        pts.push(`${i ? "L" : "M"}${(cx + Math.cos(th) * rad * 1.04).toFixed(2)} ${(cy + Math.sin(th) * rad * 0.86).toFixed(2)}`);
      }
      return pts.join("") + "Z";
    };

    for (let i = 0; i < rings; i++) {
      const t = i / (rings - 1);
      const base = maxR * (0.2 + 0.8 * Math.pow(t, 0.9));
      const isAccent = i === rings - 3;
      el(
        "path",
        { d: ringPath(base, 0.35 + t * 0.9), fill: "none", stroke: isAccent ? accent : ink, "stroke-width": isAccent ? 1.6 : 0.85, opacity: isAccent ? 0.9 : 0.44 },
        svg,
      );
    }
    el("line", { x1: rect.x, x2: rect.x + rect.w, y1: cy, y2: cy, stroke: ink, "stroke-width": 0.9, opacity: 0.22 }, svg);
    [[rect.x, rect.y], [rect.x + rect.w, rect.y], [rect.x, rect.y + rect.h], [rect.x + rect.w, rect.y + rect.h]].forEach(([x, y]) => {
      el("line", { x1: x - 8, x2: x + 8, y1: y, y2: y, stroke: accent, "stroke-width": 0.8, opacity: 0.4 }, svg);
      el("line", { x1: x, x2: x, y1: y - 8, y2: y + 8, stroke: accent, "stroke-width": 0.8, opacity: 0.4 }, svg);
    });

    return svg;
  }

  window.SlowRegister = { hashSeed, rng, field, ledger, contours };
})();
