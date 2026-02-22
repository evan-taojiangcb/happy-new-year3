# OUTPUT_design.md

## 交互与视觉
- 页面主色：春节红 + 金色强调
- 核心区块：标题、倒计时、操作区、愿望列表、弹窗
- 信息层级：愿望卡片（昵称/性别/愿望内容）
- 动效：放飞态使用 pulse 强化状态反馈

## 组件划分
- `app/page.tsx`：主流程与状态编排
- `components/WishModal.tsx`：新增愿望弹窗
- `atoms/wish.ts`：Jotai 弹窗状态
