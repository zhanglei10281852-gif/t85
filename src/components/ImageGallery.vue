<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-vue-next'

const props = defineProps<{ images: string[]; alt?: string }>()

const lightboxOpen = ref(false)
const activeIndex = ref(0)

const open = (i: number) => {
  activeIndex.value = i
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const close = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const prev = () => {
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

const next = () => {
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}
</script>

<template>
  <div class="relative">
    <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-1 px-1 scroll-smooth" style="scrollbar-width: thin;">
      <div
        v-for="(img, idx) in images"
        :key="idx"
        class="relative flex-shrink-0 snap-start w-[75%] sm:w-[60%] md:w-[45%] lg:w-[33%] aspect-[4/3] rounded-2xl overflow-hidden shadow-card border border-app-border cursor-pointer group">
        <img :src="img" :alt="`${alt || '图片'} ${idx + 1}`" loading="lazy"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <div class="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm">
            <ZoomIn class="w-4 h-4" /> 查看大图
          </div>
        </div>
        <button @click="open(idx)" class="absolute inset-0" :aria-label="`查看图片 ${idx + 1}`"></button>
      </div>
    </div>

    <Transition name="fade-in">
      <div v-if="lightboxOpen" class="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" @click.self="close">
        <button @click="close" class="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
          <X class="w-6 h-6" />
        </button>
        <button @click="prev" class="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
          <ChevronLeft class="w-7 h-7" />
        </button>
        <div class="max-w-6xl w-full max-h-[85vh] flex items-center justify-center">
          <img :src="images[activeIndex]" :alt="alt || '大图'" class="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl" />
        </div>
        <button @click="next" class="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
          <ChevronRight class="w-7 h-7" />
        </button>
        <div class="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span class="text-white/80 text-sm">{{ activeIndex + 1 }} / {{ images.length }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>
