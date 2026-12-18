/* One-colour theme rule, ported from paritytech/polkadot-app-design-system PR 22 (feat/generic-chroma-rules @ 84fc856),
   lib/color/math.js + generate.js + color/roles.json + color/seeds.json, Apache License 2.0.
   A theme is one seed (a hue and a chroma). Every role has its own tone (CIELAB L*), the neutral seed takes the seed's hue
   with chroma capped at 0.045, and night caps chroma so nights come out grey with a tint. Same output, hex for hex, as the
   generator at standard contrast with the blue accent: checked against it in the Docklet scratchpad (theme-rule check).
   Docklet Liquid carries a copy of this block; keep the two identical. */
var ThemeRule = (function () {
  var clamp01 = function (x) { return Math.min(1, Math.max(0, x)); };
  var fromLinear = function (c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; };
  var toLinear = function (c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  var byte = function (x) { return Math.round(clamp01(x) * 255); };
  var hex2 = function (x) { return byte(x).toString(16).padStart(2, "0"); };
  var formatHex = function (r, g, b, a) { return "#" + hex2(r) + hex2(g) + hex2(b) + (a !== undefined && byte(a) < 255 ? hex2(a) : ""); };
  var parse = function (hex) { var h = hex.replace("#", ""), n = function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }; return [n(0), n(2), n(4)]; };
  function oklabToLinear(L, a, b) {
    var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    var m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    var s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  }
  function oklchToLinear(L, C, H) { var h = H * Math.PI / 180; return oklabToLinear(L, C * Math.cos(h), C * Math.sin(h)); }
  function lchOf(hex) {
    var c = parse(hex).map(toLinear), r = c[0], g = c[1], b = c[2];
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    var A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    var C = Math.hypot(A, B);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, C, C < 1e-4 ? 0 : (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
  }
  var hueOf = function (hex) { return lchOf(hex)[2]; };
  var contrast = function (a, b) { var x = lumLin(parse(a).map(toLinear)), y = lumLin(parse(b).map(toLinear)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  var EPS = 1e-6;
  var inGamut = function (v) { return v[0] >= -EPS && v[0] <= 1 + EPS && v[1] >= -EPS && v[1] <= 1 + EPS && v[2] >= -EPS && v[2] <= 1 + EPS; };
  var lumLin = function (v) { return 0.2126729 * v[0] + 0.7151522 * v[1] + 0.072175 * v[2]; };
  var toneOfY = function (Y) { return Y > 216 / 24389 ? 116 * Math.cbrt(Y) - 16 : (24389 / 27) * Y; };
  var yOfTone = function (T) { var f = (T + 16) / 116; return f * f * f > 216 / 24389 ? f * f * f : T / (24389 / 27); };
  var tone = function (hex) { return toneOfY(lumLin(parse(hex).map(toLinear))); };
  var hueDistance = function (a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
  function maxChroma(L, H, max) {
    if (inGamut(oklchToLinear(L, max, H))) return max;
    var lo = 0, hi = max;
    for (var i = 0; i < 32; i++) { var mid = (lo + hi) / 2; if (inGamut(oklchToLinear(L, mid, H))) lo = mid; else hi = mid; }
    return lo;
  }
  function closestTone(rgb, target, H, chroma) {
    var plain = formatHex(rgb[0], rgb[1], rgb[2]), plainErr = Math.abs(tone(plain) - target);
    if (plainErr <= 0.1) return plain;
    var hueOff = function (hex) { return hueDistance(hueOf(hex), H); };
    var limit = Math.max(2, hueOff(plain));
    var scaled = rgb.map(function (v) { return clamp01(v) * 255; });
    var best = plain, bestErr = plainErr;
    for (var mask = 0; mask < 8; mask++) {
      var cand = "#" + scaled.map(function (v, i) { return Math.min(255, (mask >> i) & 1 ? Math.ceil(v) : Math.floor(v)).toString(16).padStart(2, "0"); }).join("");
      var err = Math.abs(tone(cand) - target);
      if (err < bestErr - 1e-9 && (chroma < 0.02 || hueOff(cand) <= limit)) { best = cand; bestErr = err; }
    }
    return best;
  }
  function solve(targetTone, C, H) {
    var at = function (L) { var c = maxChroma(L, H, C); return { c: c, y: lumLin(oklchToLinear(L, c, H)) }; };
    var targetY = yOfTone(Math.min(100, Math.max(0, targetTone)));
    var lo = 0, hi = 1;
    for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (at(mid).y < targetY) lo = mid; else hi = mid; }
    var L = (lo + hi) / 2, c = at(L).c;
    return closestTone(oklchToLinear(L, c, H).map(function (x) { return fromLinear(clamp01(x)); }), targetTone, H, c);
  }

  var NEUTRAL_MAX = 0.045, ACCENT = [0.1819, 260.95]; // seeds.themeRules.neutralMaxChroma; the blue accent
  // the designed themes' seeds: a custom hue takes its chroma between the two around it, so a hue on a seed is that theme
  var SEEDS = [[13.7, 0.1713], [49.63, 0.1589], [162.48, 0.1491]];
  function chromaAt(H) {
    for (var k = 0; k < SEEDS.length; k++) {
      var a = SEEDS[k], b = SEEDS[(k + 1) % SEEDS.length];
      var span = (b[0] - a[0] + 360) % 360, off = (H - a[0] + 360) % 360;
      if (off <= span) return a[1] + (b[1] - a[1]) * (off / span);
    }
    return SEEDS[0][1];
  }
  // role: [seed, chroma scale [day, night], max chroma [day, night], tone [day, night]] (color/roles.json)
  var N = null, ROLES = {
    bgSurfaceMain: ["n", 1, [N, 0.012], [95, 4]],
    bgSurfaceContainer: ["n", 0.4, [N, 0.012], [99, 10]],
    bgSurfaceNested: ["n", [1.7, 1.2], [N, 0.014], [90, 17]],
    bgSurfaceContainerInverted: ["p", 1, [N, 0.01], [30, 96]],
    bgSurfaceNestedInverted: ["p", 1, [N, 0.01], [38, 88]],
    fgPrimary: ["p", 0.5, [0.085, 0.012], [12, 95]],
    fgSecondary: ["p", 0.7, [0.11, 0.012], [36, 74]],
    fgTertiary: ["p", 0.45, [0.07, 0.012], [48, 58]],
    fgDisabled: ["p", 0.3, [0.05, 0.012], [68, 38]],
    fgPrimaryInverted: ["p", 0.15, [N, 0.012], [100, 6]],
    fgLink: ["a", 1, [N, N], [39, 70]],
    bgActionPrimary: ["p", 1, [N, N], [40, 88]],
    bgActionSecondary: ["p", 0.7, [0.11, 0.014], [85, 27]],
    bgActionTertiary: ["n", 1.2, [N, 0.014], [88, 22]],
    bgActionDisabled: ["n", 1, [N, 0.012], [90, 20]],
    strokePrimary: ["n", 1.2, [N, 0.014], [82, 24]],
    strokeSecondary: ["n", 1.2, [N, 0.014], [74, 32]],
    strokeTertiary: ["n", 1, [N, 0.014], [50, 58]],
    bgAccent: ["a", 1, [N, N], [45, 72]],
  };
  /** The theme for hue H (degrees) by day or by night: { fgPrimary: "#RRGGBB", … } in Docklet's var names. */
  function palette(H, dark, C) {
    H = ((H % 360) + 360) % 360; if (C == null) C = chromaAt(H);
    var i = dark ? 1 : 0, out = {};
    var seedC = { p: C, n: Math.min(C, NEUTRAL_MAX), a: ACCENT[0] };
    for (var k in ROLES) {
      var r = ROLES[k], scale = Array.isArray(r[1]) ? r[1][i] : r[1], cap = r[2][i];
      var c = seedC[r[0]] * scale; if (cap != null) c = Math.min(c, cap);
      out[k] = solve(r[3][i], c, r[0] === "a" ? ACCENT[1] : H).toUpperCase();
    }
    var p = parse(out.fgPrimary);
    out.strokeGlass = formatHex(p[0], p[1], p[2], dark ? 0.16 : 0.08).toUpperCase(); // stroke.navigation-glass: fg.primary at 8% / 16%
    out.bgSurfaceOverlay = "#0000007A"; out.shadowSoft = "#0000003D";
    return out;
  }
  /** One colour of hue H with exactly tone T (CIELAB L*) and as much of chroma C as fits: the rule's own solver. */
  return { palette: palette, chromaAt: chromaAt, solve: function (T, C, H) { return solve(T, C, H).toUpperCase(); }, lch: lchOf, contrast: contrast };
})();
if (typeof module !== "undefined") module.exports = ThemeRule;
