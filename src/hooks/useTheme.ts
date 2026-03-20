import { useThemeStore } from "../stores/useThemeStore";
import { themes } from "../services/theme";

export const useTheme = () => {
  const theme = useThemeStore((s) => s.theme);
  return themes[theme];
};