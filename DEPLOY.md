# 📖 PageZero 零代码免费上线教程（把 `index.html` 变成全球可访问网址）

当你用 **PageZero** 制作器导出那个独立的 **`index.html`** 文件后，双击它只能在自己电脑上看。  
想把它变成一个可以发给朋友、放进简历、挂在小红书/公众号/X 主页的**真实网址（HTTPS）**，**完全不需要懂代码、不需要买服务器，全程 0 元免费**！

---

## 选哪种免费上线方式？（4 种对比）

| 方案 | 推荐人群 | 耗时 | 国内访问速度 | 是否需要 GitHub | 免费额度 |
|---|---|---|---|---|---|
| **① 腾讯云 EdgeOne Pages** | **国内用户首选** | 1 分钟 | ⭐⭐⭐⭐⭐ 极快 | 否（直接上传） | 免费版足够个人站 |
| **② Cloudflare Pages** | **海内外通用首选** | 1 分钟 | ⭐⭐⭐⭐ 稳定 | 否（直接上传） | 无限流量永久免费 |
| **③ Netlify Drop** | **体验最快（10 秒）** | 10 秒 | ⭐⭐⭐ 一般 | 否（拖拽即用） | 免费够用 |
| **④ GitHub Pages** | **已有 GitHub 账号** | 2 分钟 | ⭐⭐⭐ 稳定 | 是（网页上传） | 永久免费 |

> **统一前置小动作（只需 3 秒）**：  
> 在电脑桌面新建一个空白文件夹（例如叫 `my-site`），把你导出的 **`index.html`** 放进这个文件夹里。  
> ⚠️ 注意：文件名**必须叫 `index.html`**（不要改成 `我的网站.html`），否则打开网址会报 404！

---

## 方式一：Cloudflare Pages（强烈推荐 · 永久免费无限流量 · 无需写代码）

1. 打开 [dash.cloudflare.com](https://dash.cloudflare.com/) 注册/登录免费账号；
2. 左侧菜单点 **`Workers 和 Pages`** → 点右上角 **`创建 (Create)`** → 切到 **`Pages`** 标签；
3. 选择底部的 **`直接上传 (Upload assets)`**；
4. 给你的网站起个名字（例如 `alex-folio`，这就是你的免费网址 `alex-folio.pages.dev`）→ 点 **`创建项目`**；
5. 把刚才装着 `index.html` 的 **`my-site` 文件夹整个拖进虚线框** → 点 **`部署站点 (Deploy site)`**；
6. **10 秒后生成 `https://你的名字.pages.dev`**，全球可访问、自带 HTTPS 安全锁！

> **以后想改内容怎么办？**  
> 在制作器里改好重新导出 `index.html`，回到 Cloudflare Pages 项目页点 **`创建新部署`**，把新文件夹拖进去覆盖即可，网址不变！

---

## 方式二：腾讯云 EdgeOne Pages（国内打开速度最快）

1. 打开 [edgeone.ai](https://edgeone.ai/) 或腾讯云 EdgeOne Pages 控制台登录；
2. 点击 **`创建项目 (Create Project)`** → 选择 **`直接上传 (Direct Upload)`**；
3. 上传包含 `index.html` 的 `my-site` 文件夹（或压缩成 `.zip` 上传）；
4. 等待几秒部署完成，即可拿到高速 HTTPS 访问链接，适合挂在微信、小红书或国内求职简历里。

---

## 方式三：Netlify Drop（真正 10 秒极速体验）

1. 打开 [app.netlify.com/drop](https://app.netlify.com/drop)（免费注册登录后网址永久保留）；
2. 直接把装着 `index.html` 的 **`my-site` 文件夹** 拖进页面中央的虚线框；
3. 约 10 秒自动生成 `https://xxx.netlify.app` 网址，点 `Site configuration → Change site name` 可以改成你喜欢的名字。

---

## 方式四：GitHub Pages（纯网页操作，也不用装命令行）

1. 登录 [github.com](https://github.com/)，点右上角 **`+`** → **`New repository`**，新建一个 **Public（公开）** 仓库（例如叫 `me`）；
2. 进入空仓库页面，点蓝字 **`uploading an existing file`**（如果已有文件，点 **`Add file → Upload files`**）；
3. 把导出的 **`index.html`** 拖进网页 → 点底部绿色 **`Commit changes`**；
4. 点仓库顶部 **`Settings`** → 左侧 **`Pages`** → `Branch` 选 **`main`**、文件夹选 **`/ (root)`** → 点 **`Save`**；
5. 等 30 秒刷新，你的永久免费网址 **`https://你的用户名.github.io/me/`** 就上线了！

---

## 进阶：如何绑定自己的独立域名（如 `yourname.com`）？

如果你在阿里云、腾讯云、Namesilo 或 Cloudflare 买了自己的域名：
1. 在上面任意一个托管平台里，找到项目的 **`Custom Domains（自定义域名）`**，输入你的域名（例如 `folio.yourname.com` 或 `yourname.com`）；
2. 平台会给你一行 **`CNAME` 记录值**（例如 `alex-folio.pages.dev`）；
3. 去你的域名购买商后台 → **`DNS 解析`** → 添加一条 **`CNAME`** 记录，主机记录填 `folio`（或 `@`），记录值填平台给你的地址；
4. 等 5–10 分钟生效，平台会自动帮你签发免费 HTTPS 证书！

---

## 常见问题（FAQ）

- **Q：为什么打开网址显示 `404 Not Found`？**  
  A：99% 是因为文件名不是 `index.html`（比如导出后被改成了 `index (1).html` 或 `个人站.html`），改成全小写 `index.html` 重新上传即可。
- **Q：我上传的本地照片上线后会不会裂图？**  
  A：不会！PageZero 制作器在导出时已将所有图片自动压缩并内嵌进 `index.html` 内部，哪怕只有一个文件，全球打开也 100% 正常显示。
- **Q：之后想接着修改这个网站，怎么保留上次填的内容？**  
  A：在制作器左侧点击 **`导出配置 JSON`** 存一份备份；下次打开制作器点 **`导入配置 JSON`** 就能 1 秒恢复所有文字和图片继续改！
