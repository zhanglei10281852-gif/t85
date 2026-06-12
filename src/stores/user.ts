import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import type { UserState } from "@/types";
import { getStorage, setStorage, USER_KEY } from "@/utils/storage";

const defaultState: UserState = {
  viewedIds: [],
  scores: {},
  favoriteIds: [],
  totalMinutes: 0,
};

export const useUserStore = defineStore("user", () => {
  const state = ref<UserState>(getStorage<UserState>(USER_KEY, defaultState));

  const viewedCount = computed(() => state.value.viewedIds.length);
  const favoriteCount = computed(() => state.value.favoriteIds.length);
  const progressPercent = computed(() =>
    Math.round((viewedCount.value / 8) * 100),
  );
  const totalScoreCount = computed(
    () => Object.keys(state.value.scores).length,
  );

  const isViewed = (id: string) => state.value.viewedIds.includes(id);
  const isFavorite = (id: string) => state.value.favoriteIds.includes(id);
  const getScore = (id: string) => state.value.scores[id] || 0;

  const markViewed = (id: string) => {
    if (!state.value.viewedIds.includes(id)) {
      state.value.viewedIds.push(id);
    }
    state.value.totalMinutes += 3;
  };

  const toggleFavorite = (id: string) => {
    const idx = state.value.favoriteIds.indexOf(id);
    if (idx >= 0) {
      state.value.favoriteIds.splice(idx, 1);
    } else {
      state.value.favoriteIds.push(id);
    }
  };

  const saveScore = (id: string, score: number) => {
    const current = state.value.scores[id] || 0;
    if (score > current) {
      state.value.scores[id] = score;
    }
  };

  watch(
    state,
    (val) => {
      setStorage(USER_KEY, val);
    },
    { deep: true },
  );

  return {
    state,
    viewedCount,
    favoriteCount,
    progressPercent,
    totalScoreCount,
    isViewed,
    isFavorite,
    getScore,
    markViewed,
    toggleFavorite,
    saveScore,
  };
});
