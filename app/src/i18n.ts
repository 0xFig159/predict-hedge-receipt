import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    resources: {
      en: {
        translation: {
          /** Nav */
          "nav.home": "Home",
          "nav.console": "Console",
          "nav.evidence": "Evidence",
          "nav.submit": "Submit",

          /** Footer */
          "footer.testnet": "Sui Testnet",
          "footer.copyright": "Predict Hedge Receipt © 2026",

          /** Landing */
          "landing.badge": "DeepBook Predict · Sui Testnet",
          "landing.title.protect": "Protect",
          "landing.title.treasury": "Your Treasury",
          "landing.title.subtitle": "with On-Chain Hedge Receipts",
          "landing.desc":
            "One-click BTC/SUI downside protection via DeepBook Predict. Mint a verifiable HedgeReceipt — track premium, protection range, and settlement PnL.",
          "landing.openConsole": "Open Console",
          "landing.viewEvidence": "View Evidence",
          "landing.card1.title": "One-Click Hedge",
          "landing.card1.desc":
            "Input your treasury exposure, choose a protection range, and mint a hedge via DeepBook Predict.",
          "landing.card2.title": "Auditable Receipt",
          "landing.card2.desc":
            "Every hedge creates a HedgeReceipt on Sui — owner, premium, protection range, and PnL status.",
          "landing.card3.title": "PnL Tracking",
          "landing.card3.desc":
            "Monitor settlement outcomes. Clear cost vs. protection view — no over-promised returns.",
          "landing.statusBar":
            "Sui Testnet — Epoch {{epoch}} · Validators {{count}}",

          /** Console */
          "console.title": "Hedge Console",
          "console.desc":
            "Input treasury exposure, choose protection range, mint an on-chain hedge receipt.",
          "console.connectWallet":
            "Connect your Sui wallet to mint hedge receipts.",
          "console.setPackageId":
            "Set <1>VITE_PACKAGE_ID</1> in <3>app/.env</3> after deploying. See README for instructions.",
          "console.treasuryExposure": "Treasury Exposure",
          "console.asset": "Asset",
          "console.exposureAmount": "Exposure Amount ({{coin}})",
          "console.placeholderExposure": "e.g. 1000",
          "console.protectionRange": "Protection Range",
          "console.low": "Low (USD)",
          "console.high": "High (USD)",
          "console.recommended":
            "Recommended: ${{low}} – ${{high}} per coin",
          "console.premium": "Premium",
          "console.maxPremium": "Max Premium ({{coin}})",
          "console.minting": "Minting...",
          "console.mint": "Mint Hedge Receipt",
          "console.hedgeReceipt": "Hedge Receipt",
          "console.viewTransaction": "View Transaction ↗",
          "console.viewSuiVision": "View on SuiVision ↗",
          "console.noActiveReceipt":
            "No active receipt. Configure and mint one above.",
          "console.yourReceipts": "Your Receipts",
          "console.loading": "Loading...",
          "console.refresh": "Refresh Receipts",
          "console.noReceiptsFound":
            "No hedge receipts found for this wallet.",
          "console.errorLoad": "Failed to load receipts: {{msg}}",
          "console.errorMint": "Mint error: {{msg}}",
          "console.errorTx": "Transaction failed: {{msg}}",
          "console.errorConnect":
            "Connect wallet and set VITE_PACKAGE_ID in .env",
          "console.successMint":
            "Hedge receipt minted! Digest: {{digest}}...",

          /** Receipt labels */
          "receipt.asset": "Asset",
          "receipt.exposure": "Exposure",
          "receipt.premium": "Premium",
          "receipt.protection": "Protection",
          "receipt.market": "Market",
          "receipt.receiptId": "Receipt ID",

          /** PnL Status */
          "status.active": "Active",
          "status.itm": "In The Money",
          "status.otm": "Out Of The Money",
          "status.unknown": "Unknown",

          /** Evidence */
          "evidence.title": "Evidence",
          "evidence.desc":
            "On-chain proof of deployment, transactions, and hedge receipts.",
          "evidence.deployment": "Deployment",
          "evidence.packageId": "Package ID",
          "evidence.openSuiVision": "Open in SuiVision ↗",
          "evidence.setPackageId":
            "Set <1>VITE_PACKAGE_ID</1> in <3>.env</3> after deployment.",
          "evidence.contractSource": "Contract Source",
          "evidence.module": "Module",
          "evidence.struct": "Struct",
          "evidence.functions": "Functions",
          "evidence.events": "Events",
          "evidence.txLookup": "Transaction Lookup",
          "evidence.txLookupDesc":
            "Enter a transaction digest to verify an on-chain hedge receipt.",
          "evidence.placeholderDigest": "Transaction digest...",
          "evidence.searching": "Searching...",
          "evidence.lookup": "Lookup",
          "evidence.digest": "Digest",
          "evidence.status": "Status",
          "evidence.viewSuiVision": "View in SuiVision ↗",
          "evidence.notFound": "Transaction not found: {{msg}}",

          /** Submission */
          "submission.title": "Hackathon Submission",
          "submission.desc":
            "Ready-to-copy materials for DeepSurge / Sui Overflow submission.",
          "submission.projectInfo": "Project Info",
          "submission.projectName": "Project Name",
          "submission.track": "Track",
          "submission.oneLiner": "One-Liner",
          "submission.oneLinerValue":
            "One-click BTC/SUI downside protection via DeepBook Predict. Mint a verifiable HedgeReceipt — track premium, protection range, and settlement PnL.",
          "submission.deployment": "Deployment",
          "submission.network": "Network",
          "submission.packageId": "Package ID",
          "submission.explorer": "Explorer",
          "submission.tbdDeploy": "TBD — deploy first",
          "submission.suiVision": "SuiVision ↗",
          "submission.tbd": "TBD",
          "submission.links": "Links",
          "submission.website": "Website",
          "submission.source": "Source",
          "submission.license": "License",
          "submission.whyMatters": "Why This Matters",
          "submission.why1":
            "<0>DeepBook Financial Depth</0> — Wraps Predict from \"guess up/down\" into a treasury hedging tool — a serious financial product.",
          "submission.why2":
            "<0>Smaller than a Vault</0> — Does not manage a pool of user funds. Records individual hedge receipts and PnL. Easier to complete end-to-end.",
          "submission.why3":
            "<0>Sui Object Value</0> — HedgeReceipt is composable, auditable, and exportable — ideal for DAO/treasury record-keeping.",
          "submission.why4":
            "<0>Differentiation</0> — Avoids PLP risk, vol surface, ladder vaults. Pure buyer-side protection and reporting.",
          "submission.why5":
            "<0>Honest About Risk</0> — Shows costs and protection range clearly. No over-promised returns.",
        },
      },
      zh: {
        translation: {
          /** Nav */
          "nav.home": "首页",
          "nav.console": "控制台",
          "nav.evidence": "链上证明",
          "nav.submit": "提交信息",

          /** Footer */
          "footer.testnet": "Sui 测试网",
          "footer.copyright": "Predict Hedge Receipt © 2026",

          /** Landing */
          "landing.badge": "DeepBook Predict · Sui 测试网",
          "landing.title.protect": "保护",
          "landing.title.treasury": "您的金库",
          "landing.title.subtitle": "链上对冲凭证",
          "landing.desc":
            "通过 DeepBook Predict 一键实现 BTC/SUI 下行保护。铸造可验证的 HedgeReceipt — 追踪保费、保护范围及结算盈亏。",
          "landing.openConsole": "打开控制台",
          "landing.viewEvidence": "查看链上证明",
          "landing.card1.title": "一键对冲",
          "landing.card1.desc":
            "输入您的金库敞口，选择保护范围，通过 DeepBook Predict 铸造对冲凭证。",
          "landing.card2.title": "可审计凭证",
          "landing.card2.desc":
            "每笔对冲在 Sui 上生成 HedgeReceipt — 记录持有人、保费、保护范围和盈亏状态。",
          "landing.card3.title": "盈亏追踪",
          "landing.card3.desc":
            "监控结算结果。清晰展示成本与保护范围 — 不夸大收益。",
          "landing.statusBar":
            "Sui 测试网 — 纪元 {{epoch}} · 验证节点 {{count}}",

          /** Console */
          "console.title": "对冲控制台",
          "console.desc":
            "输入金库敞口，选择保护范围，铸造链上对冲凭证。",
          "console.connectWallet":
            "连接您的 Sui 钱包以铸造对冲凭证。",
          "console.setPackageId":
            "部署后请在 <1>app/.env</1> 中设置 <3>VITE_PACKAGE_ID</3>。详见 README。",
          "console.treasuryExposure": "金库敞口",
          "console.asset": "资产",
          "console.exposureAmount": "敞口金额 ({{coin}})",
          "console.placeholderExposure": "例如 1000",
          "console.protectionRange": "保护范围",
          "console.low": "最低价 (USD)",
          "console.high": "最高价 (USD)",
          "console.recommended":
            "推荐：每币 ${{low}} – ${{high}}",
          "console.premium": "保费",
          "console.maxPremium": "最高保费 ({{coin}})",
          "console.minting": "铸造中...",
          "console.mint": "铸造对冲凭证",
          "console.hedgeReceipt": "对冲凭证",
          "console.viewTransaction": "查看交易 ↗",
          "console.viewSuiVision": "在 SuiVision 上查看 ↗",
          "console.noActiveReceipt":
            "暂无活跃凭证。请在上方配置并铸造。",
          "console.yourReceipts": "我的凭证",
          "console.loading": "加载中...",
          "console.refresh": "刷新凭证",
          "console.noReceiptsFound":
            "未找到该钱包的对冲凭证。",
          "console.errorLoad": "加载凭证失败：{{msg}}",
          "console.errorMint": "铸造错误：{{msg}}",
          "console.errorTx": "交易失败：{{msg}}",
          "console.errorConnect":
            "请连接钱包并在 .env 中设置 VITE_PACKAGE_ID",
          "console.successMint":
            "对冲凭证已铸造！摘要：{{digest}}...",

          /** Receipt labels */
          "receipt.asset": "资产",
          "receipt.exposure": "敞口",
          "receipt.premium": "保费",
          "receipt.protection": "保护范围",
          "receipt.market": "市场",
          "receipt.receiptId": "凭证 ID",

          /** PnL Status */
          "status.active": "活跃中",
          "status.itm": "价内",
          "status.otm": "价外",
          "status.unknown": "未知",

          /** Evidence */
          "evidence.title": "链上证明",
          "evidence.desc":
            "部署、交易及对冲凭证的链上证明。",
          "evidence.deployment": "部署信息",
          "evidence.packageId": "合约 ID",
          "evidence.openSuiVision": "在 SuiVision 中打开 ↗",
          "evidence.setPackageId":
            "部署后请在 <1>.env</1> 中设置 <3>VITE_PACKAGE_ID</3>。",
          "evidence.contractSource": "合约源码",
          "evidence.module": "模块",
          "evidence.struct": "结构体",
          "evidence.functions": "函数",
          "evidence.events": "事件",
          "evidence.txLookup": "交易查询",
          "evidence.txLookupDesc":
            "输入交易摘要以验证链上对冲凭证。",
          "evidence.placeholderDigest": "交易摘要...",
          "evidence.searching": "搜索中...",
          "evidence.lookup": "查询",
          "evidence.digest": "摘要",
          "evidence.status": "状态",
          "evidence.viewSuiVision": "在 SuiVision 中查看 ↗",
          "evidence.notFound": "未找到交易：{{msg}}",

          /** Submission */
          "submission.title": "黑客松提交材料",
          "submission.desc":
            "为 DeepSurge / Sui Overflow 提交准备的即用资料。",
          "submission.projectInfo": "项目信息",
          "submission.projectName": "项目名称",
          "submission.track": "赛道",
          "submission.oneLiner": "一句话简介",
          "submission.oneLinerValue":
            "通过 DeepBook Predict 一键实现 BTC/SUI 下行保护。铸造可验证的 HedgeReceipt — 追踪保费、保护范围及结算盈亏。",
          "submission.deployment": "部署信息",
          "submission.network": "网络",
          "submission.packageId": "合约 ID",
          "submission.explorer": "浏览器",
          "submission.tbdDeploy": "待定 — 请先部署",
          "submission.suiVision": "SuiVision ↗",
          "submission.tbd": "待定",
          "submission.links": "链接",
          "submission.website": "网站",
          "submission.source": "源码",
          "submission.license": "许可证",
          "submission.whyMatters": "项目亮点",
          "submission.why1":
            "<0>DeepBook 金融深度</0> — 将 Predict 从\"猜涨跌\"升级为金库对冲工具 — 真正的金融产品。",
          "submission.why2":
            "<0>比 Vault 更轻量</0> — 不管理用户资金池。记录个人对冲凭证和盈亏，易于端到端实现。",
          "submission.why3":
            "<0>Sui 对象价值</0> — HedgeReceipt 可组合、可审计、可导出 — DAO/金库记账的理想选择。",
          "submission.why4":
            "<0>差异化</0> — 规避 PLP 风险、波动率曲面和分级金库。纯买方保护和报告。",
          "submission.why5":
            "<0>风险透明</0> — 清晰展示成本与保护范围，不夸大收益。",
        },
      },
    },
  });

export default i18n;
