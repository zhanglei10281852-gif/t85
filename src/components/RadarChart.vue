<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useHeritageStore } from '@/stores/heritage'
import { useUserStore } from '@/stores/user'
import { useThemeStore } from '@/stores/theme'

echarts.use([RadarChart, TitleComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{ size?: number }>()
const chartRef = ref<HTMLDivElement | null>(null)
let instance: echarts.ECharts | null = null

const heritageStore = useHeritageStore()
const userStore = useUserStore()
const themeStore = useThemeStore()

const buildOption = () => {
  const indicators = heritageStore.items.map((item) => ({
    name: item.name,
    max: 100
  }))
  const values = heritageStore.items.map((item) => userStore.getScore(item.id))
  const viewed = heritageStore.items.map((item) => userStore.isViewed(item.id) ? 50 : 0)

  const textColor = themeStore.mode === 'dark' ? '#C9B89A' : '#6B5344'
  const lineColor = themeStore.mode === 'dark' ? '#4A3228' : '#E8DCC9'
  const bgColor = themeStore.mode === 'dark' ? '#2D1B14' : '#FFFFFF'

  return {
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: bgColor,
      borderColor: lineColor,
      textStyle: { color: textColor, fontSize: 12 },
      trigger: 'item'
    },
    radar: {
      indicator: indicators,
      center: ['50%', '55%'],
      radius: '62%',
      startAngle: 90,
      splitNumber: 4,
      shape: 'polygon',
      axisName: {
        color: textColor,
        fontSize: 11,
        fontWeight: 600,
        fontFamily: '"Source Han Serif SC", serif'
      },
      splitArea: {
        areaStyle: {
          color: themeStore.mode === 'dark'
            ? ['rgba(74,50,40,0.2)', 'rgba(74,50,40,0.35)', 'rgba(74,50,40,0.2)', 'rgba(74,50,40,0.35)']
            : ['rgba(232,220,201,0.2)', 'rgba(232,220,201,0.4)', 'rgba(232,220,201,0.2)', 'rgba(232,220,201,0.4)']
        }
      },
      axisLine: {
        lineStyle: { color: lineColor, width: 1 }
      },
      splitLine: {
        lineStyle: { color: lineColor, width: 1 }
      }
    },
    series: [
      {
        name: '测试成绩',
        type: 'radar',
        data: [
          {
            value: values,
            name: '最高分',
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#C41E3A', width: 2.5 },
            itemStyle: { color: '#C41E3A', borderColor: '#fff', borderWidth: 2 },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(196, 30, 58, 0.55)' },
                { offset: 1, color: 'rgba(224, 58, 82, 0.25)' }
              ])
            }
          },
          {
            value: viewed,
            name: '已浏览',
            symbol: 'none',
            lineStyle: { color: '#5D9B9B', width: 1.5, type: 'dashed' },
            itemStyle: { color: '#5D9B9B' },
            areaStyle: {
              color: 'rgba(93, 155, 155, 0.12)'
            }
          }
        ]
      }
    ],
    legend: {
      bottom: 4,
      data: ['最高分', '已浏览'],
      textStyle: { color: textColor, fontSize: 11 },
      itemWidth: 14,
      itemHeight: 8
    }
  }
}

const init = () => {
  if (!chartRef.value) return
  if (instance) instance.dispose()
  instance = echarts.init(chartRef.value)
  instance.setOption(buildOption())
  instance.resize()
}

const handleResize = () => instance?.resize()

watch([() => userStore.state.scores, () => userStore.state.viewedIds, () => themeStore.mode], () => {
  instance?.setOption(buildOption())
}, { deep: true })

onMounted(() => {
  init()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  instance?.dispose()
  instance = null
})
</script>

<template>
  <div
    ref="chartRef"
    class="w-full"
    :style="{ height: (size ?? 380) + 'px' }"></div>
</template>
