<template>
  <div class="tool-page">
    <h1>颜色转换</h1>
    <p class="tool-desc">HEX / RGB / HSL 颜色格式互转，实时预览颜色效果。</p>

    <el-row :gutter="24">
      <el-col :span="14">
        <el-form label-position="top">
          <el-form-item label="HEX">
            <el-input v-model="hex" placeholder="#409eff" @input="hexChanged">
              <template #prepend>
                <div class="color-swatch" :style="{ background: hexPreview }"></div>
              </template>
            </el-input>
          </el-form-item>
          <el-row :gutter="12">
            <el-col :span="8">
              <el-form-item label="R">
                <el-input-number v-model="rgb.r" :min="0" :max="255" @change="rgbChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="G">
                <el-input-number v-model="rgb.g" :min="0" :max="255" @change="rgbChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="B">
                <el-input-number v-model="rgb.b" :min="0" :max="255" @change="rgbChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="12">
            <el-col :span="8">
              <el-form-item label="H">
                <el-input-number v-model="hsl.h" :min="0" :max="360" @change="hslChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="S (%)">
                <el-input-number v-model="hsl.s" :min="0" :max="100" @change="hslChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="L (%)">
                <el-input-number v-model="hsl.l" :min="0" :max="100" @change="hslChanged" controls-position="right" style="width:100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-col>
      <el-col :span="10">
        <div class="color-preview" :style="{ background: hexPreview }">
          <span class="color-label">{{ hexPreview }}</span>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { hexToRgb, rgbToHex, rgbToHsl, hslToRgb } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const hex = ref('#409eff')
const rgb = ref({ r: 64, g: 158, b: 255 })
const hsl = ref({ h: 211, s: 100, l: 63 })

const hexPreview = computed(() => {
  const h = hex.value
  if (/^#[0-9a-fA-F]{6}$/.test(h)) return h
  if (/^#[0-9a-fA-F]{3}$/.test(h)) return h
  return '#ffffff'
})

let updating = false

function hexChanged() {
  if (updating) return
  const h = hex.value
  if (!/^#[0-9a-fA-F]{6}$/.test(h) && !/^#[0-9a-fA-F]{3}$/.test(h)) return
  updating = true
  const c = hexToRgb(h)
  rgb.value = c
  hsl.value = rgbToHsl(c.r, c.g, c.b)
  updating = false
}

function rgbChanged() {
  if (updating) return
  updating = true
  hex.value = rgbToHex(rgb.value.r, rgb.value.g, rgb.value.b)
  hsl.value = rgbToHsl(rgb.value.r, rgb.value.g, rgb.value.b)
  updating = false
}

function hslChanged() {
  if (updating) return
  updating = true
  const c = hslToRgb(hsl.value.h, hsl.value.s, hsl.value.l)
  rgb.value = c
  hex.value = rgbToHex(c.r, c.g, c.b)
  updating = false
}

onMounted(() => recordUsage('color-converter'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
.color-swatch {
  width: 20px; height: 20px; border-radius: 3px;
  border: 1px solid #dcdfe6; display: inline-block; vertical-align: middle;
}
.color-preview {
  height: 280px; border-radius: 8px;
  display: flex; align-items: flex-end; justify-content: center;
  padding: 20px; border: 1px solid #e4e7ed;
}
.color-label {
  background: rgba(0,0,0,0.5); color: #fff;
  padding: 6px 16px; border-radius: 4px; font-family: monospace; font-size: 16px;
}
</style>
