# Hoteliq - Booking Hotel App 推送指南

由于 API 权限限制,请在终端手动执行以下命令推送代码到 GitHub:

```bash
# 进入项目目录
cd /Users/jody/.qoderwork/workspace/mn8zow2vahytgee3/hoteliq-app

# 如果还没有添加 remote,执行以下命令
git remote add origin https://github.com/WhiteMasky/hoteliq-booking-app.git

# 重命名分支为 main
git branch -M main

# 推送代码(会提示输入 GitHub 用户名和密码/Token)
git push -u origin main
```

## 如果需要 GitHub Token

如果提示需要认证,请按以下步骤操作:

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 选择权限: `repo` (完全控制私有仓库)
4. 生成并复制 token
5. 在推送时:
   - Username: 你的 GitHub 用户名 (WhiteMasky)
   - Password: 粘贴刚才生成的 token

## 项目启动

推送成功后,你可以通过以下命令在本地运行项目:

```bash
cd /Users/jody/.qoderwork/workspace/mn8zow2vahytgee3/hoteliq-app
npm run dev
```

项目将在 http://localhost:3000 启动。

## 项目结构

```
hoteliq-app/
├── src/
│   ├── pages/
│   │   ├── Home.jsx         # 首页 - 酒店列表和搜索
│   │   ├── Detail.jsx       # 详情页 - 酒店信息
│   │   └── Schedule.jsx     # 日程页 - 预订管理
│   ├── App.jsx              # 路由配置
│   ├── main.jsx             # 入口文件
│   └── index.css            # 全局样式
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 功能特性

✅ 完美还原 Figma 设计
✅ 响应式移动端布局 (375x812)
✅ 流畅的页面导航和交互
✅ 现代化 UI 设计
✅ 完整的酒店预订流程
