<template>
  <div class="tool-page">
    <h1>代码格式化</h1>
    <p class="tool-desc">JavaScript / HTML / CSS 代码美化与压缩。</p>

    <div style="margin-bottom: 16px; display: flex; gap: 8px; align-items: center;">
      <el-radio-group v-model="lang">
        <el-radio-button value="javascript">JavaScript</el-radio-button>
        <el-radio-button value="html">HTML</el-radio-button>
        <el-radio-button value="css">CSS</el-radio-button>
      </el-radio-group>
    </div>

    <el-row :gutter="16">
      <el-col :span="12">
        <div style="margin-bottom: 8px; display: flex; justify-content: space-between;">
          <span>输入</span>
          <el-button size="small" @click="clearInput">清空</el-button>
        </div>
        <el-input v-model="input" type="textarea" :rows="18" placeholder="粘贴代码..." />
      </el-col>
      <el-col :span="12">
        <div style="margin-bottom: 8px; display: flex; gap: 8px;">
          <el-button type="primary" @click="doFormat">美化</el-button>
          <el-button @click="doMinify">压缩</el-button>
          <el-button @click="copyOutput" :disabled="!output">复制</el-button>
        </div>
        <pre class="output-box" :class="{ error: hasError }">{{ output }}</pre>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { recordUsage } from '../../api/tool'

const lang = ref('javascript')
const input = ref('')
const output = ref('')
const hasError = ref(false)

function doFormat() {
  try {
    if (lang.value === 'javascript') output.value = formatJS(input.value)
    else if (lang.value === 'html') output.value = formatHTML(input.value)
    else output.value = formatCSS(input.value)
    hasError.value = false
  } catch (e) {
    output.value = '格式化错误：' + e.message
    hasError.value = true
  }
}

function doMinify() {
  try {
    if (lang.value === 'javascript') output.value = minifyJS(input.value)
    else if (lang.value === 'html') output.value = minifyHTML(input.value)
    else output.value = minifyCSS(input.value)
    hasError.value = false
  } catch (e) {
    output.value = '压缩错误：' + e.message
    hasError.value = true
  }
}

function formatJS(code) {
  const lines = []
  let indent = 0, i = 0
  const tokens = code.replace(/([{};])/g, ' $1 ').replace(/\s+/g, ' ').trim().split(/(?=[{};])|(?<=[{};])/).filter(Boolean)
  for (const t of tokens) {
    const trimmed = t.trim()
    if (!trimmed) continue
    if (trimmed === '}' || trimmed.startsWith('}')) indent = Math.max(0, indent - 1)
    lines.push('  '.repeat(indent) + trimmed)
    if (trimmed.endsWith('{')) indent++
    if (trimmed.endsWith(';') && !trimmed.includes('{')) continue
  }
  return lines.join('\n')
}

function formatHTML(code) {
  let result = ''
  let indent = 0
  const parts = code.replace(/>\s*</g, '>\n<').split('\n')
  for (let line of parts) {
    line = line.trim()
    if (!line) continue
    if (line.startsWith('</')) indent = Math.max(0, indent - 1)
    result += '  '.repeat(indent) + line + '\n'
    if (line.startsWith('<') && !line.startsWith('</') && !line.startsWith('<!') && !line.endsWith('/>') && !line.match(/<[a-z]+[^>]*>.*<\/[a-z]+>/)) indent++
  }
  return result
}

function formatCSS(code) {
  let result = ''
  let indent = 0
  const parts = code.replace(/\s*{\s*/g, ' {\n').replace(/;\s*/g, ';\n').replace(/}\s*/g, '}\n').replace(/\/\*.*?\*\//g, '').split('\n')
  for (let line of parts) {
    line = line.trim()
    if (!line) continue
    if (line === '}') indent = Math.max(0, indent - 1)
    result += '  '.repeat(indent) + line + '\n'
    if (line.endsWith('{')) indent++
  }
  return result
}

function minifyJS(code) { return code.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim() }
function minifyHTML(code) { return code.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim() }
function minifyCSS(code) { return code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim() }

function clearInput() { input.value = ''; output.value = '' }
function copyOutput() {
  navigator.clipboard.writeText(output.value)
  ElMessage.success('已复制到剪贴板')
}
onMounted(() => recordUsage('code-formatter'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.output-box {
  background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px;
  min-height: 432px; max-height: 432px; overflow: auto;
  white-space: pre-wrap; font-size: 13px; line-height: 1.6; margin: 0;
}
.output-box.error { color: #f48771; }
</style>
