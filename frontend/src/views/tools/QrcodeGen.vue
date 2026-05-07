<template>
  <div class="tool-page">
    <h1>二维码生成器</h1>
    <p class="tool-desc">输入文本或 URL，实时生成二维码图片，支持下载。</p>

    <div style="display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; margin-bottom: 20px;">
      <el-input v-model="text" placeholder="输入文本或 URL..." style="flex: 1; min-width: 250px;" @input="generate" />
      <el-select v-model="size" style="width: 120px;">
        <el-option :value="150" label="150px" />
        <el-option :value="200" label="200px" />
        <el-option :value="300" label="300px" />
        <el-option :value="400" label="400px" />
      </el-select>
      <el-button type="primary" @click="download">下载 PNG</el-button>
    </div>

    <div class="qrcode-area" v-if="qrDataUrl">
      <img :src="qrDataUrl" alt="QR Code" />
    </div>
    <div class="qrcode-area placeholder" v-else>
      <span>输入文本后自动生成二维码</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import QRCode from 'qrcode'
import { recordUsage } from '../../api/tool'

const text = ref('')
const size = ref(200)
const qrDataUrl = ref('')

async function generate() {
  if (!text.value.trim()) { qrDataUrl.value = ''; return }
  try {
    const canvas = document.createElement('canvas')
    await QRCode.toCanvas(canvas, text.value, { width: size.value })
    qrDataUrl.value = canvas.toDataURL('image/png')
  } catch {
    qrDataUrl.value = ''
  }
}

function download() {
  if (!qrDataUrl.value) return
  const a = document.createElement('a')
  a.href = qrDataUrl.value
  a.download = 'qrcode.png'
  a.click()
}

watch(size, () => { if (text.value) generate() })
onMounted(() => recordUsage('qrcode'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.qrcode-area {
  display: flex; justify-content: center; align-items: center;
  min-height: 200px; background: #fafafa; border-radius: 8px; padding: 20px;
}
.qrcode-area.placeholder { color: #909399; font-size: 14px; }
.qrcode-area img { max-width: 100%; }
</style>
