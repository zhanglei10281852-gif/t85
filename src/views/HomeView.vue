<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Search, Sparkles } from 'lucide-vue-next'
import BannerCarousel from '@/components/BannerCarousel.vue'
import HeritageCard from '@/components/HeritageCard.vue'
import FilterTags from '@/components/FilterTags.vue'
import { useHeritageStore } from '@/stores/heritage'

const heritageStore = useHeritageStore()
const route = useRoute()

const total = computed(() => heritageStore.filteredItems.length)

onMounted(() => {
  const q = route.query.q as string
  if (q) {
    heritageStore.setSearch(q)
  }
})
</script>

<template>
  <div class="container-app">
    <section class="mb-8 md:mb-12">
      <BannerCarousel />
    </section>

    <section class="mb-8 md:mb-10">
      <div class="flex items-center justify-between mb-5 md:mb-6">
        <div class="flex items-center gap-2">
          <Sparkles class="w-5 h-5 md:w-6 md:h-6 text-app-gold" />
          <h2 class="font-serif text-xl md:text-2xl font-bold text-app-text">探索非遗瑰宝</h2>
        </div>
        <span class="text-sm text-app-muted">
          共 <span class="font-bold text-app-red">{{ total }}</span> 个项目
        </span>
      </div>

      <div class="flex flex-col lg:flex-row gap-5 mb-6">
        <div class="flex-1">
          <FilterTags />
        </div>
        <div class="lg:w-72 flex items-center bg-app-card border border-app-border rounded-xl px-4 py-2.5 focus-within:border-app-red focus-within:shadow-md transition-all">
          <Search class="w-4 h-4 text-app-muted mr-3 flex-shrink-0" />
          <input
            :value="heritageStore.searchKeyword"
            @input="(e) => heritageStore.setSearch((e.target as HTMLInputElement).value)"
            type="text"
            placeholder="搜索项目名称，如：剪纸..."
            class="flex-1 bg-transparent text-sm md:text-base outline-none text-app-text placeholder:text-app-muted"
          />
        </div>
      </div>

      <Transition name="fade-in" mode="out-in">
        <div v-if="heritageStore.filteredItems.length > 0" key="grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <HeritageCard
            v-for="item in heritageStore.filteredItems"
            :key="item.id"
            :item="item"
            :style="{ animation: `floatIn 0.4s ease backwards ${0.05 * heritageStore.filteredItems.indexOf(item)}s` }" />
        </div>
        <div v-else key="empty" class="py-16 md:py-24 text-center">
          <div class="w-24 h-24 mx-auto mb-5 rounded-full bg-app-hover flex items-center justify-center">
            <Search class="w-10 h-10 text-app-muted" />
          </div>
          <h3 class="font-serif text-lg md:text-xl font-bold text-app-text mb-2">未找到相关项目</h3>
          <p class="text-app-text-secondary text-sm md:text-base mb-5">试试调整筛选条件或搜索其他关键词</p>
          <button
            @click="heritageStore.resetFilters"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-app-red text-white font-medium hover:bg-app-red-light transition-colors shadow-md">
            重置筛选
          </button>
        </div>
      </Transition>
    </section>
  </div>
</template>
