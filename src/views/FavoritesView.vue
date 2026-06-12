<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { BookmarkCheck, BookmarkX, Home } from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'
import { useHeritageStore } from '@/stores/heritage'
import HeritageCard from '@/components/HeritageCard.vue'

const router = useRouter()
const userStore = useUserStore()
const heritageStore = useHeritageStore()

const favoriteItems = computed(() => {
  return heritageStore.items.filter((i) => userStore.isFavorite(i.id))
})
</script>

<template>
  <div class="container-app max-w-6xl">
    <section class="mb-6 md:mb-10">
      <div class="relative overflow-hidden rounded-2xl md:rounded-3xl p-5 md:p-10 shadow-card"
        style="background: linear-gradient(135deg, #5D9B9B 0%, #3E8E7E 50%, #B8942C 100%);">
        <div class="absolute top-0 right-0 w-64 h-64 -translate-y-1/2 translate-x-1/3 rounded-full bg-white/10 blur-3xl"></div>
        <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-8">
          <div class="flex items-center gap-4 md:gap-6">
            <div class="flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-white/15 backdrop-blur-sm border-2 border-white/25 flex items-center justify-center">
              <BookmarkCheck class="w-8 h-8 md:w-12 md:h-12 text-white" />
            </div>
            <div class="text-white">
              <h1 class="font-serif text-2xl md:text-4xl font-bold mb-1 md:mb-2">我的收藏</h1>
              <p class="text-white/85 text-sm md:text-base">珍藏你心仪的非遗瑰宝，随时回顾精彩</p>
            </div>
          </div>
          <div class="flex-shrink-0 px-5 md:px-8 py-3 md:py-4 rounded-2xl md:rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 text-center">
            <div class="font-serif font-bold text-3xl md:text-5xl text-white mb-0.5">{{ favoriteItems.length }}</div>
            <div class="text-xs md:text-sm text-white/75">已收藏项目</div>
          </div>
        </div>
      </div>
    </section>

    <Transition name="fade-in" mode="out-in">
      <div v-if="favoriteItems.length > 0" key="list">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <HeritageCard
            v-for="item in favoriteItems"
            :key="item.id"
            :item="item" />
        </div>

        <div class="mt-10 md:mt-12 text-center">
          <button
            @click="router.push('/')"
            class="inline-flex items-center gap-2 px-5 md:px-7 py-2.5 md:py-3 rounded-xl md:rounded-2xl bg-app-card border-2 border-app-border text-app-text-secondary hover:border-app-red hover:text-app-red transition-colors text-sm md:text-base font-medium">
            <Home class="w-4 h-4 md:w-5 md:h-5" />
            发现更多非遗项目
          </button>
        </div>
      </div>

      <div v-else key="empty" class="py-16 md:py-28 text-center">
        <div class="w-28 h-28 md:w-40 md:h-40 mx-auto mb-6 md:mb-8 rounded-3xl flex items-center justify-center"
          style="background: linear-gradient(135deg, rgba(93,155,155,0.15), rgba(196,30,58,0.12));">
          <BookmarkX class="w-12 h-12 md:w-16 md:h-16 text-app-muted opacity-60" />
        </div>
        <h2 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-2 md:mb-3">收藏夹空空如也</h2>
        <p class="text-app-text-secondary text-sm md:text-base mb-6 md:mb-8 max-w-md mx-auto leading-relaxed">
          去首页逛逛，遇到喜欢的非遗项目，点击卡片右上角的心形按钮即可收藏
        </p>
        <button
          @click="router.push('/')"
          class="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl bg-gradient-to-r from-app-red to-app-red-light text-white font-bold text-sm md:text-base hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 shadow-md">
          <Home class="w-4 h-4 md:w-5 md:h-5" />
          前往首页探索
        </button>
      </div>
    </Transition>
  </div>
</template>
