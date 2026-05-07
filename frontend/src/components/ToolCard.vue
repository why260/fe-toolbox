<template>
  <el-card shadow="hover" class="tool-card" @click="$router.push(route)">
    <div class="tool-icon">
      <el-icon :size="28" :color="color"><component :is="icon" /></el-icon>
    </div>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </el-card>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  icon: String,
  route: String,
  color: { type: String, default: '#409eff' }
})
</script>

<style scoped>
.tool-card {
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s;
}
.tool-card:hover {
  transform: translateY(-4px);
}
.tool-icon {
  margin-bottom: 12px;
}
.tool-card h3 {
  font-size: 16px;
  margin-bottom: 8px;
  color: #303133;
}
.tool-card p {
  font-size: 13px;
  color: #909399;
  line-height: 1.5;
}
</style>
