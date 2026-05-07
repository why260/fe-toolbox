<template>
  <div class="home">
    <section class="hero">
      <h1>前端开发效率工具箱</h1>
      <p>一站式前端开发工具集合，快速解决日常开发中的数据处理、格式转换、编码解码等需求。</p>
      <el-button type="primary" size="large" @click="$router.push('/tools')">查看全部工具</el-button>
    </section>

    <section class="hot-tools">
      <h2>热门工具</h2>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" v-for="tool in hotTools" :key="tool.name">
          <ToolCard
            :title="tool.title"
            :description="tool.description"
            :icon="tool.icon"
            :route="tool.route"
            :color="tool.color"
          />
        </el-col>
      </el-row>
    </section>

    <section class="stats">
      <el-row :gutter="20">
        <el-col :span="8" v-for="s in stats" :key="s.label">
          <div class="stat-item">
            <div class="stat-num" :style="{ color: s.color }">{{ s.num }}</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script setup>
import ToolCard from '../components/ToolCard.vue'

const hotTools = [
  { name: 'json', title: 'JSON 格式化', description: 'JSON 校验、格式化、压缩，语法高亮与错误定位', icon: 'Document', route: '/tools/json-formatter', color: '#e6a23c' },
  { name: 'base64', title: 'Base64 编解码', description: '字符串与 Base64 互转，支持 Unicode 字符', icon: 'Key', route: '/tools/base64', color: '#67c23a' },
  { name: 'qr', title: '二维码生成器', description: '输入文本或 URL，实时生成二维码图片', icon: 'FullScreen', route: '/tools/qrcode', color: '#303133' },
  { name: 'img64', title: '图片转 Base64', description: '上传图片文件，生成 Base64 编码字符串', icon: 'PictureFilled', route: '/tools/image-base64', color: '#409eff' },
  { name: 'md5', title: 'MD5/SHA 哈希生成', description: '在线生成 MD5、SHA-1、SHA-256 等哈希值', icon: 'Lock', route: '/tools/md5-hash', color: '#e6a23c' },
  { name: 'gradient', title: 'CSS 渐变生成器', description: '可视化配置 CSS 渐变，实时生成代码', icon: 'Brush', route: '/tools/css-gradient', color: '#e040fb' },
]

const stats = [
  { num: '16', label: '实用工具', color: '#409eff' },
  { num: '100%', label: '免费使用', color: '#67c23a' },
  { num: '开源', label: 'MIT License', color: '#e6a23c' },
]
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 60px 20px 40px;
}
.hero h1 {
  font-size: 36px;
  color: #303133;
  margin-bottom: 16px;
}
.hero p {
  font-size: 16px;
  color: #606266;
  max-width: 600px;
  margin: 0 auto 24px;
  line-height: 1.6;
}
.hot-tools {
  padding: 40px 0;
}
.hot-tools h2 {
  font-size: 22px;
  color: #303133;
  margin-bottom: 24px;
  text-align: center;
}
.hot-tools .el-row {
  row-gap: 20px;
}
.stats {
  padding: 40px 0;
}
.stat-item {
  text-align: center;
  padding: 30px;
  background: #f5f7fa;
  border-radius: 8px;
}
.stat-num {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 8px;
}
.stat-label {
  font-size: 14px;
  color: #909399;
}
</style>
