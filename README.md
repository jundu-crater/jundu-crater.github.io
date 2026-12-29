# Jun Du — 个人学术网站

基于 [al-folio](https://github.com/alshedivat/al-folio) 构建的个人学术网站，包含主页、研究、论文、新闻、经费和 CV。

- 线上地址：<https://jundu-crater.github.io>
- 主页内容：个人简介、新闻、精选论文、研究经费
- 其他页面：News、Research、Publications、Grants、CV、Group、Photo

## 本地预览

这台 Mac 上已安装 Ruby 3.3 和 ImageMagick。运行：

```bash
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle install
bundle exec jekyll serve
```

然后打开 <http://localhost:4000/>。

只构建、不启动服务器：

```bash
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
JEKYLL_ENV=production bundle exec jekyll build
```

如果换到另一台电脑，可以先安装依赖：

```bash
brew install ruby@3.3 imagemagick
gem install bundler -v 4.0.6
bundle install
```

## 日常修改

| 想修改的内容 | 文件 |
| --- | --- |
| 网站标题、姓名、简介、页脚、网址 | `_config.yml` |
| 主页文字 | `_pages/about.md` |
| 研究介绍 | `_pages/research.md` |
| Group 页面 | `_pages/group.md` |
| 学生照片 | `assets/img/group/` |
| Photo 页面 | `_pages/photo.md` |
| Photo 数据（按年份分组的缩略图） | `_data/photos.yml` |
| Photo 照片 | `assets/img/photos/` |
| 论文 | `_bibliography/papers.bib` |
| 新闻 | `_news/` |
| Grants 完整列表 | `_pages/grants.md` |
| Grants 数据（首页显示前 5 项） | `_data/grants.yml` |
| 社交链接（邮箱、Google Scholar、ORCID、GitHub） | `_data/socials.yml` |
| CV 网页版 | `_data/cv.yml` |
| CV PDF 源文件 | `cv/Jun_Du_CV.tex` |
| 头像 | `assets/img/prof_pic.jpg` |
| 社交分享预览图 | `assets/img/og_preview.jpg` |

### 添加论文

在 `_bibliography/papers.bib` 中加入 BibTeX 条目。格式可参考现有条目：

```bibtex
@article{du2026example,
  author = {Du, Jun and ...},
  title = {...},
  journal = {Journal of Geophysical Research: Planets},
  year = {2026},
  doi = {10.xxxx/xxxxx},
  url = {https://doi.org/10.xxxx/xxxxx},
  abbr = {JGR-P}
}
```

- 加 `selected = {true}` 后，论文会出现在主页的“selected publications”中。
- `abbr` 对应 `_data/venues.yml` 中的期刊缩写和颜色。
- 姓名高亮由 `_config.yml` 中 `scholar` 的 `last_name` / `first_name` 控制。

### 添加新闻

在 `_news/` 下新建 Markdown 文件，例如 `2026-09-01-new-paper.md`：

```markdown
---
layout: post
date: 2026-09-01 09:00:00+0800
inline: true
related_posts: false
---

New paper published in *Journal of Geophysical Research: Planets*. [Read it](https://doi.org/...).
```

主页显示最近 3 条。`inline: true` 会直接显示正文。

### 更新 CV

- 网页版：编辑 `_data/cv.yml`。
- PDF 版：编辑 `cv/Jun_Du_CV.tex`，然后运行：

```bash
./bin/build-cv
```

脚本会重新编译并更新 `assets/pdf/Jun_Du_CV.pdf`。提交时请把这个 PDF 一起提交。

当前 PDF 经过整理：

- 去掉了手机号、生日、出生地、家庭住址、性别等个人信息；
- 去掉了推荐人联系方式；
- 更新了 2024–2026 年论文和文章状态；
- 公开的邮箱、个人网站和 ORCID 保留在 CV 页眉中；网站页脚另有 Google Scholar 链接。

### 更换头像和分享图

- `assets/img/prof_pic.jpg`：建议使用清晰的 2:3 竖版照片。当前图片来自你的 `photo.jpg`（280×388）。
- `assets/img/og_preview.jpg`：1200×630，用于微信、Twitter/X、LinkedIn 等链接预览。更换姓名或机构后可以重新生成。
- 研究页的 Tycho 环形山图片来自 NASA LRO，署名已写在图片下方：`NASA Goddard/Arizona State University`。

## 隐私说明

你提供的原始文件夹 `英文/` 里包含完整 CV（含手机号、生日、家庭住址等），根目录的 `photo.jpg` 是头像原图。这两个路径已经写入 `.gitignore`，不会被提交到 GitHub：

```gitignore
英文/
photo.jpg
```

请不要使用 `git add -f` 强制添加它们。如果以后不再需要原始文件，可以把它们移到本仓库之外保存。

`_config.yml` 的 `exclude` 列表也排除了 `英文/`、`photo.jpg`、`cv/` 源文件和 `test/`，这样本地构建出来的 `_site/` 也不会复制原始 CV。发布前仍建议在本机检查：

```bash
grep -RIn "你的手机号" _site
```

## GitHub Pages 与自动部署

网站已经发布到 **<https://jundu-crater.github.io>**，源码仓库是 **<https://github.com/jundu-crater/jundu-crater.github.io>**。

`_config.yml` 中的站点地址：

```yaml
url: https://jundu-crater.github.io
baseurl:
```

仓库已配置 GitHub Actions。以后在本地修改并推送：

```bash
git add .
git commit -m "Update website"
git push
```

- `.github/workflows/deploy.yml` 会在推送到 `main` 时自动构建站点。
- 构建结果自动推送到 `gh-pages` 分支。
- 仓库的 Pages 设置使用 `gh-pages` 分支的根目录。
- Actions 需要 **Settings → Actions → General → Workflow permissions → Read and write permissions**（当前已配置）。
- 首次部署或更改构建流程后，可在 **Actions** 里查看 **Deploy site** 的运行结果。

如果以后重命名 GitHub 账号，需要同步修改 `_config.yml` 的 `url`、`_data/cv.yml` 的 `website`、`_data/socials.yml` 的 `github_username`、`cv/Jun_Du_CV.tex` 页眉，以及仓库名称和 GitHub Pages 设置。

## 技术说明

- 主题：al-folio v1.x（Jekyll + Ruby gems）
- CV 渲染：`al_folio_cv` 插件，数据为 RenderCV YAML 格式
- 论文：`jekyll-scholar`
- 线上部署：GitHub Actions → GitHub Pages
- 站点主题配置：`_config.yml`

更多 al-folio 的配置说明见 `docs/CUSTOMIZE.md`。
