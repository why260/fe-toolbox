<template>
  <div class="tool-page">
    <h1>Base64 编解码</h1>
    <p class="tool-desc">字符串与 Base64 互转，支持 Unicode 字符。</p>

    <el-tabs v-model="mode">
      <el-tab-pane label="编码" name="encode">
        <el-input v-model="encodeInput" type="textarea" :rows="6" placeholder="输入要编码的文本" />
        <el-button type="primary" @click="doEncode" style="margin-top: 12px">编码</el-button>
        <div class="result-bar" v-if="encodeOutput">
          <span>结果：</span>
          <el-button size="small" @click="copy(encodeOutput)">复制</el-button>
        </div>
        <pre class="output-box" v-if="encodeOutput">{{ encodeOutput }}</pre>
      </el-tab-pane>
      <el-tab-pane label="解码" name="decode">
        <el-input v-model="decodeInput" type="textarea" :rows="6" placeholder="输入 Base64 字符串" />
        <el-button type="primary" @click="doDecode" style="margin-top: 12px">解码</el-button>
        <div class="result-bar" v-if="decodeOutput">
          <span>结果：</span>
          <el-button size="small" @click="copy(decodeOutput)">复制</el-button>
        </div>
        <pre class="output-box" v-if="decodeOutput">{{ decodeOutput }}</pre>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { encodeBase64, decodeBase64 } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const mode = ref('encode')
const encodeInput = ref('')
const encodeOutput = ref('')
const decodeInput = ref('')
const decodeOutput = ref('')

function doEncode() {
  try { encodeOutput.value = encodeBase64(encodeInput.value) } catch (e) { encodeOutput.value = 'Error: ' + e.message }
}
function doDecode() {
  try { decodeOutput.value = decodeBase64(decodeInput.value) } catch (e) { decodeOutput.value = 'Error: ' + e.message }
}
function copy(text) {
  navigator.clipboard.writeText(text)
  ElMessage.success('已复制到剪贴板')
}
onMounted(() => recordUsage('base64'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.result-bar { margin-top: 12px; display: flex; align-items: center; justify-content: space-between; }
.output-box {
  background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px;
  min-height: 80px; overflow: auto; white-space: pre-wrap; word-break: break-all;
  font-size: 13px; line-height: 1.6; margin-top: 8px;
}
</style>
