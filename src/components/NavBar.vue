<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, X, Home, BookmarkCheck, User, Search } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'
import ThemeToggle from '@/components/ThemeToggle.vue'

const router = useRouter()
const route = useRoute()
const themeStore = useThemeStore()
const mobileMenuOpen = ref(false)
const searchQuery = ref('')

const navLinks = [
  { name: 'home', label: '首页', icon: Home, path: '/' },
  { name: 'favorites', label: '收藏', icon: BookmarkCheck, path: '/favorites' },
  { name: 'profile', label: '我的', icon: User, path: '/profile' }
]

const isActive = (name: string) => route.name === name

const go = (path: string) => {
  router.push(path)
  mobileMenuOpen.value = false
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/?q=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-app-border transition-all duration-300"
    :class="themeStore.mode === 'dark' ? 'bg-app-bg/90' : 'bg-app-bg-secondary/90'">
    <div class="container-app flex items-center justify-between h-16 md:h-20">
      <router-link to="/" class="flex items-center gap-2 md:gap-3 group">
        <div class="w-9 h-9 md:w-11 md:h-11 rounded-lg flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105"
          style="background: linear-gradient(135deg, #C41E3A 0%, #E03A52 100%);">
          <span class="font-serif text-white font-bold text-lg md:text-xl">遗</span>
        </div>
        <div class="hidden sm:block">
          <h1 class="font-serif text-lg md:text-xl font-bold leading-tight text-app-text">非遗数字馆</h1>
          <p class="text-[10px] md:text-xs text-app-muted leading-tight">传承千年 · 匠心永驻</p>
        </div>
      </router-link>

      <nav class="hidden md:flex items-center gap-1">
        <template v-for="link in navLinks" :key="link.name">
          <button @click="go(link.path)"
            class="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            :class="isActive(link.name) ? 'text-app-red' : 'text-app-text-secondary hover:text-app-text hover:bg-app-hover'">
            <component :is="link.icon" class="inline-block w-4 h-4 mr-1.5 -mt-0.5" />
            {{ link.label }}
            <span v-if="isActive(link.name)" class="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-app-red"></span>
          </button>
        </template>
      </nav>

      <div class="flex items-center gap-2 md:gap-3">
        <div class="hidden lg:flex items-center bg-app-card border border-app-border rounded-full px-4 py-1.5 w-52 focus-within:border-app-red transition-colors">
          <Search class="w-4 h-4 text-app-muted mr-2" />
          <input
            v-model="searchQuery"
            @keyup.enter="handleSearch"
            type="text"
            placeholder="搜索非遗项目..."
            class="flex-1 bg-transparent text-sm outline-none text-app-text placeholder:text-app-muted"
          />
        </div>
        <ThemeToggle />
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden p-2 rounded-lg hover:bg-app-hover text-app-text-secondary">
          <Menu v-if="!mobileMenuOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <Transition name="fade-in">
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-app-border bg-app-bg-secondary backdrop-blur-md">
        <div class="container-app py-4 space-y-2">
          <div v-for="link in navLinks" :key="link.name">
            <button @click="go(link.path)"
              class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors"
              :class="isActive(link.name) ? 'bg-app-red/10 text-app-red' : 'text-app-text-secondary hover:bg-app-hover'">
              <component :is="link.icon" class="w-5 h-5" />
              <span class="font-medium">{{ link.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
