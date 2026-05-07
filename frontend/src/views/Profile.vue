<template>
  <div class="profile-page">
    <h1>个人中心</h1>
    <el-card style="max-width: 500px; margin-top: 20px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="用户名">{{ userInfo?.username }}</el-descriptions-item>

        <el-descriptions-item label="注册时间">{{ userInfo?.createdAt || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <h2 style="margin-top: 40px">我的收藏</h2>
    <el-row :gutter="20" style="margin-top: 16px">
      <el-col :xs="24" :sm="12" :md="8" v-for="tool in favoritedTools" :key="tool.name">
        <ToolCard
          :title="tool.title"
          :description="tool.description"
          :icon="tool.icon"
          :route="tool.route"
          :color="tool.color"
        />
      </el-col>
    </el-row>
    <el-empty v-if="favoritedTools.length === 0" description="暂无收藏的工具" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { getFavorites } from '../api/favorite'
import ToolCard from '../components/ToolCard.vue'

const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)
const favoriteNames = ref([])

const allTools = [
  { name: 'json-formatter', title: 'JSON 格式化', description: 'JSON 校验、格式化、压缩', icon: 'Document', route: '/tools/json-formatter', color: '#e6a23c' },
  { name: 'base64', title: 'Base64 编解码', description: '字符串与 Base64 互转', icon: 'Key', route: '/tools/base64', color: '#67c23a' },
  { name: 'url-encoder', title: 'URL 编解码', description: 'URL 参数 encode/decode', icon: 'Link', route: '/tools/url-encoder', color: '#409eff' },
  { name: 'regex-tester', title: '正则测试器', description: '正则匹配测试', icon: 'Search', route: '/tools/regex-tester', color: '#409eff' },
  { name: 'timestamp', title: '时间戳转换', description: '时间戳与日期互转', icon: 'Clock', route: '/tools/timestamp', color: '#f56c6c' },
  { name: 'code-formatter', title: '代码格式化', description: 'JS/HTML/CSS 代码美化', icon: 'Edit', route: '/tools/code-formatter', color: '#909399' },
  { name: 'color-converter', title: '颜色转换', description: 'HEX/RGB/HSL 互转', icon: 'Picture', route: '/tools/color-converter', color: '#e040fb' },
]

const favoritedTools = computed(() =>
  allTools.filter(t => favoriteNames.value.includes(t.name))
)

onMounted(async () => {
  try {
    const res = await getFavorites()
    favoriteNames.value = res.data
  } catch {}
})
</script>

<style scoped>
.profile-page h1 { font-size: 24px; color: #303133; }
.profile-page h2 { font-size: 20px; color: #303133; }
.el-row { row-gap: 20px; }
</style>
