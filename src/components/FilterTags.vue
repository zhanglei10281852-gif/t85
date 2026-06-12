<script setup lang="ts">
import type { HeritageLevel, HeritageCategory } from '@/types'
import { useHeritageStore } from '@/stores/heritage'

const store = useHeritageStore()

const toggleLevel = (v: HeritageLevel | 'all') => store.setLevelFilter(v)
const toggleCategory = (v: HeritageCategory | 'all') => store.setCategoryFilter(v)
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm font-medium text-app-text-secondary mr-1">级别：</span>
      <button
        @click="toggleLevel('all')"
        class="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
        :class="store.selectedLevel === 'all'
          ? 'bg-app-red text-white border-app-red shadow-md'
          : 'bg-app-card text-app-text-secondary border-app-border hover:border-app-red/50 hover:text-app-text'">
        全部
      </button>
      <button
        v-for="level in store.levels"
        :key="level"
        @click="toggleLevel(level)"
        class="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
        :class="store.selectedLevel === level
          ? 'bg-app-red text-white border-app-red shadow-md'
          : 'bg-app-card text-app-text-secondary border-app-border hover:border-app-red/50 hover:text-app-text'">
        {{ level }}
      </button>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm font-medium text-app-text-secondary mr-1">类别：</span>
      <button
        @click="toggleCategory('all')"
        class="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
        :class="store.selectedCategory === 'all'
          ? 'bg-app-red text-white border-app-red shadow-md'
          : 'bg-app-card text-app-text-secondary border-app-border hover:border-app-red/50 hover:text-app-text'">
        全部
      </button>
      <button
        v-for="cat in store.categories"
        :key="cat"
        @click="toggleCategory(cat)"
        class="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
        :class="store.selectedCategory === cat
          ? 'bg-app-red text-white border-app-red shadow-md'
          : 'bg-app-card text-app-text-secondary border-app-border hover:border-app-red/50 hover:text-app-text'">
        {{ cat }}
      </button>
    </div>
  </div>
</template>
