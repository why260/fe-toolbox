<template>
  <div class="tool-page">
    <h1>MD5 / SHA 哈希生成</h1>
    <p class="tool-desc">在线生成 MD5、SHA-1、SHA-256、SHA-384、SHA-512 哈希值。</p>

    <el-input
      v-model="input"
      type="textarea"
      :rows="6"
      placeholder="输入文本内容..."
      @input="doHash"
    />
    <div style="margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap;">
      <el-button @click="doHash">生成哈希</el-button>
      <el-button @click="clearAll">清空</el-button>
    </div>

    <el-descriptions :column="1" border style="margin-top: 20px">
      <el-descriptions-item label="MD5">
        <span class="hash-text">{{ results.md5 || '-' }}</span>
        <el-button size="small" text v-if="results.md5" @click="copy(results.md5)">复制</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="SHA-1">
        <span class="hash-text">{{ results.sha1 || '-' }}</span>
        <el-button size="small" text v-if="results.sha1" @click="copy(results.sha1)">复制</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="SHA-256">
        <span class="hash-text">{{ results.sha256 || '-' }}</span>
        <el-button size="small" text v-if="results.sha256" @click="copy(results.sha256)">复制</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="SHA-384">
        <span class="hash-text">{{ results.sha384 || '-' }}</span>
        <el-button size="small" text v-if="results.sha384" @click="copy(results.sha384)">复制</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="SHA-512">
        <span class="hash-text">{{ results.sha512 || '-' }}</span>
        <el-button size="small" text v-if="results.sha512" @click="copy(results.sha512)">复制</el-button>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { md5, shaHash } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const input = ref('')
const results = reactive({ md5: '', sha1: '', sha256: '', sha384: '', sha512: '' })

async function doHash() {
  if (!input.value) { Object.keys(results).forEach(k => results[k] = ''); return }
  results.md5 = md5(input.value)
  results.sha1 = await shaHash(input.value, 'SHA-1')
  results.sha256 = await shaHash(input.value, 'SHA-256')
  results.sha384 = await shaHash(input.value, 'SHA-384')
  results.sha512 = await shaHash(input.value, 'SHA-512')
}

function copy(text) {
  navigator.clipboard.writeText(text)
  ElMessage.success('已复制')
}

function clearAll() { input.value = ''; Object.keys(results).forEach(k => results[k] = '') }
onMounted(() => recordUsage('md5-hash'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.hash-text { font-family: monospace; font-size: 12px; word-break: break-all; }
</style>
