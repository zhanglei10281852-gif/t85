<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { Home, BookmarkCheck, User } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()

const tabs = [
  { name: 'home', label: '首页', icon: Home, path: '/' },
  { name: 'favorites', label: '收藏', icon: BookmarkCheck, path: '/favorites' },
  { name: 'profile', label: '我的', icon: User, path: '/profile' }
]

const isActive = (name: string) => route.name === name ||
  (name === 'home' && route.name === 'detail') ||
  (name === 'home' && route.name === 'quiz')

const go = (path: string) => router.push(path)
</script>

<template>
  <nav class="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-app-border bg-app-bg-secondary/95 backdrop-blur-md">
    <div class="flex items-center justify-around h-16 px-2">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="go(tab.path)"
        class="relative flex-1 flex flex-col items-center justify-center h-full gap-1 transition-all duration-200"
        :class="isActive(tab.name) ? 'text-app-red' : 'text-app-muted'">
        <div class="relative">
          <component :is="tab.icon" class="w-5 h-5 transition-transform duration-200" :class="isActive(tab.name) && 'scale-110 -translate-y-0.5'" />
          <Transition name="fade-in">
            <span v-if="isActive(tab.name)" class="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-app-red"></span>
          </Transition>
        </div>
        <span class="text-[10px] font-medium">{{ tab.label }}</span>
      </button>
    </div>
  </nav>
</template>
