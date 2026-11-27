/** UI テーマの定義。色そのものは index.css の CSS 変数に置き、ここでは選択肢と
 *  meta theme-color だけを管理する（テーマ定義の入口を 1 か所に集約する）。 */

export const UI_THEMES = ["original", "material", "digital", "smarthr"] as const;

export type UiTheme = (typeof UI_THEMES)[number];

export const COLOR_MODES = ["system", "light", "dark"] as const;

export type ColorMode = (typeof COLOR_MODES)[number];

export type ResolvedColorMode = Exclude<ColorMode, "system">;

export interface ThemeSettings {
  theme: UiTheme;
  colorMode: ColorMode;
}

interface ThemeMeta {
  label: string;
  description: string;
  /** ブラウザ UI の theme-color。CSS の --bg と揃える。 */
  themeColor: Record<ResolvedColorMode, string>;
}

export const UI_THEME_META: Record<UiTheme, ThemeMeta> = {
  original: {
    label: "Dark（オリジナル）",
    description: "現行の黒地と色分けメニュー",
    themeColor: { light: "#f5f5f5", dark: "#000000" },
  },
  material: {
    label: "マテリアルデザイン",
    description: "Material Design 3 の紫と面の階層",
    themeColor: { light: "#fef7ff", dark: "#141218" },
  },
  digital: {
    label: "デジタル庁",
    description: "デジタル庁デザインシステムの青とフラットな面",
    themeColor: { light: "#ffffff", dark: "#121212" },
  },
  smarthr: {
    label: "smartHR",
    description: "smartHR の青と温かいストーン背景",
    themeColor: { light: "#f8f7f6", dark: "#1a1a1a" },
  },
};

export const COLOR_MODE_META: Record<ColorMode, { label: string }> = {
  system: { label: "システム設定" },
  light: { label: "ライト" },
  dark: { label: "ダーク" },
};

const THEME_STORAGE_KEY = "lifegame.uiTheme";
const COLOR_MODE_STORAGE_KEY = "lifegame.colorMode";

/** 既定は現行のダーク表示。以降の変更は localStorage に保存する。 */
export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  theme: "original",
  colorMode: "dark",
};

export function normalizeUiTheme(value: unknown): UiTheme {
  return typeof value === "string" && (UI_THEMES as readonly string[]).includes(value)
    ? (value as UiTheme)
    : DEFAULT_THEME_SETTINGS.theme;
}

export function normalizeColorMode(value: unknown): ColorMode {
  return typeof value === "string" && (COLOR_MODES as readonly string[]).includes(value)
    ? (value as ColorMode)
    : DEFAULT_THEME_SETTINGS.colorMode;
}

export function resolveColorMode(colorMode: ColorMode): ResolvedColorMode {
  if (colorMode !== "system") return colorMode;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return "dark";
}

export function loadThemeSettings(): ThemeSettings {
  try {
    return {
      theme: normalizeUiTheme(window.localStorage.getItem(THEME_STORAGE_KEY)),
      colorMode: normalizeColorMode(window.localStorage.getItem(COLOR_MODE_STORAGE_KEY)),
    };
  } catch {
    return DEFAULT_THEME_SETTINGS;
  }
}

export function saveThemeSettings(settings: ThemeSettings): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, settings.theme);
    window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, settings.colorMode);
  } catch {
    // プライベートモードなどで保存できない場合はそのまま動かす。
  }
}

/** <html> の data-theme / data-color-mode、color-scheme、theme-color を更新する。 */
export function applyTheme(settings: ThemeSettings): void {
  const resolved = resolveColorMode(settings.colorMode);
  const root = document.documentElement;

  root.dataset.theme = settings.theme;
  root.dataset.colorMode = resolved;
  root.style.colorScheme = resolved;

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = UI_THEME_META[settings.theme].themeColor[resolved];
  }
}
