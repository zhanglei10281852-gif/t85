import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { HeritageItem, HeritageLevel, HeritageCategory } from "@/types";
import { heritageData } from "@/data/heritageData";

export const useHeritageStore = defineStore("heritage", () => {
  const items = ref<HeritageItem[]>(heritageData);

  const levels: HeritageLevel[] = ["国家级", "省级"];
  const categories: HeritageCategory[] = ["传统美术", "传统戏剧", "传统技艺"];

  const selectedLevel = ref<HeritageLevel | "all">("all");
  const selectedCategory = ref<HeritageCategory | "all">("all");
  const searchKeyword = ref("");

  const filteredItems = computed(() => {
    return items.value.filter((item) => {
      const matchLevel =
        selectedLevel.value === "all" || item.level === selectedLevel.value;
      const matchCategory =
        selectedCategory.value === "all" ||
        item.category === selectedCategory.value;
      const matchSearch =
        !searchKeyword.value || item.name.includes(searchKeyword.value.trim());
      return matchLevel && matchCategory && matchSearch;
    });
  });

  const getById = (id: string) => items.value.find((i) => i.id === id);

  const getIds = () => items.value.map((i) => i.id);

  const setLevelFilter = (v: HeritageLevel | "all") => {
    selectedLevel.value = v;
  };

  const setCategoryFilter = (v: HeritageCategory | "all") => {
    selectedCategory.value = v;
  };

  const setSearch = (v: string) => {
    searchKeyword.value = v;
  };

  const resetFilters = () => {
    selectedLevel.value = "all";
    selectedCategory.value = "all";
    searchKeyword.value = "";
  };

  return {
    items,
    levels,
    categories,
    selectedLevel,
    selectedCategory,
    searchKeyword,
    filteredItems,
    getById,
    getIds,
    setLevelFilter,
    setCategoryFilter,
    setSearch,
    resetFilters,
  };
});
