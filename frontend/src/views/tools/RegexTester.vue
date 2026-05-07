<template>
  <div class="tool-page">
    <h1>正则测试器</h1>
    <p class="tool-desc">在线正则表达式匹配测试，支持标志位（g/i/m），高亮显示匹配结果。</p>

    <el-form label-position="top">
      <el-form-item label="正则表达式">
        <el-input v-model="pattern" placeholder="例如：\d{4}-\d{2}-\d{2}">
          <template #prepend>/</template>
          <template #append>/{{ flags }}</template>
        </el-input>
      </el-form-item>
      <div style="margin-bottom: 16px; display: flex; gap: 8px;">
        <el-checkbox v-model="flagGlobal" @change="doMatch">全局 (g)</el-checkbox>
        <el-checkbox v-model="flagCase" @change="doMatch">忽略大小写 (i)</el-checkbox>
        <el-checkbox v-model="flagMultiline" @change="doMatch">多行 (m)</el-checkbox>
      </div>
      <el-form-item label="测试文本">
        <el-input v-model="text" type="textarea" :rows="8" placeholder="输入要匹配的文本" @input="doMatch" />
      </el-form-item>
    </el-form>

    <div v-if="matches.length > 0" class="match-results">
      <h3>匹配结果（{{ matches.length }} 个）</h3>
      <el-tag v-for="(m, i) in matches" :key="i" style="margin: 4px">{{ m }}</el-tag>
    </div>
    <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>

    <div class="highlight-area" v-if="pattern && text">
      <h3>高亮预览</h3>
      <div v-html="highlightedText"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { recordUsage } from '../../api/tool'

const pattern = ref('')
const text = ref('')
const flagGlobal = ref(true)
const flagCase = ref(false)
const flagMultiline = ref(false)
const matches = ref([])
const errorMsg = ref('')

const flags = computed(() => {
  let f = ''
  if (flagGlobal.value) f += 'g'
  if (flagCase.value) f += 'i'
  if (flagMultiline.value) f += 'm'
  return f
})

const highlightedText = computed(() => {
  if (!pattern.value || !text.value || !flagGlobal.value) return text.value
  try {
    const re = new RegExp('(' + pattern.value + ')', flags.value)
    return text.value.replace(re, '<mark style="background:#ffd54f;padding:0 2px">$1</mark>')
  } catch { return text.value }
})

function doMatch() {
  matches.value = []
  errorMsg.value = ''
  if (!pattern.value) return
  try {
    const re = new RegExp(pattern.value, flags.value)
    if (flagGlobal.value) {
      const found = text.value.match(re)
      if (found) matches.value = found
    } else {
      const found = text.value.match(re)
      if (found) matches.value = [found[0]]
    }
  } catch (e) {
    errorMsg.value = '正则表达式错误：' + e.message
  }
}

onMounted(() => recordUsage('regex-tester'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.match-results { margin: 16px 0; }
.match-results h3 { font-size: 16px; margin-bottom: 8px; }
.error-msg { color: #f56c6c; margin: 8px 0; }
.highlight-area {
  margin-top: 16px;
  background: #fafafa;
  border: 1px solid #e4e7ed;
  padding: 12px;
  border-radius: 4px;
  min-height: 60px;
  white-space: pre-wrap;
  line-height: 1.8;
}
.highlight-area h3 { font-size: 16px; margin-bottom: 8px; color: #303133; }
</style>
