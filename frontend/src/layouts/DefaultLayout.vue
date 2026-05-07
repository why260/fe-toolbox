<template>
  <el-container class="layout">
    <AppHeader />
    <el-main class="main">
      <router-view />
    </el-main>
    <AppFooter />
  </el-container>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Microsoft YaHei', sans-serif; }
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.main { flex: 1; max-width: 1200px; width: 100%; margin: 0 auto; padding: 20px; }
</style>
