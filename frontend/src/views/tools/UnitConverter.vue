<template>
  <div class="tool-page">
    <h1>单位转换工具</h1>
    <p class="tool-desc">px / rem / em 单位互转，支持自定义根字体大小（默认 16px）。</p>

    <div style="margin-bottom: 20px; display: flex; align-items: center; gap: 12px;">
      <span>根字体大小：</span>
      <el-input-number v-model="baseSize" :min="10" :max="24" :step="1" />
      <span>px</span>
    </div>

    <el-form label-position="top">
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="PX">
            <el-input-number v-model="px" :min="0" :precision="2" style="width: 100%;" @change="fromPx" controls-position="right" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-button @click="fromPx" style="margin-top: 32px;" type="primary">PX → 转换</el-button>
        </el-col>
      </el-row>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="REM">
            <el-input :model-value="rem" readonly />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="EM">
            <el-input :model-value="em" readonly />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <el-divider />

    <el-form label-position="top">
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="REM">
            <el-input-number v-model="remInput" :min="0" :precision="4" style="width: 100%;" @change="fromRem" controls-position="right" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-button @click="fromRem" style="margin-top: 32px;" type="primary">REM → PX</el-button>
        </el-col>
      </el-row>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="PX">
            <el-input :model-value="remToPxResult" readonly />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { pxToRem, pxToEm, remToPx } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const baseSize = ref(16)
const px = ref(16)
const rem = ref('')
const em = ref('')
const remInput = ref(1)
const remToPxResult = ref('')

function fromPx() { rem.value = pxToRem(px.value, baseSize.value); em.value = pxToEm(px.value, baseSize.value) }
function fromRem() { remToPxResult.value = remToPx(remInput.value, baseSize.value) }
onMounted(() => { fromPx(); fromRem(); recordUsage('unit-converter') })
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
</style>
