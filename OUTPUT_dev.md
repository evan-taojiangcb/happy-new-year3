# OUTPUT_dev.md

## 技术栈
- Next.js 14 + Tailwind + Jotai + TypeScript
- API Route 作为本地后端接口

## 关键实现
- `/api/wishes`：GET 分页列表、POST 新增愿望
- `/api/my-wishes-count`：按 userId 统计数量
- `lib/wish-service.ts`：参数校验 + 3条限制
- `lib/store.ts`：内存数据存储与分页游标
- 首页无限滚动：IntersectionObserver

## 质量修复
- 分页 cursor 逻辑修复（防止跳页）
- Playwright 端口隔离（避免复用外部3000服务）
