// one little full-screen pixel scene per easter egg, 1 to 3 seconds each. all drawn here, no borrowed art.
import { languages } from "./data";
import { HEART } from "./PixelHeart";
import { FRAMES, PALETTE, SPRITE_H, SPRITE_W, drawSprite } from "./sprite";

type C = CanvasRenderingContext2D;
type Scene = [seconds: number, draw: (c: C, W: number, H: number, t: number) => void];

const TAU = Math.PI * 2;
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const out = (x: number) => 1 - (1 - x) ** 3;
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const box = (c: C, color: string, x: number, y: number, w: number, h: number) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
const art = (c: C, rows: string[], x: number, y: number, s: number, colors: Record<string, string>) =>
  rows.forEach((row, j) =>
    [...row].forEach((k, i) => {
      if (colors[k]) box(c, colors[k], x + i * s, y + j * s, s, s);
    }),
  );
const disc = (c: C, color: string, x: number, y: number, r: number) => {
  c.fillStyle = color;
  for (let j = -Math.floor(r); j <= r; j++) {
    const w = Math.round(Math.sqrt(r * r - j * j));
    c.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2, 1);
  }
};
const sky = (c: C, W: number, H: number, ...stops: string[]) => {
  const g = c.createLinearGradient(0, 0, 0, H);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
};
const poly = (c: C, color: string, ...p: [number, number][]) => {
  c.fillStyle = color;
  c.beginPath();
  p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.fill();
};
const rays = (c: C, color: string, x: number, y: number, r: number, n: number, turn: number, width = 0.5) =>
  range(n).forEach((i) => {
    const a = (i / n) * TAU + turn;
    const b = a + (TAU / n) * width;
    poly(c, color, [x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(b) * r, y + Math.sin(b) * r]);
  });
const ring = (c: C, color: string, x: number, y: number, r: number, n: number, s: number) =>
  range(n).forEach((i) => box(c, color, x + Math.cos((i / n) * TAU) * r - s / 2, y + Math.sin((i / n) * TAU) * r - s / 2, s, s));
const nelly = (c: C, x: number, feet: number, s: number, frame = 1) =>
  drawSprite(c, FRAMES[frame], x - (SPRITE_W * s) / 2, feet - SPRITE_H * s, s);
const at = (c: C, x: number, y: number, turn: number, draw: () => void, sx = 1) => {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(sx, 1);
  draw();
  c.restore();
};
const baked: Record<string, HTMLCanvasElement> = {};
/** art drawn once at real size, so it can be turned and stretched without gaps between the pixels */
const bake = (name: string, w: number, h: number, draw: (c: C) => void) => {
  if (!baked[name]) {
    const k = document.createElement("canvas");
    k.width = w;
    k.height = h;
    draw(k.getContext("2d")!);
    baked[name] = k;
  }
  return baked[name];
};
const stamp = (c: C, k: HTMLCanvasElement, s: number, down = 0.5) => {
  c.imageSmoothingEnabled = false;
  c.drawImage(k, (-k.width * s) / 2, -k.height * s * down, k.width * s, k.height * s);
};
/** smooth path through a list of points */
const path = (p: [number, number][], k: number): [number, number] => {
  const f = Math.min(0.9999, Math.max(0, k)) * (p.length - 1);
  const i = Math.floor(f);
  const u = f - i;
  const q = (j: number) => p[Math.min(p.length - 1, Math.max(0, j))];
  const mix = (d: 0 | 1) => {
    const [a, b, e, g] = [q(i - 1)[d], q(i)[d], q(i + 1)[d], q(i + 2)[d]];
    return 0.5 * (2 * b + (e - a) * u + (2 * a - 5 * b + 4 * e - g) * u * u + (3 * b - a - 3 * e + g) * u ** 3);
  };
  return [mix(0), mix(1)];
};

const NOTE = ["...XX..", "...X.X.", "...X..X", "...X...", "...X...", ".XXX...", "XXXX...", "XXX...."];
const LEEK = ["g...g", "gg.gg", "gG.Gg", ".GGG.", ".GGG.", ".lGl.", ".lGl.", ".lll.", ".lll.", ".www.", ".www.", ".www.", ".wvw.", ".vvv.", "..r..", ".r.r."];
const CAP = ["........k........", "......kkKkk......", "....kkKKKKKkk....", "..kkKKKKKKKKKkk..", "kkKKKKKKYKKKKKKkk", "..kkKKKKKYYYkkkY.", "...KkkKKKKKkkK.Y.", "...KKKkkKkkKKK.Y.", "...KKKKKkKKKKK.y.", "....KKKKKKKKK.yyy"];
const BALLOON = ["..XXXX..", ".XWXXXX.", "XWXXXXXX", "XXXXXXXX", "XXXXXXXX", ".XXXXXX.", "..XXXX..", "...XX...", "...s....", "....s...", "...s....", "....s..."];
const FLASK = [".XXXXX.", "..X.X..", "..X.X..", ".X...X.", ".XoooX.", "XoooooX", "XXXXXXX"];
const BUG = ["..k...k..", "...kkk...", ".kPPPPPk.", "kPwPPPwPk", "kPPPPPPPk", ".kkkkkkk.", ".k..k..k."];
const LETTERS: Record<string, string[]> = {
  N: ["X...X", "XX..X", "X.X.X", "X..XX", "X...X"],
  E: ["XXXXX", "X....", "XXXX.", "X....", "XXXXX"],
  L: ["X....", "X....", "X....", "X....", "XXXXX"],
  Y: ["X...X", ".X.X.", "..X..", "..X..", "..X.."],
  "2": ["XXXX.", "....X", ".XXX.", "X....", "XXXXX"],
  "0": [".XXX.", "X...X", "X...X", "X...X", ".XXX."],
  "3": ["XXXX.", "....X", ".XXX.", "....X", "XXXX."],
  "1": ["..X..", ".XX..", "..X..", "..X..", ".XXX."],
  A: [".XXX.", "X...X", "XXXXX", "X...X", "X...X"],
  G: [".XXXX", "X....", "X..XX", "X...X", ".XXXX"],
  H: ["X...X", "X...X", "XXXXX", "X...X", "X...X"],
  O: [".XXX.", "X...X", "X...X", "X...X", ".XXX."],
  R: ["XXXX.", "X...X", "XXXX.", "X..X.", "X...X"],
  S: [".XXXX", "X....", ".XXX.", "....X", "XXXX."],
  T: ["XXXXX", "..X..", "..X..", "..X..", "..X.."],
  U: ["X...X", "X...X", "X...X", "X...X", ".XXX."],
  W: ["X...X", "X...X", "X.X.X", "XX.XX", "X...X"],
  B: ["XXXX.", "X...X", "XXXX.", "X...X", "XXXX."],
  C: [".XXXX", "X....", "X....", "X....", ".XXXX"],
  D: ["XXXX.", "X...X", "X...X", "X...X", "XXXX."],
  F: ["XXXXX", "X....", "XXXX.", "X....", "X...."],
  I: ["XXXXX", "..X..", "..X..", "..X..", "XXXXX"],
  K: ["X...X", "X..X.", "XXX..", "X..X.", "X...X"],
  M: ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"],
  P: ["XXXX.", "X...X", "XXXX.", "X....", "X...."],
  V: ["X...X", "X...X", "X...X", ".X.X.", "..X.."],
  X: ["X...X", ".X.X.", "..X..", ".X.X.", "X...X"],
  "!": ["..X..", "..X..", "..X..", ".....", "..X.."],
  "?": ["XXXX.", "....X", "..XX.", ".....", "..X.."],
  " ": [],
};
const word = (c: C, text: string, x: number, y: number, s: number, color: string) =>
  [...text].forEach((l, i) => art(c, LETTERS[l], x + (i * 6 - text.length * 3 + 0.5) * s, y, s, { X: color }));

/** a line of pixel text as a picture, so it can be stretched, turned and thrown around */
const print = (text: string, color: string) =>
  bake(`${text} ${color}`, text.length * 6, 5, (k) => word(k, text, text.length * 3 - 0.5, 0, 1, color));

// what gets posted at three in the morning in the lab, last one first
const RANTS: [string, string][] = [
  ["2030!!! 2030!!!", "2030!!! 2030!!!"],
  ["THIS IS NOT", "A RANT!!!!!!"],
  ["WRONG RESULTS", "OUT OF MY LAB"],
  ["GPU IS ON FIRE", "THIS IS FINE!!"],
  ["LAB COATS DROP", "AT MIDNIGHT!"],
  ["COFFEE IS A", "HYPERPARAMETER"],
  ["REVIEWER 2", "CALL ME!!!"],
  ["MY R2 IS HIGHER", "THAN YOUR R2"],
  ["WHO DELETED", "MY CHECKPOINT"],
  ["DEPLOY FRIDAY", "FEAR NOTHING!"],
  ["I AM MY OWN", "BASELINE"],
  ["NEW DATASET", "NO FEATURES!!!"],
  ["LET ME FINISH", "MY EPOCHS"],
  ["NO SLEEP", "ONLY DATA"],
  ["NEW MODEL", "TONIGHT!!!"],
  ["XGBOOST IS THE", "BEST OF ALL TIME!"],
  ["ALL CAPS IS", "AN ALGORITHM"],
];
const post = ([a, b]: [string, string]) =>
  bake(a, 21 + Math.max(a.length, b.length) * 6, 21, (k) => {
    box(k, "#1a0612", 0, 0, k.canvas.width, 21);
    box(k, "#ffffff", 1, 1, k.canvas.width - 2, 19);
    box(k, "#ff9a5c", 3, 3, 13, 14);
    k.save();
    k.beginPath();
    k.rect(3, 3, 13, 14);
    k.clip();
    drawSprite(k, FRAMES[1], 2, 4, 1);
    k.restore();
    [a, b].forEach((l, i) => word(k, l, 19 + l.length * 3 - 0.5, 4 + i * 8, 1, i ? "#d4144f" : "#1a0612"));
  });

export const SCENES: Record<string, Scene> = {
  // undertale: the heart breaks, refuses, and comes back
  determination: [2.8, (c, W, H, t) => {
    box(c, "rgba(0,0,0,.94)", 0, 0, W, H);
    const s = Math.round(Math.min(W, H) / 22);
    const gap = out(seg(t, 0.95, 1.05)) * (1 - seg(t, 1.6, 1.72)) * 1.6;
    const shake = gap ? Math.round(Math.sin(t * 60)) : 0;
    const beat = !gap && Math.sin(t * TAU * 1.9) > 0.55 ? 1 : 0;
    const back = seg(t, 1.72, 2.6);
    if (back > 0) {
      c.globalAlpha = 1 - back;
      ring(c, "#ffd000", W / 2, H / 2, out(back) * Math.min(W, H) * 0.62, 36, 4);
      ring(c, "#ff2f6d", W / 2, H / 2, out(back) * Math.min(W, H) * 0.42, 24, 3);
      c.globalAlpha = 1;
    }
    HEART.forEach((row, j) =>
      [...row].forEach((k, i) => {
        if (k !== "X") return;
        const side = i < (j % 2 ? 3 : 4) ? -1 : 1;
        const z = s + beat;
        box(c, i === 1 && j === 1 ? "#ffb3c6" : "#ff1744", W / 2 + (i - 3.5) * z + side * gap * s + shake, H / 2 + (j - 3) * z + side * gap * 2, z, z);
      }),
    );
  }],

  // dark souls: sunrise on the hill, arms up
  praisethesun: [3, (c, W, H, t) => {
    const up = out(seg(t, 0, 1));
    const [x, y, r] = [W / 2, H * (1 - 0.52 * up), Math.min(W, H) * 0.27];
    sky(c, W, H, `rgba(70,20,40,${0.75 * up})`, `rgba(255,110,40,${0.8 * up})`, `rgba(255,205,90,${0.9 * up})`);
    rays(c, `rgba(255,226,130,${0.34 * up})`, x, y, W + H, 14, t * 0.22);
    disc(c, "#ff8a1f", x, y, r + 4);
    disc(c, "#ffc21a", x, y, r);
    disc(c, "#ffe679", x, y, r * 0.74);
    const s = Math.max(2, Math.round(Math.min(W, H) / 72));
    const top = H * 0.86 + 4;
    for (let i = 0; i < W; i++) box(c, "#1c0b14", i, top + ((i - W / 2) / W) ** 2 * H * 0.35, 1, H);
    const lift = Math.round(seg(t, 0.7, 1.1) * 9);
    const [l, b] = [x - (SPRITE_W * s) / 2, top + 2 - SPRITE_H * s];
    if (lift < 4) return nelly(c, x, top + 2, s);
    range(lift).forEach((k) =>
      [[2 - Math.floor(k * 0.6), 1], [13 + Math.floor(k * 0.6), -1]].forEach(([i]) => {
        box(c, PALETTE.k, l + (i - 1) * s, b + (13 - k) * s, s * 3, s);
        box(c, k > 6 ? PALETTE.S : PALETTE.B, l + i * s, b + (13 - k) * s, s, s);
      }),
    );
    art(c, FRAMES[1].map((row, j) => (j === 14 || j === 15 ? "...kBBBBBBBBk..." : row)), l, b, s, PALETTE);
  }],

  // detroit: the ring turns red, the wall comes up, the wall comes down
  deviant: [2.8, (c, W, H, t) => {
    box(c, "rgba(5,8,18,.9)", 0, 0, W, H);
    const color = t < 0.8 ? "40,170,255" : t < 1.3 ? "255,196,0" : t < 2 ? "255,42,54" : "255,255,255";
    const r = Math.min(W, H) * 0.17;
    const [cw, ch] = [22, 16];
    for (let y = 0; y < H; y += ch)
      for (let x = 0; x < W; x += cw) {
        const far = Math.hypot(x + cw / 2 - W / 2, y + ch / 2 - H / 2) / Math.hypot(W, H);
        const fall = Math.max(0, t - 1.9 - far * 0.35);
        if (t < 0.85 + (0.5 - far) * 0.7 || fall > 0.75) continue;
        const n = x * 7 + y * 13;
        c.globalAlpha = 1 - fall / 0.75;
        at(c, x + cw / 2 + (x - W / 2) * fall * 0.9, y + ch / 2 + fall * fall * H * 1.5, (rnd(n) - 0.5) * fall * 7, () => {
          box(c, `rgba(255,30,50,${0.16 + rnd(n) * 0.2})`, -cw / 2, -ch / 2, cw - 1, ch - 1);
          c.strokeStyle = "#ff3347";
          c.strokeRect(-cw / 2 + 0.5, -ch / 2 + 0.5, cw - 2, ch - 2);
        });
        c.globalAlpha = 1;
      }
    range(180).forEach((i) => {
      const glow = (((i / 180 - t * 1.1) % 1) + 1) % 1;
      range(3).forEach((k) => box(c, `rgba(${color},${0.32 + 0.68 * glow ** 2})`, W / 2 + Math.cos((i / 180) * TAU) * (r + k * 2), H / 2 + Math.sin((i / 180) * TAU) * (r + k * 2), 2, 2));
    });
    if (t > 0.75 && t < 2)
      range(4).forEach((i) => {
        const k = Math.floor(t * 9) * 10 + i;
        const [y, h] = [Math.floor(rnd(k) * H), 3 + Math.floor(rnd(k + 5) * 8)];
        c.drawImage(c.canvas, 0, y, W, h, Math.round((rnd(k + 9) - 0.5) * 18), y, W, h);
      });
  }],

  // miku: thirty-nine, a level meter and a very serious leek
  miku: [3, (c, W, H, t) => {
    sky(c, W, H, "rgba(6,40,48,.72)", "rgba(12,90,92,.8)");
    const n = Math.floor(W / 9);
    range(n).forEach((i) => {
      const h = Math.abs(Math.sin(t * 5 + i * 0.7) + Math.sin(t * 7.3 + i * 1.9)) * H * 0.13 * seg(t, 0, 0.4) + 6;
      for (let y = 0; y < h; y += 4) box(c, y > h - 8 ? "#ff5fa2" : "#39c5bb", i * 9 + (W - n * 9) / 2 + 1, H - y - 3, 7, 3);
    });
    range(16).forEach((i) => {
      const life = (t * 0.42 + rnd(i)) % 1;
      art(c, NOTE, rnd(i + 40) * W + Math.sin(t * 3 + i) * 7, H * (0.95 - life), 1 + (i % 2), { X: ["#7ff5ea", "#ffffff", "#ff8cc0"][i % 3] });
    });
    const s = Math.max(3, Math.round(Math.min(W, H) / 48));
    const leek = bake("leek", 5, 16, (k) => art(k, LEEK, 0, 0, 1, { g: "#2fae4e", G: "#4fd06a", l: "#a9ea8f", w: "#f4ffe9", v: "#d9efc4", r: "#c9b48a" }));
    [0.24, 0.5, 0.76].forEach((x, i) =>
      at(c, W * x, H * 0.72, Math.sin(t * 7.5 + i * 0.5) * 0.55, () => stamp(c, leek, s, 1)),
    );
  }],

  // zelda: a small blue light with something to say
  listen: [3, (c, W, H, t) => {
    box(c, "rgba(8,20,52,.72)", 0, 0, W, H);
    const spot = (k: number): [number, number] => {
      const [x, y] = k < 1.3
        ? path([[-0.08, 0.85], [0.18, 0.35], [0.36, 0.72], [0.7, 0.62], [0.66, 0.26], [0.5, 0.45]], out(seg(k, 0, 1.3)) * 0.35 + seg(k, 0, 1.3) * 0.65)
        : path([[0.5, 0.45], [0.42, 0.58], [0.6, 0.7], [0.84, 0.4], [1.12, 0.05]], seg(k, 2.1, 2.95) ** 1.4);
      return [x * W, y * H + Math.sin(k * 7) * 3];
    };
    range(44).forEach((i) => {
      const k = t - i * 0.03;
      if (k < 0) return;
      const [x, y] = spot(k);
      c.globalAlpha = (1 - i / 44) * 0.9;
      const z = i % 3 ? 2 : 3;
      box(c, i % 2 ? "#bfe6ff" : "#ffffff", x + (rnd(i) - 0.5) * i * 0.5, y + i * 0.8, z, z);
    });
    c.globalAlpha = 1;
    const [x, y] = spot(t);
    const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 26));
    const z = Math.min(W, H) / 145;
    [[-1, -0.7, 15], [1, -0.7, 15], [-1, 0.5, 10], [1, 0.5, 10]].forEach(([side, tilt, len]) => {
      const w = ((len * flap) / 2) * z;
      c.fillStyle = "rgba(214,240,255,.72)";
      c.beginPath();
      c.ellipse(x + side * (5 * z + w), y + tilt * 7 * z, w + 1, 4 * z, side * tilt * 0.8, 0, TAU);
      c.fill();
    });
    [[20, 0.08], [13, 0.16], [9, 0.3], [6, 0.7]].forEach(([r, a]) => disc(c, `rgba(130,205,255,${a})`, x, y, r * z));
    disc(c, "#ffffff", x, y, 4 * z);
    if (t > 1.35 && t < 2.15) {
      const s = Math.max(3, Math.round(Math.min(W, H) / 60));
      art(c, LETTERS["!"], x - 2.5 * s, y - 20 * z - 5 * s - out(seg(t, 1.35, 1.5)) * 6, s, { X: "#ffe45c" });
    }
  }],

  // kanye: this one graduated
  kanye: [2.6, (c, W, H, t) => {
    sky(c, W, H, "rgba(38,14,84,.86)", "rgba(150,44,140,.8)", "rgba(255,140,90,.8)");
    range(80).forEach((i) => {
      const y = ((rnd(i) + t * (0.35 + rnd(i + 9) * 0.3)) % 1.1) * H;
      box(c, ["#ffd000", "#ff8cc0", "#ffffff", "#b79bff"][i % 4], rnd(i + 90) * W + Math.sin(t * 4 + i) * 5, y - 6, 2, Math.sin(t * 9 + i) > 0 ? 3 : 1);
    });
    const cap = bake("cap", 17, 10, (k) => art(k, CAP, 0, 0, 1, { k: "#5b4f78", K: "#1b1626", Y: "#ffd000", y: "#e0a800" }));
    const n = W > 260 ? 9 : 6;
    const s = Math.max(2, Math.round(Math.min(W, H) / (W < 260 ? 65 : 90)));
    range(n).forEach((i) => {
      const k = Math.max(0, t - rnd(i + 3) * 0.35);
      const y = H + 24 - H * (1.75 + rnd(i + 20) * 0.45) * k + H * 0.98 * k * k;
      at(c, ((i + 0.5) / n) * W + (rnd(i + 7) - 0.5) * 34 * k, y, (rnd(i + 31) - 0.5) * 5 * k, () => stamp(c, cap, s));
    });
  }],

  // lain: wires, static, and the tv going off
  lain: [3, (c, W, H, t) => {
    sky(c, W, H, "#140b1e", "#3b1526", "#7a2a2c", "#c45a3a");
    const step = Math.max(90, W * 0.36);
    const base = H * 0.86;
    const poles = range(Math.ceil(W / step) + 3).map((i) => i * step - ((t * 16) % step) - step * 0.5);
    poles.forEach((x, i) => {
      [0, 1, 2].forEach((k) => {
        const y = H * (0.2 + k * 0.075);
        [-15, 15].forEach((o) => {
          c.fillStyle = "#0a0509";
          for (let u = 0; u <= 1; u += 1 / step) c.fillRect(Math.round(x + o + u * step), Math.round(y + Math.sin(u * Math.PI) * (13 + k * 4)), 1, 1);
          box(c, "#0a0509", x + o - 1, y - 3, 3, 4);
        });
        box(c, "#0a0509", x - 18, y, 37, 2);
      });
      box(c, "#0a0509", x - 2, H * 0.14, 5, H);
      if (i % 2) box(c, "#0a0509", x + 3, H * 0.4, 7, 12);
    });
    box(c, "#0a0509", 0, base, W, H);
    range(60).forEach((i) => box(c, i % 3 ? "#3a0f1c" : "#1c1a3a", (rnd(i) * (W + 40) - t * 16 + W + 40) % (W + 40) - 20, base + 4 + rnd(i + 50) * (H - base), 3 + rnd(i + 8) * 9, 2 + rnd(i + 4) * 3));
    nelly(c, W / 2, base + 2, Math.max(1, Math.round(Math.min(W, H) / 120)));
    const noise = Math.max(1 - seg(t, 0, 0.5), seg(t, 2.2, 2.6)) * 0.5 + 0.06;
    range(Math.floor(W * H * 0.05 * noise)).forEach((i) => box(c, i % 2 ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.35)", rnd(i + Math.floor(t * 10) * 77) * W, rnd(i * 1.7 + Math.floor(t * 10) * 31) * H, 2, 1));
    for (let y = 0; y < H; y += 3) box(c, "rgba(0,0,0,.22)", 0, y, W, 1);
    const off = seg(t, 2.62, 2.8);
    if (off > 0) {
      const h = Math.max(1, (H / 2) * (1 - out(off)));
      const w = t > 2.8 ? (W / 2) * (1 - seg(t, 2.8, 2.95)) : W / 2;
      box(c, "#000", 0, 0, W, H / 2 - h);
      box(c, "#000", 0, H / 2 + h, W, H);
      if (off === 1) {
        box(c, "#000", 0, 0, W, H);
        box(c, "#fff", W / 2 - w, H / 2, w * 2, 2);
      }
    }
  }],

  // yeezy: a wall of capitals, a storm of posts, a stage that will not hold still, and then the campaign.
  // every big jump lands on one beat, about five a second, so it stays wild without turning into a strobe light
  yeezy: [3, (c, W, H, t) => {
    const hit = Math.floor(t / 0.19 + 1e-6);
    const jolt = (n: number, k: number) => Math.round((rnd((hit === 10 ? 9 : hit) * 7.3 + n) - 0.5) * k);
    const small = W < 260;
    const cover = "#f2935c";
    const ink = "#1a0612";
    if (hit < 5) {
      // the cover: the same line over and over, stamped faster than anyone can read it
      box(c, cover, 0, 0, W, H);
      const s = small ? 2 : 3;
      const rows = Math.ceil(H / (8 * s)) + 1;
      range(Math.ceil(rows * seg(t, 0, 0.36))).forEach((i) => {
        const line = print(i % 4 === 2 ? "WHICH MODEL? " : "THE LAB OF NELLY ", ink);
        const w = line.width * s;
        const slip = (rnd(i + hit * 13) * w) | 0;
        c.imageSmoothingEnabled = false;
        for (let x = -slip; x < W; x += w) c.drawImage(line, x, i * 8 * s, w, 5 * s);
      });
      [[0.24, 0.3, -0.14], [0.68, 0.62, 0.12], [0.36, 0.76, -0.07], [0.66, 0.24, 0.2]].forEach(([x, y, turn], i) => {
        if (hit <= i) return;
        const photo = bake(`photo ${i}`, 24, 28, (k) => {
          box(k, "#fff6ea", 0, 0, 24, 28);
          box(k, ["#7d2ae8", "#e01e2b", "#1d7f8c", "#ffd000"][i], 2, 2, 20, 20);
          k.save();
          k.beginPath();
          k.rect(2, 2, 20, 20);
          k.clip();
          drawSprite(k, FRAMES[i % 3], 4, 4, 1);
          k.restore();
        });
        at(c, W * x + jolt(i + 20, 9), H * y + jolt(i + 30, 9), turn + jolt(i + 40, 8) * 0.03, () => stamp(c, photo, (small ? 3 : 4) * (hit === i + 1 ? 1.12 : 1)));
      });
      return;
    }
    if (hit === 7) {
      box(c, cover, 0, 0, W, H);
      const s = Math.floor((W * 0.98) / 24);
      range(Math.ceil(H / (s * 6.4)) + 1).forEach((i) => at(c, W / 2 + s / 2 + jolt(i, 12), (i + 0.35) * s * 6.4, 0, () => stamp(c, print(i % 3 === 1 ? "WHAT" : "WAIT", i % 3 === 1 ? "#fff6ea" : ink), s)));
      return;
    }
    sky(c, W, H, "#0b0408", "#210a0e", "#7a2f12");
    const calm = hit < 12 ? 1 : hit < 14 ? 0.6 : 0.4;
    const punch = hit % 2 || hit === 10 ? 1 + 0.07 * calm : 1;
    c.save();
    c.translate(W / 2 + jolt(1, 10 * calm), H / 2 + jolt(2, 10 * calm));
    c.scale(punch, punch);
    c.translate(-W / 2, -H / 2);
    // the floating stage
    const p = Math.max(1, Math.round(Math.min(W, H) / 105));
    const wide = Math.min(W * 0.74, H * 0.95);
    const [mx, my] = [W / 2 + Math.sin(t * 5) * W * 0.06, H * (small && H > 380 ? 0.62 : 0.72)];
    const tilt = Math.sin(t * 8.5) * 0.2;
    poly(c, "rgba(255,150,70,.24)", [mx - wide * 0.42, my + 8], [mx + wide * 0.42, my + 8], [mx + wide * 0.85, H + 20], [mx - wide * 0.85, H + 20]);
    // the posts come faster and faster
    const n = small ? 15 : 17;
    const card = (i: number) => post(RANTS[n - 1 - i]);
    const spot = (i: number) => {
      const edge = card(i).width / 2 + 9;
      return [Math.min(W - edge, Math.max(edge, W * (0.07 + ((i * 0.7549 + 0.62) % 1) * 0.86))), H * (0.08 + ((i * 0.5698 + 0.1) % 1) * 0.76)];
    };
    if (hit < 11)
      range(n).forEach((i) => {
        if (t < 0.95 + 1.05 * (i / n) ** 0.62) return;
        const [x, y] = spot(i);
        at(c, x, y, (rnd(i + 40) - 0.5) * 0.5, () => stamp(c, card(i), 1));
      });
    [-0.46, 0.46].forEach((k) => box(c, "#8a5a48", mx + wide * k, -20, 1, my + tilt * wide * k + 20));
    range(Math.ceil(wide / 3)).forEach((i) => {
      const x = i * 3 - wide / 2;
      box(c, "#ffb878", mx + x, my + tilt * x, 3, p);
      box(c, "#2a1410", mx + x, my + tilt * x + p, 3, 3 * p);
      if (i % 5 === 2) box(c, (i + hit) % 2 ? "#ffe9b8" : "#ff7a2e", mx + x, my + tilt * x + 4 * p, 4, 2);
    });
    const nx = Math.sin(t * 7) * wide * 0.3;
    const feet = my + tilt * nx - Math.abs(Math.sin(t * 13)) * 7 * p;
    disc(c, "rgba(255,190,120,.2)", mx + nx, feet - 10 * p, 17 * p);
    nelly(c, mx + nx, feet, p, Math.floor(t * 12) % 3);
    box(c, "#c9c4d4", mx + nx + 4 * p, feet - 11 * p, 2 * p, 2 * p);
    box(c, "#5b5568", mx + nx + 5 * p, feet - 9 * p, p, 4 * p);
    // the crowd
    const r = small ? 7 : 8;
    [0, 1].forEach((row) =>
      range(Math.ceil(W / (r * 1.9)) + 2).forEach((i) => {
        const x = (i - 0.5 + row * 0.5) * r * 1.9;
        const y = H - (1 - row) * r * 1.5 - Math.abs(Math.sin(t * (10 + rnd(i + row * 40) * 4) + i * 1.7)) * r * 1.3 + 4;
        const color = row ? "#0d0509" : "#2e1016";
        if (rnd(i * 3 + row) > 0.45) {
          box(c, color, x - r, y - r * 2.1, 3, r * 2.4);
          if (rnd(i * 5 + row) > 0.6) box(c, "#cfe9ff", x - r - 1, y - r * 2.1 - 6, 5, 7);
          else box(c, color, x + r - 3, y - r * 2.1, 3, r * 2.4);
        }
        disc(c, color, x, y, r);
        box(c, color, x - r, y + r * 0.6, r * 2, r * 3);
      }),
    );
    // cameras in the dark
    range(7).forEach((i) => {
      const n = Math.floor(t * 14) * 3.1 + i;
      const [x, y] = [rnd(n) * W, H * (0.72 + rnd(n * 1.7 + 9) * 0.26)];
      box(c, "#fff", x - 5, y, 11, 1);
      box(c, "#fff", x, y - 5, 1, 11);
      box(c, "#fff", x - 1, y - 1, 3, 3);
    });
    // and the point of all this: every post bursts into paper
    if (hit > 10) {
      const k = t - 2.09;
      range(small ? 150 : 200).forEach((i) => {
        const [x, y] = spot(i % n);
        const a = rnd(i + 11) * TAU;
        const v = (0.15 + rnd(i + 70) * 0.75) * W;
        const s = 2 + (i % 3);
        box(c, ["#ffffff", "#ffffff", "#ff7a2e", "#ffd000", "#b79bff"][i % 5], x + Math.cos(a) * v * out(Math.min(1, k * 1.4)) + Math.sin(t * 9 + i) * 3, y + Math.sin(a) * v * 0.6 * out(Math.min(1, k * 1.4)) + H * 0.5 * k * k, s, Math.sin(t * 20 + i) > 0 ? s : 1);
      });
      const lines = small ? ["NELLY", "2030"] : ["NELLY 2030"];
      const s = Math.floor((W * 0.9) / (lines[0].length * 6));
      const top = H * (small ? 0.27 : 0.2);
      lines.forEach((l, i) => {
        const y = top + (i - (lines.length - 1) / 2) * s * 6.6;
        [["#7a1fd6", 14], ["#ff3d1f", 9]].forEach(([color, k], q) => at(c, W / 2 + s / 2 + jolt(i + q * 9 + 5, (k as number) * calm) + (q ? 1 : -1) * s * 0.5, y + jolt(i + q * 9 + 6, (k as number) * calm * 0.6) + s * 0.5, 0, () => stamp(c, print(l, color as string), s)));
        at(c, W / 2 + s / 2, y, 0, () => stamp(c, print(l, "#ffffff"), s));
      });
      const tape = seg(t, 2.28, 2.36);
      if (tape > 0) {
        const strip = bake("tape", 130, 13, (k) => {
          box(k, "#e01e2b", 0, 0, 130, 13);
          word(k, "PRESIDENT OF THE LAB", 65, 4, 1, "#ffffff");
        });
        const q = Math.min(small ? 1.4 : 2, (W * 0.92) / 130, H / 90);
        at(c, W / 2, top + lines.length * s * 3.3 + 10 * q, -0.05, () => stamp(c, strip, q * (1.4 - 0.4 * out(tape))));
      }
    }
    c.restore();
    // torn picture: a few strips slip sideways for one beat
    if ([5, 8, 11].includes(hit))
      range(6).forEach((i) => {
        const [y, h] = [Math.floor(rnd(hit * 2.3 + i) * H), 4 + Math.floor(rnd(hit + i * 3) * 14)];
        c.drawImage(c.canvas, 0, y, W, h, jolt(i + 60, 44), y, W, h);
      });
  }],

  // yu-gi-oh: face down, face up
  yugioh: [2.8, (c, W, H, t) => {
    box(c, "rgba(20,4,30,.88)", 0, 0, W, H);
    const s = Math.max(2, Math.floor(Math.min(W / 50, H / 62)));
    const flip = seg(t, 0.65, 1.1) * Math.PI;
    const shine = seg(t, 1.05, 1.35);
    const [x, y] = [W / 2, H / 2 + (1 - out(seg(t, 0, 0.5))) * H + Math.round(Math.sin(t * 5) * 2 * shine)];
    if (shine) {
      rays(c, `rgba(255,80,190,${0.42 * shine})`, x, y, W + H, 16, t * 0.5, 0.45);
      rays(c, `rgba(255,255,255,${0.2 * shine})`, x, y, (W + H) * 0.6, 8, -t * 0.7, 0.2);
      ring(c, "#fff", x, y, out(shine) * Math.max(W, H) * 0.7, 40, 3);
    }
    const back = bake("back", 34, 48, (k) => {
      box(k, "#1a0612", 0, 0, 34, 48);
      box(k, "#7a3cc2", 1, 1, 32, 46);
      box(k, "#2b1040", 4, 4, 26, 40);
      ring(k, "#c9a6ff", 17, 24, 11, 30, 1);
      art(k, HEART, 10, 19, 2, { X: "#ff5fa2" });
    });
    const face = bake("face", 34, 48, (k) => {
      box(k, "#1a0612", 0, 0, 34, 48);
      box(k, "#c13a8e", 1, 1, 32, 46);
      box(k, "#ffd7ee", 3, 3, 28, 5);
      box(k, "#8a1f60", 5, 5, 15, 1);
      disc(k, "#ff2f6d", 28, 5, 2);
      box(k, "#2a0920", 4, 10, 26, 21);
      disc(k, "#ff8a1f", 17, 20, 9);
      box(k, "#5c1340", 4, 26, 26, 5);
      nelly(k, 17, 31, 1);
      box(k, "#ffe9f5", 3, 33, 28, 12);
      [23, 20, 12].forEach((w, i) => box(k, "#8a1f60", 5, 36 + i * 3, w, 1));
    });
    at(c, x, y, 0, () => stamp(c, flip < Math.PI / 2 ? back : face, s), Math.abs(Math.cos(flip)) || 0.01);
    range(26).forEach((i) => {
      const k = seg(t, 1.05 + rnd(i) * 0.3, 2.3 + rnd(i) * 0.4);
      if (k > 0 && k < 1) box(c, i % 2 ? "#ffe45c" : "#fff", x + Math.cos(i * 2.4) * k * W * 0.55, y + Math.sin(i * 2.4) * k * H * 0.6, 3 - 2 * k, 3 - 2 * k);
    });
  }],

  // bloodborne: the moon is low, and there is one last bug
  bloodborne: [3, (c, W, H, t) => {
    sky(c, W, H, "#0b0308", "#2c0812", "#6d1a1e");
    const r = Math.min(W, H) * 0.27;
    const [x, y] = [W * 0.5, H * (0.66 - 0.28 * out(seg(t, 0, 1.6)))];
    [[1.5, 0.08], [1.25, 0.14]].forEach(([k, a]) => disc(c, `rgba(255,140,110,${a})`, x, y, r * k));
    disc(c, "#f2b69c", x, y, r);
    [[-0.35, -0.3, 0.2], [0.3, 0.1, 0.27], [-0.15, 0.45, 0.16], [0.42, -0.45, 0.12]].forEach(([a, b, k]) => disc(c, "#dd8f7c", x + a * r, y + b * r, k * r));
    range(9).forEach((i) => {
      const bx = ((rnd(i) * 1.3 + t * (0.16 + rnd(i + 3) * 0.1)) % 1.3) * W - 20;
      const by = H * (0.16 + rnd(i + 12) * 0.34);
      const f = Math.sin(t * 11 + i * 2) > 0 ? -2 : 1;
      [[-4, f], [-3, f], [-2, 0], [-1, 1], [0, 1], [1, 1], [2, 0], [3, f], [4, f]].forEach(([a, b]) => box(c, "#120409", bx + a, by + b, 1, 2));
    });
    [["#250a12", 0.3, 0], ["#0d0407", 0.17, 40]].forEach(([color, tall, seed], layer) =>
      range(Math.ceil(W / 17) + 1).forEach((i) => {
        const n = i * 3 + Number(seed);
        const w = 11 + rnd(n) * 9;
        const h = H * Number(tall) * (0.55 + rnd(n + 1) * 0.75);
        const bx = i * 17 - 6;
        box(c, String(color), bx, H * 0.88 - h, w, H);
        poly(c, String(color), [bx, H * 0.88 - h + 1], [bx + w / 2, H * 0.88 - h - 14 - rnd(n + 2) * 16], [bx + w, H * 0.88 - h + 1]);
        if (layer && rnd(n + 5) > 0.45) box(c, "#e08a3c", bx + w / 2 - 1, H * 0.88 - h + 7, 2, 4);
      }),
    );
    box(c, "#080204", 0, H * 0.88, W, H);
    const s = Math.max(3, Math.round(Math.min(W, H) / 56));
    const cut = seg(t, 1.95, 2.6);
    const bug = bake("bug", 9, 7, (k) => art(k, BUG, 0, 0, 1, { k: "#e3b8ff", P: "#8f4fe0", w: "#fff" }));
    const bx = W * (0.95 - 0.45 * seg(t, 0.3, 1.95));
    const hop = cut ? 0 : Math.floor(t * 10) % 2;
    [[0, -1], [4.5, 1]].forEach(([from, side]) =>
      at(c, bx + side * cut * 9 * s, H * 0.88 - 3.5 * s - hop - Math.sin(cut * Math.PI) * 5 * s, side * cut * 1.5, () => {
        c.globalAlpha = 1 - cut ** 3;
        c.imageSmoothingEnabled = false;
        c.drawImage(bug, from, 0, 4.5, 7, (from - 4.5) * s, -3.5 * s, 4.5 * s, 7 * s);
        c.globalAlpha = 1;
      }),
    );
    const slash = seg(t, 1.88, 2);
    if (slash > 0 && t < 2.3) {
      c.globalAlpha = 1 - seg(t, 2.02, 2.3);
      const [ax, ay, ex, ey] = [W * 0.8, H * 0.3, W * 0.24, H * 1.05];
      const [mx, my] = [ax + (ex - ax) * slash, ay + (ey - ay) * slash];
      poly(c, "#ff4d5e", [ax, ay], [mx - 8, my - 5], [mx + 8, my + 7]);
      poly(c, "#ffffff", [ax, ay], [mx - 3, my - 2], [mx + 3, my + 3]);
      c.globalAlpha = 1;
    }
    range(34).forEach((i) => box(c, "rgba(255,190,160,.5)", (rnd(i) * W + t * 14) % W, (rnd(i + 70) * H + t * (12 + rnd(i) * 14)) % H, 1, 1));
  }],

  // hollow knight: sit down for a second
  hollowknight: [3, (c, W, H, t) => {
    sky(c, W, H, "rgba(4,8,20,.97)", "rgba(16,34,62,.96)", "rgba(8,16,34,.98)");
    const [x, floor] = [W / 2, H * 0.72];
    [[0.62, 0.05], [0.44, 0.07], [0.28, 0.1]].forEach(([k, a]) => disc(c, `rgba(150,200,255,${a})`, x, floor - 24, Math.min(W, H) * k));
    range(Math.ceil(W / 13)).forEach((i) => {
      const edge = Math.abs(i * 13 - W / 2) / W;
      const h = H * (0.05 + rnd(i) * 0.12 + edge * 0.34);
      poly(c, "#050a16", [i * 13 - 9, 0], [i * 13 + 13, 0], [i * 13 + 2, h]);
    });
    for (let i = 0; i < W; i++) box(c, "#050a16", i, floor + Math.sin(i * 0.05) * 2 - (Math.abs(i - x) / W) ** 3 * H, 1, H);
    const s = Math.max(2, Math.round(Math.min(W, H) / 90));
    const sit = t > 0.75;
    c.strokeStyle = "#a9c3e6";
    c.lineWidth = s;
    [-1, 1].forEach((d) => {
      c.beginPath();
      c.arc(x + d * 17 * s, floor - 16 * s, 5 * s, d > 0 ? Math.PI * 0.9 : Math.PI * 0.1, d > 0 ? Math.PI * 2.4 : -Math.PI * 1.4, d < 0);
      c.stroke();
      box(c, "#a9c3e6", x + d * 14 * s - s / 2, floor - 8 * s, s, 8 * s);
      box(c, "#a9c3e6", x + d * 16 * s - s, floor - s, 3 * s, s);
    });
    box(c, "#d6e6fb", x - 18 * s, floor - 9 * s, 36 * s, 2 * s);
    if (sit) nelly(c, x, floor - 7 * s, s, 2);
    else nelly(c, x - (1 - seg(t, 0, 0.6)) * W * 0.4, floor, s, Math.floor(t * 9) % 2);
    const rest = seg(t, 0.85, 1.9);
    if (rest > 0 && rest < 1) {
      c.globalAlpha = 1 - rest;
      ring(c, "#fff", x, floor - 16 * s, out(rest) * Math.min(W, H) * 0.55, 44, 2);
      c.globalAlpha = 1;
    }
    range(40).forEach((i) => {
      const k = (rnd(i) + t * (0.14 + rnd(i + 5) * 0.16)) % 1;
      const pull = sit ? 0.75 : 1;
      c.globalAlpha = Math.sin(k * Math.PI) * 0.9;
      box(c, "#f4faff", x + (rnd(i + 30) - 0.5) * W * 0.9 * (1 - k * (1 - pull)) + Math.sin(t * 2 + i) * 4, H * 0.95 - k * H * 0.8, i % 3 ? 2 : 3, i % 3 ? 2 : 3);
    });
    c.globalAlpha = 1;
  }],

  // persona: red, black, and a look
  persona: [2.4, (c, W, H, t) => {
    const enter = out(seg(t, 0, 0.35));
    const leave = seg(t, 1.95, 2.35) ** 2;
    c.save();
    c.translate(-W * 1.4 * (1 - enter) + W * 1.5 * leave, 0);
    poly(c, "#d5001c", [-W * 0.4, 0], [W * 1.2, 0], [W * 1.05, H], [-W * 0.6, H]);
    range(9).forEach((i) => {
      const x = ((i * 0.17 + t * 0.09) % 1.5) * W - W * 0.3;
      poly(c, i % 2 ? "#b30017" : "#ea1a34", [x, 0], [x + W * 0.07, 0], [x - H * 0.24, H], [x - H * 0.24 - W * 0.07, H]);
    });
    for (let j = 0; j < 9; j++) for (let i = 0; i < 16 - j; i++) disc(c, "#1a0205", i * 8 + (j % 2) * 4, H - 4 - j * 8, Math.max(0.6, 3.6 - (i + j) * 0.23));
    c.restore();
    const band = out(seg(t, 0.2, 0.5)) * (1 - seg(t, 1.8, 2.1) ** 2);
    if (band > 0.02) {
      const [y, h, k] = [H / 2, Math.min(H * 0.34, W * 0.42) * band, H * 0.06];
      c.save();
      poly(c, "#0b0204", [0, y - h / 2 + k - 9], [W, y - h / 2 - k - 5], [W, y + h / 2 - k + 9], [0, y + h / 2 + k + 6]);
      poly(c, "#ffffff", [0, y - h / 2 + k - 3], [W, y - h / 2 - k - 1], [W, y + h / 2 - k + 2], [0, y + h / 2 + k + 1]);
      c.beginPath();
      [[0, y - h / 2 + k], [W, y - h / 2 - k + 2], [W, y + h / 2 - k - 1], [0, y + h / 2 + k - 2]].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
      c.clip();
      box(c, "#d5001c", 0, 0, W, H);
      const s = Math.ceil(Math.min(W / 17, H / 15));
      art(c, FRAMES[1], W * 0.5 - 8 * s + (1 - seg(t, 0.2, 2)) * 22 - 11, y - 7 * s, s, PALETTE);
      const glint = seg(t, 0.85, 1.15);
      if (glint > 0 && glint < 1) {
        const g = Math.sin(glint * Math.PI) * s * 2.4;
        const [gx, gy] = [W * 0.5 - 2 * s, y - s];
        poly(c, "#fff", [gx - g, gy], [gx, gy - g * 0.22], [gx + g, gy], [gx, gy + g * 0.22]);
        poly(c, "#fff", [gx, gy - g], [gx + g * 0.22, gy], [gx, gy + g], [gx - g * 0.22, gy]);
      }
      c.restore();
    }
  }],

  // danganronpa: the bullet finds the weak spot
  danganronpa: [2.6, (c, W, H, t) => {
    sky(c, W, H, "rgba(18,6,40,.92)", "rgba(80,12,80,.9)");
    range(12).forEach((i) => box(c, "rgba(90,230,255,.16)", 0, ((i / 12 + t * 0.12) % 1) * H, W, 1));
    const hit = 0.95;
    const s = Math.max(1, Math.min(4, Math.floor(W / 88)));
    const sway = Math.sin(t * 2.4) * 5;
    const weak = [W / 2, H / 2 + 12 * s + sway];
    const gone = Math.max(0, t - hit);
    c.globalAlpha = Math.max(0, 1 - gone * 1.6);
    word(c, "WRONG RESULTS", W / 2, H / 2 - 14 * s + sway - gone * 40, s, "#ffffff");
    word(c, "ARE", W / 2, H / 2 - 3 * s + sway - gone * 20, s, "#ffffff");
    c.globalAlpha = 1;
    if (!gone) word(c, "WORTHLESS", weak[0], weak[1] - 3 * s, Math.round(s * 1.4), "#ffb300");
    c.globalAlpha = 1;
    if (t < hit) {
      const x = W * 1.1 * out(seg(t, 0.35, hit)) * 0.5 - 20 + (weak[0] - W * 0.55 + 20) * seg(t, 0.35, hit);
      range(16).forEach((i) => box(c, `rgba(255,90,170,${0.6 - i * 0.036})`, x - i * 7, weak[1] - 1, 7, 3));
      if (t > 0.35) {
        box(c, "#ff4fa0", x - 16, weak[1] - 4, 16, 9);
        poly(c, "#ffd0e6", [x, weak[1] - 4], [x + 11, weak[1]], [x, weak[1] + 5]);
        box(c, "#b8306f", x - 16, weak[1] - 4, 4, 9);
      }
    } else {
      const k = t - hit;
      const boom = seg(t, hit, hit + 0.5);
      c.globalAlpha = 1 - boom;
      rays(c, "#fff", weak[0], weak[1], out(boom) * W * 0.5, 13, 0.3, 0.3);
      c.globalAlpha = 1;
      if (boom < 1) ring(c, "#5ae6ff", weak[0], weak[1], out(boom) * W * 0.42, 36, 3);
      range(70).forEach((i) => {
        const a = rnd(i) * TAU;
        const v = (0.25 + rnd(i + 8) * 0.75) * W * 0.62;
        const z = 5 + rnd(i + 3) * 11;
        at(c, weak[0] + Math.cos(a) * v * out(Math.min(1, k)), weak[1] + Math.sin(a) * v * out(Math.min(1, k)) * 0.8 + k * k * H * 0.32, i + k * 5, () =>
          poly(c, ["#ff4fa0", "#5ae6ff", "#ffffff", "#ffb300"][i % 4], [-z / 2, -z / 3], [z / 2, 0], [-z / 4, z / 2]),
        );
      });
    }
  }],

  // pokemon: the screen closes, something is in the tall grass
  pokemon: [3, (c, W, H, t) => {
    const shut = seg(t, 0, 0.55);
    const open = seg(t, 0.75, 1.05);
    const bar = Math.ceil(H / 12);
    if (!open) return range(12).forEach((i) => box(c, "#0b0b12", i % 2 ? W * (1 - shut) : 0, i * bar, W * shut + 1, bar));
    sky(c, W, H, "#d9f6e6", "#f7fff4", "#bfe9a8");
    const s = Math.max(2, Math.round(Math.min(W, H) / 62));
    const [gx, gy] = [W * 0.66 + (1 - out(open)) * W * 0.7, H * 0.6];
    c.fillStyle = "#8fcf74";
    c.beginPath();
    c.ellipse(gx, gy, 20 * s, 5 * s, 0, 0, TAU);
    c.fill();
    c.fillStyle = "#a9e08c";
    c.beginPath();
    c.ellipse(gx, gy - s, 18 * s, 4 * s, 0, 0, TAU);
    c.fill();
    const jump = Math.abs(Math.sin(seg(t, 1.2, 1.6) * TAU)) * 4 * s;
    nelly(c, gx, gy + s - jump, s, jump > 1 ? 2 : 1);
    if (t > 1.2 && t < 1.95) art(c, LETTERS["!"], gx - 2.5 * s, gy - 26 * s - jump, s, { X: "#ff2f6d" });
    const [hx, hy] = [-W * 0.7 * (1 - out(open)) + W * 0.05, H * 0.16];
    const hw = Math.min(W * 0.46, 150);
    box(c, "#2b2b30", hx, hy, hw, 24);
    box(c, "#fffdf2", hx + 2, hy + 2, hw - 4, 20);
    word(c, "NELLY", hx + 5 + 15, hy + 5, 1, "#2b2b30");
    box(c, "#2b2b30", hx + 6, hy + 14, hw - 12, 5);
    box(c, "#3ecf6a", hx + 7, hy + 15, (hw - 14) * out(seg(t, 1.05, 1.9)), 3);
    range(Math.ceil(W / 7) + 1).forEach((i) =>
      [[0, "#3f9a4f"], [1, "#57b85f"]].forEach(([row, color]) => {
        const bend = Math.sin(t * 6 + i * 0.8 + Number(row)) * 3;
        const y = H - Number(row) * 9 + 9;
        poly(c, String(color), [i * 7 - 4, H], [i * 7 + bend, y - 30 - rnd(i + Number(row) * 9) * 12], [i * 7 + 5, H]);
      }),
    );
    range(12).forEach((i) => box(c, "#0b0b12", i % 2 ? W * open : -W * open, i * bar, open < 1 ? W : 0, bar));
  }],

  // every language collected: fireworks in their own colours
  gems: [2.6, (c, W, H, t) => {
    box(c, "rgba(20,5,26,.86)", 0, 0, W, H);
    languages.forEach((l, i) => {
      const go = (i / languages.length) * 1.5;
      const k = seg(t, go + 0.3, go + 1.2);
      const [x, y] = [W * (0.12 + rnd(i + 4) * 0.76), H * (0.16 + rnd(i + 21) * 0.42)];
      if (t > go && !k) box(c, "#fff", x, H - (H - y) * out(seg(t, go, go + 0.3)), 2, 5);
      if (!k || k === 1) return;
      c.globalAlpha = 1 - k ** 3;
      range(48).forEach((p) => {
        const r = out(k) * Math.min(W, H) * [0.3, 0.21, 0.12][p % 3];
        const a = (p / 48) * TAU + (p % 3) * 0.2;
        const z = p % 3 ? 3 : 4;
        box(c, p % 4 ? l.color : "#fff", x + Math.cos(a) * r, y + Math.sin(a) * r + k * k * 18, z, z);
      });
      c.globalAlpha = 1;
    });
  }],
};

export function playEgg(name: string) {
  const scene = SCENES[name];
  if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelector(".egg-fx")?.remove();
  const canvas = document.createElement("canvas");
  const px = innerWidth < 700 ? 2 : Math.max(3, Math.round(innerWidth / 400));
  canvas.className = "egg-fx";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = Math.ceil(innerWidth / px);
  canvas.height = Math.ceil(innerHeight / px);
  const c = canvas.getContext("2d");
  if (!c) return;
  document.body.append(canvas);
  const [seconds, draw] = scene;
  setTimeout(() => canvas.remove(), seconds * 1000 + 1200); // in case the tab is in the background
  let warm = 3; // a few unseen frames first, the very first scene of a visit stutters without them
  let start = 0;
  canvas.style.opacity = "0";
  const frame = (now: number) => {
    if (warm-- > 0) {
      draw(c, canvas.width, canvas.height, seconds * 0.2 * (warm + 1));
      return requestAnimationFrame(frame);
    }
    start ||= now;
    const t = Math.max(0, now - start) / 1000;
    if (t >= seconds || !canvas.isConnected || document.documentElement.dataset.mode === "pro") return canvas.remove();
    canvas.style.opacity = String(Math.min(1, t / 0.12, (seconds - t) / 0.3));
    c.clearRect(0, 0, canvas.width, canvas.height);
    draw(c, canvas.width, canvas.height, t);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
