<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { bannerData } from '@/data/bannerData'

const router = useRouter()
const current = ref(0)
const isHovering = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const total = computed(() => bannerData.length)
const currentBanner = computed(() => bannerData[current.value])

const go = (idx: number) => {
  current.value = (idx + total.value) % total.value
}

const prev = () => go(current.value - 1)
const next = () => go(current.value + 1)

const startTimer = () => {
  stopTimer()
  timer = setInterval(() => {
    if (!isHovering.value) next()
  }, 5000)
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const handleClick = () => {
  if (currentBanner.value.heritageId) {
    router.push(`/detail/${currentBanner.value.heritageId}`)
  }
}

onMounted(() => startTimer())
onBeforeUnmount(() => stopTimer())
</script>

<template>
  <div
    class="relative w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[480px] rounded-2xl overflow-hidden shadow-card group"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false">
    <div class="absolute inset-0">
      <TransitionGroup name="banner" tag="div" class="relative w-full h-full">
        <div
          v-for="(banner, idx) in bannerData"
          v-show="idx === current"
          :key="banner.id"
          class="absolute inset-0 w-full h-full cursor-pointer"
          @click="handleClick">
          <img :src="banner.image" :alt="banner.title" class="w-full h-full object-cover" loading="eager" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"></div>
          <div class="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 md:p-12">
            <h2 class="font-serif text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 drop-shadow-lg" style="animation: floatIn 0.5s ease;">
              {{ banner.title }}
            </h2>
            <p class="text-white/85 text-sm sm:text-base md:text-xl max-w-2xl drop-shadow" style="animation: floatIn 0.6s ease 0.1s both;">
              {{ banner.subtitle }}
            </p>
            <div v-if="banner.heritageId" class="mt-3 md:mt-5" style="animation: floatIn 0.7s ease 0.2s both;">
              <span class="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full text-white text-sm border border-white/25 hover:bg-white/25 transition-colors">
                立即探索
                <ChevronRight class="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </TransitionGroup>
    </div>

    <button
      @click="prev"
      class="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm text-white transition-all opacity-0 group-hover:opacity-100">
      <ChevronLeft class="w-5 h-5 md:w-6 md:h-6" />
    </button>
    <button
      @click="next"
      class="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm text-white transition-all opacity-0 group-hover:opacity-100">
      <ChevronRight class="w-5 h-5 md:w-6 md:h-6" />
    </button>

    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
      <button
        v-for="(_, idx) in bannerData"
        :key="idx"
        @click="go(idx)"
        class="transition-all duration-300 rounded-full"
        :class="idx === current ? 'w-8 h-2.5 bg-white shadow-lg' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/80'"></button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.banner-enter-active,
.banner-leave-active {
  transition: opacity 0.8s ease;
}
.banner-enter-from,
.banner-leave-to {
  opacity: 0;
}
</style>
