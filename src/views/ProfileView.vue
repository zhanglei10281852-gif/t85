<script setup lang="ts">
import { computed } from 'vue'
import { Clock, Award, Eye, BookmarkCheck, ChevronRight, TrendingUp } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useHeritageStore } from '@/stores/heritage'
import RadarChart from '@/components/RadarChart.vue'

const router = useRouter()
const userStore = useUserStore()
const heritageStore = useHeritageStore()

const totalMinutes = computed(() => userStore.state.totalMinutes)
const hours = computed(() => Math.floor(totalMinutes.value / 60))
const minutes = computed(() => totalMinutes.value % 60)

const avgScore = computed(() => {
  const scores = Object.values(userStore.state.scores) as number[]
  if (scores.length === 0) return 0
  return Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length)
})

const levelStats = computed(() => {
  const nationalViewed = heritageStore.items.filter(
    (i) => i.level === '国家级' && userStore.isViewed(i.id)
  ).length
  const provinceViewed = heritageStore.items.filter(
    (i) => i.level === '省级' && userStore.isViewed(i.id)
  ).length
  const nationalTotal = heritageStore.items.filter((i) => i.level === '国家级').length
  const provinceTotal = heritageStore.items.filter((i) => i.level === '省级').length
  return { nationalViewed, provinceViewed, nationalTotal, provinceTotal }
})

const go = (path: string) => router.push(path)
</script>

<template>
  <div class="container-app max-w-5xl">
    <section class="mb-6 md:mb-10">
      <div class="relative overflow-hidden rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-card text-white"
        style="background: linear-gradient(135deg, #C41E3A 0%, #8B1A28 50%, #5D9B9B 100%);">
        <div class="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 -translate-y-1/2 translate-x-1/3 rounded-full bg-white/8 blur-3xl"></div>
        <div class="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 translate-y-1/2 -translate-x-1/3 rounded-full bg-app-gold/15 blur-3xl"></div>
        <div class="relative">
          <div class="flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
            <div class="flex-shrink-0 w-20 h-20 md:w-28 md:h-28 rounded-3xl bg-white/15 backdrop-blur-sm border-2 border-white/25 flex items-center justify-center shadow-inner">
              <span class="font-serif text-3xl md:text-5xl font-bold">学</span>
            </div>
            <div class="flex-1">
              <h1 class="font-serif text-2xl md:text-4xl font-bold mb-1 md:mb-2">我的学习中心</h1>
              <p class="text-white/80 text-sm md:text-base">传承非遗文化 · 点亮匠心之路</p>
            </div>
            <div class="flex-shrink-0 flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2.5 md:py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20">
              <TrendingUp class="w-5 h-5 md:w-6 md:h-6 text-app-gold" />
              <div class="text-right">
                <div class="text-[10px] md:text-xs text-white/70">学习等级</div>
                <div class="font-bold text-base md:text-xl">
                  <span v-if="userStore.viewedCount < 2">初学</span>
                  <span v-else-if="userStore.viewedCount < 5">进阶</span>
                  <span v-else-if="userStore.viewedCount < 8">熟练</span>
                  <span v-else>大师</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-6 md:mb-10">
      <div class="bg-app-card rounded-2xl md:rounded-3xl p-4 md:p-6 border border-app-border shadow-card">
        <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
          <div class="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-app-red/10 flex items-center justify-center">
            <Eye class="w-4 h-4 md:w-5 md:h-5 text-app-red" />
          </div>
          <span class="text-xs md:text-sm text-app-muted">已浏览</span>
        </div>
        <div class="flex items-baseline gap-1 md:gap-2">
          <span class="font-serif font-bold text-2xl md:text-3xl text-app-text">{{ userStore.viewedCount }}</span>
          <span class="text-xs md:text-sm text-app-muted">/ 8 项</span>
        </div>
      </div>

      <div class="bg-app-card rounded-2xl md:rounded-3xl p-4 md:p-6 border border-app-border shadow-card">
        <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
          <div class="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-app-gold/10 flex items-center justify-center">
            <Award class="w-4 h-4 md:w-5 md:h-5 text-app-gold" />
          </div>
          <span class="text-xs md:text-sm text-app-muted">已测试</span>
        </div>
        <div class="flex items-baseline gap-1 md:gap-2">
          <span class="font-serif font-bold text-2xl md:text-3xl text-app-text">{{ userStore.totalScoreCount }}</span>
          <span class="text-xs md:text-sm text-app-muted">项 · 均分{{ avgScore }}</span>
        </div>
      </div>

      <div class="bg-app-card rounded-2xl md:rounded-3xl p-4 md:p-6 border border-app-border shadow-card">
        <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
          <div class="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-app-green/10 flex items-center justify-center">
            <BookmarkCheck class="w-4 h-4 md:w-5 md:h-5 text-app-green" />
          </div>
          <span class="text-xs md:text-sm text-app-muted">收藏数</span>
        </div>
        <div class="flex items-baseline gap-1 md:gap-2">
          <span class="font-serif font-bold text-2xl md:text-3xl text-app-text">{{ userStore.favoriteCount }}</span>
          <span class="text-xs md:text-sm text-app-muted">项</span>
        </div>
      </div>

      <div class="bg-app-card rounded-2xl md:rounded-3xl p-4 md:p-6 border border-app-border shadow-card">
        <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
          <div class="w-9 h-9 md:w-11 md:h-11 rounded-xl" style="background: rgba(184, 148, 44, 0.1);">
            <Clock class="w-4 h-4 md:w-5 md:h-5 mx-auto mt-2 md:mt-2.5 text-app-gold" />
          </div>
          <span class="text-xs md:text-sm text-app-muted">学习时长</span>
        </div>
        <div class="flex items-baseline gap-1 md:gap-2">
          <span class="font-serif font-bold text-2xl md:text-3xl text-app-text">{{ hours }}</span>
          <span class="text-xs md:text-sm text-app-muted">时{{ minutes }}分</span>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 mb-6 md:mb-10">
      <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
        <h3 class="font-serif text-lg md:text-xl font-bold text-app-text mb-4 md:mb-6 flex items-center gap-2">
          <span class="inline-block w-1 h-5 md:h-6 rounded-full bg-app-red"></span>
          总体学习进度
        </h3>
        <div class="space-y-5 md:space-y-6">
          <div>
            <div class="flex items-center justify-between mb-2 md:mb-3">
              <span class="text-sm md:text-base text-app-text-secondary font-medium">全部项目</span>
              <span class="font-bold text-app-red text-sm md:text-base">{{ userStore.progressPercent }}%</span>
            </div>
            <div class="h-3 md:h-4 rounded-full bg-app-hover overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700 relative overflow-hidden"
                style="background: linear-gradient(90deg, #C41E3A, #E03A52);"
                :style="{ width: `${userStore.progressPercent}%` }">
                <div class="absolute inset-0 bg-white/15 animate-pulse"></div>
              </div>
            </div>
            <div class="mt-2 text-xs md:text-sm text-app-muted">{{ userStore.viewedCount }} / 8 项已学习</div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2 md:mb-3">
              <span class="text-sm md:text-base text-app-text-secondary font-medium">国家级非遗</span>
              <span class="font-bold text-app-red text-sm md:text-base">
                {{ levelStats.nationalTotal ? Math.round(levelStats.nationalViewed / levelStats.nationalTotal * 100) : 0 }}%
              </span>
            </div>
            <div class="h-2.5 md:h-3 rounded-full bg-app-hover overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700"
                style="background: linear-gradient(90deg, #C41E3A, #E03A52);"
                :style="{ width: `${levelStats.nationalTotal ? levelStats.nationalViewed / levelStats.nationalTotal * 100 : 0}%` }"></div>
            </div>
            <div class="mt-1.5 text-xs md:text-sm text-app-muted">{{ levelStats.nationalViewed }} / {{ levelStats.nationalTotal }} 项</div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2 md:mb-3">
              <span class="text-sm md:text-base text-app-text-secondary font-medium">省级非遗</span>
              <span class="font-bold text-app-gold text-sm md:text-base">
                {{ levelStats.provinceTotal ? Math.round(levelStats.provinceViewed / levelStats.provinceTotal * 100) : 0 }}%
              </span>
            </div>
            <div class="h-2.5 md:h-3 rounded-full bg-app-hover overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700"
                style="background: linear-gradient(90deg, #B8942C, #D4AF4C);"
                :style="{ width: `${levelStats.provinceTotal ? levelStats.provinceViewed / levelStats.provinceTotal * 100 : 0}%` }"></div>
            </div>
            <div class="mt-1.5 text-xs md:text-sm text-app-muted">{{ levelStats.provinceViewed }} / {{ levelStats.provinceTotal }} 项</div>
          </div>
        </div>
      </div>

      <div class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card">
        <h3 class="font-serif text-lg md:text-xl font-bold text-app-text mb-4 md:mb-6 flex items-center gap-2">
          <span class="inline-block w-1 h-5 md:h-6 rounded-full bg-app-gold"></span>
          各项目测试成绩雷达图
        </h3>
        <RadarChart />
      </div>
    </section>

    <section class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-8 border border-app-border shadow-card mb-6 md:mb-10">
      <div class="flex items-center justify-between mb-4 md:mb-6">
        <h3 class="font-serif text-lg md:text-xl font-bold text-app-text flex items-center gap-2">
          <span class="inline-block w-1 h-5 md:h-6 rounded-full bg-app-green"></span>
          项目学习详情
        </h3>
        <span class="text-xs md:text-sm text-app-muted">共 {{ heritageStore.items.length }} 项</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        <button
          v-for="item in heritageStore.items"
          :key="item.id"
          @click="go(`/detail/${item.id}`)"
          class="group flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl border border-app-border bg-app-bg-secondary/60 hover:border-app-red/40 hover:bg-app-hover transition-all text-left">
          <div class="relative flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 border-app-card shadow">
            <img :src="item.images[0]" :alt="item.name" class="w-full h-full object-cover" />
            <div v-if="userStore.isViewed(item.id)" class="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-app-green border border-white flex items-center justify-center">
              <span class="text-[8px] text-white font-bold">✓</span>
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-1.5 md:gap-2 mb-1">
              <h4 class="font-serif font-bold text-sm md:text-base text-app-text truncate group-hover:text-app-red transition-colors">
                {{ item.name }}
              </h4>
              <span class="flex-shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold text-white"
                :style="{ background: item.level === '国家级' ? '#C41E3A' : '#B8942C' }">{{ item.level }}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex-1 min-w-0">
                <div class="h-1.5 rounded-full bg-app-border overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    :style="{
                      width: `${userStore.getScore(item.id)}%`,
                      background: userStore.getScore(item.id) > 0
                        ? 'linear-gradient(90deg, #C41E3A, #E03A52)'
                        : 'transparent'
                    }"></div>
                </div>
              </div>
              <span class="flex-shrink-0 text-xs md:text-sm font-bold"
                :class="userStore.getScore(item.id) > 0 ? 'text-app-red' : 'text-app-muted'">
                {{ userStore.getScore(item.id) > 0 ? userStore.getScore(item.id) + '分' : '未测试' }}
              </span>
            </div>
          </div>
          <ChevronRight class="w-4 h-4 md:w-5 md:h-5 text-app-muted group-hover:text-app-red group-hover:translate-x-0.5 transition-all flex-shrink-0" />
        </button>
      </div>
    </section>
  </div>
</template>
