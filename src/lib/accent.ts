// Accent color handling shared by the settings picker, the client sync, and the
// pre-paint script in the root layout. The default purple is defined in
// globals.css; any other accent sets `data-accent` on <html> plus the
// `--accent-{light,dark}-*` variables that globals.css maps onto `--purple`,
// `--purple-dark`, `--lavender`, and `--on-purple`.

export const THEME_STORAGE_KEY = "interview-pal.theme";
export const ACCENT_STORAGE_KEY = "interview-pal.accent";
export const DEFAULT_ACCENT = "purple";

export type AccentPreset = {id: string; label: string; light: string; dark: string};
export const accentPresets: readonly AccentPreset[] = [
  {id: "purple", label: "Purple", light: "#7160ce", dark: "#a18eee"},
  {id: "blue", label: "Blue", light: "#2f6bd8", dark: "#7eb0f7"},
  {id: "green", label: "Green", light: "#1f8466", dark: "#6fd0ae"},
  {id: "orange", label: "Orange", light: "#c25414", dark: "#f3a466"},
  {id: "pink", label: "Pink", light: "#c43c7f", dark: "#f28fbf"},
];

/** What is saved: a preset id, or "custom" with the user's color. */
export type AccentChoice = {id: string; color?: string};
type StoredAccent = AccentChoice & {vars: Record<string, string>};

const LIGHT_SURFACE = "#ffffff";
const DARK_SURFACE = "#20212c";
const DARK_BACKGROUND = "#171820";
const DARK_TEXT = "#16151f";
const MIN_CONTRAST = 4.5;

type Rgb = [number, number, number];
const HEX = /^#[0-9a-f]{6}$/i;

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && HEX.test(value);
}
function toRgb(hex: string): Rgb {
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}
function toHex(rgb: Rgb) {
  return `#${rgb.map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;
}
function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map(v => {const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;});
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function mix(color: string, base: string, amount: number) {
  const c = toRgb(color), b = toRgb(base);
  return toHex([0, 1, 2].map(i => b[i] + (c[i] - b[i]) * amount) as Rgb);
}
function toHsl(hex: string): Rgb {
  const [r, g, b] = toRgb(hex).map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s * 100, l * 100];
}
function fromHsl([h, s, l]: Rgb) {
  const sat = s / 100, light = Math.min(100, Math.max(0, l)) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = light - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return toHex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
}
function shiftLightness(hex: string, delta: number) {
  const [h, s, l] = toHsl(hex);
  return fromHsl([h, s, l + delta]);
}
/** Moves the color's lightness one point at a time until `ok` holds. */
function adjustUntil(hex: string, direction: 1 | -1, ok: (color: string) => boolean) {
  let color = hex;
  for (let step = 0; step < 100 && !ok(color); step++) color = shiftLightness(hex, direction * (step + 1));
  return color;
}

/** Derives readable accent tokens for one theme from a base color. */
export function accentTokens(base: string, theme: "light" | "dark") {
  if (theme === "light") {
    const soft = (c: string) => mix(c, LIGHT_SURFACE, 0.11);
    const main = adjustUntil(base, -1, c => contrastRatio(c, LIGHT_SURFACE) >= MIN_CONTRAST && contrastRatio(c, soft(c)) >= MIN_CONTRAST);
    return {main, strong: shiftLightness(main, -8), soft: soft(main), on: "#ffffff"};
  }
  const soft = (c: string) => mix(c, DARK_SURFACE, 0.14);
  const main = adjustUntil(base, 1, c => contrastRatio(c, DARK_SURFACE) >= MIN_CONTRAST && contrastRatio(c, DARK_BACKGROUND) >= MIN_CONTRAST && contrastRatio(c, soft(c)) >= MIN_CONTRAST);
  const strong = shiftLightness(main, 6);
  const on = Math.min(contrastRatio(DARK_TEXT, main), contrastRatio(DARK_TEXT, strong)) >= Math.min(contrastRatio("#ffffff", main), contrastRatio("#ffffff", strong)) ? DARK_TEXT : "#ffffff";
  return {main, strong, soft: soft(main), on};
}

/** CSS variables for a non-default accent, or null for the built-in purple. */
export function accentVariables(choice: AccentChoice): Record<string, string> | null {
  const preset = accentPresets.find(p => p.id === choice.id);
  let light: string, dark: string;
  if (choice.id === "custom" && isHexColor(choice.color)) light = dark = choice.color.toLowerCase();
  else if (preset && preset.id !== DEFAULT_ACCENT) ({light, dark} = preset);
  else return null;
  const vars: Record<string, string> = {};
  for (const theme of ["light", "dark"] as const) {
    const tokens = accentTokens(theme === "light" ? light : dark, theme);
    vars[`--accent-${theme}`] = tokens.main;
    vars[`--accent-${theme}-strong`] = tokens.strong;
    vars[`--accent-${theme}-soft`] = tokens.soft;
    vars[`--accent-${theme}-on`] = tokens.on;
  }
  return vars;
}

export function readAccentChoice(): AccentChoice {
  try {
    const stored = JSON.parse(localStorage.getItem(ACCENT_STORAGE_KEY) || "null") as Partial<StoredAccent> | null;
    if (stored?.id === "custom" && isHexColor(stored.color)) return {id: "custom", color: stored.color.toLowerCase()};
    if (stored && accentPresets.some(p => p.id === stored.id)) return {id: stored.id!};
  } catch {}
  return {id: DEFAULT_ACCENT};
}

const ACCENT_VARIABLE_NAMES = ["light", "dark"].flatMap(t => ["", "-strong", "-soft", "-on"].map(s => `--accent-${t}${s}`));
/** Applies an accent to <html> and, when `persist` is set, saves it with its computed variables. */
export function applyAccent(choice: AccentChoice, persist = false) {
  const root = document.documentElement;
  const vars = accentVariables(choice);
  for (const name of ACCENT_VARIABLE_NAMES) root.style.removeProperty(name);
  if (vars) {
    for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
    root.dataset.accent = choice.id;
  } else delete root.dataset.accent;
  if (!persist) return;
  try {
    if (vars) localStorage.setItem(ACCENT_STORAGE_KEY, JSON.stringify({...choice, vars} satisfies StoredAccent));
    else localStorage.removeItem(ACCENT_STORAGE_KEY);
  } catch {}
}

/**
 * Runs in <head> before first paint. It only replays the variables cached by
 * `applyAccent`, so it needs no color math; the client sync recomputes them.
 */
export const appearanceScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});d.dataset.theme=(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";var a=JSON.parse(localStorage.getItem(${JSON.stringify(ACCENT_STORAGE_KEY)})||"null");if(!a||!a.vars||typeof a.id!=="string")return;var n=0;for(var k in a.vars){if(/^--accent-(light|dark)(-strong|-soft|-on)?$/.test(k)&&/^#[0-9a-f]{6}$/i.test(a.vars[k])){d.style.setProperty(k,a.vars[k]);n++}}if(n)d.dataset.accent=a.id}catch(e){}})()`;
