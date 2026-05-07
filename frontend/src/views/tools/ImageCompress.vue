<template>
  <div class="tool-page">
    <h1>图片压缩工具</h1>
    <p class="tool-desc">浏览器本地压缩图片，可调整质量，预览压缩效果并下载。</p>

    <el-upload
      :auto-upload="false"
      :on-change="handleFile"
      :limit="1"
      accept="image/*"
      drag
    >
      <el-icon :size="40"><UploadFilled /></el-icon>
      <div class="upload-text">拖拽图片到此处或点击上传</div>
    </el-upload>

    <div v-if="originalUrl" style="margin-top: 20px;">
      <div style="margin-bottom: 16px;">
        <span>压缩质量：</span>
        <el-slider v-model="quality" :min="10" :max="100" style="width: 300px; margin: 0 12px;" @input="compress" />
        <span>{{ quality }}%</span>
      </div>
      <el-row :gutter="16">
        <el-col :span="12">
          <div class="compare-label">原图</div>
          <el-image :src="originalUrl" fit="contain" style="width: 100%; max-height: 240px; border-radius: 4px; background: #f5f5f5;" />
          <div class="size-info">{{ originalSize }}</div>
        </el-col>
        <el-col :span="12">
          <div class="compare-label">压缩后</div>
          <el-image :src="compressedUrl" fit="contain" v-if="compressedUrl" style="width: 100%; max-height: 240px; border-radius: 4px; background: #f5f5f5;" />
          <div class="size-info" v-if="compressedSize">
            {{ compressedSize }}
            <el-tag size="small" :type="ratio > 0 ? 'success' : 'info'" style="margin-left: 8px;">
              减小 {{ ratio }}%
            </el-tag>
          </div>
        </el-col>
      </el-row>
      <el-button type="primary" style="margin-top: 16px" @click="download" :disabled="!compressedBlob">下载压缩图片</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { UploadFilled } from '@element-plus/icons-vue'
import { recordUsage } from '../../api/tool'

const quality = ref(80)
const originalUrl = ref('')
const originalSize = ref('')
const compressedUrl = ref('')
const compressedSize = ref('')
const compressedBlob = ref(null)
const ratio = ref(0)
let img = null

function handleFile(file) {
  const f = file.raw
  if (!f) return
  originalSize.value = formatSize(f.size)
  const reader = new FileReader()
  reader.onload = (e) => {
    originalUrl.value = e.target.result
    img = new Image()
    img.onload = compress
    img.src = e.target.result
  }
  reader.readAsDataURL(f)
}

function compress() {
  if (!img) return
  const canvas = document.createElement('canvas')
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0)
  canvas.toBlob((blob) => {
    compressedBlob.value = blob
    compressedSize.value = formatSize(blob.size)
    const origBytes = parseInt(originalSize.value)
    const compBytes = blob.size
    ratio.value = origBytes > 0 ? Math.round((1 - compBytes / origBytes) * 100) : 0
    if (compressedUrl.value) URL.revokeObjectURL(compressedUrl.value)
    compressedUrl.value = URL.createObjectURL(blob)
  }, 'image/jpeg', quality.value / 100)
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1024 / 1024).toFixed(2) + ' MB'
}

function download() {
  if (!compressedBlob.value) return
  const a = document.createElement('a')
  a.href = URL.createObjectURL(compressedBlob.value)
  a.download = 'compressed.jpg'
  a.click()
}
onMounted(() => recordUsage('image-compress'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.upload-text { color: #909399; font-size: 14px; margin-top: 8px; }
.compare-label { font-weight: 500; margin-bottom: 8px; }
.size-info { color: #909399; font-size: 13px; margin-top: 8px; }
</style>
