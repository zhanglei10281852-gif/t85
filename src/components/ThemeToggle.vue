<script setup lang="ts">
import { Sun, Moon } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <button
    @click="themeStore.toggleTheme"
    class="relative p-2 rounded-lg border border-app-border bg-app-card hover:border-app-red transition-all duration-300 group overflow-hidden"
    :title="themeStore.mode === 'light' ? '切换暗色主题' : '切换亮色主题'"
    aria-label="切换主题">
    <div class="relative w-5 h-5">
      <Transition name="fade-in" mode="out-in">
        <Sun v-if="themeStore.mode === 'dark'" key="sun" class="w-5 h-5 text-app-gold" />
        <Moon v-else key="moon" class="w-5 h-5 text-app-text-secondary group-hover:text-app-red transition-colors" />
      </Transition>
    </div>
  </button>
</template>
