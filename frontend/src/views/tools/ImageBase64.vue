<template>
  <div class="tool-page">
    <h1>图片转 Base64</h1>
    <p class="tool-desc">上传图片文件，生成 Base64 编码字符串，支持预览和复制。</p>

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

    <div v-if="previewUrl" style="margin-top: 20px;">
      <el-row :gutter="16">
        <el-col :span="8">
          <el-image :src="previewUrl" fit="contain" style="width: 100%; max-height: 200px; border-radius: 4px;" />
          <div style="text-align: center; margin-top: 8px; color: #909399; font-size: 13px;">
            {{ fileName }} ({{ fileSize }})
          </div>
        </el-col>
        <el-col :span="16">
          <div style="margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span class="label">Base64 编码结果</span>
            <el-button size="small" @click="copy">复制</el-button>
          </div>
          <el-input v-model="base64Str" type="textarea" :rows="10" readonly />
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { recordUsage } from '../../api/tool'

const base64Str = ref('')
const previewUrl = ref('')
const fileName = ref('')
const fileSize = ref('')

function handleFile(file) {
  const f = file.raw
  if (!f) return
  fileName.value = f.name
  fileSize.value = f.size > 1024 * 1024 ? (f.size / 1024 / 1024).toFixed(2) + ' MB' : (f.size / 1024).toFixed(2) + ' KB'
  const reader = new FileReader()
  reader.onload = (e) => {
    base64Str.value = e.target.result
    previewUrl.value = e.target.result
  }
  reader.readAsDataURL(f)
}

function copy() {
  navigator.clipboard.writeText(base64Str.value)
  ElMessage.success('已复制 Base64 字符串')
}
onMounted(() => recordUsage('image-base64'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.upload-text { color: #909399; font-size: 14px; margin-top: 8px; }
.label { font-weight: 500; }
</style>
