<script setup lang="ts">
import { onMounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'

onMounted(() => {
  // Theme initialized via stores on first access
})
</script>

<template>
  <div class="min-h-screen bg-app-bg text-app-text transition-colors duration-300">
    <NavBar />
    <main class="pb-24 md:pb-12 pt-16 md:pt-20">
      <RouterView v-slot="{ Component, route: rt }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="rt.fullPath" />
        </Transition>
      </RouterView>
    </main>
    <TabBar />
  </div>
</template>

<style lang="scss" scoped>
// Theme store handles the data-theme attribute on html
</style>
