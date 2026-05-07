<template>
  <div class="tool-page">
    <h1>文本处理工具</h1>
    <p class="tool-desc">大小写转换、去除空格、排序去重、行操作等多种文本处理功能。</p>

    <el-input v-model="input" type="textarea" :rows="8" placeholder="输入或粘贴文本..." />

    <div style="margin: 12px 0; display: flex; gap: 8px; flex-wrap: wrap;">
      <el-button @click="apply('upper')">转大写</el-button>
      <el-button @click="apply('lower')">转小写</el-button>
      <el-button @click="apply('capitalize')">首字母大写</el-button>
      <el-button @click="apply('trim')">去除首尾空格</el-button>
      <el-button @click="apply('removeExtra')">压缩多余空格</el-button>
      <el-button @click="apply('removeAll')">去除全部空格</el-button>
      <el-button @click="apply('sortAsc')">按行排序 ↑</el-button>
      <el-button @click="apply('sortDesc')">按行排序 ↓</el-button>
      <el-button @click="apply('dedup')">去重</el-button>
      <el-button @click="apply('reverse')">反转字符</el-button>
    </div>

    <div v-if="output" class="result-area" style="margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <span class="label">处理结果</span>
        <el-button size="small" @click="copyOutput">复制</el-button>
      </div>
      <pre class="output-box">{{ output }}</pre>
    </div>

    <el-descriptions v-if="stats" :column="4" border size="small">
      <el-descriptions-item label="字符数">{{ stats.chars }}</el-descriptions-item>
      <el-descriptions-item label="不含空格">{{ stats.charsNoSpaces }}</el-descriptions-item>
      <el-descriptions-item label="单词数">{{ stats.words }}</el-descriptions-item>
      <el-descriptions-item label="行数">{{ stats.lines }}</el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import * as T from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const input = ref('')
const output = ref('')
const stats = ref(null)

const actions = {
  upper: T.textUpperCase,
  lower: T.textLowerCase,
  capitalize: T.textCapitalize,
  trim: T.textTrim,
  removeExtra: T.textRemoveExtraSpaces,
  removeAll: T.textRemoveAllSpaces,
  sortAsc: (s) => T.textSortLines(s, false),
  sortDesc: (s) => T.textSortLines(s, true),
  dedup: T.textDedupLines,
  reverse: T.textReverse,
}

function apply(type) {
  if (!input.value) return
  output.value = actions[type](input.value)
}

watch(input, () => { stats.value = T.textCount(input.value) }, { immediate: true })

function copyOutput() {
  navigator.clipboard.writeText(output.value)
  ElMessage.success('已复制')
}
onMounted(() => recordUsage('text-processor'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.label { font-weight: 500; }
.output-box {
  background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px;
  min-height: 80px; max-height: 300px; overflow: auto;
  white-space: pre-wrap; font-size: 13px; line-height: 1.6;
}
</style>
