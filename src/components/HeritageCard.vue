<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Heart, Eye, Award } from 'lucide-vue-next'
import type { HeritageItem } from '@/types'
import { useUserStore } from '@/stores/user'

const props = defineProps<{ item: HeritageItem }>()
const router = useRouter()
const userStore = useUserStore()

const isFav = computed(() => userStore.isFavorite(props.item.id))
const isViewed = computed(() => userStore.isViewed(props.item.id))
const score = computed(() => userStore.getScore(props.item.id))

const levelBg = computed(() => {
  return props.item.level === '国家级'
    ? 'var(--color-tag-level-national)'
    : 'var(--color-tag-level-province)'
})

const catBg = computed(() => {
  switch (props.item.category) {
    case '传统美术': return 'var(--color-tag-cat-art)'
    case '传统戏剧': return 'var(--color-tag-cat-opera)'
    default: return 'var(--color-tag-cat-craft)'
  }
})

const toggleFav = (e: Event) => {
  e.stopPropagation()
  userStore.toggleFavorite(props.item.id)
}

const goDetail = () => {
  router.push(`/detail/${props.item.id}`)
}
</script>

<template>
  <article
    @click="goDetail"
    class="group relative bg-app-card rounded-2xl overflow-hidden shadow-card border border-app-border/60 cursor-pointer hover:shadow-card-hover hover:-translate-y-1 hover:border-app-red/30 transition-all duration-300 will-change-transform">
    <div class="relative aspect-[4/3] overflow-hidden bg-app-hover">
      <img :src="item.images[0]" :alt="item.name" loading="lazy"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-md" :style="{ background: levelBg }">
          {{ item.level }}
        </span>
        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-md" :style="{ background: catBg }">
          {{ item.category }}
        </span>
      </div>

      <button
        @click="toggleFav"
        class="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-110"
        :class="isFav ? 'bg-app-red text-white shadow-lg' : 'bg-white/85 text-app-text-secondary hover:bg-white hover:text-app-red'">
        <Heart :fill="isFav ? 'currentColor' : 'none'" class="w-4 h-4" />
      </button>

      <div v-if="isViewed" class="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-[10px]">
        <Eye class="w-3 h-3" /> 已浏览
      </div>
      <div v-if="score > 0" class="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-app-gold/95 backdrop-blur-sm text-white text-[10px] font-bold shadow-md">
        <Award class="w-3 h-3" /> {{ score }}分
      </div>
    </div>

    <div class="p-4 md:p-5">
      <h3 class="font-serif text-lg md:text-xl font-bold text-app-text mb-2 group-hover:text-app-red transition-colors">
        {{ item.name }}
      </h3>
      <p class="text-sm text-app-text-secondary line-clamp-2 leading-relaxed">
        {{ item.intro }}
      </p>
    </div>
  </article>
</template>
