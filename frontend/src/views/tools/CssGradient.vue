<template>
  <div class="tool-page">
    <h1>CSS 渐变生成器</h1>
    <p class="tool-desc">可视化配置 CSS 线性/径向渐变，拖拽调节色标，实时生成 CSS 代码。</p>

    <el-row :gutter="20">
      <el-col :span="8">
        <el-form label-position="top" size="small">
          <el-form-item label="渐变类型">
            <el-radio-group v-model="type">
              <el-radio value="linear">线性渐变</el-radio>
              <el-radio value="radial">径向渐变</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="type === 'linear'" label="角度">
            <el-slider v-model="angle" :min="0" :max="360" show-input />
          </el-form-item>
          <el-form-item label="色标 1">
            <el-color-picker v-model="color1" /> {{ color1 }}
          </el-form-item>
          <el-form-item label="色标 2">
            <el-color-picker v-model="color2" /> {{ color2 }}
          </el-form-item>
          <el-form-item label="色标 3 (可选)">
            <el-color-picker v-model="color3" />
            <el-checkbox v-model="useColor3" style="margin-left: 8px;">启用</el-checkbox>
          </el-form-item>
        </el-form>
      </el-col>
      <el-col :span="16">
        <div class="preview-box" :style="{ background: cssCode }"></div>
        <div class="css-output">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span>CSS 代码</span>
            <el-button size="small" text @click="copy">复制</el-button>
          </div>
          <pre>{{ cssCode }}</pre>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { recordUsage } from '../../api/tool'

const type = ref('linear')
const angle = ref(90)
const color1 = ref('#409eff')
const color2 = ref('#67c23a')
const color3 = ref('#e6a23c')
const useColor3 = ref(false)

const cssCode = computed(() => {
  const colors = [color1.value, color2.value]
  if (useColor3.value) colors.push(color3.value)
  const colorStr = colors.join(', ')
  if (type.value === 'linear') {
    return `background: linear-gradient(${angle.value}deg, ${colorStr});`
  }
  return `background: radial-gradient(circle, ${colorStr});`
})

function copy() {
  navigator.clipboard.writeText(cssCode.value)
  ElMessage.success('已复制 CSS 代码')
}
onMounted(() => recordUsage('css-gradient'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.preview-box {
  height: 200px; border-radius: 8px; margin-bottom: 16px; border: 1px solid #e4e7ed;
}
.css-output {
  background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px;
}
.css-output span { color: #909399; font-size: 13px; }
.css-output pre { margin: 0; font-size: 14px; white-space: pre-wrap; }
</style>
