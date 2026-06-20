# Predict Hedge Receipt

## Track

DeepBook

## 一句话

给 DeFi/DAO treasury 的一键 BTC 波动对冲凭证：选择预算和保护区间，mint Predict hedge，并生成可审计 HedgeReceipt 与 PnL 报告。

## 为什么更容易拿奖金

- 赛道命题命中明确：不是泛工具，而是用 Sui/Walrus/DeepBook 的核心原语完成闭环。
- MVP 小：评委可以在 3-5 分钟内看完端到端流程。
- 差异化清楚：避开 0xFig159 的 TradeTrace/PLP Risk/Execution Report：不做交易溯源或 LP 风险，而做买方对冲凭证。竞品 LadderVault/VolShape 偏 vault/结构化产品，本项目更小、更容易端到端。

## 获奖理由

- **DeepBook 金融深度足**：把 Predict 从“猜涨跌”包装成 treasury 对冲凭证，更像严肃金融产品。
- **范围比 vault 小**：不管理用户资金池，只记录单次 hedge 和后续 PnL，端到端更容易完成。
- **Sui 对象价值清楚**：HedgeReceipt 可组合、可审计、可导出，适合 DAO/treasury 留痕。
- **差异化**：避开 PLP 风控、vol surface、ladder vault；做买方保护和报告。
- **获奖风险**：对冲推荐不能过度承诺收益；要把成本、保护区间和失败场景讲清楚。

## MVP 范围

1) 输入 treasury BTC/SUI 敞口；2) 推荐 hedge 区间；3) 钱包签名 mint；4) Move 记录 HedgeReceipt；5) 前端展示保护成本、到期 PnL、导出报告。

## 不做

- 不做完整商业后台。
- 不做多链。
- 不做复杂权限/策略市场，除非 demo 已跑通。

## Demo 脚本

1. 打开项目首页，看 1 屏说明和当前 testnet 状态。
2. 连接钱包或进入 demo mode。
3. 完成一笔核心链上动作。
4. 展示对象/交易 digest/可验证数据位置。
5. 用 30 秒解释为什么 Sui/Walrus/DeepBook 让这个方案成立。

## 最小提交材料

- Logo：1:1 PNG/SVG。
- GitHub：公开仓库，README 有 quick start。
- Demo Video：≤ 5 分钟，YouTube 优先。
- Website：Cloudflare/Vercel 可访问。
- Deployment：Testnet package/object id 或 Walrus blob id。
- DeepSurge：项目页、赛道、截图、链接齐全。
