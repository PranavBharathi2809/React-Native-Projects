import { create } from "zustand";
import { persist,createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { themes } from "../services/theme";
type Theme= keyof typeof themes;

type ThemeStore = {
    theme:Theme;
    toggleTheme: ()=> void;
    setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "light",

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
      setTheme: (theme) => set({ theme }),
    }),

    {
      name: "theme-storage",

      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
