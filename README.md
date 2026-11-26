# 电商 Agent 工程实战 · 课程站点

> 线上地址：https://phs-bitqun.github.io/agent-engineering-bootcamp/
> 部署方式：GitHub Pages，源为 `main` 分支 `/docs` 目录（由 `dist/` 同步）。

4 周 24 讲的自学体系，静态站点，零框架。

## 结构

```
agent-course-site/
├── build.py           # 唯一构建入口：content/*.md -> dist/*.html
├── content/           # 内容源，改内容只改这里
│   ├── 00-总览.md
│   ├── 01-学习地图.md
│   ├── 02-第一周.md ~ 05-第四周.md
│   ├── 06-验收清单.md
│   ├── 07-进度追踪.md
│   └── 08-源码导览.md
├── assets/            # 手写资源
│   ├── style.css
│   ├── app.js
│   ├── search-index.js   # 构建生成
│   └── site-meta.js      # 构建生成（检查点总数）
└── dist/              # 生成物，勿手改
```

## 三条命令

```bash
# 构建（用托管 venv，已含 markdown + bs4）
/Users/phs/.workbuddy/binaries/python/envs/default/bin/python build.py

# 预览
cd dist && python3 -m http.server 4173 --bind 127.0.0.1

# 打开
open http://127.0.0.1:4173/index.html
```

## 功能

- 左侧分组导航，当前章高亮
- `/` 聚焦搜索，过滤章节
- 章节内目录（默认展开）
- 验收清单与自检项可勾选，localStorage 持久化，侧栏显示完成百分比
- 顶部阅读进度条
- `←` `→` 翻章
- 窄屏侧栏抽屉

## 内容来源

课程结构参考极客时间《电商 Agent 工程开发行动营》公开大纲；源码导览基于讲师开源项目 `flycash/niub-shangcheng`（无 LICENSE，仅可阅读对照）。教案为重新编写，非课程转录。
