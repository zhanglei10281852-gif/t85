<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Check, X, Home, RotateCcw, Trophy, Target } from 'lucide-vue-next'
import { useHeritageStore } from '@/stores/heritage'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const heritageStore = useHeritageStore()
const heritage = computed(() => heritageStore.getById(route.params.id as string))
const userStore = useUserStore()

const currentIdx = ref(0)
const selectedOption = ref<number | null>(null)
const submitted = ref(false)
const finished = ref(false)
const answers = ref<{ correct: boolean; selected: number }[]>([])
const scoreSaved = ref(false)

const currentQuestion = computed(() => heritage.value?.quiz[currentIdx.value])
const totalQuestions = computed(() => heritage.value?.quiz.length || 0)
const progress = computed(() => ((currentIdx.value) / totalQuestions.value) * 100)
const isCorrect = computed(() => submitted.value && selectedOption.value === currentQuestion.value?.correctIndex)

const correctCount = computed(() => answers.value.filter(a => a.correct).length)
const totalScore = computed(() => correctCount.value * 20)
const accuracy = computed(() => totalQuestions.value > 0 ? Math.round((correctCount.value / totalQuestions.value) * 100) : 0)

const submit = () => {
  if (selectedOption.value === null) return
  submitted.value = true
  const correct = selectedOption.value === currentQuestion.value!.correctIndex
  answers.value.push({ correct, selected: selectedOption.value! })
}

const next = () => {
  if (currentIdx.value < totalQuestions.value - 1) {
    currentIdx.value++
    selectedOption.value = null
    submitted.value = false
  } else {
    finished.value = true
    if (!scoreSaved.value && heritage.value) {
      userStore.saveScore(heritage.value.id, totalScore.value)
      scoreSaved.value = true
    }
  }
}

const restart = () => {
  currentIdx.value = 0
  selectedOption.value = null
  submitted.value = false
  finished.value = false
  answers.value = []
  scoreSaved.value = false
}

watch(() => route.params.id, () => restart())

const levelBg = computed(() => {
  if (!heritage.value) return ''
  return heritage.value.level === '国家级' ? 'var(--color-tag-level-national)' : 'var(--color-tag-level-province)'
})

const optionLabel = (i: number) => ['A', 'B', 'C', 'D'][i] || ''
</script>

<template>
  <div class="container-app max-w-3xl mx-auto">
    <div v-if="heritage">
      <div class="mb-5 md:mb-6 flex items-center justify-between">
        <button
          @click="router.push(`/detail/${heritage.id}`)"
          class="flex items-center gap-2 text-app-text-secondary hover:text-app-red transition-colors">
          <ArrowLeft class="w-4 h-4 md:w-5 md:h-5" />
          <span class="text-sm md:text-base font-medium">返回详情</span>
        </button>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs md:text-sm font-bold text-white shadow-md" :style="{ background: levelBg }">
            {{ heritage.level }}
          </span>
        </div>
      </div>

      <div class="mb-5 md:mb-8 text-center">
        <h1 class="font-serif text-2xl md:text-3xl font-bold text-app-text mb-2 md:mb-3">{{ heritage.name }} · 知识测试</h1>
        <p class="text-app-muted text-sm md:text-base">共 {{ totalQuestions }} 题，满分 100 分</p>
      </div>

      <div v-if="!finished" class="bg-app-card rounded-2xl md:rounded-3xl p-5 md:p-10 border border-app-border shadow-card">
        <div class="mb-6 md:mb-8">
          <div class="flex items-center justify-between mb-2 md:mb-3">
            <span class="text-app-text-secondary text-sm md:text-base font-medium">第 {{ currentIdx + 1 }} / {{ totalQuestions }} 题</span>
            <span class="text-app-muted text-xs md:text-sm">进度 {{ Math.round(progress) }}%</span>
          </div>
          <div class="h-2 rounded-full bg-app-border overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              style="background: linear-gradient(90deg, #C41E3A, #E03A52);"
              :style="{ width: `${progress}%` }"></div>
          </div>
        </div>

        <Transition name="page-slide" mode="out-in">
          <div v-if="currentQuestion" :key="currentQuestion.id">
            <h2 class="font-serif text-lg md:text-2xl font-bold text-app-text mb-5 md:mb-8 leading-relaxed">
              <span class="inline-block w-8 h-8 rounded-full bg-app-red/10 text-app-red text-sm md:text-base font-bold mr-2 md:mr-3 text-center align-middle leading-8">Q</span>
              {{ currentQuestion.question }}
            </h2>

            <div class="space-y-3 md:space-y-4 mb-6 md:mb-8">
              <button
                v-for="(option, idx) in currentQuestion.options"
                :key="idx"
                @click="!submitted && (selectedOption = idx)"
                :disabled="submitted"
                class="w-full text-left p-4 md:p-5 rounded-xl md:rounded-2xl border-2 transition-all duration-200 flex items-start gap-3 md:gap-4"
                :class="[
                  submitted && idx === currentQuestion.correctIndex && 'border-app-success bg-app-success/10 text-app-success',
                  submitted && idx === selectedOption && !isCorrect && idx !== currentQuestion.correctIndex && 'border-app-error bg-app-error/10 text-app-text',
                  submitted && idx === selectedOption && !isCorrect && idx !== currentQuestion.correctIndex && 'bg-app-error/8 text-app-error',
                  !submitted && selectedOption === idx && 'border-app-red bg-app-red/10',
                  !submitted && selectedOption !== idx && 'border-app-border bg-app-card hover:border-app-red/50 hover:bg-app-hover/60'
                ]">
                <span
                  class="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-sm md:text-base font-bold transition-colors"
                  :class="[
                    submitted && idx === currentQuestion.correctIndex && 'bg-white/20 text-white',
                    submitted && idx === selectedOption && !isCorrect && idx !== currentQuestion.correctIndex && 'bg-app-error/10 text-app-error',
                    !submitted && selectedOption === idx && 'bg-app-red text-white',
                    !submitted && selectedOption !== idx && 'bg-app-hover text-app-text-secondary border border-app-border-strong'
                  ]">
                  <Check v-if="submitted && idx === currentQuestion.correctIndex" class="w-4 h-4" />
                  <X v-else-if="submitted && idx === selectedOption && !isCorrect && idx !== currentQuestion.correctIndex" class="w-4 h-4" />
                  <span v-else>{{ optionLabel(idx) }}</span>
                </span>
                <span class="flex-1 text-sm md:text-lg pt-0.5 md:pt-1 leading-relaxed">{{ option }}</span>
              </button>
            </div>

            <Transition name="fade-in">
              <div
                v-if="submitted"
                class="mb-6 md:mb-8 p-4 md:p-6 rounded-xl md:rounded-2xl border-l-4 bg-app-hover/70"
                :class="isCorrect ? 'border-app-success' : 'border-app-error'">
                <div class="flex items-start gap-3 md:gap-4">
                  <div
                    class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center"
                    :class="isCorrect ? 'bg-app-success/15 text-app-success' : 'bg-app-error/15 text-app-error'">
                    <Check v-if="isCorrect" class="w-5 h-5 md:w-6 md:h-6" />
                    <X v-else class="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div class="flex-1">
                    <h4 class="font-bold text-sm md:text-lg mb-1" :class="isCorrect ? 'text-app-success' : 'text-app-error'">
                      {{ isCorrect ? '回答正确！' : '回答错误' }}
                    </h4>
                    <p class="text-app-text-secondary text-sm md:text-base leading-7 md:leading-8">
                      <span class="font-bold text-app-text">解析：</span>
                      {{ currentQuestion.explanation }}
                    </p>
                  </div>
                </div>
              </div>
            </Transition>

            <div class="flex justify-end gap-3 md:gap-4">
              <button
                v-if="!submitted"
                @click="submit"
                :disabled="selectedOption === null"
                class="px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-sm md:text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="selectedOption !== null
                  ? 'bg-gradient-to-r from-app-red to-app-red-light text-white hover:shadow-card-hover hover:-translate-y-0.5 shadow-md'
                  : 'bg-app-border text-app-muted'">
                提交答案
              </button>
              <button
                v-else
                @click="next"
                class="px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-sm md:text-base transition-all duration-200 bg-gradient-to-r from-app-red to-app-red-light text-white hover:shadow-card-hover hover:-translate-y-0.5 shadow-md">
                {{ currentIdx < totalQuestions - 1 ? '下一题' : '查看结果' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>

      <Transition name="page-fade" mode="out-in">
        <div v-if="finished" key="finished" class="bg-app-card rounded-2xl md:rounded-3xl p-6 md:p-12 border border-app-border shadow-card text-center">
          <div class="w-24 h-24 md:w-32 md:h-32 mx-auto mb-5 md:mb-7 rounded-full flex items-center justify-center"
            style="background: linear-gradient(135deg, #B8942C, #D4AF4C);">
            <Trophy class="w-12 h-12 md:w-16 md:h-16 text-white" />
          </div>
          <h2 class="font-serif text-2xl md:text-4xl font-bold text-app-text mb-2 md:mb-3">测试完成！</h2>
          <p class="text-app-text-secondary text-base md:text-xl mb-6 md:mb-10">{{ heritage.name }} 知识掌握度</p>

          <div class="text-6xl md:text-8xl font-serif font-bold mb-2 md:mb-3"
            style="background: linear-gradient(135deg, #C41E3A, #D4AF4C); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            {{ totalScore }}
            <span class="text-2xl md:text-4xl align-top">分</span>
          </div>
          <p class="text-app-muted text-sm md:text-base mb-8 md:mb-10">
            答对 <span class="text-app-success font-bold">{{ correctCount }}</span>
            /
            <span class="font-bold">{{ totalQuestions }}</span> 题 ·
            正确率 <span class="text-app-red font-bold">{{ accuracy }}%</span>
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-10">
            <div v-for="(ans, idx) in answers" :key="idx"
              class="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl border"
              :class="ans.correct ? 'border-app-success/30 bg-app-success/5' : 'border-app-error/30 bg-app-error/5'">
              <div
                class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center"
                :class="ans.correct ? 'bg-app-success/15 text-app-success' : 'bg-app-error/15 text-app-error'">
                <Check v-if="ans.correct" class="w-4 h-4 md:w-5 md:h-5" />
                <span v-else class="text-xs md:text-sm font-bold">{{ idx + 1 }}</span>
              </div>
              <div class="text-left flex-1 min-w-0">
                <p class="text-xs md:text-sm text-app-text-secondary truncate">第{{ idx + 1 }}题</p>
                <p class="text-xs md:text-sm" :class="ans.correct ? 'text-app-success' : 'text-app-error'">
                  {{ ans.correct ? '正确' : `错选: ${optionLabel(ans.selected)}` }}
                </p>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <button
              @click="restart"
              class="flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-sm md:text-base bg-app-card border-2 border-app-border text-app-text-secondary hover:border-app-red hover:text-app-red transition-colors">
              <RotateCcw class="w-4 h-4 md:w-5 md:h-5" />
              再测一次
            </button>
            <button
              @click="router.push('/profile')"
              class="flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-sm md:text-base bg-app-card border-2 border-app-border text-app-text-secondary hover:border-app-gold hover:text-app-gold transition-colors">
              <Target class="w-4 h-4 md:w-5 md:h-5" />
              查看学习报告
            </button>
            <button
              @click="router.push('/')"
              class="flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-sm md:text-base bg-gradient-to-r from-app-red to-app-red-light text-white hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 shadow-md">
              <Home class="w-4 h-4 md:w-5 md:h-5" />
              回到首页
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>
