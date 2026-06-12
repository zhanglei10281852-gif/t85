import { defineStore } from "pinia";
import { ref, watch } from "vue";
import type { ThemeMode } from "@/types";
import { getStorage, setStorage, THEME_KEY } from "@/utils/storage";

const applyTheme = (val: ThemeMode) => {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", val);
  if (val === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

export const useThemeStore = defineStore("theme", () => {
  const initialMode = getStorage<ThemeMode>(THEME_KEY, "light");
  const mode = ref<ThemeMode>(initialMode);

  applyTheme(initialMode);

  const toggleTheme = () => {
    mode.value = mode.value === "light" ? "dark" : "light";
  };

  const setTheme = (t: ThemeMode) => {
    mode.value = t;
  };

  watch(mode, (val) => {
    setStorage(THEME_KEY, val);
    applyTheme(val);
  });

  return { mode, toggleTheme, setTheme };
});
