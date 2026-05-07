# FE 工具箱 — 前端开发效率工具集合

一站式前端开发效率工具集合，提供 JSON 格式化、Base64 编解码、MD5 哈希、二维码生成、图片压缩等 16 个常用工具。

## 功能列表

### 数据与编码
- **JSON 格式化** — 校验、格式化、压缩 JSON，支持语法高亮与错误定位
- **Base64 编解码** — 字符串与 Base64 互转，支持 Unicode 字符
- **URL 编解码** — encodeURI / encodeURIComponent 双模式编码转换
- **MD5 / SHA 哈希** — 在线生成 MD5、SHA-1、SHA-256、SHA-384、SHA-512
- **JSON Schema 校验** — 定义 Schema 约束，校验 JSON 数据格式
- **正则测试器** — 在线正则匹配测试，实时高亮匹配结果与捕获组

### 媒体与资源
- **图片转 Base64** — 上传图片文件，生成 Base64 编码字符串
- **二维码生成器** — 输入文本或 URL，实时生成并下载二维码
- **图片压缩工具** — 浏览器本地压缩，可调整质量并预览效果

### 样式与效率
- **CSS 渐变生成器** — 可视化配置线性/径向渐变，实时生成 CSS 代码
- **单位转换工具** — px / rem / em 互转，支持自定义根字体大小
- **颜色转换** — HEX / RGB / HSL 颜色格式互转，实时色块预览
- **文本处理工具** — 大小写转换、去除空格、排序去重、行操作等
- **时间戳转换** — Unix 时间戳与日期时间互转，支持秒/毫秒
- **代码格式化** — JavaScript / HTML / CSS 代码美化与压缩

### 用户系统
- **用户系统** — 注册/登录（JWT 认证），收藏常用工具

## 技术栈

| 层面 | 技术 |
|------|------|
| 前端 | Vue 3 + Vite + Element Plus + Pinia + Axios |
| 后端 | Spring Boot 3.2 + MyBatis-Plus + MySQL 8.0 |
| 认证 | JWT (jjwt 0.12) |
| 部署 | Docker Compose |

## 项目结构

```
fe-toolbox/
├── frontend/                # Vue 3 前端
│   ├── src/
│   │   ├── api/             # Axios 封装与接口
│   │   ├── components/      # 公共组件
│   │   ├── layouts/         # 页面布局
│   │   ├── router/          # 路由配置
│   │   ├── stores/          # Pinia 状态管理
│   │   ├── utils/           # 纯前端工具函数
│   │   └── views/           # 页面视图
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                 # Spring Boot 后端
│   ├── src/main/java/com/fetoolbox/
│   │   ├── config/          # 配置（CORS、拦截器、异常处理）
│   │   ├── controller/      # REST 控制器
│   │   ├── service/         # 业务逻辑层
│   │   ├── mapper/          # MyBatis Mapper
│   │   ├── entity/          # 数据库实体
│   │   ├── dto/             # 数据传输对象
│   │   └── util/            # JWT 工具
│   └── Dockerfile
├── docker-compose.yml       # 一键部署编排
└── README.md
```

## 快速开始

### 方式一：Docker Compose（推荐，零配置）

```bash
git clone https://github.com/why260/fe-toolbox.git
cd fe-toolbox
docker compose up -d
```

启动后访问：

- 前端页面：http://localhost
- 后端 API：http://localhost:8080/api
- H2 数据库控制台：http://localhost:8080/h2-console

### 方式二：本地开发

**前端**（需要 Node.js 18+）：

```bash
cd frontend
npm install
npm run dev
```

访问 http://localhost:5173，已配置 API 代理到后端。

**后端**（需要 Java 17+ + Maven）：

无需 MySQL，默认使用 H2 内嵌数据库：

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

如需使用 MySQL，修改 `application.yml` 中数据库配置后，去掉 `-Dspring-boot.run.profiles=dev` 启动。

### 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3306/fe_toolbox` | 数据库连接（MySQL 模式） |
| `SPRING_DATASOURCE_USERNAME` | `root` | 数据库用户名 |
| `SPRING_DATASOURCE_PASSWORD` | `password` | 数据库密码 |

## API 文档

### 认证接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 注册 `{username, password}` |
| POST | `/api/auth/login` | 登录 `{username, password}` |

### 用户接口（需 Authorization: Bearer \<token\>）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/user/profile` | 获取用户信息 |
| PUT | `/api/user/profile` | 更新用户信息 |

### 收藏接口（需登录）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/favorites` | 获取收藏列表 |
| POST | `/api/favorites` | 添加收藏 `{toolName}` |
| DELETE | `/api/favorites/{toolName}` | 取消收藏 |

### 工具记录

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/tools/record` | 记录工具使用 `{toolName}` |

## License

MIT License
