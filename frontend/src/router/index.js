import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '', name: 'Home', component: () => import('../views/Home.vue') },
      { path: 'tools', name: 'ToolList', component: () => import('../views/ToolList.vue') },
      { path: 'tools/json-formatter', name: 'JsonFormatter', component: () => import('../views/tools/JsonFormatter.vue') },
      { path: 'tools/base64', name: 'Base64Tool', component: () => import('../views/tools/Base64Tool.vue') },
      { path: 'tools/url-encoder', name: 'UrlEncoder', component: () => import('../views/tools/UrlEncoder.vue') },
      { path: 'tools/regex-tester', name: 'RegexTester', component: () => import('../views/tools/RegexTester.vue') },
      { path: 'tools/timestamp', name: 'Timestamp', component: () => import('../views/tools/Timestamp.vue') },
      { path: 'tools/code-formatter', name: 'CodeFormatter', component: () => import('../views/tools/CodeFormatter.vue') },
      { path: 'tools/color-converter', name: 'ColorConverter', component: () => import('../views/tools/ColorConverter.vue') },
      { path: 'tools/md5-hash', name: 'Md5Hash', component: () => import('../views/tools/Md5Hash.vue') },
      { path: 'tools/json-schema', name: 'JsonSchema', component: () => import('../views/tools/JsonSchema.vue') },
      { path: 'tools/image-base64', name: 'ImageBase64', component: () => import('../views/tools/ImageBase64.vue') },
      { path: 'tools/qrcode', name: 'QrcodeGen', component: () => import('../views/tools/QrcodeGen.vue') },
      { path: 'tools/image-compress', name: 'ImageCompress', component: () => import('../views/tools/ImageCompress.vue') },
      { path: 'tools/css-gradient', name: 'CssGradient', component: () => import('../views/tools/CssGradient.vue') },
      { path: 'tools/unit-converter', name: 'UnitConverter', component: () => import('../views/tools/UnitConverter.vue') },
      { path: 'tools/text-processor', name: 'TextProcessor', component: () => import('../views/tools/TextProcessor.vue') },
      { path: 'login', name: 'Login', component: () => import('../views/Login.vue') },
      { path: 'register', name: 'Register', component: () => import('../views/Register.vue') },
      { path: 'profile', name: 'Profile', component: () => import('../views/Profile.vue'), meta: { auth: true } },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.auth) {
    const token = localStorage.getItem('token')
    if (!token) {
      return next('/login')
    }
  }
  if ((to.name === 'Login' || to.name === 'Register') && localStorage.getItem('token')) {
    return next('/')
  }
  next()
})

export default router
