<template>
  <div class="tool-page">
    <div class="tool-header">
      <h1>JSON 格式化</h1>
      <el-button type="primary" :icon="Star" @click="toggleFavorite" v-if="userStore.isLoggedIn">
        {{ isFavorited ? '已收藏' : '收藏' }}
      </el-button>
    </div>
    <p class="tool-desc">在线 JSON 校验、格式化与压缩工具，支持语法高亮和错误定位。</p>

    <el-row :gutter="16">
      <el-col :span="12">
        <div style="margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
          <span>输入</span>
          <el-button size="small" @click="clearInput">清空</el-button>
        </div>
        <el-input
          v-model="input"
          type="textarea"
          :rows="18"
          placeholder='粘贴 JSON 字符串，例如：{"name":"hello"}'
        />
      </el-col>
      <el-col :span="12">
        <div style="margin-bottom: 8px; display: flex; gap: 8px; align-items: center;">
          <el-button type="primary" @click="doFormat">格式化</el-button>
          <el-button @click="doCompress">压缩</el-button>
          <el-button @click="doValidate">校验</el-button>
          <el-button @click="copyOutput" :disabled="!output">复制</el-button>
        </div>
        <pre class="output-box" :class="{ error: hasError }">{{ output }}</pre>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { Star } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { formatJson, compressJson, validateJson } from '../../utils/tools'
import { useUserStore } from '../../stores/user'
import { getFavorites, addFavorite, removeFavorite } from '../../api/favorite'
import { recordUsage } from '../../api/tool'

const userStore = useUserStore()
const input = ref('')
const output = ref('')
const hasError = ref(false)
const isFavorited = ref(false)

function doFormat() {
  try {
    output.value = formatJson(input.value)
    hasError.value = false
  } catch (e) {
    output.value = 'JSON 解析错误：' + e.message
    hasError.value = true
  }
}

function doCompress() {
  try {
    output.value = compressJson(input.value)
    hasError.value = false
  } catch (e) {
    output.value = 'JSON 解析错误：' + e.message
    hasError.value = true
  }
}

function doValidate() {
  const result = validateJson(input.value)
  if (result.valid) {
    output.value = 'JSON 校验通过'
    hasError.value = false
    ElMessage.success('JSON 格式正确')
  } else {
    output.value = 'JSON 校验失败：' + result.error
    hasError.value = true
  }
}

function clearInput() { input.value = ''; output.value = '' }
function copyOutput() {
  navigator.clipboard.writeText(output.value)
  ElMessage.success('已复制到剪贴板')
}

async function toggleFavorite() {
  if (isFavorited.value) {
    await removeFavorite('json-formatter')
    isFavorited.value = false
    ElMessage.success('已取消收藏')
  } else {
    await addFavorite('json-formatter')
    isFavorited.value = true
    ElMessage.success('已收藏')
  }
}

onMounted(async () => {
  recordUsage('json-formatter')
  if (userStore.isLoggedIn) {
    try {
      const res = await getFavorites()
      isFavorited.value = res.data.includes('json-formatter')
    } catch {}
  }
})
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-header { display: flex; align-items: center; gap: 16px; margin-bottom: 8px; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.output-box {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 4px;
  min-height: 432px;
  max-height: 432px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-all;
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
}
.output-box.error { color: #f48771; }
</style>
