<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Heart, BookOpen, Palette, UserRound, Brain } from 'lucide-vue-next'
import { useHeritageStore } from '@/stores/heritage'
import { useUserStore } from '@/stores/user'
import ImageGallery from '@/components/ImageGallery.vue'
import Stepper from '@/components/Stepper.vue'

const route = useRoute()
const router = useRouter()
const heritageStore = useHeritageStore()
const userStore = useUserStore()

const activeTab = ref<'intro' | 'craft' | 'inheritor'>('intro')
const item = computed(() => heritageStore.getById(route.params.id as string))
const isFav = computed(() => userStore.isFavorite(route.params.id as string))

const tabs = [
  { key: 'intro' as const, label: '简介渊源', icon: BookOpen },
  { key: 'craft' as const, label: '工艺步骤', icon: Palette },
  { key: 'inheritor' as const, label: '传承人', icon: UserRound }
]

const levelBg = computed(() => {
  if (!item.value) return ''
  return item.value.level === '国家级' ? 'var(--color-tag-level-national)' : 'var(--color-tag-level-province)'
})

const catBg = computed(() => {
  if (!item.value) return ''
  switch (item.value.category) {
    case '传统美术': return 'var(--color-tag-cat-art)'
    case '传统戏剧': return 'var(--color-tag-cat-opera)'
    default: return 'var(--color-tag-cat-craft)'
  }
})

watch(() => route.params.id, (id) => {
  if (id) userStore.markViewed(id as string)
}, { immediate: true })

onMounted(() => {
  if (route.params.id) {
    userStore.markViewed(route.params.id as string)
  }
})

const goQuiz = () => {
  router.push(`/quiz/${route.params.id}`)
}
</script>

<template>
  <div v-if="item" class="container-app">
    <div class="mb-5 md:mb-6 flex items-center justify-between">
      <button
        @click="router.back()"
        class="flex items-center gap-2 text-app-text-secondary hover:text-app-red transition-colors">
        <ArrowLeft class="w-4 h-4 md:w-5 md:h-5" />
        <span class="text-sm md:text-base font-medium">返回</span>
      </button>
      <button
        @click="userStore.toggleFavorite(item.id)"
        class="flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-xl border transition-all duration-200"
        :class="isFav ? 'bg-app-red border-app-red text-white shadow-md' : 'border-app-border bg-app-card text-app-text-secondary hover:border-app-red hover:text-app-red'">
        <Heart :fill="isFav ? 'currentColor' : 'none'" class="w-4 h-4 md:w-5 md:h-5" />
        <span class="text-sm md:text-base font-medium">{{ isFav ? '已收藏' : '收藏' }}</span>
      </button>
    </div>

    <section class="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-card mb-6 md:mb-8">
      <div class="relative h-[220px] sm:h-[300px] md:h-[420px]">
        <img :src="item.images[0]" :alt="item.name" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
        <div class="absolute inset-x-0 bottom-0 p-5 md:p-10">
          <div class="flex flex-wrap gap-2 mb-3 md:mb-4">
            <span class="px-3 md:px-3.5 py-1 rounded-full text-xs md:text-sm font-bold text-white shadow-md" :style="{ background: levelBg }">
              {{ item.level }}
            </span>
            <span class="px-3 md:px-3.5 py-1 rounded-full text-xs md:text-sm font-bold text-white shadow-md" :style="{ background: catBg }">
              {{ item.category }}
            </span>
            <span v-if="userStore.isViewed(item.id)" class="px-3 py-1 rounded-full text-xs md:text-sm font-medium bg-white/15 backdrop-blur-sm text-white/90 border border-white/20">
              已浏览
            </span>
          </div>
          <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-2 md:mb-3">
            {{ item.name }}
          </h1>
          <p class="text-sm md:text-lg text-white/85 max-w-3xl line-clamp-2 drop-shadow">
            {{ item.intro }}
          </p>
        </div>
      </div>
    </section>

    <div class="flex flex-col lg:flex-row gap-6 md:gap-8">
      <div class="flex-1 min-w-0">
        <div class="relative mb-5 md:mb-6">
          <div class="flex gap-1 md:gap-2 p-1 bg-app-card rounded-2xl border border-app-border overflow-x-auto">
            <button
              v-for="tab in tabs"
              :key="tab.key"
              @click="activeTab = tab.key"
              class="relative flex items-center justify-center gap-1.5 md:gap-2 flex-shrink-0 flex-1 px-3 md:px-6 py-2.5 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all duration-250"
              :class="activeTab === tab.key ? 'text-app-red bg-app-hover' : 'text-app-text-secondary hover:text-app-text hover:bg-app-hover/60'">
              <component :is="tab.icon" class="w-4 h-4 md:w-5 md:h-5" />
              {{ tab.label }}
            </button>
          </div>
        </div>

        <Transition name="page-slide" mode="out-in">
          <div v-if="activeTab === 'intro'" key="intro" class="space-y-6 md:space-y-8">
            <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
              <h3 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-4 md:mb-5 flex items-center gap-2">
                <span class="inline-block w-1 h-6 rounded-full bg-app-red"></span>
                项目简介
              </h3>
              <p class="text-app-text-secondary text-sm md:text-lg leading-8 md:leading-9 whitespace-pre-line">
                {{ item.intro }}
              </p>
            </div>
            <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
              <h3 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-4 md:mb-5 flex items-center gap-2">
                <span class="inline-block w-1 h-6 rounded-full bg-app-gold"></span>
                历史渊源
              </h3>
              <p class="text-app-text-secondary text-sm md:text-lg leading-8 md:leading-9 whitespace-pre-line">
                {{ item.history }}
              </p>
            </div>
            <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
              <h3 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-4 md:mb-5 flex items-center gap-2">
                <span class="inline-block w-1 h-6 rounded-full bg-app-green"></span>
                作品图集
              </h3>
              <ImageGallery :images="item.images" :alt="item.name" />
            </div>
          </div>

          <div v-else-if="activeTab === 'craft'" key="craft" class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
            <h3 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-6 md:mb-8 flex items-center gap-2">
              <span class="inline-block w-1 h-6 rounded-full bg-app-red"></span>
              {{ item.name }} · 制作工艺 ({{ item.craftSteps.length }}步)
            </h3>
            <Stepper :steps="item.craftSteps" />
          </div>

          <div v-else key="inheritor" class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
            <h3 class="font-serif text-xl md:text-2xl font-bold text-app-text mb-6 md:mb-8 flex items-center gap-2">
              <span class="inline-block w-1 h-6 rounded-full bg-app-gold"></span>
              代表性传承人
            </h3>
            <div class="flex flex-col md:flex-row gap-6 md:gap-8">
              <div class="flex-shrink-0 w-36 h-36 md:w-48 md:h-48 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-card border-4 border-app-hover">
                <img :src="item.inheritor.avatar" :alt="item.inheritor.name" class="w-full h-full object-cover" />
              </div>
              <div class="flex-1 space-y-4 md:space-y-5">
                <div>
                  <div class="flex flex-wrap items-center gap-3 mb-2 md:mb-3">
                    <h4 class="font-serif text-2xl md:text-3xl font-bold text-app-text">{{ item.inheritor.name }}</h4>
                    <span class="px-3 py-1 rounded-full bg-app-gold/15 text-app-gold text-sm font-bold border border-app-gold/30">
                      从业 {{ item.inheritor.yearsOfExperience }} 年
                    </span>
                  </div>
                  <p class="text-app-text-secondary text-sm md:text-base leading-7">
                    {{ item.inheritor.intro }}
                  </p>
                </div>
                <div class="p-4 md:p-5 rounded-xl bg-app-hover/60 border-l-4 border-app-red">
                  <h5 class="font-serif font-bold text-base md:text-lg text-app-text mb-2 md:mb-3">
                    从业故事
                  </h5>
                  <p class="text-app-text-secondary text-sm md:text-base leading-7 md:leading-8">
                    {{ item.inheritor.story }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>

      <aside class="lg:w-80 flex-shrink-0 space-y-5 md:space-y-6 h-fit lg:sticky lg:top-24">
        <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-6 border border-app-border shadow-card">
          <h4 class="font-serif font-bold text-lg md:text-xl text-app-text mb-4 md:mb-5">学习互动</h4>
          <button
            @click="goQuiz"
            class="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-app-red to-app-red-light text-white font-bold text-base hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300">
            <Brain class="w-5 h-5" />
            开始知识测试 (5题)
          </button>
          <div v-if="userStore.getScore(item.id) > 0" class="mt-4 p-4 rounded-xl bg-app-gold/10 border border-app-gold/20">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm text-app-text-secondary">历史最高分</span>
              <span class="font-serif font-bold text-2xl text-app-gold">{{ userStore.getScore(item.id) }}</span>
            </div>
            <div class="h-2 rounded-full bg-app-border overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                style="background: linear-gradient(90deg, #B8942C, #D4AF4C);"
                :style="{ width: `${userStore.getScore(item.id)}%` }"></div>
            </div>
          </div>
        </div>

        <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-6 border border-app-border shadow-card">
          <h4 class="font-serif font-bold text-lg md:text-xl text-app-text mb-4 md:mb-5">项目信息</h4>
          <dl class="space-y-3 text-sm md:text-base">
            <div class="flex items-center justify-between">
              <dt class="text-app-muted">所属级别</dt>
              <dd class="font-medium text-app-text">{{ item.level }}</dd>
            </div>
            <div class="flex items-center justify-between">
              <dt class="text-app-muted">所属类别</dt>
              <dd class="font-medium text-app-text">{{ item.category }}</dd>
            </div>
            <div class="flex items-center justify-between">
              <dt class="text-app-muted">工艺步骤</dt>
              <dd class="font-medium text-app-text">{{ item.craftSteps.length }} 步</dd>
            </div>
            <div class="flex items-center justify-between">
              <dt class="text-app-muted">知识题数</dt>
              <dd class="font-medium text-app-text">{{ item.quiz.length }} 题</dd>
            </div>
            <div class="flex items-center justify-between">
              <dt class="text-app-muted">学习时长</dt>
              <dd class="font-medium text-app-text">约 3 分钟</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  </div>

  <div v-else class="container-app py-20 text-center">
    <p class="text-app-muted mb-5">项目不存在</p>
    <button @click="router.push('/')" class="px-5 py-2 rounded-xl bg-app-red text-white">返回首页</button>
  </div>
</template>
