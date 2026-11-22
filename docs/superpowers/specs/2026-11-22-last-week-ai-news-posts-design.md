# 上周 AI 资讯文章（2026-11-15 至 11-21）设计

## 目标

在 `content/posts/` 下新增 6 篇独立 MDX 文章，延续 11 月 9–14 日那批的写法：每篇一个主题，约 500–800 字，包含 frontmatter、正文小节与参考来源。完成后运行 lint / build 验证，提交并推送到 `main`，由 Vercel 自动部署。

## 文章主题

1. **Qwen4-Max（11 月 16 日）**：2.4T 总参数、71B 激活、1M 上下文、原生视觉；Work360 52.69（前代 47.74）；平均任务成本 26.58 → 11.16 元，下降 58%。来源：阿里云博客（经 AI News Bites 转述）、网易/每经、腾讯研究院速递。
2. **GPT-6.2 Astra 与 Sol（11 月 17 日）**：两档定位（专业/科学 vs 日常），Astra 每百万 token 输入 $8 / 输出 $40、较 6 Astra 降价 20%，Sol 维持 6.1 定价；官方列出 Agents' Last Exam、GDPval v2 等基准提升。来源：OpenAI 官方页面、AI News Bites。
3. **Hy4 flash（11 月 17 日）**：224B 总参数（含 64B Engram）、12B 激活、1M 上下文、解码 >150 tok/s；每百万输入约 0.5 元；WorkIndex 单任务成本约为 Hy4 的 1/20。来源：PR Newswire、腾讯研究院速递、网易/每经。
4. **Isomorphic Labs 50 亿美元 C 轮（11 月 17–18 日）**：Greenoaks 与红杉领投，Alphabet 等跟投；资金用于扩展 IsoDDE、疾病生物学与合作项目。来源：PR Newswire、AI News Bites。
5. **Anthropic 全天候 Agent 架构（11 月 17 日报道）**：/event inbox、timer、外部记忆、三层权限、outbox；Opus 5.5 长任务成本下降 78%。来源：腾讯研究院速递。
6. **DeepSeek 收紧长对话额度（11 月 16 日报道）**：7 天未活跃长对话不再支持、单次输入约 4 万汉字、每日聊天上限；10 月以来官网记录 10 起故障。来源：腾讯研究院速递。

## 格式约定

- Frontmatter 字段：`title`、`date`、`summary`、`category`（统一 "AI 资讯"）、`tags`、`coverImage`（沿用仓库中已有 Unsplash 图风格）。
- 正文：开篇给出事实与数字；用 `##` 小节展开背景、影响与观察；结尾用 `### 参考来源` 列出链接。
- 对二手来源里的数字使用「据媒体报道」「官方称」等措辞，不冒充一手核实。

## 验证与发布

- `npm run lint`、`npm run build` 均通过。
- `git add` 新增文章与本文；commit message 以 `content:` 开头，并按仓库要求附 `Co-Authored-By: Claude Code <noreply@anthropic.com>`。
- `git push origin main`。
