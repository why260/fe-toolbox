<template>
  <div class="tool-list-page">
    <h1>工具列表</h1>
    <el-input
      v-model="search"
      placeholder="搜索工具..."
      :prefix-icon="Search"
      clearable
      class="search-input"
    />
    <el-row :gutter="20" style="margin-top: 24px">
      <el-col :xs="24" :sm="12" :md="8" v-for="tool in filteredTools" :key="tool.name">
        <ToolCard
          :title="tool.title"
          :description="tool.description"
          :icon="tool.icon"
          :route="tool.route"
          :color="tool.color"
        />
      </el-col>
    </el-row>
    <el-empty v-if="filteredTools.length === 0" description="未找到匹配的工具" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import ToolCard from '../components/ToolCard.vue'

const search = ref('')

const tools = [
  { name: 'json', title: 'JSON 格式化', description: 'JSON 校验、格式化、压缩，语法高亮与错误定位', icon: 'Document', route: '/tools/json-formatter', color: '#e6a23c' },
  { name: 'base64', title: 'Base64 编解码', description: '字符串与 Base64 互转，支持 Unicode 字符', icon: 'Key', route: '/tools/base64', color: '#67c23a' },
  { name: 'url', title: 'URL 编解码', description: 'URL 参数 encode/decode 转换', icon: 'Link', route: '/tools/url-encoder', color: '#409eff' },
  { name: 'regex', title: '正则测试器', description: '在线正则匹配测试，高亮显示匹配结果', icon: 'Search', route: '/tools/regex-tester', color: '#409eff' },
  { name: 'timestamp', title: '时间戳转换', description: 'Unix 时间戳与日期时间互转，支持秒/毫秒', icon: 'Clock', route: '/tools/timestamp', color: '#f56c6c' },
  { name: 'code', title: '代码格式化', description: 'JS / HTML / CSS 代码美化与压缩', icon: 'Edit', route: '/tools/code-formatter', color: '#909399' },
  { name: 'color', title: '颜色转换', description: 'HEX / RGB / HSL 颜色格式互转，实时预览', icon: 'Picture', route: '/tools/color-converter', color: '#e040fb' },
  { name: 'md5', title: 'MD5/SHA 哈希生成', description: '在线生成 MD5、SHA-1、SHA-256 等哈希值', icon: 'Lock', route: '/tools/md5-hash', color: '#e6a23c' },
  { name: 'schema', title: 'JSON Schema 校验', description: '定义 Schema 约束，校验 JSON 数据格式', icon: 'Checked', route: '/tools/json-schema', color: '#67c23a' },
  { name: 'img64', title: '图片转 Base64', description: '上传图片文件，生成 Base64 编码字符串', icon: 'PictureFilled', route: '/tools/image-base64', color: '#409eff' },
  { name: 'qr', title: '二维码生成器', description: '输入文本或 URL，实时生成二维码图片', icon: 'FullScreen', route: '/tools/qrcode', color: '#303133' },
  { name: 'imgcompress', title: '图片压缩工具', description: '浏览器本地压缩图片，可调整质量', icon: 'Crop', route: '/tools/image-compress', color: '#f56c6c' },
  { name: 'gradient', title: 'CSS 渐变生成器', description: '可视化配置 CSS 渐变，实时生成代码', icon: 'Brush', route: '/tools/css-gradient', color: '#e040fb' },
  { name: 'unit', title: '单位转换工具', description: 'px / rem / em 单位互转，自定义根字体大小', icon: 'ScaleToOriginal', route: '/tools/unit-converter', color: '#909399' },
  { name: 'text', title: '文本处理工具', description: '大小写转换、去空格、排序去重等', icon: 'Notebook', route: '/tools/text-processor', color: '#67c23a' },
]

const filteredTools = computed(() => {
  if (!search.value) return tools
  const q = search.value.toLowerCase()
  return tools.filter(t => t.title.includes(q) || t.description.includes(q))
})
</script>

<style scoped>
.tool-list-page h1 {
  font-size: 24px;
  color: #303133;
  margin-bottom: 20px;
}
.search-input {
  max-width: 400px;
}
.el-row {
  row-gap: 20px;
}
</style>
