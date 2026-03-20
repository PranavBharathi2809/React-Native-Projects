export const themes = {
  light: {
    background: "#f5f5f5",
    card: "#ffffff",
    text: "#000000",
    input: "#ffffff",
    border: "#e0e0e0",
    muted: "#666666",
  },

  dark: {
    background: "#121212",
    card: "#1e1e1e",
    text: "#ffffff",
    input: "#2a2a2a",
     border: "#333333",
    muted: "#aaaaaa",
  },
} as const;

export type ThemeType = keyof typeof themes;
export type ThemeColors = typeof themes[keyof typeof themes];