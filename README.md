# Lewis Liu — Personal Website

基于中英文简历构建的个人网站，支持中英双语切换，适配桌面端与移动端，可直接部署到 **GitHub Pages**。

## 📁 文件结构

```
website/
├── index.html          # 主页面（双语内容）
├── css/
│   └── style.css       # 样式表（响应式设计）
├── js/
│   ├── i18n.js         # 中英文语言包
│   └── script.js       # 交互逻辑（语言切换、导航、滚动）
└── README.md           # 本说明文件
```

## 🚀 部署到 GitHub Pages（5 分钟）

### 第一步：创建 GitHub 仓库

1. 打开 [GitHub](https://github.com) 并登录你的账号
2. 点击右上角 **+** → **New repository**
3. 仓库名填写：`你的用户名.github.io`（例如 `lewisliu.github.io`）
   - ⚠️ 仓库名**必须**是 `用户名.github.io` 才能直接使用 `https://用户名.github.io` 访问
   - 或者用其他名字（如 `my-website`），访问地址会变为 `https://用户名.github.io/my-website`
4. 设为 **Public**，不要勾选 "Add a README file"
5. 点击 **Create repository**

### 第二步：上传网站文件

**方法 A：直接在网页上传（推荐新手）**

1. 进入刚创建的仓库，点击 **uploading an existing file** 链接
2. 将 `website` 文件夹内的所有文件（`index.html`、`css/`、`js/`）**直接拖拽**到浏览器窗口
   - ⚠️ 注意：上传的是**文件夹里面的内容**，不要把 `website` 文件夹本身传上去
   - 确保 `index.html` 在仓库根目录（不是子文件夹里）
3. 在页面下方填写 commit message（如 "Initial commit — personal website"）
4. 点击 **Commit changes**

**方法 B：使用 Git 命令行**

```bash
# 进入 website 文件夹
cd "C:\Users\m1396\Desktop\新建文件夹 (6)\website"

# 初始化 Git 仓库
git init
git add .
git commit -m "Initial commit — personal website"

# 关联远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 第三步：启用 GitHub Pages

1. 进入仓库页面，点击 **Settings** 选项卡
2. 左侧菜单点击 **Pages**（在 "Code and automation" 下）
3. 在 "Branch" 下拉菜单中选择 **main**，文件夹选 **/ (root)**，点击 **Save**
4. 等待 1-2 分钟，页面会显示 `Your site is live at https://xxx.github.io`
5. 🎉 访问那个地址即可看到你的个人网站！

### 第四步（可选）：绑定自定义域名

1. 在 Settings → Pages → Custom domain 填入你的域名（如 `www.lewisliu.com`）
2. 在你的域名 DNS 服务商处添加一条 CNAME 记录，指向 `你的用户名.github.io`
3. 勾选 **Enforce HTTPS** 获得免费 SSL 证书

## 🔧 本地预览

如果你想在部署前预览网站效果：

1. 直接在文件资源管理器中双击 `index.html` — 用浏览器打开即可
2. 或者使用 VS Code 的 **Live Server** 插件（右键 → Open with Live Server）
3. 或者用 Python 快速启动本地服务器：

```bash
cd "C:\Users\m1396\Desktop\新建文件夹 (6)\website"
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 🎨 自定义修改

### 替换头像

在 `index.html` 中找到 `avatar-placeholder`，将其替换为你的照片：

```html
<!-- 原来：字母占位 -->
<div class="avatar-placeholder"><span>LL</span></div>

<!-- 替换为：真实照片 -->
<img src="your-photo.jpg" alt="Lewis Liu" class="avatar-img">
```

然后在 `style.css` 中修改 `.avatar-img` 的样式即可。

### 更新 GitHub / LinkedIn 链接

在 `index.html` 中搜索 `github.com` 和 `linkedin.com`，替换为你的实际链接。

### 修改主题颜色

在 `css/style.css` 文件顶部找到 `:root` 中的 `--color-accent` 变量：

```css
--color-accent: #2563eb;  /* 改成你喜欢的颜色，如 #059669（绿色）、#dc2626（红色） */
```

## 📝 技术栈

- 纯 HTML / CSS / JavaScript（无需框架，零依赖运行）
- CSS 原生响应式设计（桌面 / 平板 / 手机全适配）
- 中英文双语支持（localStorage 记住语言偏好）
- Font Awesome 图标 + Google Fonts 字体
- 支持打印样式

## 📄 License

MIT — 随意使用和修改。
