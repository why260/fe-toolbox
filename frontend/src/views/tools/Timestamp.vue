<template>
  <div class="tool-page">
    <h1>时间戳转换</h1>
    <p class="tool-desc">Unix 时间戳与日期时间互转，支持秒和毫秒级别。</p>

    <el-tabs v-model="mode">
      <el-tab-pane label="时间戳 → 日期" name="toDate">
        <el-input v-model="tsInput" placeholder="输入时间戳，如 1700000000 或 1700000000000" style="margin-bottom: 12px" />
        <el-button type="primary" @click="doTsToDate">转换</el-button>
        <el-descriptions v-if="tsResult" :column="1" border style="margin-top: 16px">
          <el-descriptions-item label="ISO 格式">{{ tsResult.iso }}</el-descriptions-item>
          <el-descriptions-item label="本地时间">{{ tsResult.local }}</el-descriptions-item>
          <el-descriptions-item label="UTC 时间">{{ tsResult.utc }}</el-descriptions-item>
        </el-descriptions>
      </el-tab-pane>
      <el-tab-pane label="日期 → 时间戳" name="toTs">
        <el-date-picker
          v-model="dateInput"
          type="datetime"
          placeholder="选择日期时间"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DDTHH:mm:ss"
          style="margin-bottom: 12px; width: 100%"
        />
        <el-button type="primary" @click="doDateToTs" :disabled="!dateInput">转换</el-button>
        <el-descriptions v-if="dtResult" :column="1" border style="margin-top: 16px">
          <el-descriptions-item label="秒级时间戳">{{ dtResult.seconds }}</el-descriptions-item>
          <el-descriptions-item label="毫秒级时间戳">{{ dtResult.milliseconds }}</el-descriptions-item>
        </el-descriptions>
      </el-tab-pane>
    </el-tabs>

    <div style="margin-top: 16px; color: #909399; font-size: 13px;">
      当前时间戳：{{ nowTs }}（{{ nowDate }}）
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { timestampToDate, dateToTimestamp } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const mode = ref('toDate')
const tsInput = ref('')
const tsResult = ref(null)
const dateInput = ref('')
const dtResult = ref(null)

const nowTs = Math.floor(Date.now() / 1000)
const nowDate = new Date().toLocaleString('zh-CN')

function doTsToDate() {
  try { tsResult.value = timestampToDate(tsInput.value) } catch (e) { tsResult.value = null }
}
function doDateToTs() {
  try { dtResult.value = dateToTimestamp(dateInput.value) } catch (e) { dtResult.value = null }
}
onMounted(() => recordUsage('timestamp'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
</style>
