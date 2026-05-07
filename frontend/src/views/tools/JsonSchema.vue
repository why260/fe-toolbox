<template>
  <div class="tool-page">
    <h1>JSON Schema 校验</h1>
    <p class="tool-desc">定义 JSON Schema 约束，校验 JSON 数据格式是否符合规范。</p>

    <el-row :gutter="16">
      <el-col :span="12">
        <div style="margin-bottom: 8px; font-weight: 500">Schema 定义</div>
        <el-input v-model="schemaStr" type="textarea" :rows="16" placeholder='{"type":"object","properties":{"name":{"type":"string"}},"required":["name"]}' />
      </el-col>
      <el-col :span="12">
        <div style="margin-bottom: 8px; font-weight: 500">JSON 数据</div>
        <el-input v-model="dataStr" type="textarea" :rows="16" placeholder='{"name":"hello"}' />
      </el-col>
    </el-row>

    <div style="margin-top: 12px; display: flex; gap: 8px;">
      <el-button type="primary" @click="doValidate">校验</el-button>
      <el-button @click="loadExample">示例</el-button>
      <el-button @click="clearAll">清空</el-button>
    </div>

    <div v-if="result !== null" style="margin-top: 16px">
      <el-alert
        :title="result.valid ? '校验通过' : '校验失败'"
        :type="result.valid ? 'success' : 'error'"
        :closable="false"
      />
      <ul v-if="!result.valid" style="margin-top: 12px; color: #f56c6c; line-height: 1.8;">
        <li v-for="(err, i) in result.errors" :key="i">{{ err }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { validateSchema } from '../../utils/tools'
import { recordUsage } from '../../api/tool'

const schemaStr = ref('')
const dataStr = ref('')
const result = ref(null)

function doValidate() {
  result.value = validateSchema(schemaStr.value, dataStr.value)
}

function loadExample() {
  schemaStr.value = JSON.stringify({
    type: 'object',
    properties: {
      name: { type: 'string', minLength: 2, maxLength: 50 },
      age: { type: 'integer', minimum: 0, maximum: 150 },
      email: { type: 'string', pattern: '^\\S+@\\S+\\.\\S+$' },
      tags: { type: 'array', items: { type: 'string' } }
    },
    required: ['name', 'email']
  }, null, 2)
  dataStr.value = JSON.stringify({
    name: '张三',
    age: 25,
    email: 'zhangsan@example.com',
    tags: ['developer', 'vue']
  }, null, 2)
  result.value = null
}

function clearAll() { schemaStr.value = ''; dataStr.value = ''; result.value = null }
onMounted(() => recordUsage('json-schema'))
</script>

<style scoped>
.tool-page h1 { font-size: 24px; color: #303133; }
.tool-desc { color: #909399; margin-bottom: 20px; }
</style>
