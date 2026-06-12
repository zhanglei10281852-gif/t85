<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, Check } from 'lucide-vue-next'
import type { CraftStep } from '@/types'

defineProps<{ steps: CraftStep[] }>()

const expanded = ref<number | null>(1)

const toggle = (n: number) => {
  expanded.value = expanded.value === n ? null : n
}
</script>

<template>
  <div class="relative pl-6">
    <div class="absolute top-2.5 bottom-2.5 left-[11px] w-px bg-gradient-to-b from-app-red via-app-border to-transparent"></div>

    <div v-for="step in steps" :key="step.stepNumber" class="relative mb-5 last:mb-0">
      <div class="flex items-start gap-4">
        <button
          @click="toggle(step.stepNumber)"
          class="relative z-10 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300"
          :class="expanded === step.stepNumber
            ? 'border-app-red bg-app-red text-white shadow-md scale-110'
            : 'border-app-border-strong bg-app-card text-app-muted hover:border-app-red hover:text-app-red'">
          <Check v-if="step.stepNumber < (expanded ?? 0)" class="w-3.5 h-3.5" />
          <span v-else class="text-[11px] font-bold">{{ step.stepNumber }}</span>
        </button>

        <div class="flex-1 min-w-0">
          <button
            @click="toggle(step.stepNumber)"
            class="w-full flex items-center justify-between gap-3 text-left group py-0.5">
            <h4 class="font-serif font-bold text-base md:text-lg text-app-text group-hover:text-app-red transition-colors">
              {{ step.title }}
            </h4>
            <ChevronDown
              class="w-5 h-5 text-app-muted flex-shrink-0 transition-transform duration-300"
              :class="expanded === step.stepNumber && 'rotate-180 text-app-red'" />
          </button>

          <Transition name="step-expand">
            <div v-show="expanded === step.stepNumber" class="overflow-hidden">
              <div class="mt-3 p-4 rounded-xl bg-app-hover/60 border border-app-border">
                <p class="text-sm md:text-base text-app-text-secondary leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.step-expand-enter-active,
.step-expand-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 300px;
  opacity: 1;
  margin-top: 0.75rem;
}
.step-expand-enter-from,
.step-expand-leave-to {
  max-height: 0;
  opacity: 0;
  margin-top: 0;
}
</style>
