export interface Definition {
  term: string;
  termCn: string;
  definition: string;
  definitionCn: string;
}

export interface Section {
  id: string;
  number: string;
  title: string;
  titleCn: string;
  emoji: string;
  summary: string;
  summaryCn: string;
  keyPoints: string[];
  keyPointsCn: string[];
  color: string;
}

export const actInfo = {
  fullName: "Guiding and Establishing National Innovation for U.S. Stablecoins Act",
  fullNameCn: "美国稳定币国家创新指导和建立法案",
  shortName: "GENIUS Act",
  shortNameCn: "GENIUS法案",
  publicLaw: "Public Law 119-27",
  publicLawCn: "公法第119-27号",
  enactedDate: "July 18, 2025",
  enactedDateCn: "2025年7月18日",
  congress: "119th Congress",
  congressCn: "第119届国会",
  purpose: "To provide for the regulation of payment stablecoins, and for other purposes.",
  purposeCn: "为支付型稳定币的监管及其他目的提供规定。"
};

export const definitions: Definition[] = [
  {
    term: "Payment Stablecoin",
    termCn: "支付型稳定币",
    definition: "A digital asset that is used as a means of payment or settlement, where the issuer is obligated to convert, redeem, or repurchase for a fixed amount of monetary value and maintains a stable value relative to a fixed amount of monetary value.",
    definitionCn: "一种用于支付或结算的数字资产，发行者有义务以固定的货币价值金额进行转换、赎回或回购，并保持相对于固定货币价值金额的稳定价值。"
  },
  {
    term: "Permitted Payment Stablecoin Issuer",
    termCn: "许可支付型稳定币发行者",
    definition: "A person formed in the United States that is either a subsidiary of an insured depository institution approved to issue payment stablecoins, a Federal qualified payment stablecoin issuer, or a State qualified payment stablecoin issuer.",
    definitionCn: "在美国成立的实体，可以是获批发行支付型稳定币的受保存款机构的子公司、联邦合格支付型稳定币发行者或州合格支付型稳定币发行者。"
  },
  {
    term: "Federal Qualified Payment Stablecoin Issuer",
    termCn: "联邦合格支付型稳定币发行者",
    definition: "A nonbank entity approved by the Comptroller to issue payment stablecoins, an uninsured national bank chartered by the Comptroller and approved to issue payment stablecoins, or a Federal branch approved by the Comptroller.",
    definitionCn: "经货币监理署批准发行支付型稳定币的非银行实体、经货币监理署特许并批准发行支付型稳定币的非受保国家银行，或经货币监理署批准的联邦分支机构。"
  },
  {
    term: "State Qualified Payment Stablecoin Issuer",
    termCn: "州合格支付型稳定币发行者",
    definition: "An entity legally established under the laws of a State and approved to issue payment stablecoins by a State payment stablecoin regulator.",
    definitionCn: "根据州法律合法成立并经州支付型稳定币监管机构批准发行支付型稳定币的实体。"
  },
  {
    term: "Digital Asset",
    termCn: "数字资产",
    definition: "Any digital representation of value that is recorded on a cryptographically secured distributed ledger.",
    definitionCn: "记录在加密安全分布式账本上的任何价值的数字表示。"
  },
  {
    term: "Digital Asset Service Provider",
    termCn: "数字资产服务提供商",
    definition: "A person that engages in exchanging digital assets for monetary value, exchanging digital assets for other digital assets, transferring digital assets, acting as a digital asset custodian, or participating in financial services relating to digital asset issuance.",
    definitionCn: "从事将数字资产兑换为货币价值、将数字资产兑换为其他数字资产、转让数字资产、担任数字资产托管人或参与与数字资产发行相关的金融服务的人员。"
  },
  {
    term: "Distributed Ledger",
    termCn: "分布式账本",
    definition: "Technology in which data is shared across a network that creates a public digital ledger of verified transactions or information among network participants and cryptography is used to maintain the integrity of the public ledger.",
    definitionCn: "一种技术，数据在网络中共享，在网络参与者之间创建经过验证的交易或信息的公共数字账本，并使用加密技术来维护公共账本的完整性。"
  },
  {
    term: "Primary Federal Payment Stablecoin Regulator",
    termCn: "主要联邦支付型稳定币监管机构",
    definition: "The appropriate Federal banking agency for subsidiaries of insured depository institutions, the National Credit Union Administration for credit unions, and the Comptroller for Federal qualified payment stablecoin issuers.",
    definitionCn: "对于受保存款机构的子公司，为适当的联邦银行监管机构；对于信用合作社，为国家信用合作社管理局；对于联邦合格支付型稳定币发行者，为货币监理署。"
  },
  {
    term: "Lawful Order",
    termCn: "合法命令",
    definition: "Any final and valid writ, process, order, rule, decree, command, or other requirement issued under Federal law by a court of competent jurisdiction or by an authorized Federal agency that requires a person to seize, freeze, burn, or prevent the transfer of payment stablecoins.",
    definitionCn: "由有管辖权的法院或经授权的联邦机构根据联邦法律发出的任何最终有效的令状、程序、命令、规则、法令、指令或其他要求，要求个人扣押、冻结、销毁或阻止支付型稳定币的转让。"
  },
  {
    term: "Foreign Payment Stablecoin Issuer",
    termCn: "外国支付型稳定币发行者",
    definition: "An issuer of a payment stablecoin that is organized under the laws of or domiciled in a foreign country or U.S. territory and is not a permitted payment stablecoin issuer.",
    definitionCn: "根据外国或美国领土法律组建或在其居住的支付型稳定币发行者，且不是许可支付型稳定币发行者。"
  }
];

export const sections: Section[] = [
  {
    id: "sec1",
    number: "1",
    title: "Short Title",
    titleCn: "简称",
    emoji: "📜",
    summary: "This Act may be cited as the \"Guiding and Establishing National Innovation for U.S. Stablecoins Act\" or the \"GENIUS Act\".",
    summaryCn: "本法案可被引用为「美国稳定币国家创新指导和建立法案」或「GENIUS法案」。",
    keyPoints: [
      "Official name: GENIUS Act",
      "Full name: Guiding and Establishing National Innovation for U.S. Stablecoins Act"
    ],
    keyPointsCn: [
      "官方名称：GENIUS法案",
      "全称：美国稳定币国家创新指导和建立法案"
    ],
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "sec2",
    number: "2",
    title: "Definitions",
    titleCn: "定义",
    emoji: "📖",
    summary: "Establishes key definitions including payment stablecoin, permitted payment stablecoin issuer, digital asset, distributed ledger, and various regulatory terms.",
    summaryCn: "建立关键定义，包括支付型稳定币、许可支付型稳定币发行者、数字资产、分布式账本以及各种监管术语。",
    keyPoints: [
      "Payment stablecoin: digital asset for payment/settlement with stable value",
      "Three types of permitted issuers: subsidiaries of insured depository institutions, Federal qualified issuers, State qualified issuers",
      "Digital asset: value recorded on cryptographically secured distributed ledger",
      "Excludes national currency, deposits, and securities from payment stablecoin definition"
    ],
    keyPointsCn: [
      "支付型稳定币：用于支付/结算且价值稳定的数字资产",
      "三种许可发行者类型：受保存款机构子公司、联邦合格发行者、州合格发行者",
      "数字资产：记录在加密安全分布式账本上的价值",
      "支付型稳定币定义排除国家货币、存款和证券"
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "sec3",
    number: "3",
    title: "Issuance and Treatment of Payment Stablecoins",
    titleCn: "支付型稳定币的发行和处理",
    emoji: "🏦",
    summary: "Only permitted payment stablecoin issuers may issue payment stablecoins in the United States. Establishes prohibition on offers/sales by digital asset service providers of non-compliant stablecoins.",
    summaryCn: "只有许可的支付型稳定币发行者才能在美国发行支付型稳定币。建立数字资产服务提供商出售或提供不合规稳定币的禁令。",
    keyPoints: [
      "Only permitted issuers can issue payment stablecoins in the U.S.",
      "3-year transition period before prohibition on non-compliant stablecoins",
      "Penalty: up to $1,000,000 fine and/or 5 years imprisonment for violations",
      "Non-compliant stablecoins cannot be treated as cash or cash equivalents",
      "Exempt: direct transfers between individuals, personal international transfers"
    ],
    keyPointsCn: [
      "只有许可发行者才能在美国发行支付型稳定币",
      "禁止不合规稳定币前有3年过渡期",
      "处罚：违规者最高罚款100万美元和/或监禁5年",
      "不合规稳定币不能作为现金或现金等价物处理",
      "豁免：个人之间的直接转账、个人国际转账"
    ],
    color: "from-green-500 to-emerald-500"
  },
  {
    id: "sec4",
    number: "4",
    title: "Requirements for Issuing Payment Stablecoins",
    titleCn: "发行支付型稳定币的要求",
    emoji: "📋",
    summary: "Comprehensive requirements including 1:1 reserve backing, reserve asset types, redemption policies, monthly certifications, capital requirements, AML compliance, and prohibition on interest payments.",
    summaryCn: "综合要求包括1:1储备支持、储备资产类型、赎回政策、月度认证、资本要求、反洗钱合规以及禁止支付利息。",
    keyPoints: [
      "1:1 reserve backing required at all times",
      "Permitted reserves: U.S. coins/currency, demand deposits, T-bills (≤93 days), repos, money market funds",
      "No rehypothecation of reserves (with limited exceptions)",
      "Monthly CEO/CFO certification to regulators",
      "Prohibition on paying interest or yield to stablecoin holders",
      "Public companies not predominantly in financial activities need Stablecoin Certification Review Committee approval",
      "Officers/directors convicted of certain felonies prohibited from serving"
    ],
    keyPointsCn: [
      "始终要求1:1储备支持",
      "允许的储备：美国硬币/货币、活期存款、国库券（≤93天）、回购协议、货币市场基金",
      "禁止对储备进行再抵押（有限例外）",
      "每月向监管机构提交CEO/CFO认证",
      "禁止向稳定币持有者支付利息或收益",
      "非以金融活动为主的上市公司需获得稳定币认证审查委员会批准",
      "禁止因某些重罪被定罪的高管/董事任职"
    ],
    color: "from-yellow-500 to-orange-500"
  },
  {
    id: "sec5",
    number: "5",
    title: "Approval Process",
    titleCn: "审批流程",
    emoji: "✅",
    summary: "Establishes the application and approval process for subsidiaries of insured depository institutions and Federal qualified payment stablecoin issuers.",
    summaryCn: "建立受保存款机构子公司和联邦合格支付型稳定币发行者的申请和审批流程。",
    keyPoints: [
      "Primary Federal regulators must receive and review applications",
      "120-day decision timeline for substantially complete applications",
      "Factors considered: financial condition, compliance history, officer integrity, redemption policy",
      "Application deemed approved if no decision within 120 days",
      "Denial must include written explanation with specific findings",
      "12-month safe harbor for pending applications",
      "Annual AML/sanctions compliance certification required"
    ],
    keyPointsCn: [
      "主要联邦监管机构必须接收和审查申请",
      "基本完整申请的120天决定时限",
      "考虑因素：财务状况、合规历史、高管诚信、赎回政策",
      "如120天内无决定，申请视为批准",
      "拒绝必须包含有具体调查结果的书面说明",
      "待处理申请有12个月安全港",
      "需要年度反洗钱/制裁合规认证"
    ],
    color: "from-teal-500 to-green-500"
  },
  {
    id: "sec6",
    number: "6",
    title: "Supervision and Enforcement",
    titleCn: "监督和执法",
    emoji: "👮",
    summary: "Federal qualified payment stablecoin issuers and subsidiaries of insured depository institutions are subject to supervision by primary Federal regulators with enforcement powers.",
    summaryCn: "联邦合格支付型稳定币发行者和受保存款机构子公司受主要联邦监管机构的监督，监管机构具有执法权力。",
    keyPoints: [
      "Submission of reports on financial condition and risk management",
      "Regular examinations by primary Federal regulators",
      "Suspension/revocation authority for willful violations",
      "Cease-and-desist orders available",
      "Removal authority for institution-affiliated parties",
      "Civil penalties: up to $100,000/day for violations",
      "Does not apply to State qualified issuers under $10B"
    ],
    keyPointsCn: [
      "提交财务状况和风险管理报告",
      "主要联邦监管机构定期检查",
      "对故意违规有暂停/撤销权力",
      "可发出停止令",
      "对机构关联方有解除职务的权力",
      "民事处罚：违规最高每天10万美元",
      "不适用于100亿美元以下的州合格发行者"
    ],
    color: "from-red-500 to-pink-500"
  },
  {
    id: "sec7",
    number: "7",
    title: "State Qualified Payment Stablecoin Issuers",
    titleCn: "州合格支付型稳定币发行者",
    emoji: "🏛️",
    summary: "State payment stablecoin regulators have authority over State qualified issuers. Includes provisions for Federal oversight in unusual circumstances and effect on State law.",
    summaryCn: "州支付型稳定币监管机构对州合格发行者有管辖权。包括在特殊情况下联邦监督的条款以及对州法律的影响。",
    keyPoints: [
      "State regulators have supervisory and enforcement authority",
      "May enter into MOUs with the Federal Reserve Board",
      "Information sharing with the Board required",
      "Board has emergency enforcement authority in unusual/exigent circumstances",
      "State consumer protection laws preserved",
      "Issuers >$10B transition to Federal oversight within 360 days"
    ],
    keyPointsCn: [
      "州监管机构有监督和执法权力",
      "可与联邦储备委员会签订谅解备忘录",
      "需要与委员会共享信息",
      "委员会在异常/紧急情况下有紧急执法权",
      "保留州消费者保护法",
      "超过100亿美元的发行者在360天内过渡到联邦监督"
    ],
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: "sec8",
    number: "8",
    title: "Anti-Money Laundering Protections",
    titleCn: "反洗钱保护",
    emoji: "🛡️",
    summary: "Foreign payment stablecoin issuers must comply with lawful orders. Treasury can designate noncompliant issuers and prohibit secondary trading.",
    summaryCn: "外国支付型稳定币发行者必须遵守合法命令。财政部可以指定不合规发行者并禁止二级交易。",
    keyPoints: [
      "Foreign issuers must have capability to comply with lawful orders",
      "Treasury can designate noncompliant foreign issuers",
      "30-day notice before prohibition on secondary trading",
      "Civil penalties: up to $100,000/day for service providers, $1,000,000/day for foreign issuers",
      "Waivers available for national security and intelligence activities",
      "Treasury authority to block transactions preserved"
    ],
    keyPointsCn: [
      "外国发行者必须有能力遵守合法命令",
      "财政部可以指定不合规的外国发行者",
      "禁止二级交易前30天通知",
      "民事处罚：服务提供商每天最高10万美元，外国发行者每天最高100万美元",
      "可为国家安全和情报活动提供豁免",
      "保留财政部阻止交易的权力"
    ],
    color: "from-gray-600 to-gray-800"
  },
  {
    id: "sec9",
    number: "9",
    title: "Anti-Money Laundering Innovation",
    titleCn: "反洗钱创新",
    emoji: "🔬",
    summary: "Treasury to seek public comment and conduct research on innovative methods to detect illicit activity involving digital assets.",
    summaryCn: "财政部就检测涉及数字资产的非法活动的创新方法征求公众意见并进行研究。",
    keyPoints: [
      "60-day public comment period on innovative AML methods",
      "Research on AI, blockchain monitoring, digital identity verification",
      "FinCEN guidance required within 3 years",
      "Report to Congress on legislative recommendations",
      "Standards for monitoring blockchain transactions",
      "Tailored risk management for DeFi protocols"
    ],
    keyPointsCn: [
      "创新反洗钱方法的60天公众意见征求期",
      "研究人工智能、区块链监控、数字身份验证",
      "3年内需要FinCEN指导",
      "向国会报告立法建议",
      "监控区块链交易的标准",
      "为DeFi协议量身定制风险管理"
    ],
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: "sec10",
    number: "10",
    title: "Custody Requirements",
    titleCn: "托管要求",
    emoji: "🔐",
    summary: "Requirements for persons providing custodial services for payment stablecoin reserves, including segregation and customer protection.",
    summaryCn: "为支付型稳定币储备提供托管服务的人员要求，包括隔离和客户保护。",
    keyPoints: [
      "Custodians must be supervised by Federal or State regulators",
      "Customer property must be treated as belonging to customer",
      "Commingling prohibited with custodian's own assets",
      "Omnibus accounts permitted at depository institutions",
      "Customer claims have priority over custodian creditors",
      "Self-custody hardware/software providers excluded from requirements"
    ],
    keyPointsCn: [
      "托管人必须受联邦或州监管机构监督",
      "客户资产必须被视为属于客户",
      "禁止与托管人自有资产混合",
      "允许在存款机构开设综合账户",
      "客户索赔优先于托管人债权人",
      "自托管硬件/软件提供商不受要求约束"
    ],
    color: "from-amber-500 to-yellow-500"
  },
  {
    id: "sec11",
    number: "11",
    title: "Insolvency Proceedings",
    titleCn: "破产程序",
    emoji: "⚖️",
    summary: "Treatment of payment stablecoin issuers in bankruptcy, including priority for stablecoin holders and automatic stay provisions.",
    summaryCn: "支付型稳定币发行者在破产中的处理，包括稳定币持有者的优先权和自动中止条款。",
    keyPoints: [
      "Stablecoin holders have priority over other creditors for reserves",
      "Automatic stay on redemptions from reserves during bankruptcy",
      "Court may lift stay to distribute available reserves within 14 days",
      "Payment stablecoin reserves excluded from bankruptcy estate",
      "Comptroller or State regulator must appear in bankruptcy proceedings",
      "Study on insolvency gaps required within 3 years"
    ],
    keyPointsCn: [
      "稳定币持有者对储备的优先权高于其他债权人",
      "破产期间自动中止从储备中赎回",
      "法院可在14天内解除中止以分配可用储备",
      "支付型稳定币储备不计入破产财产",
      "货币监理署或州监管机构必须出席破产程序",
      "需在3年内进行破产缺口研究"
    ],
    color: "from-rose-500 to-red-500"
  },
  {
    id: "sec12",
    number: "12",
    title: "Interoperability Standards",
    titleCn: "互操作性标准",
    emoji: "🔗",
    summary: "Federal regulators may prescribe standards for interoperability among payment stablecoin issuers and the broader digital finance ecosystem.",
    summaryCn: "联邦监管机构可以制定支付型稳定币发行者之间以及与更广泛数字金融生态系统的互操作性标准。",
    keyPoints: [
      "Consultation with NIST and standard-setting organizations",
      "Promote compatibility among permitted issuers",
      "Interoperability with accepted communication protocols",
      "Interoperability with blockchains (permissioned and public)"
    ],
    keyPointsCn: [
      "与NIST和标准制定组织协商",
      "促进许可发行者之间的兼容性",
      "与公认通信协议的互操作性",
      "与区块链（许可和公共）的互操作性"
    ],
    color: "from-violet-500 to-purple-500"
  },
  {
    id: "sec13",
    number: "13",
    title: "Rulemaking",
    titleCn: "规则制定",
    emoji: "📝",
    summary: "Regulators must promulgate implementing regulations within 1 year through notice and comment rulemaking.",
    summaryCn: "监管机构必须在1年内通过通知和评论程序制定实施法规。",
    keyPoints: [
      "1-year deadline for implementing regulations",
      "Coordination among Federal and State regulators",
      "Report to Congress within 180 days confirming regulations",
      "Notice and comment rulemaking required"
    ],
    keyPointsCn: [
      "实施法规的1年期限",
      "联邦和州监管机构之间的协调",
      "180天内向国会报告确认法规",
      "需要通知和评论程序"
    ],
    color: "from-lime-500 to-green-500"
  },
  {
    id: "sec14",
    number: "14",
    title: "Study on Non-Payment Stablecoins",
    titleCn: "非支付型稳定币研究",
    emoji: "🔍",
    summary: "Treasury to study non-payment stablecoins including algorithmic and endogenously collateralized stablecoins.",
    summaryCn: "财政部研究非支付型稳定币，包括算法稳定币和内生抵押稳定币。",
    keyPoints: [
      "Study within 365 days of enactment",
      "Analysis of non-payment stablecoin categories",
      "Review of algorithmic designs",
      "Examination of governance structures",
      "Consumer disclosure analysis"
    ],
    keyPointsCn: [
      "颁布后365天内完成研究",
      "分析非支付型稳定币类别",
      "审查算法设计",
      "检查治理结构",
      "消费者披露分析"
    ],
    color: "from-fuchsia-500 to-pink-500"
  },
  {
    id: "sec15",
    number: "15",
    title: "Reports",
    titleCn: "报告",
    emoji: "📊",
    summary: "Annual reporting requirements on the status of the payment stablecoin industry and financial stability risks.",
    summaryCn: "关于支付型稳定币行业状况和金融稳定风险的年度报告要求。",
    keyPoints: [
      "Annual reports beginning 1 year after enactment",
      "Summary of payment stablecoin trends",
      "Application approvals and rejections",
      "Financial stability risk assessment",
      "Incorporation into FSOC annual report"
    ],
    keyPointsCn: [
      "颁布1年后开始年度报告",
      "支付型稳定币趋势摘要",
      "申请批准和拒绝情况",
      "金融稳定风险评估",
      "纳入FSOC年度报告"
    ],
    color: "from-sky-500 to-blue-500"
  },
  {
    id: "sec16",
    number: "16",
    title: "Authority of Banking Institutions",
    titleCn: "银行机构的权力",
    emoji: "🏛️",
    summary: "Preserves authority of banking institutions to engage in permissible activities and clarifies treatment of custody activities.",
    summaryCn: "保留银行机构从事允许活动的权力，并明确托管活动的处理。",
    keyPoints: [
      "Banks may accept deposits and issue digital assets representing them",
      "Banks may use distributed ledger for books and records",
      "Banks may provide custodial services for stablecoins",
      "Custody assets not required to be on balance sheet as liability",
      "No excess capital requirements for custody of digital assets",
      "State-chartered banks with stablecoin subsidiaries may operate nationally"
    ],
    keyPointsCn: [
      "银行可以接受存款并发行代表它们的数字资产",
      "银行可以使用分布式账本进行账簿记录",
      "银行可以为稳定币提供托管服务",
      "托管资产不需要作为负债记入资产负债表",
      "数字资产托管无需额外资本要求",
      "拥有稳定币子公司的州特许银行可在全国范围内运营"
    ],
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: "sec17",
    number: "17",
    title: "Not Securities or Commodities",
    titleCn: "非证券或商品",
    emoji: "📜",
    summary: "Clarifies that payment stablecoins issued by permitted issuers are not securities or commodities, and permitted issuers are not investment companies.",
    summaryCn: "明确许可发行者发行的支付型稳定币不是证券或商品，许可发行者也不是投资公司。",
    keyPoints: [
      "Amendments to Investment Advisers Act of 1940",
      "Amendments to Investment Company Act of 1940",
      "Amendments to Securities Act of 1933",
      "Amendments to Securities Exchange Act of 1934",
      "Amendments to Securities Investor Protection Act of 1970",
      "Amendments to Commodity Exchange Act"
    ],
    keyPointsCn: [
      "修订1940年投资顾问法",
      "修订1940年投资公司法",
      "修订1933年证券法",
      "修订1934年证券交易法",
      "修订1970年证券投资者保护法",
      "修订商品交易法"
    ],
    color: "from-orange-500 to-red-500"
  },
  {
    id: "sec18",
    number: "18",
    title: "Foreign Issuers and Reciprocity",
    titleCn: "外国发行者和互惠",
    emoji: "🌍",
    summary: "Exceptions for foreign payment stablecoin issuers from comparable jurisdictions and reciprocal arrangements.",
    summaryCn: "来自可比司法管辖区的外国支付型稳定币发行者的例外和互惠安排。",
    keyPoints: [
      "Treasury determines comparable foreign regulatory regimes",
      "Foreign issuers must register with the Comptroller",
      "Must hold U.S. reserves for U.S. customers",
      "Not from sanctioned jurisdictions or money laundering concerns",
      "30-day registration approval process",
      "Reciprocal arrangements with comparable jurisdictions",
      "210-day timeline for Treasury determination"
    ],
    keyPointsCn: [
      "财政部确定可比的外国监管制度",
      "外国发行者必须向货币监理署注册",
      "必须为美国客户持有美国储备",
      "不得来自受制裁的司法管辖区或洗钱关注地区",
      "30天注册审批流程",
      "与可比司法管辖区的互惠安排",
      "财政部决定的210天时限"
    ],
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: "sec19",
    number: "19",
    title: "Disclosure Requirements",
    titleCn: "披露要求",
    emoji: "📋",
    summary: "Amendments to financial disclosure requirements for public officials regarding payment stablecoins.",
    summaryCn: "关于支付型稳定币的公职人员财务披露要求修订。",
    keyPoints: [
      "Payment stablecoins under $5,000 exempt from detailed disclosure",
      "Amendment to 5 U.S.C. 13104(a)(3)"
    ],
    keyPointsCn: [
      "5000美元以下的支付型稳定币免于详细披露",
      "修订《美国法典》第5卷第13104(a)(3)条"
    ],
    color: "from-pink-500 to-rose-500"
  },
  {
    id: "sec20",
    number: "20",
    title: "Effective Date",
    titleCn: "生效日期",
    emoji: "📅",
    summary: "The Act takes effect 18 months after enactment or 120 days after final regulations are issued, whichever is earlier.",
    summaryCn: "本法案在颁布后18个月或最终法规发布后120天生效，以较早者为准。",
    keyPoints: [
      "18 months after July 18, 2025 OR",
      "120 days after final implementing regulations",
      "Whichever date comes first"
    ],
    keyPointsCn: [
      "2025年7月18日后18个月或",
      "最终实施法规发布后120天",
      "以较早日期为准"
    ],
    color: "from-gray-500 to-slate-600"
  }
];

export const quizQuestions = [
  {
    question: "What types of entities can be a Permitted Payment Stablecoin Issuer?",
    questionCn: "哪些类型的实体可以成为许可支付型稳定币发行者？",
    options: [
      "Only Federal banks",
      "Subsidiaries of insured depository institutions, Federal qualified issuers, and State qualified issuers",
      "Any cryptocurrency exchange",
      "Only tech companies"
    ],
    optionsCn: [
      "仅联邦银行",
      "受保存款机构子公司、联邦合格发行者和州合格发行者",
      "任何加密货币交易所",
      "仅科技公司"
    ],
    correct: 1
  },
  {
    question: "What is the reserve backing requirement for payment stablecoins?",
    questionCn: "支付型稳定币的储备支持要求是什么？",
    options: [
      "50% backing",
      "75% backing",
      "100% (1:1) backing",
      "No requirement"
    ],
    optionsCn: [
      "50%支持",
      "75%支持",
      "100%（1:1）支持",
      "无要求"
    ],
    correct: 2
  },
  {
    question: "Can payment stablecoin issuers pay interest or yield to stablecoin holders?",
    questionCn: "支付型稳定币发行者可以向稳定币持有者支付利息或收益吗？",
    options: [
      "Yes, unlimited",
      "Yes, up to 5% annually",
      "No, it is prohibited",
      "Only with regulator approval"
    ],
    optionsCn: [
      "是的，无限制",
      "是的，每年最高5%",
      "不可以，这是被禁止的",
      "只有在监管机构批准的情况下"
    ],
    correct: 2
  },
  {
    question: "What is the maximum maturity for Treasury bills held as reserves?",
    questionCn: "作为储备持有的国库券的最长期限是多少？",
    options: [
      "30 days",
      "60 days",
      "93 days",
      "180 days"
    ],
    optionsCn: [
      "30天",
      "60天",
      "93天",
      "180天"
    ],
    correct: 2
  },
  {
    question: "When does a State qualified issuer need to transition to Federal oversight?",
    questionCn: "州合格发行者何时需要过渡到联邦监督？",
    options: [
      "When outstanding issuance exceeds $1 billion",
      "When outstanding issuance exceeds $10 billion",
      "When outstanding issuance exceeds $50 billion",
      "Never"
    ],
    optionsCn: [
      "当流通量超过10亿美元时",
      "当流通量超过100亿美元时",
      "当流通量超过500亿美元时",
      "永远不需要"
    ],
    correct: 1
  },
  {
    question: "Are payment stablecoins considered securities under the GENIUS Act?",
    questionCn: "根据GENIUS法案，支付型稳定币是否被视为证券？",
    options: [
      "Yes, always",
      "No, they are explicitly excluded",
      "Only if issued by banks",
      "Only if traded on exchanges"
    ],
    optionsCn: [
      "是的，始终如此",
      "不是，它们被明确排除在外",
      "只有银行发行的才算",
      "只有在交易所交易的才算"
    ],
    correct: 1
  },
  {
    question: "What happens to stablecoin holders' claims in bankruptcy?",
    questionCn: "稳定币持有者的索赔在破产中会怎样？",
    options: [
      "They are treated like other creditors",
      "They have priority over other creditors for reserves",
      "They receive nothing",
      "They must wait until all other creditors are paid"
    ],
    optionsCn: [
      "他们与其他债权人一样对待",
      "他们对储备的优先权高于其他债权人",
      "他们什么都得不到",
      "他们必须等到所有其他债权人获得支付"
    ],
    correct: 1
  },
  {
    question: "How long does a regulator have to decide on a substantially complete application?",
    questionCn: "监管机构有多长时间对基本完整的申请做出决定？",
    options: [
      "30 days",
      "60 days",
      "90 days",
      "120 days"
    ],
    optionsCn: [
      "30天",
      "60天",
      "90天",
      "120天"
    ],
    correct: 3
  }
];
