<template>
  <div class="tool-page">
    <h1>URL 编解码</h1>
    <p class="tool-desc">URL 参数 encode/decode 转换，支持 encodeURIComponent 和 encodeURI 两种模式。</p>

    <el-tabs v-model="mode">
      <el-tab-pane label="编码" name="encode">
        <div style="margin-bottom: 12px;">
          <el-radio-group v-model="encodeMode">
            <el-radio value="component">encodeURIComponent（编码完整参数值，含 =&?# 等特殊字符）</el-radio>
            <el-radio value="uri">encodeURI（保留 URL 结构字符，适合编码完整 URL）</el-radio>
          </el-radio-group>
        </div>
        <el-input v-model="encodeInput" type="textarea" :rows="6" placeholder="输入要编码的字符串" />
        <el-button type="primary" @click="doEncode" style="margin-top: 12px">编码</el-button>
        <pre class="output-box" v-if="encodeOutput">{{ encodeOutput }}</pre>
      </el-tab-pane>
      <el-tab-pane label="解码" name="decode">
        <el-input v-model="decodeInput" type="textarea" :rows="6" placeholder="输入 URL 编码字符串" />
        <el-button type="primary" @click="doDecode" style="margin-top: 12px">解码</el-button>
        <pre class="output-box" v-if="decodeOutput">{{ decodeOutput }}</pre>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { encodeUrlComponent, encodeUrl, decodeUrl } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const mode = ref('encode')
const encodeMode = ref('component')
const encodeInput = ref('')
const encodeOutput = ref('')
const decodeInput = ref('')
const decodeOutput = ref('')

function doEncode() {
  encodeOutput.value = encodeMode.value === 'component'
    ? encodeUrlComponent(encodeInput.value)
    : encodeUrl(encodeInput.value)
}
function doDecode() {
  try { decodeOutput.value = decodeUrl(decodeInput.value) } catch (e) { decodeOutput.value = 'Error: ' + e.message }
}
onMounted(() => recordUsage('url-encoder'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.output-box {
  background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px;
  min-height: 80px; overflow: auto; white-space: pre-wrap; word-break: break-all;
  font-size: 13px; line-height: 1.6; margin-top: 8px;
}
</style>
