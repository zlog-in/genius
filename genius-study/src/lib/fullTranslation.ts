// GENIUS法案 - 专业中文翻译
// Guiding and Establishing National Innovation for U.S. Stablecoins Act
// 美国稳定币国家创新指导与建立法案

export const fullTranslation = {
  header: {
    en: `Statute at Large 139 Stat. 419 - Public Law No. 119-27 (07/18/2025)
[119th Congress Public Law 27]
[From the U.S. Government Publishing Office]

Public Law 119-27
119th Congress

An Act

To provide for the regulation of payment stablecoins, and for other purposes.`,
    cn: `《美国法律大全》第139卷第419页 - 公法第119-27号（2025年7月18日）
【第119届国会公法第27号】
【美国政府出版局发布】

公法第119-27号
第119届国会

法案

为支付型稳定币的监管及其他目的制定规定。`
  },

  // Base URL for Congress.gov text
  congressBaseUrl: "https://www.congress.gov/bill/119th-congress/senate-bill/1582/text",
  // PDF URL from GovInfo
  pdfUrl: "https://www.govinfo.gov/content/pkg/PLAW-119publ27/pdf/PLAW-119publ27.pdf",

  section1: {
    number: "1",
    title: {
      en: "SHORT TITLE",
      cn: "简称"
    },
    content: {
      en: `This Act may be cited as the "Guiding and Establishing National Innovation for U.S. Stablecoins Act" or the "GENIUS Act".`,
      cn: `本法案可被引用为《美国稳定币国家创新指导与建立法案》或《GENIUS法案》。`
    },
    uscode: "12 USC 5901 note"
  },

  section2: {
    number: "2",
    title: {
      en: "DEFINITIONS",
      cn: "定义"
    },
    uscode: "12 USC 5901",
    intro: {
      en: "In this Act:",
      cn: "在本法案中："
    },
    definitions: [
      {
        number: "(1)",
        term: {
          en: "Appropriate Federal banking agency",
          cn: "适当的联邦银行监管机构"
        },
        definition: {
          en: `The term "appropriate Federal banking agency" has the meaning given that term in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813).`,
          cn: `"适当的联邦银行监管机构"一词的含义与《联邦存款保险法》第3条（《美国法典》第12编第1813条）中赋予该术语的含义相同。`
        }
      },
      {
        number: "(2)",
        term: {
          en: "Bank Secrecy Act",
          cn: "《银行保密法》"
        },
        definition: {
          en: `The term "Bank Secrecy Act" means—
(A) section 21 of the Federal Deposit Insurance Act (12 U.S.C. 1829b);
(B) chapter 2 of title I of Public Law 91-508 (12 U.S.C. 1951 et seq.); and
(C) subchapter II of chapter 53 of title 31, United States Code.`,
          cn: `"《银行保密法》"一词是指——
（A）《联邦存款保险法》第21条（《美国法典》第12编第1829b条）；
（B）公法第91-508号第一编第2章（《美国法典》第12编第1951条及以下）；以及
（C）《美国法典》第31编第53章第二分章。`
        }
      },
      {
        number: "(3)",
        term: {
          en: "Board",
          cn: "委员会"
        },
        definition: {
          en: `The term "Board" means the Board of Governors of the Federal Reserve System.`,
          cn: `"委员会"一词是指联邦储备系统理事会。`
        }
      },
      {
        number: "(4)",
        term: {
          en: "Comptroller",
          cn: "货币监理署"
        },
        definition: {
          en: `The term "Comptroller" means the Office of the Comptroller of the Currency.`,
          cn: `"货币监理署"一词是指货币监理署。`
        }
      },
      {
        number: "(5)",
        term: {
          en: "Corporation",
          cn: "公司"
        },
        definition: {
          en: `The term "Corporation" means the Federal Deposit Insurance Corporation.`,
          cn: `"公司"一词是指联邦存款保险公司。`
        }
      },
      {
        number: "(6)",
        term: {
          en: "Digital asset",
          cn: "数字资产"
        },
        definition: {
          en: `The term "digital asset" means any digital representation of value that is recorded on a cryptographically secured distributed ledger.`,
          cn: `"数字资产"一词是指记录在加密安全分布式账本上的任何价值的数字表示形式。`
        }
      },
      {
        number: "(7)",
        term: {
          en: "Digital asset service provider",
          cn: "数字资产服务提供商"
        },
        definition: {
          en: `The term "digital asset service provider"—
(A) means a person that, for compensation or profit, engages in the business in the United States (including on behalf of customers or users in the United States) of—
    (i) exchanging digital assets for monetary value;
    (ii) exchanging digital assets for other digital assets;
    (iii) transferring digital assets to a third party;
    (iv) acting as a digital asset custodian; or
    (v) participating in financial services relating to digital asset issuance; and
(B) does not include—
    (i) a distributed ledger protocol;
    (ii) developing, operating, or engaging in the business of developing distributed ledger protocols or self-custodial software interfaces;
    (iii) an immutable and self-custodial software interface;
    (iv) developing, operating, or engaging in the business of validating transactions or operating a distributed ledger; or
    (v) participating in a liquidity pool or other similar mechanism for the provisioning of liquidity for peer-to-peer transactions.`,
          cn: `"数字资产服务提供商"一词——
（A）是指为获取报酬或利润，在美国从事以下业务的人（包括代表美国境内的客户或用户）——
    （i）将数字资产兑换为货币价值；
    （ii）将数字资产兑换为其他数字资产；
    （iii）将数字资产转让给第三方；
    （iv）担任数字资产托管人；或
    （v）参与与数字资产发行相关的金融服务；并且
（B）不包括——
    （i）分布式账本协议；
    （ii）开发、运营或从事开发分布式账本协议或自托管软件接口的业务；
    （iii）不可变更的自托管软件接口；
    （iv）开发、运营或从事验证交易或运营分布式账本的业务；或
    （v）参与流动性池或其他类似机制以为点对点交易提供流动性。`
        }
      },
      {
        number: "(8)",
        term: {
          en: "Distributed ledger",
          cn: "分布式账本"
        },
        definition: {
          en: `The term "distributed ledger" means technology in which data is shared across a network that creates a public digital ledger of verified transactions or information among network participants and cryptography is used to link the data to maintain the integrity of the public ledger and execute other functions.`,
          cn: `"分布式账本"一词是指一种技术，其中数据在网络中共享，在网络参与者之间创建经过验证的交易或信息的公共数字账本，并使用加密技术链接数据以维护公共账本的完整性并执行其他功能。`
        }
      },
      {
        number: "(9)",
        term: {
          en: "Distributed ledger protocol",
          cn: "分布式账本协议"
        },
        definition: {
          en: `The term "distributed ledger protocol" means publicly available and accessible executable software deployed to a distributed ledger, including smart contracts or networks of smart contracts.`,
          cn: `"分布式账本协议"一词是指部署到分布式账本上的公开可用且可访问的可执行软件，包括智能合约或智能合约网络。`
        }
      },
      {
        number: "(10)",
        term: {
          en: "Federal branch",
          cn: "联邦分支机构"
        },
        definition: {
          en: `The term "Federal branch" has the meaning given that term in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813).`,
          cn: `"联邦分支机构"一词的含义与《联邦存款保险法》第3条（《美国法典》第12编第1813条）中赋予该术语的含义相同。`
        }
      },
      {
        number: "(11)",
        term: {
          en: "Federal qualified payment stablecoin issuer",
          cn: "联邦合格支付型稳定币发行人"
        },
        definition: {
          en: `The term "Federal qualified payment stablecoin issuer" means—
(A) a nonbank entity, other than a State qualified payment stablecoin issuer, approved by the Comptroller, pursuant to section 5, to issue payment stablecoins;
(B) an uninsured national bank—
    (i) that is chartered by the Comptroller, pursuant to title LXII of the Revised Statutes; and
    (ii) that is approved by the Comptroller, pursuant to section 5, to issue payment stablecoins; and
(C) a Federal branch that is approved by the Comptroller, pursuant to section 5, to issue payment stablecoins.`,
          cn: `"联邦合格支付型稳定币发行人"一词是指——
（A）根据第5条经货币监理署批准发行支付型稳定币的非银行实体（州合格支付型稳定币发行人除外）；
（B）非受保国家银行——
    （i）根据《修订法规》第六十二编由货币监理署特许成立；并且
    （ii）根据第5条经货币监理署批准发行支付型稳定币；以及
（C）根据第5条经货币监理署批准发行支付型稳定币的联邦分支机构。`
        }
      },
      {
        number: "(12)",
        term: {
          en: "Foreign payment stablecoin issuer",
          cn: "外国支付型稳定币发行人"
        },
        definition: {
          en: `The term "foreign payment stablecoin issuer" means an issuer of a payment stablecoin that is—
(A) organized under the laws of or domiciled in a foreign country, a territory of the United States, Puerto Rico, Guam, American Samoa, or the Virgin Islands; and
(B) not a permitted payment stablecoin issuer.`,
          cn: `"外国支付型稳定币发行人"一词是指支付型稳定币的发行人，该发行人——
（A）依据外国、美国领土、波多黎各、关岛、美属萨摩亚或维尔京群岛的法律组建或在上述地区注册；并且
（B）不是许可的支付型稳定币发行人。`
        }
      },
      {
        number: "(13)",
        term: {
          en: "Institution-affiliated party",
          cn: "机构关联方"
        },
        definition: {
          en: `With respect to a permitted payment stablecoin issuer, the term "institution-affiliated party" means any director, officer, employee, or controlling stockholder of the permitted payment stablecoin issuer.`,
          cn: `就许可的支付型稳定币发行人而言，"机构关联方"一词是指许可的支付型稳定币发行人的任何董事、高级管理人员、雇员或控股股东。`
        }
      },
      {
        number: "(14)",
        term: {
          en: "Insured credit union",
          cn: "受保信用合作社"
        },
        definition: {
          en: `The term "insured credit union" has the meaning given that term in section 101 of the Federal Credit Union Act (12 U.S.C. 1752).`,
          cn: `"受保信用合作社"一词的含义与《联邦信用合作社法》第101条（《美国法典》第12编第1752条）中赋予该术语的含义相同。`
        }
      },
      {
        number: "(15)",
        term: {
          en: "Insured depository institution",
          cn: "受保存款机构"
        },
        definition: {
          en: `The term "insured depository institution" means—
(A) an insured depository institution, as defined in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813); and
(B) an insured credit union.`,
          cn: `"受保存款机构"一词是指——
（A）《联邦存款保险法》第3条（《美国法典》第12编第1813条）所定义的受保存款机构；以及
（B）受保信用合作社。`
        }
      },
      {
        number: "(16)",
        term: {
          en: "Lawful order",
          cn: "合法命令"
        },
        definition: {
          en: `The term "lawful order" means any final and valid writ, process, order, rule, decree, command, or other requirement issued or promulgated under Federal law, issued by a court of competent jurisdiction or by an authorized Federal agency pursuant to its statutory authority, that—
(A) requires a person to seize, freeze, burn, or prevent the transfer of payment stablecoins issued by the person;
(B) specifies the payment stablecoins or accounts subject to blocking with reasonable particularity; and
(C) is subject to judicial or administrative review or appeal as provided by law.`,
          cn: `"合法命令"一词是指根据联邦法律发布或颁布的任何最终有效的令状、程序、命令、规则、法令、指令或其他要求，由有管辖权的法院或经授权的联邦机构依据其法定权力发布，该命令——
（A）要求某人扣押、冻结、销毁或阻止该人发行的支付型稳定币的转让；
（B）以合理的具体性指明须被冻结的支付型稳定币或账户；并且
（C）可依法进行司法审查或行政审查或上诉。`
        }
      },
      {
        number: "(17)",
        term: {
          en: "Monetary value",
          cn: "货币价值"
        },
        definition: {
          en: `The term "monetary value" means a national currency or deposit (as defined in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813)) denominated in a national currency.`,
          cn: `"货币价值"一词是指国家货币或以国家货币计价的存款（定义见《联邦存款保险法》第3条（《美国法典》第12编第1813条））。`
        }
      },
      {
        number: "(18)",
        term: {
          en: "Money",
          cn: "货币"
        },
        definition: {
          en: `The term "money"—
(A) means a medium of exchange currently authorized or adopted by a domestic or foreign government; and
(B) includes a monetary unit of account established by an intergovernmental organization or by agreement between 2 or more countries.`,
          cn: `"货币"一词——
（A）是指目前由国内或外国政府授权或采用的交换媒介；并且
（B）包括由政府间组织或两个或两个以上国家之间的协议所建立的货币记账单位。`
        }
      },
      {
        number: "(19)",
        term: {
          en: "National currency",
          cn: "国家货币"
        },
        definition: {
          en: `The term "national currency" means each of the following:
(A) A Federal Reserve note (as the term is used in the first undesignated paragraph of section 16 of the Federal Reserve Act (12 U.S.C. 411)).
(B) Money standing to the credit of an account with a Federal Reserve Bank.
(C) Money issued by a foreign central bank.
(D) Money issued by an intergovernmental organization pursuant to an agreement by 2 or more governments.`,
          cn: `"国家货币"一词是指以下各项：
（A）联邦储备券（该术语在《联邦储备法》第16条第一款（《美国法典》第12编第411条）中使用）。
（B）联邦储备银行账户中的贷方资金。
（C）外国中央银行发行的货币。
（D）政府间组织根据两个或两个以上政府之间的协议发行的货币。`
        }
      },
      {
        number: "(20)",
        term: {
          en: "Nonbank entity",
          cn: "非银行实体"
        },
        definition: {
          en: `The term "nonbank entity" means a person that is not a depository institution or subsidiary of a depository institution.`,
          cn: `"非银行实体"一词是指非存款机构或存款机构子公司的人。`
        }
      },
      {
        number: "(21)",
        term: {
          en: "Offer",
          cn: "要约"
        },
        definition: {
          en: `The term "offer" means to make available for purchase, sale, or exchange.`,
          cn: `"要约"一词是指使其可供购买、出售或交换。`
        }
      },
      {
        number: "(22)",
        term: {
          en: "Payment stablecoin",
          cn: "支付型稳定币"
        },
        definition: {
          en: `The term "payment stablecoin"—
(A) means a digital asset—
    (i) that is, or is designed to be, used as a means of payment or settlement; and
    (ii) the issuer of which—
        (I) is obligated to convert, redeem, or repurchase for a fixed amount of monetary value, not including a digital asset denominated in a fixed amount of monetary value; and
        (II) represents that such issuer will maintain, or create the reasonable expectation that it will maintain, a stable value relative to the value of a fixed amount of monetary value; and
(B) does not include a digital asset that—
    (i) is a national currency;
    (ii) is a deposit (as defined in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813)), including a deposit recorded using distributed ledger technology; or
    (iii) is a security, as defined in section 2 of the Securities Act of 1933 (15 U.S.C. 77b), section 3 of the Securities Exchange Act of 1934 (15 U.S.C. 78c), or section 2 of the Investment Company Act of 1940 (15 U.S.C. 80a-2), except that, for the avoidance of doubt, no bond, note, evidence of indebtedness, or investment contract that was issued by a permitted payment stablecoin issuer shall qualify as a security solely by virtue of its satisfying the conditions described in subparagraph (A), consistent with section 17 of this Act.`,
          cn: `"支付型稳定币"一词——
（A）是指一种数字资产——
    （i）该数字资产正在或被设计为用作支付或结算手段；并且
    （ii）其发行人——
        （I）有义务以固定金额的货币价值进行兑换、赎回或回购，不包括以固定金额货币价值计价的数字资产；并且
        （II）表示该发行人将维持或创造合理预期表明其将维持相对于固定金额货币价值的稳定价值；并且
（B）不包括以下数字资产——
    （i）属于国家货币的数字资产；
    （ii）属于存款的数字资产（定义见《联邦存款保险法》第3条（《美国法典》第12编第1813条）），包括使用分布式账本技术记录的存款；或
    （iii）属于证券的数字资产（定义见《1933年证券法》第2条（《美国法典》第15编第77b条）、《1934年证券交易法》第3条（《美国法典》第15编第78c条）或《1940年投资公司法》第2条（《美国法典》第15编第80a-2条）），但为避免疑义，许可的支付型稳定币发行人发行的任何债券、票据、债务凭证或投资合同不应仅因其满足（A）分款所述条件而构成证券，此规定与本法案第17条一致。`
        }
      },
      {
        number: "(23)",
        term: {
          en: "Permitted payment stablecoin issuer",
          cn: "许可的支付型稳定币发行人"
        },
        definition: {
          en: `The term "permitted payment stablecoin issuer" means a person formed in the United States that is—
(A) a subsidiary of an insured depository institution that has been approved to issue payment stablecoins under section 5;
(B) a Federal qualified payment stablecoin issuer; or
(C) a State qualified payment stablecoin issuer.`,
          cn: `"许可的支付型稳定币发行人"一词是指在美国成立的人，该人属于——
（A）根据第5条已获批准发行支付型稳定币的受保存款机构的子公司；
（B）联邦合格支付型稳定币发行人；或
（C）州合格支付型稳定币发行人。`
        }
      },
      {
        number: "(24)",
        term: {
          en: "Person",
          cn: "人"
        },
        definition: {
          en: `The term "person" means an individual, partnership, company, corporation, association, trust, estate, cooperative organization, or other business entity, incorporated or unincorporated.`,
          cn: `"人"一词是指个人、合伙企业、公司、法人、协会、信托、遗产、合作组织或其他商业实体，无论是否已注册成立。`
        }
      },
      {
        number: "(25)",
        term: {
          en: "Primary Federal payment stablecoin regulator",
          cn: "主要联邦支付型稳定币监管机构"
        },
        definition: {
          en: `The term "primary Federal payment stablecoin regulator" means—
(A) with respect to a subsidiary of an insured depository institution (other than an insured credit union), the appropriate Federal banking agency of such insured depository institution;
(B) with respect to an insured credit union or a subsidiary of an insured credit union, the National Credit Union Administration;
(C) with respect to a State chartered depository institution not specified under subparagraph (A), the Corporation, the Comptroller, or the Board; and
(D) with respect to a Federal qualified payment stablecoin issuer, the Comptroller.`,
          cn: `"主要联邦支付型稳定币监管机构"一词是指——
（A）对于受保存款机构（受保信用合作社除外）的子公司，为该受保存款机构适当的联邦银行监管机构；
（B）对于受保信用合作社或受保信用合作社的子公司，为国家信用合作社管理局；
（C）对于（A）分款未规定的州特许存款机构，为联邦存款保险公司、货币监理署或委员会；以及
（D）对于联邦合格支付型稳定币发行人，为货币监理署。`
        }
      },
      {
        number: "(26)",
        term: {
          en: "Registered public accounting firm",
          cn: "注册公共会计师事务所"
        },
        definition: {
          en: `The term "registered public accounting firm" has the meaning given that term under section 2 of the Sarbanes-Oxley Act of 2002 (15 U.S.C. 7201).`,
          cn: `"注册公共会计师事务所"一词的含义与《2002年萨班斯-奥克斯利法案》第2条（《美国法典》第15编第7201条）中赋予该术语的含义相同。`
        }
      },
      {
        number: "(27)",
        term: {
          en: "Stablecoin Certification Review Committee",
          cn: "稳定币认证审查委员会"
        },
        definition: {
          en: `The term "Stablecoin Certification Review Committee" means the committee of that name and having the functions as provided in this Act—
(A) of which—
    (i) the Secretary of the Treasury shall serve as Chair; and
    (ii) the Chair of the Board (or the Vice Chair for Supervision, as delegated by the Chair of the Board), and the Chair of the Corporation shall serve as members; and
(B) which, unless otherwise specified in this Act, shall act by 2/3 vote of its members at any meeting called by the Chair or by unanimous written consent.`,
          cn: `"稳定币认证审查委员会"一词是指按照本法案规定具有该名称和职能的委员会——
（A）其组成——
    （i）财政部长担任主席；并且
    （ii）委员会主席（或由委员会主席授权的负责监管的副主席）及联邦存款保险公司主席担任委员；并且
（B）除本法案另有规定外，该委员会应在主席召集的任何会议上以其成员三分之二多数票表决或以一致书面同意方式行事。`
        }
      },
      {
        number: "(28)",
        term: {
          en: "State",
          cn: "州"
        },
        definition: {
          en: `The term "State" means each of the several States of the United States, the District of Columbia, and each territory of the United States.`,
          cn: `"州"一词是指美国各州、哥伦比亚特区以及美国各领土。`
        }
      },
      {
        number: "(29)",
        term: {
          en: "State chartered depository institution",
          cn: "州特许存款机构"
        },
        definition: {
          en: `The term "State chartered depository institution" has the meaning given the term "State depository institution" in section 3(c) of the Federal Deposit Insurance Act (12 U.S.C. 1813(c)).`,
          cn: `"州特许存款机构"一词的含义与《联邦存款保险法》第3条(c)款（《美国法典》第12编第1813条(c)款）中"州存款机构"一词的含义相同。`
        }
      },
      {
        number: "(30)",
        term: {
          en: "State payment stablecoin regulator",
          cn: "州支付型稳定币监管机构"
        },
        definition: {
          en: `The term "State payment stablecoin regulator" means a State agency that has primary regulatory and supervisory authority in such State over entities that issue payment stablecoins.`,
          cn: `"州支付型稳定币监管机构"一词是指在该州对发行支付型稳定币的实体拥有主要监管和监督权力的州机构。`
        }
      },
      {
        number: "(31)",
        term: {
          en: "State qualified payment stablecoin issuer",
          cn: "州合格支付型稳定币发行人"
        },
        definition: {
          en: `The term "State qualified payment stablecoin issuer" means an entity that—
(A) is legally established under the laws of a State and approved to issue payment stablecoins by a State payment stablecoin regulator; and
(B) is not an uninsured national bank chartered by the Comptroller pursuant to title LXII of the Revised Statutes, a Federal branch, an insured depository institution, or a subsidiary of such national bank, Federal branch, or insured depository institution.`,
          cn: `"州合格支付型稳定币发行人"一词是指符合以下条件的实体——
（A）依据州法律合法成立并经州支付型稳定币监管机构批准发行支付型稳定币；并且
（B）不属于货币监理署根据《修订法规》第六十二编特许的非受保国家银行、联邦分支机构、受保存款机构，或此类国家银行、联邦分支机构或受保存款机构的子公司。`
        }
      },
      {
        number: "(32)",
        term: {
          en: "Subsidiary",
          cn: "子公司"
        },
        definition: {
          en: `The term "subsidiary" has the meaning given that term in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813).`,
          cn: `"子公司"一词的含义与《联邦存款保险法》第3条（《美国法典》第12编第1813条）中赋予该术语的含义相同。`
        }
      },
      {
        number: "(33)",
        term: {
          en: "Subsidiary of an insured credit union",
          cn: "受保信用合作社的子公司"
        },
        definition: {
          en: `With respect to an insured credit union, the term "subsidiary of an insured credit union" means—
(A) an organization providing services to the insured credit union that are associated with the routine operations of credit unions, as described in section 107(7)(I) of the Federal Credit Union Act (12 U.S.C. 1757(7)(I));
(B) a credit union service organization, as such term is used under part 712 of title 12, Code of Federal Regulations, with respect to which the insured credit union has an ownership interest or to which the insured credit union has extended a loan; and
(C) a subsidiary of a State chartered insured credit union authorized under State law.`,
          cn: `就受保信用合作社而言，"受保信用合作社的子公司"一词是指——
（A）为受保信用合作社提供与信用合作社日常运营相关服务的组织，如《联邦信用合作社法》第107条第(7)(I)款（《美国法典》第12编第1757条第(7)(I)款）所述；
（B）信用合作社服务组织，该术语在《联邦法规汇编》第12编第712部分中使用，且受保信用合作社对其拥有所有权权益或向其提供贷款；以及
（C）根据州法律授权的州特许受保信用合作社的子公司。`
        }
      }
    ]
  },

  section3: {
    number: "3",
    title: {
      en: "ISSUANCE AND TREATMENT OF PAYMENT STABLECOINS",
      cn: "支付型稳定币的发行与处理"
    },
    uscode: "12 USC 5902",
    subsections: {
      a: {
        title: {
          en: "Limitation on Issuers",
          cn: "对发行人的限制"
        },
        content: {
          en: `It shall be unlawful for any person other than a permitted payment stablecoin issuer to issue a payment stablecoin in the United States.`,
          cn: `除许可的支付型稳定币发行人外，任何人在美国发行支付型稳定币均属违法。`
        }
      },
      b: {
        title: {
          en: "Prohibition on Offers or Sales",
          cn: "要约或销售的禁止"
        },
        content: {
          en: `(1) In general.—Except as provided in subsection (c) and section 18, beginning on the date that is 3 years after the date of enactment of this Act, it shall be unlawful for a digital asset service provider to offer or sell a payment stablecoin to a person in the United States, unless the payment stablecoin is issued by a permitted payment stablecoin issuer.

(2) Foreign payment stablecoin issuers.—It shall be unlawful for any digital asset service provider to offer, sell, or otherwise make available in the United States a payment stablecoin issued by a foreign payment stablecoin issuer unless the foreign payment stablecoin issuer has the technological capability to comply, and will comply, with the terms of any lawful order and any reciprocal arrangement pursuant to section 18.`,
          cn: `（1）一般规定。——除(c)款和第18条另有规定外，自本法案颁布之日起3年后，数字资产服务提供商向美国境内的人要约或销售支付型稳定币属于违法行为，除非该支付型稳定币由许可的支付型稳定币发行人发行。

（2）外国支付型稳定币发行人。——任何数字资产服务提供商在美国要约、销售或以其他方式提供由外国支付型稳定币发行人发行的支付型稳定币属于违法行为，除非该外国支付型稳定币发行人具有遵守任何合法命令条款及根据第18条达成的任何互惠安排的技术能力，并将予以遵守。`
        }
      },
      c: {
        title: {
          en: "Limited Safe Harbors",
          cn: "有限安全港"
        },
        content: {
          en: `(1) In general.—The Secretary of the Treasury may issue regulations providing safe harbors from subsection (a) that are—
(A) consistent with the purposes of the Act;
(B) limited in scope; and
(C) apply to a de minimis volume of transactions, as determined by the Secretary of the Treasury.

(2) Unusual and exigent circumstances.—
(A) In general.—If the Secretary of the Treasury determines that unusual and exigent circumstances exist, the Secretary may provide limited safe harbors from subsection (a).
(B) Justification.—Prior to issuing a limited safe harbor under this paragraph, the Secretary of the Treasury shall submit to the chairs and ranking members of the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a justification for the determination of the unusual and exigent circumstances, which may be contained in a classified annex, as applicable.`,
          cn: `（1）一般规定。——财政部长可发布规章，为(a)款提供安全港，该安全港——
（A）与本法案的目的一致；
（B）范围有限；并且
（C）适用于财政部长确定的最低限度交易量。

（2）异常和紧急情况。——
（A）一般规定。——如果财政部长确定存在异常和紧急情况，部长可为(a)款提供有限安全港。
（B）理由说明。——在根据本款发布有限安全港之前，财政部长应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会的主席和资深成员提交关于确定异常和紧急情况的理由说明，如适用，可包含在机密附件中。`
        }
      },
      d: {
        title: {
          en: "Rulemaking",
          cn: "规则制定"
        },
        content: {
          en: `Consistent with section 13, the Secretary of the Treasury shall issue regulations to implement this section, including regulations to define terms.`,
          cn: `根据第13条，财政部长应发布规章以实施本条，包括定义术语的规章。`
        }
      },
      e: {
        title: {
          en: "Extraterritorial Effect",
          cn: "域外效力"
        },
        content: {
          en: `This section is intended to have extraterritorial effect if conduct involves the offer or sale of a payment stablecoin to a person located in the United States.`,
          cn: `如果行为涉及向位于美国的人要约或销售支付型稳定币，本条旨在具有域外效力。`
        }
      },
      f: {
        title: {
          en: "Penalty for Violation",
          cn: "违规处罚"
        },
        content: {
          en: `(1) In general.—Whoever knowingly participates in a violation of subsection (a) shall be fined not more than $1,000,000 for each such violation, imprisoned for not more than 5 years, or both.

(2) Referral to Attorney General.—If a primary Federal payment stablecoin regulator has reason to believe that any person has knowingly violated subsection (a), the primary Federal payment stablecoin regulator may refer the matter to the Attorney General.`,
          cn: `（1）一般规定。——任何明知故犯地参与违反(a)款的人，每次违规可被处以不超过1,000,000美元的罚款、不超过5年的监禁，或两者并罚。

（2）移交司法部长。——如果主要联邦支付型稳定币监管机构有理由相信任何人明知故犯地违反了(a)款，该主要联邦支付型稳定币监管机构可将此事移交司法部长。`
        }
      },
      g: {
        title: {
          en: "Treatment",
          cn: "处理方式"
        },
        content: {
          en: `A payment stablecoin that is not issued by a permitted payment stablecoin issuer shall not be—
(1) treated as cash or as a cash equivalent for accounting purposes;
(2) eligible as cash or as a cash equivalent margin and collateral for futures commission merchants, derivative clearing organizations, broker-dealers, registered clearing agencies, and swap dealers; or
(3) acceptable as a settlement asset to facilitate wholesale payments between banking organizations or by a payment infrastructure to facilitate exchange and settlement among banking organizations.`,
          cn: `非许可的支付型稳定币发行人发行的支付型稳定币不得——
（1）在会计目的上被视为现金或现金等价物；
（2）作为期货佣金商、衍生品清算组织、经纪自营商、注册清算机构和掉期交易商的现金或现金等价物保证金和抵押品；或
（3）作为结算资产用于促进银行组织之间的批发支付或通过支付基础设施促进银行组织之间的交换和结算。`
        }
      },
      h: {
        title: {
          en: "Rules of Construction",
          cn: "解释规则"
        },
        content: {
          en: `(1) Exempt transactions.—This section shall not apply to—
(A) the direct transfer of digital assets between 2 individuals acting on their own behalf and for their own lawful purposes, without the involvement of an intermediary;
(B) to any transaction involving the receipt of digital assets by an individual between an account owned by the individual in the United States and an account owned by the individual abroad that are offered by the same parent company; or
(C) to any transaction by means of a software or hardware wallet that facilitates an individual's own custody of digital assets.

(2) Treasury authority.—Nothing in this Act shall alter the existing authority of the Secretary of the Treasury to block, restrict, or limit transactions involving payment stablecoins that reference or are denominated in United States dollars that are subject to the jurisdiction of the United States.`,
          cn: `（1）豁免交易。——本条不适用于——
（A）两个个人代表自己并为其合法目的直接转让数字资产，且不涉及中介机构；
（B）涉及个人在美国拥有的账户与个人在国外拥有的由同一母公司提供的账户之间接收数字资产的任何交易；或
（C）通过促进个人自行托管数字资产的软件或硬件钱包进行的任何交易。

（2）财政部权力。——本法案不得改变财政部长现有的阻止、限制或限制涉及参照或以美元计价的支付型稳定币交易的权力，该交易受美国管辖。`
        }
      }
    }
  },

  section4: {
    number: "4",
    title: {
      en: "REQUIREMENTS FOR ISSUING PAYMENT STABLECOINS",
      cn: "发行支付型稳定币的要求"
    },
    uscode: "12 USC 5903",
    subsections: {
      a: {
        title: {
          en: "Standards for the Issuance of Payment Stablecoins",
          cn: "支付型稳定币发行标准"
        },
        paragraphs: {
          1: {
            title: {
              en: "In general",
              cn: "一般规定"
            },
            content: {
              en: `A permitted payment stablecoin issuer shall—
(A) maintain identifiable reserves backing the outstanding payment stablecoins of the permitted payment stablecoin issuer on an at least 1 to 1 basis, with reserves comprising—
    (i) United States coins and currency (including Federal Reserve notes) or money standing to the credit of an account with a Federal Reserve Bank;
    (ii) funds held as demand deposits (or other deposits that may be withdrawn upon request at any time) or insured shares at an insured depository institution (including any foreign branches or agents, including correspondent banks, of an insured depository institution), subject to limitations established by the Corporation and the National Credit Union Administration, as applicable, to address safety and soundness risks of such insured depository institution;
    (iii) Treasury bills, notes, or bonds—
        (I) with a remaining maturity of 93 days or less; or
        (II) issued with a maturity of 93 days or less;
    (iv) money received under repurchase agreements, with the permitted payment stablecoin issuer acting as a seller of securities and with an overnight maturity, that are backed by Treasury bills with a maturity of 93 days or less;
    (v) reverse repurchase agreements, with the permitted payment stablecoin issuer acting as a purchaser of securities and with an overnight maturity, that are collateralized by Treasury notes, bills, or bonds on an overnight basis, subject to overcollateralization in line with standard market terms, that are—
        (I) tri-party;
        (II) centrally cleared through a clearing agency registered with the Securities and Exchange Commission; or
        (III) bilateral with a counterparty that the issuer has determined to be adequately creditworthy even in the event of severe market stress;
    (vi) securities issued by an investment company registered under section 8(a) of the Investment Company Act of 1940 (15 U.S.C. 80a-8(a)), or other registered Government money market fund, and that are invested solely in underlying assets described in clauses (i) through (v);
    (vii) any other similarly liquid Federal Government-issued asset approved by the primary Federal payment stablecoin regulator, in consultation with the State payment stablecoin regulator, if applicable, of the permitted payment stablecoin issuer; or
    (viii) any reserve described in clause (i) through (iii) or clause (vi) through (vii) in tokenized form, provided that such reserves comply with all applicable laws and regulations;
(B) publicly disclose the issuer's redemption policy, which shall—
    (i) establish clear and conspicuous procedures for timely redemption of outstanding payment stablecoins, provided that any discretionary limitations on timely redemptions can only be imposed by a State qualified payment stablecoin regulator, the Corporation, the Comptroller, or the Board, consistent with section 7; and
    (ii) publicly, clearly, and conspicuously disclose in plain language all fees associated with purchasing or redeeming the payment stablecoins, provided that such fees can only be changed upon not less than 7 days' prior notice to consumers; and
(C) publish the monthly composition of the issuer's reserves on the website of the issuer, containing—
    (i) the total number of outstanding payment stablecoins issued by the issuer; and
    (ii) the amount and composition of the reserves described in subparagraph (A), including the average tenor and geographic location of custody of each category of reserve instruments.`,
              cn: `许可的支付型稳定币发行人应——
（A）维持可识别的储备金，以至少1比1的比例支持许可的支付型稳定币发行人的流通支付型稳定币，储备金包括——
    （i）美国硬币和货币（包括联邦储备券）或联邦储备银行账户中的贷方资金；
    （ii）作为活期存款（或其他可随时根据请求提取的存款）或在受保存款机构（包括受保存款机构的任何外国分支机构或代理机构，包括代理行）持有的受保股份的资金，但须遵守联邦存款保险公司和国家信用合作社管理局酌情制定的限制规定，以应对该受保存款机构的安全稳健风险；
    （iii）国库券、国库票据或国库债券——
        （I）剩余期限为93天或以下；或
        （II）发行期限为93天或以下；
    （iv）根据回购协议收到的资金，许可的支付型稳定币发行人作为证券卖方，期限为隔夜，以期限为93天或以下的国库券作为担保；
    （v）逆回购协议，许可的支付型稳定币发行人作为证券买方，期限为隔夜，以国库票据、国库券或国库债券为隔夜抵押，超额抵押率符合标准市场条款，且属于——
        （I）三方回购；
        （II）通过在证券交易委员会注册的清算机构集中清算；或
        （III）与发行人确定即使在严重市场压力下仍具有足够信用的对手方进行的双边交易；
    （vi）由根据《1940年投资公司法》第8条(a)款（《美国法典》第15编第80a-8条(a)款）注册的投资公司或其他注册的政府货币市场基金发行的证券，且仅投资于第(i)至(v)项所述的基础资产；
    （vii）经主要联邦支付型稳定币监管机构批准（如适用，须与许可的支付型稳定币发行人的州支付型稳定币监管机构协商）的任何其他类似流动性联邦政府发行资产；或
    （viii）第(i)至(iii)项或第(vi)至(vii)项所述的任何代币化形式的储备金，但该等储备金须符合所有适用法律法规；
（B）公开披露发行人的赎回政策，该政策应——
    （i）建立明确且显著的程序，以便及时赎回流通中的支付型稳定币，但任何对及时赎回的酌情限制只能由州合格支付型稳定币监管机构、联邦存款保险公司、货币监理署或委员会根据第7条施加；并且
    （ii）以通俗易懂的语言公开、清晰、显著地披露与购买或赎回支付型稳定币相关的所有费用，但该等费用只能在提前不少于7天通知消费者后方可变更；以及
（C）在发行人网站上发布发行人储备金的月度构成，包含——
    （i）发行人发行的流通支付型稳定币总数；以及
    （ii）（A）分款所述储备金的金额和构成，包括各类储备工具的平均期限和托管地理位置。`
            }
          },
          2: {
            title: {
              en: "Prohibition on rehypothecation",
              cn: "禁止再质押"
            },
            content: {
              en: `Reserves required under paragraph (1)(A) may not be pledged, rehypothecated, or reused by the permitted payment stablecoin issuer, either directly or indirectly, except for the purpose of—
(A) satisfying margin obligations in connection with investments in permitted reserves under clauses (iv) and (v) of paragraph (1)(A);
(B) satisfying obligations associated with the use, receipt, or provision of standard custodial services; or
(C) creating liquidity to meet reasonable expectations of requests to redeem payment stablecoins, such that reserves in the form of Treasury bills may be sold as purchased securities for repurchase agreements with a maturity of 93 days or less, provided that either—
    (i) the repurchase agreements are cleared by a clearing agency registered with the Securities and Exchange Commission; or
    (ii) the permitted payment stablecoin issuer receives the prior approval of its primary Federal payment stablecoin regulator or State payment stablecoin regulator, as applicable.`,
              cn: `根据第(1)款(A)项要求的储备金不得由许可的支付型稳定币发行人直接或间接质押、再质押或再使用，但以下目的除外——
（A）履行与根据第(1)款(A)项第(iv)和(v)目投资于许可储备金相关的保证金义务；
（B）履行与使用、接收或提供标准托管服务相关的义务；或
（C）为满足赎回支付型稳定币请求的合理预期而创造流动性，使得以国库券形式持有的储备金可作为已购证券出售用于期限为93天或以下的回购协议，但须满足以下任一条件——
    （i）回购协议由在证券交易委员会注册的清算机构清算；或
    （ii）许可的支付型稳定币发行人事先获得其主要联邦支付型稳定币监管机构或州支付型稳定币监管机构（如适用）的批准。`
            }
          },
          3: {
            title: {
              en: "Monthly certification; examination of reports by registered public accounting firm",
              cn: "月度认证；注册公共会计师事务所对报告的审查"
            },
            content: {
              en: `(A) In general.—A permitted payment stablecoin issuer shall, each month, have the information disclosed in the previous month-end report required under paragraph (1)(D) examined by a registered public accounting firm.
(B) Certification.—Each month, the Chief Executive Officer and Chief Financial Officer of a permitted payment stablecoin issuer shall submit a certification as to the accuracy of the monthly report to, as applicable—
    (i) the primary Federal payment stablecoin regulator of the permitted payment stablecoin issuer; or
    (ii) the State payment stablecoin regulator of the permitted payment stablecoin issuer.
(C) Criminal penalty.—Any person who submits a certification required under subparagraph (B) knowing that such certification is false shall be subject to the same criminal penalties as those set forth under section 1350(c) of title 18, United States Code.`,
              cn: `（A）一般规定。——许可的支付型稳定币发行人应每月由注册公共会计师事务所审查根据第(1)款(D)项要求的上一月末报告中披露的信息。
（B）认证。——每月，许可的支付型稳定币发行人的首席执行官和首席财务官应向以下机构（如适用）提交关于月度报告准确性的认证——
    （i）许可的支付型稳定币发行人的主要联邦支付型稳定币监管机构；或
    （ii）许可的支付型稳定币发行人的州支付型稳定币监管机构。
（C）刑事处罚。——任何明知认证虚假而提交（B）分款要求的认证的人，应受到与《美国法典》第18编第1350条(c)款规定相同的刑事处罚。`
            }
          },
          4: {
            title: {
              en: "Capital, liquidity, and risk management requirements",
              cn: "资本、流动性和风险管理要求"
            },
            content: {
              en: `(A) In general.—The primary Federal payment stablecoin regulators shall, or in the case of a State qualified payment stablecoin issuer, the State payment stablecoin regulator shall, consistent with section 13, issue regulations implementing—
    (i) capital requirements applicable to permitted payment stablecoin issuers that—
        (I) are tailored to the business model and risk profile of permitted payment stablecoin issuers;
        (II) do not exceed requirements that are sufficient to ensure the ongoing operations of permitted payment stablecoin issuers; and
        (III) in the case of the primary Federal payment stablecoin regulators, if the primary Federal payment stablecoin regulators determine that a capital buffer is necessary to ensure the ongoing operations of permitted payment stablecoin issuers, may include capital buffers that are tailored to the business model and risk profile of permitted payment stablecoin issuers;
    (ii) the liquidity standard under paragraph (1)(A);
    (iii) reserve asset diversification, including deposit concentration at banking institutions, and interest rate risk management standards applicable to permitted payment stablecoin issuers that—
        (I) are tailored to the business model and risk profile of permitted payment stablecoin issuers; and
        (II) do not exceed standards that are sufficient to ensure the ongoing operations of permitted payment stablecoin issuers; and
    (iv) appropriate operational, compliance, and information technology risk management principles-based requirements and standards, including Bank Secrecy Act and sanctions compliance standards, that—
        (I) are tailored to the business model and risk profile of permitted payment stablecoin issuers; and
        (II) are consistent with applicable law.
(B) Rule of construction.—Nothing in this paragraph shall be construed to limit—
    (i) the authority of the primary Federal payment stablecoin regulators, in prescribing standards under this paragraph, to tailor or differentiate among issuers on an individual basis or by category, taking into consideration the capital structure, business model risk profile, complexity, financial activities (including financial activities of subsidiaries), size, and any other risk-related factors of permitted payment stablecoin issuers that a primary Federal payment stablecoin regulator determines appropriate, provided that such tailoring or differentiation occurs without respect to whether a permitted payment stablecoin issuer is regulated by a State payment stablecoin regulator; or
    (ii) any supervisory, regulatory, or enforcement authority of a primary Federal payment stablecoin regulator to further the safe and sound operation of an institution for which the primary Federal payment stablecoin regulator is the appropriate regulator.
(C) Applicability of existing capital standards.—
    (i) Definition.—In this subparagraph, the term "depository institution holding company" has the meaning given that term under section 171(a)(3) of the Financial Stability Act of 2010 (12 U.S.C. 5371(a)(3)).
    (ii) Applicability of financial stability act.—With respect to the promulgation of rules under subparagraph (A) and clauses (iii) and (iv) of this subparagraph, section 171 of the Financial Stability Act of 2010 (12 U.S.C. 5371) shall not apply.
    (iii) Rules relating to leverage capital requirements or risk-based capital requirements.—Any rule issued by an appropriate Federal banking agency that imposes, on a consolidated basis, a leverage capital requirement or risk-based capital requirement with respect to an insured depository institution or depository institution holding company shall provide that, for purposes of such leverage capital requirement or risk-based capital requirement, any insured depository institution or depository institution holding company that includes, on a consolidated basis, a permitted payment stablecoin issuer, shall not be required to hold, with respect to such permitted payment stablecoin issuer and its assets and operations, any amount of regulatory capital in excess of the capital that such permitted payment stablecoin issuer must maintain under the capital requirements issued pursuant to subparagraph (A)(i).
    (iv) Modifications.—Not later than the earlier of the rulemaking deadline under section 13 or the date on which the Federal payment stablecoin regulators issue regulations to carry out this section, each appropriate Federal banking agency shall amend or otherwise modify any regulation of the appropriate Federal banking agency described in clause (iii) so that such regulation, as amended or otherwise modified, complies with clause (iii) of this subparagraph.`,
              cn: `（A）一般规定。——主要联邦支付型稳定币监管机构应，或就州合格支付型稳定币发行人而言，州支付型稳定币监管机构应，根据第13条发布实施以下规章——
    （i）适用于许可的支付型稳定币发行人的资本要求，该要求——
        （I）针对许可的支付型稳定币发行人的商业模式和风险状况量身定制；
        （II）不得超过足以确保许可的支付型稳定币发行人持续运营的要求；并且
        （III）就主要联邦支付型稳定币监管机构而言，如果主要联邦支付型稳定币监管机构确定资本缓冲对于确保许可的支付型稳定币发行人持续运营是必要的，可包括针对许可的支付型稳定币发行人的商业模式和风险状况量身定制的资本缓冲；
    （ii）第(1)款(A)项规定的流动性标准；
    （iii）储备资产多元化标准，包括在银行机构的存款集中度，以及适用于许可的支付型稳定币发行人的利率风险管理标准，该标准——
        （I）针对许可的支付型稳定币发行人的商业模式和风险状况量身定制；并且
        （II）不得超过足以确保许可的支付型稳定币发行人持续运营的标准；以及
    （iv）适当的运营、合规和信息技术风险管理原则性要求和标准，包括《银行保密法》和制裁合规标准，该等要求和标准——
        （I）针对许可的支付型稳定币发行人的商业模式和风险状况量身定制；并且
        （II）与适用法律一致。
（B）解释规则。——本款中的任何内容不得被解释为限制——
    （i）主要联邦支付型稳定币监管机构在根据本款制定标准时，针对个别发行人或按类别对发行人进行调整或区分的权力，同时考虑主要联邦支付型稳定币监管机构认为适当的许可的支付型稳定币发行人的资本结构、商业模式风险状况、复杂性、金融活动（包括子公司的金融活动）、规模以及任何其他风险相关因素，但该等调整或区分不得因许可的支付型稳定币发行人是否受州支付型稳定币监管机构监管而有所不同；或
    （ii）主要联邦支付型稳定币监管机构为促进其作为适当监管机构的机构的安全稳健运营而拥有的任何监督、监管或执法权力。
（C）现有资本标准的适用性。——
    （i）定义。——在本分款中，「存款机构控股公司」一词的含义与《2010年金融稳定法》第171条(a)款第(3)项（《美国法典》第12编第5371条(a)款第(3)项）中赋予该术语的含义相同。
    （ii）金融稳定法的适用性。——就根据（A）分款以及本分款第(iii)和(iv)目制定规则而言，《2010年金融稳定法》第171条（《美国法典》第12编第5371条）不适用。
    （iii）关于杠杆资本要求或风险加权资本要求的规则。——适当的联邦银行监管机构发布的任何在合并基础上对受保存款机构或存款机构控股公司施加杠杆资本要求或风险加权资本要求的规则，应规定：就该杠杆资本要求或风险加权资本要求而言，任何在合并基础上包含许可的支付型稳定币发行人的受保存款机构或存款机构控股公司，就该许可的支付型稳定币发行人及其资产和运营而言，不得被要求持有超过该许可的支付型稳定币发行人根据（A）分款第(i)目发布的资本要求必须维持的资本金额的任何监管资本。
    （iv）修订。——不迟于第13条规定的规则制定截止日期或联邦支付型稳定币监管机构发布实施本条的规章之日（以较早者为准），各适当的联邦银行监管机构应修订或以其他方式修改第(iii)目所述的适当的联邦银行监管机构的任何规章，使该规章经修订或以其他方式修改后符合本分款第(iii)目。`
            }
          },
          5: {
            title: {
              en: "Treatment under the Bank Secrecy Act and sanctions laws",
              cn: "《银行保密法》和制裁法律下的处理"
            },
            content: {
              en: `(A) In general.—A permitted payment stablecoin issuer shall be treated as a financial institution for purposes of the Bank Secrecy Act, and as such, shall be subject to all Federal laws applicable to a financial institution located in the United States relating to economic sanctions, prevention of money laundering, customer identification, and due diligence, including—
    (i) maintenance of an effective anti-money laundering program, which shall include appropriate risk assessments and designation of an officer to supervise the program;
    (ii) retention of appropriate records;
    (iii) monitoring and reporting of any suspicious transaction relevant to a possible violation of law or regulation;
    (iv) technical capabilities, policies, and procedures to block, freeze, and reject specific or impermissible transactions that violate Federal or State laws, rules, or regulations;
    (v) maintenance of an effective customer identification program, including identification and verification of account holders with the permitted payment stablecoin issuer, high-value transactions, and appropriate enhanced due diligence; and
    (vi) maintenance of an effective economic sanctions compliance program, including verification of sanctions lists, consistent with Federal law.
(B) Rulemaking.—The Secretary of the Treasury shall adopt rules, tailored to the size and complexity of permitted payment stablecoin issuers, to implement subparagraph (A).
(C) Reservation of authority.—Nothing in this Act shall restrict the authority of the Secretary of the Treasury to implement, administer, and enforce the provisions of subchapter II of chapter 53 of title 31, United States Code.`,
              cn: `（A）一般规定。——许可的支付型稳定币发行人就《银行保密法》目的而言应被视为金融机构，因此应遵守适用于位于美国的金融机构的所有与经济制裁、反洗钱、客户身份识别和尽职调查相关的联邦法律，包括——
    （i）维护有效的反洗钱计划，该计划应包括适当的风险评估和指定负责监督该计划的官员；
    （ii）保留适当的记录；
    （iii）监控和报告与可能违反法律或法规相关的任何可疑交易；
    （iv）阻止、冻结和拒绝违反联邦或州法律、规则或法规的特定或不允许交易的技术能力、政策和程序；
    （v）维护有效的客户身份识别计划，包括对许可的支付型稳定币发行人的账户持有人进行身份识别和验证、高价值交易以及适当的强化尽职调查；以及
    （vi）维护有效的经济制裁合规计划，包括根据联邦法律核实制裁名单。
（B）规则制定。——财政部长应采纳针对许可的支付型稳定币发行人的规模和复杂性量身定制的规则，以实施（A）分款。
（C）权力保留。——本法案中的任何内容不得限制财政部长实施、管理和执行《美国法典》第31编第53章第二分章规定的权力。`
            }
          },
          6: {
            title: {
              en: "Coordination with permitted payment stablecoin issuers with respect to blocking of property and technological capabilities to comply with lawful orders",
              cn: "就财产冻结和遵守合法命令的技术能力与许可的支付型稳定币发行人进行协调"
            },
            content: {
              en: `(A) In general.—The Secretary of the Treasury—
    (i) shall, to the best of the Secretary's ability, coordinate with a permitted payment stablecoin issuer before taking any action to block and prohibit transactions in property and interests in property of a foreign person to ensure that the permitted payment stablecoin issuer is able to effectively block a payment stablecoin of the foreign person upon issuance of the payment stablecoin; and
    (ii) is not required to notify any permitted payment stablecoin issuer of any intended action described in clause (i) prior to taking such action.
(B) Compliance with lawful orders.—A permitted payment stablecoin issuer may issue payment stablecoins only if the issuer has the technological capability to comply, and will comply, with the terms of any lawful order.
(C) Report required.—Not later than 1 year after the date of enactment of this Act, the Attorney General and the Secretary of the Treasury shall submit to the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a report, which may include a classified annex if applicable, on the coordination with permitted payment stablecoin issuers required under subparagraph (A).
(D) Rule of construction.—Nothing in this paragraph shall be construed to alter or affect the authority of State payment stablecoin regulators with respect to the offer of foreign-issued digital assets that are issued within a foreign jurisdiction.`,
              cn: `（A）一般规定。——财政部长——
    （i）应尽其所能，在采取任何行动冻结和禁止外国人的财产和财产权益交易之前，与许可的支付型稳定币发行人进行协调，以确保许可的支付型稳定币发行人能够在支付型稳定币发行时有效冻结该外国人的支付型稳定币；并且
    （ii）无需在采取第(i)目所述的任何预定行动之前通知任何许可的支付型稳定币发行人。
（B）遵守合法命令。——许可的支付型稳定币发行人只有在具有遵守任何合法命令条款的技术能力并将予以遵守的情况下，才可发行支付型稳定币。
（C）报告要求。——在本法案颁布之日起1年内，司法部长和财政部长应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会提交一份报告（如适用，可包含机密附件），内容涉及根据（A）分款要求与许可的支付型稳定币发行人进行的协调。
（D）解释规则。——本款中的任何内容不得被解释为改变或影响州支付型稳定币监管机构就在外国司法管辖区内发行的外国发行数字资产的要约所拥有的权力。`
            }
          },
          7: {
            title: {
              en: "Limitation on payment stablecoin activities",
              cn: "支付型稳定币活动的限制"
            },
            content: {
              en: `(A) In general.—A permitted payment stablecoin issuer may only—
    (i) issue payment stablecoins;
    (ii) redeem payment stablecoins;
    (iii) manage related reserves, including purchasing, selling, and holding reserve assets or providing custodial services for reserve assets, consistent with State and Federal law;
    (iv) provide custodial or safekeeping services for payment stablecoins, required reserves, or private keys of payment stablecoins, consistent with this Act; and
    (v) undertake other activities that directly support any of the activities described in clauses (i) through (iv).
(B) Rule of construction.—Nothing in subparagraph (A) shall limit a permitted payment stablecoin issuer from engaging in payment stablecoin activities or digital asset service provider activities specified by this Act, and activities incidental thereto, that are authorized by the primary Federal payment stablecoin regulator or the State payment stablecoin regulator, as applicable, consistent with all other Federal and State laws, provided that the claims of payment stablecoin holders rank senior to any potential claims of non-stablecoin creditors with respect to the reserve assets, consistent with section 11.`,
              cn: `（A）一般规定。——许可的支付型稳定币发行人仅可——
    （i）发行支付型稳定币；
    （ii）赎回支付型稳定币；
    （iii）管理相关储备金，包括购买、出售和持有储备资产或为储备资产提供托管服务，但须符合州和联邦法律；
    （iv）为支付型稳定币、必要储备金或支付型稳定币私钥提供托管或保管服务，但须符合本法案；以及
    （v）从事直接支持第(i)至(iv)目所述任何活动的其他活动。
（B）解释规则。——（A）分款中的任何内容不得限制许可的支付型稳定币发行人从事本法案规定的支付型稳定币活动或数字资产服务提供商活动及其附带活动，该等活动经主要联邦支付型稳定币监管机构或州支付型稳定币监管机构（如适用）授权，且符合所有其他联邦和州法律，但须满足支付型稳定币持有人的债权就储备资产而言优先于非稳定币债权人的任何潜在债权，此规定与第11条一致。`
            }
          },
          8: {
            title: {
              en: "Prohibition on tying",
              cn: "禁止搭售"
            },
            content: {
              en: `(A) In general.—A permitted payment stablecoin issuer may not provide services to a customer on the condition that the customer obtain an additional paid product or service from the permitted payment stablecoin issuer, or any of its subsidiaries, or agree to not obtain an additional product or service from a competitor.
(B) Regulations.—The Board may issue such regulations as are necessary to carry out this paragraph, and, in consultation with other relevant primary Federal payment stablecoin regulators, may by regulation or order, permit such exceptions to subparagraph (A) as the Board considers will not be contrary to the purpose of this Act.`,
              cn: `（A）一般规定。——许可的支付型稳定币发行人不得以客户从许可的支付型稳定币发行人或其任何子公司获取额外付费产品或服务，或同意不从竞争对手处获取额外产品或服务为条件向客户提供服务。
（B）规章。——委员会可发布实施本款所需的规章，并在与其他相关主要联邦支付型稳定币监管机构协商后，可通过规章或命令允许委员会认为不违背本法案目的的（A）分款例外情形。`
            }
          },
          9: {
            title: {
              en: "Prohibition on the use of deceptive names",
              cn: "禁止使用欺骗性名称"
            },
            content: {
              en: `(A) In general.—A permitted payment stablecoin issuer may not—
    (i) use any combination of terms relating to the United States Government, including "United States", "United States Government", and "USG" in the name of a payment stablecoin; or
    (ii) market a payment stablecoin in such a way that a reasonable person would perceive the payment stablecoin to be—
        (I) legal tender, as described in section 5103 of title 31, United States Code;
        (II) issued by the United States; or
        (III) guaranteed or approved by the Government of the United States.
(B) Pegged stablecoins.—Abbreviations directly relating to the currency to which a payment stablecoin is pegged, such as "USD", are not subject to the prohibitions in subparagraph (A).`,
              cn: `（A）一般规定。——许可的支付型稳定币发行人不得——
    （i）在支付型稳定币名称中使用与美国政府相关的任何术语组合，包括「United States」、「United States Government」和「USG」；或
    （ii）以使合理人会认为该支付型稳定币属于以下情形的方式营销支付型稳定币——
        （I）《美国法典》第31编第5103条所述的法定货币；
        （II）由美国发行；或
        （III）由美国政府担保或批准。
（B）锚定稳定币。——与支付型稳定币锚定货币直接相关的缩写，如「USD」，不受（A）分款禁止规定的约束。`
            }
          },
          10: {
            title: {
              en: "Audits and reports",
              cn: "审计和报告"
            },
            content: {
              en: `(A) Annual financial statement.—
    (i) In general.—A permitted payment stablecoin issuer with more than $50,000,000,000 in consolidated total outstanding issuance, that is not subject to the reporting requirements under section 13(a) or 15(d) of the Securities and Exchange Act of 1934 (15 U.S.C. 78m, 78o(d)), shall prepare, in accordance with generally accepted accounting principles, an annual financial statement, which shall include the disclosure of any related party transactions, as defined by such generally accepted accounting principles.
    (ii) Auditor.—A registered public accounting firm shall perform an audit of the annual financial statements described in clause (i).
    (iii) Standards.—An audit described in clause (ii) shall be conducted in accordance with all applicable auditing standards established by the Public Company Accounting Oversight Board, including those relating to auditor independence, internal controls, and related party transactions.
    (iv) Rule of construction.—Nothing in this subparagraph shall be construed to limit, alter, or expand the jurisdiction of the Public Company Accounting Oversight Board over permitted payment stablecoin issuers or registered public accounting firms.
(B) Public disclosure and submission to federal regulators.—Each permitted payment stablecoin issuer required to prepare an audited annual financial statement under subparagraph (A) shall—
    (i) make such audited financial statements publicly available on the website of the permitted payment stablecoin issuer; and
    (ii) submit such audited financial statements annually to their primary Federal payment stablecoin regulator.
(C) Consultation.—The primary Federal payment stablecoin regulators may consult with the Public Company Accounting Oversight Board to determine best practices for determining audit oversight and to detect fraud, material misstatements, and other financial misrepresentations that could mislead permitted payment stablecoin holders.`,
              cn: `（A）年度财务报表。——
    （i）一般规定。——合并流通发行总额超过500亿美元且不受《1934年证券交易法》第13条(a)款或第15条(d)款（《美国法典》第15编第78m条、第78o条(d)款）报告要求约束的许可的支付型稳定币发行人，应按照公认会计准则编制年度财务报表，该报表应包括该公认会计准则定义的任何关联方交易的披露。
    （ii）审计师。——注册公共会计师事务所应对第(i)目所述的年度财务报表进行审计。
    （iii）标准。——第(ii)目所述的审计应按照上市公司会计监督委员会制定的所有适用审计标准进行，包括与审计师独立性、内部控制和关联方交易相关的标准。
    （iv）解释规则。——本分款中的任何内容不得被解释为限制、改变或扩大上市公司会计监督委员会对许可的支付型稳定币发行人或注册公共会计师事务所的管辖权。
（B）公开披露和向联邦监管机构提交。——根据（A）分款要求编制经审计年度财务报表的每个许可的支付型稳定币发行人应——
    （i）在许可的支付型稳定币发行人网站上公开该等经审计财务报表；并且
    （ii）每年向其主要联邦支付型稳定币监管机构提交该等经审计财务报表。
（C）协商。——主要联邦支付型稳定币监管机构可与上市公司会计监督委员会协商，以确定审计监督的最佳实践，并发现可能误导许可的支付型稳定币持有人的欺诈、重大错报和其他财务虚假陈述。`
            }
          },
          11: {
            title: {
              en: "Prohibition on interest",
              cn: "禁止支付利息"
            },
            content: {
              en: `No permitted payment stablecoin issuer or foreign payment stablecoin issuer shall pay the holder of any payment stablecoin any form of interest or yield (whether in cash, tokens, or other consideration) solely in connection with the holding, use, or retention of such payment stablecoin.`,
              cn: `任何许可的支付型稳定币发行人或外国支付型稳定币发行人均不得仅因持有、使用或保留该支付型稳定币而向任何支付型稳定币持有人支付任何形式的利息或收益（无论是以现金、代币或其他对价形式）。`
            }
          },
          12: {
            title: {
              en: "Non-financial services public companies",
              cn: "非金融服务上市公司"
            },
            content: {
              en: `(A) Definitions.—In this paragraph:
    (i) Financial activities.—The term "financial activities"—
        (I) has the meaning given that term in section 4(k) of the Bank Holding Company Act of 1956 (12 U.S.C. 1843(k)); and
        (II) for the avoidance of doubt, includes those activities described in subparagraphs (A) and (B) of section 2(7) and section 4(a)(7)(A) of this Act.
    (ii) Public company.—The term "public company" means an issuer that is required to file reports under section 13(a) or 15(d) of the Securities Exchange Act of 1934 (15 U.S.C. 78m(a), 78o(d)).
(B) Prohibition.—
    (i) In general.—A public company that is not predominantly engaged in 1 or more financial activities, and its wholly or majority owned subsidiaries or affiliates, may not issue a payment stablecoin unless the public company obtains a unanimous vote of the Stablecoin Certification Review Committee finding that—
        (I) it will not pose a material risk to the safety and soundness of the United States banking system, the financial stability of the United States, or the Deposit Insurance Fund;
        (II) the public company will comply with data use limitations providing that, unless the public company receives consent from the consumer, nonpublic personal information obtained from stablecoin transaction data may not be—
            (aa) used to target, personalize, or rank advertising or other content;
            (bb) sold to any third party; or
            (cc) shared with non-affiliates; and
        (III) the public company and the affiliates of the public company will comply with the tying prohibitions under paragraph (8).
    (ii) Exception.—The prohibition under clause (i) against the sharing of consumer information shall not apply to sharing of such information—
        (I) to comply with Federal, State, or local laws, rules, and other applicable legal requirements;
        (II) to comply with a properly authorized civil, criminal, or regulatory investigation, subpoena, or summons by a Federal, State, or local authority; or
        (III) to respond to judicial process or a government regulatory authority having jurisdiction over the public company.
(C) Extension of prohibition.—
    (i) In general.—Any company not domiciled in the United States or its Territories that is not predominantly engaged in 1 or more financial activities, may not issue a payment stablecoin unless the public company obtains a unanimous vote of the Stablecoin Certification Review Committee finding that—
        (I) it will not pose a material risk to the safety and soundness of the United States banking system, the financial stability of the United States, or the Deposit Insurance Fund;
        (II) the public company will comply with data use limitations providing that, unless the public company receives consent from the consumer, nonpublic personal information obtained from stablecoin transaction data may not be—
            (aa) used to target, personalize, or rank advertising or other content;
            (bb) sold to any third party; or
            (cc) shared with non-affiliates; except
        (III) the public company and the affiliates of the public company will comply with the tying prohibitions under paragraph (8).
    (ii) Exception.—The prohibition under clause (i) against the sharing of consumer information shall not apply to sharing of such information—
        (I) to comply with Federal, State, or local laws, rules, and other applicable legal requirements;
        (II) to comply with a properly authorized civil, criminal, or regulatory investigation, subpoena, or summons by a Federal, State, or local authority; or
        (III) to respond to judicial process or a government regulatory authority having jurisdiction over the public company.
(D) Rulemaking.—Not later than 1 year after the date of enactment of this Act, the Stablecoin Certification Review Committee shall issue an interpretive rule clarifying the application of this paragraph.`,
              cn: `（A）定义。——在本款中：
    （i）金融活动。——「金融活动」一词——
        （I）的含义与《1956年银行控股公司法》第4条(k)款（《美国法典》第12编第1843条(k)款）中赋予该术语的含义相同；并且
        （II）为避免疑义，包括本法案第2条第(7)款(A)和(B)分款以及第4条(a)款第(7)项(A)目所述的活动。
    （ii）上市公司。——「上市公司」一词是指根据《1934年证券交易法》第13条(a)款或第15条(d)款（《美国法典》第15编第78m条(a)款、第78o条(d)款）要求提交报告的发行人。
（B）禁止规定。——
    （i）一般规定。——主要不从事一项或多项金融活动的上市公司及其全资或控股子公司或关联公司不得发行支付型稳定币，除非该上市公司获得稳定币认证审查委员会的一致投票认定——
        （I）其不会对美国银行体系的安全稳健、美国金融稳定或存款保险基金构成重大风险；
        （II）该上市公司将遵守数据使用限制规定，即除非该上市公司获得消费者同意，否则从稳定币交易数据中获取的非公开个人信息不得——
            （aa）用于定向、个性化或排名广告或其他内容；
            （bb）出售给任何第三方；或
            （cc）与非关联方共享；并且
        （III）该上市公司及其关联公司将遵守第(8)款规定的搭售禁止规定。
    （ii）例外。——第(i)目中关于禁止共享消费者信息的规定不适用于为以下目的共享此类信息——
        （I）遵守联邦、州或地方法律、规则和其他适用法律要求；
        （II）遵守联邦、州或地方机构正式授权的民事、刑事或监管调查、传票或传唤；或
        （III）响应对该上市公司具有管辖权的司法程序或政府监管机构。
（C）禁止规定的延伸。——
    （i）一般规定。——任何不在美国或其领土注册且主要不从事一项或多项金融活动的公司不得发行支付型稳定币，除非该上市公司获得稳定币认证审查委员会的一致投票认定——
        （I）其不会对美国银行体系的安全稳健、美国金融稳定或存款保险基金构成重大风险；
        （II）该上市公司将遵守数据使用限制规定，即除非该上市公司获得消费者同意，否则从稳定币交易数据中获取的非公开个人信息不得——
            （aa）用于定向、个性化或排名广告或其他内容；
            （bb）出售给任何第三方；或
            （cc）与非关联方共享；但须满足
        （III）该上市公司及其关联公司将遵守第(8)款规定的搭售禁止规定。
    （ii）例外。——第(i)目中关于禁止共享消费者信息的规定不适用于为以下目的共享此类信息——
        （I）遵守联邦、州或地方法律、规则和其他适用法律要求；
        （II）遵守联邦、州或地方机构正式授权的民事、刑事或监管调查、传票或传唤；或
        （III）响应对该上市公司具有管辖权的司法程序或政府监管机构。
（D）规则制定。——在本法案颁布之日起1年内，稳定币认证审查委员会应发布解释性规则，阐明本款的适用。`
            }
          },
          13: {
            title: {
              en: "Eligibility",
              cn: "资格"
            },
            content: {
              en: `Nothing in this Act shall be construed as expanding or contracting legal eligibility to receive services available from a Federal Reserve bank or to make deposits with a Federal Reserve bank, in each case pursuant to the Federal Reserve Act.`,
              cn: `本法案中的任何内容不得被解释为扩大或缩小根据《联邦储备法》从联邦储备银行获得服务或向联邦储备银行存款的法定资格。`
            }
          },
          14: {
            title: {
              en: "Rule of construction",
              cn: "解释规则"
            },
            content: {
              en: `Compliance with this section does not alter or affect any additional requirement of a State payment stablecoin regulator that may apply relating to the offering of payment stablecoins.`,
              cn: `遵守本条规定不改变或影响州支付型稳定币监管机构可能适用的与支付型稳定币发行相关的任何额外要求。`
            }
          }
        }
      },
      b: {
        title: {
          en: "Regulation by the Comptroller",
          cn: "货币监理署的监管"
        },
        content: {
          en: `(1) In general.—Notwithstanding section 5136C of the Revised Statutes (12 U.S.C. 25b), section 6 of the Home Owners' Loan Act (12 U.S.C. 1465), or any applicable State law relating to licensing and supervision, a Federal qualified payment stablecoin issuer approved by the Comptroller pursuant to section 5 of this Act shall be licensed, regulated, examined, and supervised exclusively by the Comptroller, which shall have authority, in coordination with other relevant primary Federal payment stablecoin regulators and State payment stablecoin regulators, to issue such regulations and orders as necessary to ensure financial stability and implement subsection (a).

(2) Conforming amendment.—Section 324(b) of the Revised Statutes (12 U.S.C. 1(b)) is amended by adding at the end the following:
"(3) Regulation of federal qualified payment stablecoin issuers.—The Comptroller of the Currency shall, in coordination with other relevant regulators and consistent with section 13 of the GENIUS Act, issue such regulations and orders as necessary to ensure financial stability and implement section 4(a) of that Act.".`,
          cn: `（1）一般规定。——尽管有《修订法规》第5136C条（《美国法典》第12编第25b条）、《房主贷款法》第6条（《美国法典》第12编第1465条）或任何适用的与许可和监督相关的州法律的规定，根据本法案第5条经货币监理署批准的联邦合格支付型稳定币发行人应由货币监理署独家许可、监管、检查和监督，货币监理署有权与其他相关主要联邦支付型稳定币监管机构和州支付型稳定币监管机构协调，发布确保金融稳定和实施(a)款所需的规章和命令。

（2）一致性修订。——《修订法规》第324条(b)款（《美国法典》第12编第1条(b)款）修订如下，在末尾添加：
「(3) 联邦合格支付型稳定币发行人的监管。——货币监理署署长应与其他相关监管机构协调，并根据《GENIUS法案》第13条，发布确保金融稳定和实施该法案第4条(a)款所需的规章和命令。」`
        }
      },
      c: {
        title: {
          en: "State-level Regulatory Regimes",
          cn: "州级监管制度"
        },
        content: {
          en: `(1) Option for state-level regulatory regime.—Notwithstanding the Federal regulatory framework established under this Act, a State qualified payment stablecoin issuer with a consolidated total outstanding issuance of not more than $10,000,000,000 may opt for regulation under a State-level regulatory regime, provided that the State-level regulatory regime is substantially similar to the Federal regulatory framework under this Act.

(2) Principles.—The Secretary of the Treasury shall, through notice and comment rulemaking, establish broad-based principles for determining whether a State-level regulatory regime is substantially similar to the Federal regulatory framework under this Act.

(3) Review.—State payment stablecoin regulators shall review State-level regulatory regimes according to the principles established by the Secretary of the Treasury under paragraph (2) and for the purposes of establishing any necessary cooperative agreements to implement section 7(f).

(4) Certification.—
(A) Initial certification.—Subject to subparagraph (B), not later than 1 year after the effective date of this Act, a State payment stablecoin regulator shall submit to the Stablecoin Certification Review Committee an initial certification that the State-level regulatory regime meets the criteria for substantial similarity established pursuant to paragraph (2).
(B) Form of certification.—The initial certification required under subparagraph (A) shall contain, in a form prescribed by the Stablecoin Certification Review Committee, an attestation that the State-level regulatory regime meets the criteria for substantial similarity established pursuant to paragraph (2).
(C) Annual recertification.—Not later than a date to be determined by the Secretary of the Treasury each year, a State payment stablecoin regulator shall submit to the Stablecoin Certification Review Committee an additional certification that confirms the accuracy of the initial certification submitted under subparagraph (A).

(5) Certification review.—
(A) In general.—Not later than 30 days after the date on which a State payment stablecoin regulator submits an initial certification or a recertification under paragraph (4), the Stablecoin Certification Review Committee shall—
    (i) approve such certification if the Committee unanimously determines that the State-level regulatory regime meets or exceeds the standards and requirements described in subsection (a); or
    (ii) deny such certification and provide the State payment stablecoin regulator with a written explanation of the denial, describing the reasoned basis for the denial with sufficient detail to enable the State payment stablecoin regulator and State-level regulatory regime to make any changes necessary to meet or exceed the standards and requirements described in subsection (a).
(B) Recertifications.—With respect to any recertification submitted by a State payment stablecoin regulator under paragraph (4), the Stablecoin Certification Review Committee shall only deny the recertification if—
    (i) the State-level regulatory regime has materially changed from the prior certification or there has been a significant change in circumstances; and
    (ii) the material change in the regime or significant change in circumstances described in clause (i) is such that the State-level regulatory regime will not promote the safe and sound operation of State qualified payment stablecoin issuers under its supervision.
(C) Opportunity to cure.—
    (i) In general.—With respect to a denial described under subparagraph (A) or (B), the Stablecoin Certification Review Committee shall provide the State payment stablecoin regulator with not less than 180 days from the date on which the State payment stablecoin regulator is notified of such denial to—
        (I) make such changes as may be necessary to ensure the State-level regulatory regime meets or exceeds the standards described in subsection (a); and
        (II) resubmit the initial certification or recertification.
    (ii) Denial.—If, after a State payment stablecoin regulator resubmits an initial certification or recertification under clause (i), the Stablecoin Certification Review Committee again determines that the initial certification or recertification shall result in a denial, the Stablecoin Certification Review Committee shall, not later than 30 days after such determination, provide the State payment stablecoin regulator with a written explanation for the determination.
(D) Appeal of denial.—A State payment stablecoin regulator in receipt of a denial under subparagraph (C)(ii) may appeal the denial to the United States Court of Appeals for the District of Columbia Circuit.
(E) Right to resubmit.—A State payment stablecoin regulator in receipt of a denial under this paragraph shall not be prohibited from resubmitting a new certification under paragraph (4).

(6) List.—The Secretary of the Treasury shall publish and maintain in the Federal Register and on the website of the Department of the Treasury a list of States that have submitted initial certifications and recertifications under paragraph (4).

(7) Expedited certifications of existing regulatory regimes.—The Stablecoin Certification Review Committee shall take all necessary steps to endeavor that, with respect to a State that, within 180 days of the date of enactment of this Act, has in effect a prudential regulatory regime (including regulations and guidance) for the supervision of digital assets or payment stablecoins, the certification process under this paragraph with respect to that regime occurs on an expedited timeline after the effective date of this Act.`,
          cn: `（1）州级监管制度选项。——尽管有本法案建立的联邦监管框架的规定，合并流通发行总额不超过100亿美元的州合格支付型稳定币发行人可选择接受州级监管制度的监管，但该州级监管制度须与本法案下的联邦监管框架实质相似。

（2）原则。——财政部长应通过通知和评论规则制定程序，建立确定州级监管制度是否与本法案下的联邦监管框架实质相似的广泛原则。

（3）审查。——州支付型稳定币监管机构应根据财政部长依据第(2)款建立的原则审查州级监管制度，并为建立实施第7条(f)款所需的任何合作协议之目的进行审查。

（4）认证。——
（A）初始认证。——在满足（B）分款规定的前提下，州支付型稳定币监管机构应在本法案生效之日起1年内向稳定币认证审查委员会提交初始认证，证明州级监管制度符合根据第(2)款建立的实质相似性标准。
（B）认证形式。——根据（A）分款要求的初始认证应以稳定币认证审查委员会规定的形式包含一份证明，声明州级监管制度符合根据第(2)款建立的实质相似性标准。
（C）年度重新认证。——州支付型稳定币监管机构应在财政部长每年确定的日期前向稳定币认证审查委员会提交额外认证，确认根据（A）分款提交的初始认证的准确性。

（5）认证审查。——
（A）一般规定。——在州支付型稳定币监管机构根据第(4)款提交初始认证或重新认证之日起30天内，稳定币认证审查委员会应——
    （i）如果委员会一致认定州级监管制度符合或超过(a)款所述的标准和要求，则批准该认证；或
    （ii）拒绝该认证并向州支付型稳定币监管机构提供书面拒绝理由说明，详细描述拒绝的合理依据，使州支付型稳定币监管机构和州级监管制度能够进行必要的变更以符合或超过(a)款所述的标准和要求。
（B）重新认证。——就州支付型稳定币监管机构根据第(4)款提交的任何重新认证，稳定币认证审查委员会只有在以下情况下才可拒绝重新认证——
    （i）州级监管制度与先前认证相比发生了实质性变化或情况发生了重大变化；并且
    （ii）第(i)目所述的制度实质性变化或情况重大变化导致州级监管制度将无法促进其监管下的州合格支付型稳定币发行人的安全稳健运营。
（C）补救机会。——
    （i）一般规定。——就（A）或（B）分款所述的拒绝，稳定币认证审查委员会应自州支付型稳定币监管机构收到该拒绝通知之日起给予不少于180天的时间——
        （I）进行必要的变更以确保州级监管制度符合或超过(a)款所述的标准；以及
        （II）重新提交初始认证或重新认证。
    （ii）拒绝。——如果州支付型稳定币监管机构根据第(i)目重新提交初始认证或重新认证后，稳定币认证审查委员会再次决定该初始认证或重新认证应被拒绝，稳定币认证审查委员会应在作出该决定后30天内向州支付型稳定币监管机构提供书面决定理由说明。
（D）拒绝上诉。——收到根据（C）分款第(ii)目作出的拒绝的州支付型稳定币监管机构可向美国哥伦比亚特区巡回上诉法院提起上诉。
（E）重新提交权利。——收到根据本款作出的拒绝的州支付型稳定币监管机构不被禁止根据第(4)款重新提交新的认证。

（6）名单。——财政部长应在《联邦公报》和财政部网站上发布并维护根据第(4)款提交初始认证和重新认证的州名单。

（7）现有监管制度的快速认证。——稳定币认证审查委员会应采取一切必要步骤，确保就在本法案颁布之日起180天内已实施数字资产或支付型稳定币监管审慎制度（包括法规和指导意见）的州而言，根据本款对该制度的认证程序在本法案生效后按快速时间表进行。`
        }
      },
      d: {
        title: {
          en: "Transition to Federal Oversight",
          cn: "过渡到联邦监管"
        },
        content: {
          en: `(1) Depository institution.—A State chartered depository institution that is a State qualified payment stablecoin issuer with a payment stablecoin with a consolidated total outstanding issuance of more than $10,000,000,000 shall—
(A) not later than 360 days after the payment stablecoin reaches such threshold, transition to the Federal regulatory framework of the primary Federal payment stablecoin regulator of the State chartered depository institution, which shall be administered by the State payment stablecoin regulator of the State chartered depository institution and the primary Federal payment stablecoin regulator acting jointly; or
(B) beginning on the date the payment stablecoin reaches such threshold, cease issuing new payment stablecoins until the payment stablecoin is under the $10,000,000,000 consolidated total outstanding issuance threshold.

(2) Other institutions.—A State qualified payment stablecoin issuer not described in paragraph (1) with a payment stablecoin with a consolidated total outstanding issuance of more than $10,000,000,000 shall—
(A) not later than 360 days after the payment stablecoin reaches such threshold, transition to the Federal regulatory framework under subsection (a) administered by the relevant State payment stablecoin regulator and the Comptroller, acting in coordination; or
(B) beginning on the date the payment stablecoin reaches such threshold, cease issuing new payment stablecoins until the payment stablecoin is under the $10,000,000,000 consolidated total outstanding issuance threshold.

(3) Waiver.—
(A) In general.—Notwithstanding paragraphs (1) and (2), the applicable primary Federal payment stablecoin regulator may permit a State qualified payment stablecoin issuer with a payment stablecoin with a consolidated total outstanding issuance of more than $10,000,000,000 to remain solely supervised by a State payment stablecoin regulator.
(B) Criteria for waiver.—The primary Federal payment stablecoin regulator shall consider the following exclusive criteria in determining whether to issue a waiver under this paragraph:
    (i) The capital maintained by the State qualified payment stablecoin issuer.
    (ii) The past operations and examination history of the State qualified payment stablecoin issuer.
    (iii) The experience of the State payment stablecoin regulator in supervising payment stablecoin and digital asset activities.
    (iv) The supervisory framework, including regulations and guidance, of the State qualified payment stablecoin issuer with respect to payment stablecoins and digital assets.
(C) Rule of construction.—
    (i) Federal oversight.—A State qualified payment stablecoin issuer subject to Federal oversight under paragraph (1) or (2) of this subsection that does not receive a waiver under this paragraph shall continue to be supervised by the State payment stablecoin regulator of the State qualified payment stablecoin issuer jointly with the primary Federal payment stablecoin regulator. Nothing in this subsection shall require the State qualified payment stablecoin issuer to convert to a Federal charter.
    (ii) State oversight.—A State qualified payment stablecoin issuer supervised by a State payment stablecoin regulator that has established a prudential regulatory regime (including regulations and guidance) for the supervision of digital assets or payment stablecoins before the 90-day period ending on the date of enactment of this Act that has been certified pursuant to subsection (c) and has approved 1 or more issuers to issue payment stablecoins under the supervision of such State payment stablecoin regulator, shall be presumptively approved for a waiver under this paragraph, unless the Federal payment stablecoin regulator finds, by clear and convincing evidence, that the requirements of subparagraph (B) are not substantially met with respect to that issuer or that the issuer poses significant safety and soundness risks to the financial system of the United States.`,
          cn: `（1）存款机构。——作为州合格支付型稳定币发行人的州特许存款机构，如果其支付型稳定币的合并流通发行总额超过100亿美元，应——
（A）在支付型稳定币达到该门槛后360天内，过渡到该州特许存款机构的主要联邦支付型稳定币监管机构的联邦监管框架，该框架应由该州特许存款机构的州支付型稳定币监管机构和主要联邦支付型稳定币监管机构联合管理；或
（B）自支付型稳定币达到该门槛之日起，停止发行新的支付型稳定币，直至该支付型稳定币的合并流通发行总额低于100亿美元门槛。

（2）其他机构。——第(1)款未描述的州合格支付型稳定币发行人，如果其支付型稳定币的合并流通发行总额超过100亿美元，应——
（A）在支付型稳定币达到该门槛后360天内，过渡到(a)款规定的由相关州支付型稳定币监管机构和货币监理署协调管理的联邦监管框架；或
（B）自支付型稳定币达到该门槛之日起，停止发行新的支付型稳定币，直至该支付型稳定币的合并流通发行总额低于100亿美元门槛。

（3）豁免。——
（A）一般规定。——尽管有第(1)和(2)款的规定，适用的主要联邦支付型稳定币监管机构可允许支付型稳定币合并流通发行总额超过100亿美元的州合格支付型稳定币发行人继续仅由州支付型稳定币监管机构监管。
（B）豁免标准。——主要联邦支付型稳定币监管机构在决定是否根据本款发放豁免时，应考虑以下专属标准：
    （i）州合格支付型稳定币发行人维持的资本。
    （ii）州合格支付型稳定币发行人过去的运营和检查历史。
    （iii）州支付型稳定币监管机构在监管支付型稳定币和数字资产活动方面的经验。
    （iv）州合格支付型稳定币发行人关于支付型稳定币和数字资产的监管框架，包括法规和指导意见。
（C）解释规则。——
    （i）联邦监管。——根据本款第(1)或(2)项受联邦监管且未获得本款豁免的州合格支付型稳定币发行人应继续由该州合格支付型稳定币发行人的州支付型稳定币监管机构与主要联邦支付型稳定币监管机构联合监管。本款中的任何内容不要求州合格支付型稳定币发行人转换为联邦特许。
    （ii）州监管。——由州支付型稳定币监管机构监管的州合格支付型稳定币发行人，如果该州支付型稳定币监管机构在本法案颁布之日前90天期间结束前已建立数字资产或支付型稳定币监管审慎制度（包括法规和指导意见），且该制度已根据(c)款获得认证，并已批准一个或多个发行人在该州支付型稳定币监管机构监管下发行支付型稳定币，则应推定获准根据本款获得豁免，除非联邦支付型稳定币监管机构以明确且令人信服的证据认定该发行人实质上未满足（B）分款的要求或该发行人对美国金融体系构成重大安全稳健风险。`
        }
      },
      e: {
        title: {
          en: "Misrepresentation of Insured Status",
          cn: "虚假陈述受保状态"
        },
        content: {
          en: `(1) In general.—Payment stablecoins shall not be backed by the full faith and credit of the United States, guaranteed by the United States Government, subject to deposit insurance by the Federal Deposit Insurance Corporation, or subject to share insurance by the National Credit Union Administration.

(2) Misrepresentation of insured status.—
(A) In general.—It shall be unlawful to represent that payment stablecoins are backed by the full faith and credit of the United States, guaranteed by the United States Government, or subject to Federal deposit insurance or Federal share insurance.
(B) Penalty.—A violation of subparagraph (A) shall be considered a violation of section 18(a)(4) of the Federal Deposit Insurance Act (12 U.S.C. 1828(a)(4)) or section 709 of title 18, United States Code, as applicable.

(3) Marketing.—
(A) In general.—It shall be unlawful to market a product in the United States as a payment stablecoin unless the product is issued pursuant to this Act.
(B) Penalty.—Whoever knowingly and willfully participates in a violation of subparagraph (A) shall be fined by the Department of the Treasury not more than $500,000 for each such violation.
(C) Determination of the number of violations.—For purposes of determining the number of violations for which to impose penalties under subparagraph (B), separate acts of noncompliance are a single violation when the acts are the result of—
    (i) a common or substantially overlapping originating cause; or
    (ii) the same statement or publication.
(D) Referral to secretary of the treasury.—If a Federal payment stablecoin regulator has reason to believe that any person has knowingly and willfully violated subparagraph (A), the Federal payment stablecoin regulator shall refer the matter to the Secretary of the Treasury.`,
          cn: `（1）一般规定。——支付型稳定币不受美国的完全信用担保、不受美国政府担保、不受联邦存款保险公司的存款保险保障，也不受国家信用合作社管理局的股份保险保障。

（2）虚假陈述受保状态。——
（A）一般规定。——声称支付型稳定币受美国完全信用担保、受美国政府担保或受联邦存款保险或联邦股份保险保障属于违法行为。
（B）处罚。——违反（A）分款的行为应被视为违反《联邦存款保险法》第18条(a)款第(4)项（《美国法典》第12编第1828条(a)款第(4)项）或《美国法典》第18编第709条（如适用）。

（3）营销。——
（A）一般规定。——在美国将产品作为支付型稳定币进行营销属于违法行为，除非该产品是根据本法案发行的。
（B）处罚。——任何明知故犯地参与违反（A）分款的人，每次违规可被财政部处以不超过500,000美元的罚款。
（C）违规次数的确定。——为确定根据（B）分款施加处罚的违规次数，当不合规行为是以下情况的结果时，各项不合规行为应被视为单一违规——
    （i）共同或基本重叠的起因；或
    （ii）相同的声明或出版物。
（D）移交财政部长。——如果联邦支付型稳定币监管机构有理由相信任何人明知故犯地违反了（A）分款，联邦支付型稳定币监管机构应将此事移交财政部长。`
        }
      },
      f: {
        title: {
          en: "Officers or Directors Convicted of Certain Felonies",
          cn: "被判犯有特定重罪的高管或董事"
        },
        content: {
          en: `(1) In general.—No individual who has been convicted of a felony offense involving insider trading, embezzlement, cybercrime, money laundering, financing of terrorism, or financial fraud may serve as—
(A) an officer of a payment stablecoin issuer; or
(B) a director of a payment stablecoin issuer.

(2) Penalty.—
(A) In general.—Whoever knowingly participates in a violation of paragraph (1) shall be fined not more than $1,000,000 for each such violation, imprisoned for not more than 5 years, or both.
(B) Referral to attorney general.—If a Federal payment stablecoin regulator has reason to believe that any person has knowingly violated paragraph (1), the Federal payment stablecoin regulator shall refer the matter to the Attorney General.`,
          cn: `（1）一般规定。——任何被判犯有涉及内幕交易、挪用公款、网络犯罪、洗钱、恐怖主义融资或金融欺诈的重罪的个人不得担任——
（A）支付型稳定币发行人的高管；或
（B）支付型稳定币发行人的董事。

（2）处罚。——
（A）一般规定。——任何明知故犯地参与违反第(1)款的人，每次违规可被处以不超过1,000,000美元的罚款、不超过5年的监禁，或两者并罚。
（B）移交司法部长。——如果联邦支付型稳定币监管机构有理由相信任何人明知故犯地违反了第(1)款，联邦支付型稳定币监管机构应将此事移交司法部长。`
        }
      },
      g: {
        title: {
          en: "Clarification Relating to Federal Savings Association Reserves",
          cn: "关于联邦储蓄协会储备金的澄清"
        },
        content: {
          en: `A Federal savings association established under the Home Owners' Loan Act (12 U.S.C. 1461 et seq.) that holds a reserve that satisfies the requirements of section 4(a)(1) shall not be required to satisfy the qualified thrift lender test under section 10(m) of the Home Owners' Loan Act (12 U.S.C. 1467a(m)) with respect to such reserve assets.`,
          cn: `根据《房主贷款法》（《美国法典》第12编第1461条及以下）设立的联邦储蓄协会，如果持有满足第4条(a)款第(1)项要求的储备金，则就该等储备资产而言，无需满足《房主贷款法》第10条(m)款（《美国法典》第12编第1467a条(m)款）规定的合格储蓄贷款人测试。`
        }
      },
      h: {
        title: {
          en: "Rulemaking",
          cn: "规则制定"
        },
        content: {
          en: `(1) In general.—Consistent with section 13, the primary Federal payment stablecoin regulators shall, and State payment stablecoin regulators may, issue such regulations relating to permitted payment stablecoin issuers as may be necessary to establish a payment stablecoin regulatory framework necessary to administer and carry out the requirements of this section, including to establish conditions, and to prevent evasion thereof.

(2) Coordinated issuance of regulations.—All regulations issued to carry out this section shall be issued in coordination by the primary Federal payment stablecoin regulators, if not issued by a State payment stablecoin regulator.`,
          cn: `（1）一般规定。——根据第13条，主要联邦支付型稳定币监管机构应，州支付型稳定币监管机构可，发布与许可的支付型稳定币发行人相关的规章，这些规章可能是建立管理和执行本条要求所需的支付型稳定币监管框架所必需的，包括建立条件和防止规避。

（2）协调发布规章。——为执行本条而发布的所有规章，如非由州支付型稳定币监管机构发布，应由主要联邦支付型稳定币监管机构协调发布。`
        }
      },
      i: {
        title: {
          en: "Rules of Construction",
          cn: "解释规则"
        },
        content: {
          en: `Nothing in this Act shall be construed—
(1) as expanding the authority of the Board with respect to the services the Board can make directly available to the public; or
(2) to limit or prevent the continued application of applicable ethics statutes and regulations administered by the Office of Government Ethics, or the ethics rules of the Senate and the House of Representatives, including section 208 of title 18, United States Code, and sections 2635.702 and 2635.802 of title 5, Code of Federal Regulations. For the avoidance of doubt, existing Office of Government Ethics laws and the ethics rules of the Senate and the House of Representatives prohibit any member of Congress or senior executive branch official from issuing a payment stablecoin during their time in public service. For the purposes of this paragraph, an employee described in section 202 of title 18, United States Code, shall be deemed an executive branch employee for purposes of complying with section 208 of that title.`,
          cn: `本法案中的任何内容不得被解释为——
（1）扩大委员会就其可直接向公众提供的服务方面的权力；或
（2）限制或阻止由政府道德办公室管理的适用道德法规和规章，或参议院和众议院道德规则的持续适用，包括《美国法典》第18编第208条以及《联邦法规汇编》第5编第2635.702条和第2635.802条。为避免疑义，现有政府道德办公室法律以及参议院和众议院道德规则禁止任何国会议员或行政部门高级官员在其公职期间发行支付型稳定币。就本款而言，《美国法典》第18编第202条所述的雇员应被视为行政部门雇员，以遵守该编第208条的规定。`
        }
      }
    }
  },

  section5: {
    number: "5",
    title: {
      en: "APPROVAL OF SUBSIDIARIES OF INSURED DEPOSITORY INSTITUTIONS AND FEDERAL QUALIFIED PAYMENT STABLECOIN ISSUERS",
      cn: "受保存款机构子公司和联邦合格支付型稳定币发行人的批准"
    },
    uscode: "12 USC 5904",
    subsections: {
      a: {
        title: { en: "Application", cn: "申请" },
        content: {
          en: `(1) In general.—Each primary Federal payment stablecoin regulator shall—
(A) receive, review, and consider for approval applications from any insured depository institution that seeks to issue payment stablecoins through a subsidiary and any nonbank entity, Federal branch, or uninsured national bank that is chartered by the Comptroller pursuant to title LXII of the Revised Statutes, and that seeks to issue payment stablecoins as a Federal qualified payment stablecoin issuer; and
(B) establish a process and framework for the licensing, regulation, examination, and supervision of such entities that prioritizes the safety and soundness of such entities.

(2) Authority to issue regulations and process applications.—The primary Federal payment stablecoin regulators shall, before the date described in section 13—
(A) issue regulations consistent with that section to carry out this section; and
(B) pursuant to the regulations described in subparagraph (A), accept and process applications described in paragraph (1).

(3) Mandatory approval process.—A primary Federal payment stablecoin regulator shall, upon receipt of a substantially complete application received under paragraph (1), evaluate and make a determination on each application based on the criteria established under this Act.`,
          cn: `（1）一般规定。——各主要联邦支付型稳定币监管机构应——
（A）接收、审查并考虑批准以下申请：任何寻求通过子公司发行支付型稳定币的受保存款机构，以及任何根据《修订法规》第六十二编由货币监理署特许成立并寻求作为联邦合格支付型稳定币发行人发行支付型稳定币的非银行实体、联邦分支机构或非受保国家银行；并且
（B）建立对该等实体的许可、监管、检查和监督的程序和框架，以该等实体的安全稳健为优先。

（2）发布规章和处理申请的权力。——主要联邦支付型稳定币监管机构应在第13条规定的日期之前——
（A）发布与该条一致的规章以执行本条；并且
（B）根据（A）分款所述规章，接受和处理第(1)款所述的申请。

（3）强制批准程序。——主要联邦支付型稳定币监管机构在收到根据第(1)款提交的实质完整申请后，应根据本法案确立的标准对每项申请进行评估并作出决定。`
        }
      },
      b: {
        title: { en: "Evaluation of Applications", cn: "申请评估" },
        content: {
          en: `A substantially complete application received under subsection (a) shall be evaluated by the primary Federal payment stablecoin regulator using the factors described in subsection (c).`,
          cn: `根据(a)款收到的实质完整申请应由主要联邦支付型稳定币监管机构使用(c)款所述因素进行评估。`
        }
      },
      c: {
        title: { en: "Factors to Be Considered", cn: "应考虑的因素" },
        content: {
          en: `The factors described in this subsection are the following:
(1) The ability of the applicant (or, in the case of an applicant that is an insured depository institution, the subsidiary of the applicant), based on financial condition and resources, to meet the requirements set forth under section 4.
(2) Whether an individual who has been convicted of a felony offense involving insider trading, embezzlement, cybercrime, money laundering, financing of terrorism, or financial fraud is serving as an officer or director of the applicant.
(3) The competence, experience, and integrity of the officers, directors, and principal shareholders of the applicant, its subsidiaries, and parent company, including—
    (A) the record of those officers, directors, and principal shareholders of compliance with laws and regulations; and
    (B) the ability of those officers, directors, and principal shareholders to fulfill any commitments to, and any conditions imposed by, their primary Federal payment stablecoin regulator in connection with the application at issue and any prior applications.
(4) Whether the redemption policy of the applicant meets the standards under section 4(a)(1)(B).
(5) Any other factors established by the primary Federal payment stablecoin regulator that are necessary to ensure the safety and soundness of the permitted payment stablecoin issuer.`,
          cn: `本款所述因素如下：
（1）申请人（或就属于受保存款机构的申请人而言，为申请人的子公司）基于其财务状况和资源满足第4条规定要求的能力。
（2）是否有被判犯有涉及内幕交易、挪用公款、网络犯罪、洗钱、恐怖主义融资或金融欺诈的重罪的个人担任申请人的高管或董事。
（3）申请人、其子公司及母公司的高管、董事和主要股东的能力、经验和诚信，包括——
    （A）该等高管、董事和主要股东遵守法律法规的记录；以及
    （B）该等高管、董事和主要股东履行其主要联邦支付型稳定币监管机构就相关申请及任何先前申请所要求的任何承诺和施加的任何条件的能力。
（4）申请人的赎回政策是否符合第4条(a)款第(1)项(B)目规定的标准。
（5）主要联邦支付型稳定币监管机构确定的确保许可的支付型稳定币发行人安全稳健所必需的任何其他因素。`
        }
      },
      d: {
        title: { en: "Timing for Decision; Grounds for Denial", cn: "决定时限；拒绝理由" },
        content: {
          en: `(1) Timing for decisions on applications.—
(A) In general.—Not later than 120 days after receiving a substantially complete application under subsection (a), a primary Federal payment stablecoin regulator shall render a decision on the application.
(B) Substantially complete.—
    (i) In general.—For purposes of subparagraph (A), an application shall be considered substantially complete if the application contains sufficient information for the primary Federal payment stablecoin regulator to render a decision on whether the applicant satisfies the factors described in subsection (c).
    (ii) Notification.—Not later than 30 days after receiving an application under subsection (a), a primary Federal payment stablecoin regulator shall notify the applicant as to whether the primary Federal payment stablecoin regulator considers the application to be substantially complete and, if the application is not substantially complete, the additional information the applicant shall provide in order for the application to be considered substantially complete.
    (iii) Material change in circumstances.—An application considered substantially complete under this subparagraph remains substantially complete unless there is a material change in circumstances that requires the primary Federal payment stablecoin regulator to treat the application as a new application.

(2) Denial of application.—
(A) Grounds for denial.—
    (i) In general.—A primary Federal payment stablecoin regulator shall only deny a substantially complete application received under subsection (a) if the regulator determines that the activities of the applicant would be unsafe or unsound based on the factors described in subsection (c).
    (ii) Issuance on open, public, or decentralized network not ground for denial.—The issuance of a payment stablecoin on an open, public, or decentralized network shall not be a valid ground for denial of an application received under subsection (a).
(B) Explanation required.—If a primary Federal payment stablecoin regulator denies a complete application received under subsection (a), not later than 30 days after the date of such denial, the regulator shall provide the applicant with written notice explaining the denial with specificity, including all findings made by the regulator with respect to all identified material shortcomings in the application, including actionable recommendations on how the applicant could address the identified material shortcomings.
(C) Opportunity for hearing; final determination.—
    (i) In general.—Not later than 30 days after the date of receipt of any notice of the denial of an application under this section, the applicant may request, in writing, an opportunity for a written or oral hearing before the primary Federal payment stablecoin regulator to appeal the denial.
    (ii) Timing.—Upon receipt of a timely request under clause (i), the primary Federal payment stablecoin regulator shall notice a time (not later than 30 days after the date of receipt of the request) and place at which the applicant may appear, personally or through counsel, to submit written materials or provide oral testimony and oral argument.
    (iii) Final determination.—Not later than 60 days after the date of a hearing under this subparagraph, the applicable primary Federal payment stablecoin regulator shall notify the applicant of a final determination, which shall contain a statement of the basis for that determination, with specific findings.
    (iv) Notice if no hearing.—If an applicant does not make a timely request for a hearing under this subparagraph, the primary Federal payment stablecoin regulator shall notify the applicant, not later than 10 days after the date by which the applicant may request a hearing under this subparagraph, in writing, that the denial of the application is a final determination of the primary Federal payment stablecoin regulator.

(3) Failure to render a decision.—If a primary Federal payment stablecoin regulator fails to render a decision on a complete application within the time period specified in paragraph (1), the application shall be deemed approved.

(4) Right to reapply.—The denial of an application under this section shall not prohibit the applicant from filing a subsequent application.`,
          cn: `（1）申请决定时限。——
（A）一般规定。——在根据(a)款收到实质完整申请后120天内，主要联邦支付型稳定币监管机构应对该申请作出决定。
（B）实质完整。——
    （i）一般规定。——就（A）分款而言，如果申请包含足够的信息供主要联邦支付型稳定币监管机构就申请人是否满足(c)款所述因素作出决定，则该申请应被视为实质完整。
    （ii）通知。——在根据(a)款收到申请后30天内，主要联邦支付型稳定币监管机构应通知申请人该主要联邦支付型稳定币监管机构是否认为申请实质完整，如果申请不实质完整，应告知申请人为使申请被视为实质完整应提供的额外信息。
    （iii）情况重大变化。——根据本分款被视为实质完整的申请保持实质完整状态，除非发生情况重大变化，要求主要联邦支付型稳定币监管机构将该申请视为新申请。

（2）申请拒绝。——
（A）拒绝理由。——
    （i）一般规定。——主要联邦支付型稳定币监管机构仅在根据(c)款所述因素确定申请人的活动将是不安全或不稳健的情况下，才可拒绝根据(a)款收到的实质完整申请。
    （ii）在开放、公共或去中心化网络上发行不构成拒绝理由。——在开放、公共或去中心化网络上发行支付型稳定币不得作为拒绝根据(a)款收到的申请的有效理由。
（B）要求解释。——如果主要联邦支付型稳定币监管机构拒绝根据(a)款收到的完整申请，在该拒绝之日后30天内，监管机构应向申请人提供书面通知，具体说明拒绝理由，包括监管机构就申请中所有已识别的重大缺陷作出的所有认定，以及关于申请人如何解决已识别重大缺陷的可操作建议。
（C）听证机会；最终决定。——
    （i）一般规定。——在收到根据本条拒绝申请的任何通知之日后30天内，申请人可书面请求在主要联邦支付型稳定币监管机构面前进行书面或口头听证以对拒绝提出上诉。
    （ii）时间安排。——在收到根据第(i)目提出的及时请求后，主要联邦支付型稳定币监管机构应通知一个时间（不迟于收到请求之日后30天）和地点，届时申请人可亲自或通过律师出席，提交书面材料或提供口头证词和口头陈述。
    （iii）最终决定。——在根据本分款举行听证之日后60天内，适用的主要联邦支付型稳定币监管机构应将最终决定通知申请人，该决定应包含该决定依据的说明以及具体认定。
    （iv）不举行听证时的通知。——如果申请人未根据本分款及时请求听证，主要联邦支付型稳定币监管机构应在申请人可根据本分款请求听证的截止日期后10天内书面通知申请人，拒绝该申请是主要联邦支付型稳定币监管机构的最终决定。

（3）未能作出决定。——如果主要联邦支付型稳定币监管机构未能在第(1)款规定的期限内对完整申请作出决定，该申请应被视为已获批准。

（4）重新申请权。——根据本条拒绝申请不得禁止申请人提交后续申请。`
        }
      },
      e: {
        title: { en: "Reports on Pending Applications", cn: "待处理申请报告" },
        content: {
          en: `Each primary Federal payment stablecoin regulator shall—
(1) notify Congress upon beginning to process applications under this Act; and
(2) annually report to Congress on the applications that have been pending for 180 days or more since the date the initial application was filed and for which the applicant has been informed that the application remains incomplete, including documentation on the status of such applications and why such applications have not yet been approved.`,
          cn: `各主要联邦支付型稳定币监管机构应——
（1）在开始根据本法案处理申请时通知国会；并且
（2）每年向国会报告自初始申请提交之日起已待处理180天或以上且申请人已被告知申请仍不完整的申请，包括关于该等申请状态及该等申请尚未获批原因的文件。`
        }
      },
      f: {
        title: { en: "Safe Harbor for Pending Applications", cn: "待处理申请的安全港" },
        content: {
          en: `The primary Federal payment stablecoin regulators may waive the application of the requirements of this Act for a period not to exceed 12 months beginning on the effective date of this Act, with respect to—
(1) a subsidiary of an insured depository institution, if the insured depository institution has an application pending for the subsidiary to become a permitted payment stablecoin issuer on that effective date; or
(2) a Federal qualified payment stablecoin issuer with a pending application on that effective date.`,
          cn: `主要联邦支付型稳定币监管机构可就以下情形豁免本法案要求的适用，豁免期限自本法案生效之日起不超过12个月——
（1）受保存款机构的子公司，如果该受保存款机构在该生效日期有待处理的使该子公司成为许可的支付型稳定币发行人的申请；或
（2）在该生效日期有待处理申请的联邦合格支付型稳定币发行人。`
        }
      },
      g: {
        title: { en: "Rulemaking", cn: "规则制定" },
        content: {
          en: `Consistent with section 13, the primary Federal payment stablecoin regulators shall issue rules necessary for the regulation of the issuance of payment stablecoins, but may not impose requirements in addition to the requirements specified under section 4.`,
          cn: `根据第13条，主要联邦支付型稳定币监管机构应发布监管支付型稳定币发行所需的规则，但不得施加第4条规定要求之外的额外要求。`
        }
      },
      h: {
        title: { en: "Relation to Other Licensing Requirements", cn: "与其他许可要求的关系" },
        content: {
          en: `The provisions of this section supersede and preempt any State requirement for a charter, license, or other authorization to do business with respect to a Federal qualified payment stablecoin issuer or subsidiary of an insured depository institution or credit union that is approved under this section to be a permitted payment stablecoin issuer. Nothing in this subsection shall preempt or supersede the authority of a State to charter, license, supervise, or regulate an insured depository institution or credit union chartered in such State or to supervise a subsidiary of such insured depository institution or credit union that is approved under this section to be a permitted payment stablecoin issuer.`,
          cn: `本条的规定取代并优先于任何州对联邦合格支付型稳定币发行人或根据本条获批成为许可的支付型稳定币发行人的受保存款机构或信用合作社子公司的特许、许可或其他营业授权的要求。本款中的任何内容不得优先于或取代州对在该州特许的受保存款机构或信用合作社进行特许、许可、监督或监管的权力，或对根据本条获批成为许可的支付型稳定币发行人的该受保存款机构或信用合作社子公司进行监督的权力。`
        }
      },
      i: {
        title: { en: "Certification Required", cn: "认证要求" },
        content: {
          en: `(1) In general.—Not later than 180 days after the approval of an application, and on an annual basis thereafter, each permitted payment stablecoin issuer shall submit to its primary Federal payment stablecoin regulator, or in the case of a State qualified payment stablecoin issuer its State payment stablecoin regulator, a certification that the issuer has implemented anti-money laundering and economic sanctions compliance programs that are reasonably designed to prevent the permitted payment stablecoin issuer from facilitating money laundering, in particular, facilitating money laundering for cartels and organizations designated as foreign terrorist organizations under section 219 of the Immigration and Nationality Act (8 U.S.C. 1189) and the financing of terrorist activities, consistent with the requirements of this Act.

(2) Availability of certifications.—Federal payment stablecoin regulators and State payment stablecoin regulators shall make certifications described in paragraph (1) available to the Secretary of Treasury upon request.

(3) Penalties.—
(A) Approval revocation.—The primary Federal payment stablecoin regulator or State payment stablecoin regulator of a permitted payment stablecoin issuer that does not submit a certification pursuant to paragraph (1) may revoke the approval of the payment stablecoin issuer under this section.
(B) Criminal penalty.—
    (i) In general.—Any person that knowingly submits a certification pursuant to paragraph (1) that is false shall be subject to the criminal penalties set forth under section 1001 of title 18, United States Code.
    (ii) Referral to attorney general.—If a Federal payment stablecoin regulator or State payment stablecoin regulator has reason to believe that any person has knowingly violated paragraph (1), the applicable regulator may refer the matter to the Attorney General or to the attorney general of the payment stablecoin issuer's host State.`,
          cn: `（1）一般规定。——在申请获批后180天内，此后每年，每个许可的支付型稳定币发行人应向其主要联邦支付型稳定币监管机构（或就州合格支付型稳定币发行人而言，向其州支付型稳定币监管机构）提交认证，证明该发行人已实施反洗钱和经济制裁合规计划，该计划经合理设计以防止许可的支付型稳定币发行人为洗钱提供便利，特别是为贩毒集团和根据《移民和国籍法》第219条（《美国法典》第8编第1189条）被指定为外国恐怖组织的组织的洗钱以及恐怖活动融资提供便利，且符合本法案的要求。

（2）认证的可获取性。——联邦支付型稳定币监管机构和州支付型稳定币监管机构应应财政部长的要求提供第(1)款所述的认证。

（3）处罚。——
（A）批准撤销。——未根据第(1)款提交认证的许可的支付型稳定币发行人的主要联邦支付型稳定币监管机构或州支付型稳定币监管机构可撤销根据本条对该支付型稳定币发行人的批准。
（B）刑事处罚。——
    （i）一般规定。——任何明知故犯地根据第(1)款提交虚假认证的人应受到《美国法典》第18编第1001条规定的刑事处罚。
    （ii）移交司法部长。——如果联邦支付型稳定币监管机构或州支付型稳定币监管机构有理由相信任何人明知故犯地违反了第(1)款，适用的监管机构可将此事移交司法部长或支付型稳定币发行人所在州的州司法部长。`
        }
      }
    }
  },

  section6: {
    number: "6",
    title: {
      en: "SUPERVISION AND ENFORCEMENT WITH RESPECT TO FEDERAL QUALIFIED PAYMENT STABLECOIN ISSUERS AND SUBSIDIARIES OF INSURED DEPOSITORY INSTITUTIONS",
      cn: "联邦合格支付型稳定币发行人和受保存款机构子公司的监管与执法"
    },
    uscode: "12 USC 5905",
    subsections: {
      a: {
        title: { en: "Supervision", cn: "监管" },
        content: {
          en: `(1) In general.—Each permitted payment stablecoin issuer that is not a State qualified payment stablecoin issuer with a payment stablecoin with a consolidated total outstanding issuance of less than $10,000,000,000 shall be subject to supervision by the appropriate primary Federal payment stablecoin regulator.

(2) Submission of reports.—Each permitted payment stablecoin issuer described in paragraph (1) shall, upon request, submit to the appropriate primary Federal payment stablecoin regulator a report on—
(A) the financial condition of the permitted payment stablecoin issuer;
(B) the systems of the permitted payment stablecoin issuer for monitoring and controlling financial and operating risks;
(C) compliance by the permitted payment stablecoin issuer (and any subsidiary thereof) with this Act; and
(D) the compliance of the Federal qualified nonbank payment stablecoin issuer with the requirements of the Bank Secrecy Act and with laws authorizing the imposition of sanctions and implemented by the Secretary of the Treasury.

(3) Examinations.—The appropriate primary Federal payment stablecoin regulator shall examine a permitted payment stablecoin issuer described in paragraph (1) in order to assess—
(A) the nature of the operations and financial condition of the permitted payment stablecoin issuer;
(B) the financial, operational, technological, and other risks associated within the permitted payment stablecoin issuer that may pose a threat to—
    (i) the safety and soundness of the permitted payment stablecoin issuer; or
    (ii) the stability of the financial system of the United States; and
(C) the systems of the permitted payment stablecoin issuer for monitoring and controlling the risks described in subparagraph (B).

(4) Requirements for efficiency.—
(A) Use of existing reports.—In supervising and examining a permitted payment stablecoin issuer under this subsection, a primary Federal payment stablecoin regulator shall, to the fullest extent possible, use existing reports and other supervisory information.
(B) Avoidance of duplication.—A primary Federal payment stablecoin regulator shall, to the fullest extent possible, avoid duplication of examination activities, reporting requirements, and requests for information in carrying out this subsection with respect to a permitted payment stablecoin issuer.
(C) Consideration of burden.—A primary Federal payment stablecoin regulator shall, with respect to any examination or request for the submission of a report under this subsection, only request examinations and reports at a cadence and in a format that is similar to that required for similarly situated entities regulated by the primary Federal payment stablecoin regulator.`,
          cn: `（1）一般规定。——每个许可的支付型稳定币发行人，如果不是合并流通发行总额低于100亿美元的支付型稳定币的州合格支付型稳定币发行人，应受适当的主要联邦支付型稳定币监管机构的监管。

（2）报告提交。——第(1)款所述的每个许可的支付型稳定币发行人应应要求向适当的主要联邦支付型稳定币监管机构提交以下报告——
（A）许可的支付型稳定币发行人的财务状况；
（B）许可的支付型稳定币发行人用于监控和控制金融及运营风险的系统；
（C）许可的支付型稳定币发行人（及其任何子公司）对本法案的遵守情况；以及
（D）联邦合格非银行支付型稳定币发行人对《银行保密法》要求以及授权财政部长实施制裁的法律的遵守情况。

（3）检查。——适当的主要联邦支付型稳定币监管机构应对第(1)款所述的许可的支付型稳定币发行人进行检查，以评估——
（A）许可的支付型稳定币发行人的运营性质和财务状况；
（B）许可的支付型稳定币发行人内部可能对以下方面构成威胁的金融、运营、技术和其他风险——
    （i）许可的支付型稳定币发行人的安全稳健；或
    （ii）美国金融体系的稳定；以及
（C）许可的支付型稳定币发行人用于监控和控制（B）分款所述风险的系统。

（4）效率要求。——
（A）使用现有报告。——在根据本款监管和检查许可的支付型稳定币发行人时，主要联邦支付型稳定币监管机构应尽最大可能使用现有报告和其他监管信息。
（B）避免重复。——主要联邦支付型稳定币监管机构在根据本款对许可的支付型稳定币发行人执行职责时，应尽最大可能避免检查活动、报告要求和信息请求的重复。
（C）考虑负担。——主要联邦支付型稳定币监管机构就根据本款进行的任何检查或报告提交请求，应仅以与该主要联邦支付型稳定币监管机构监管的类似情况实体所要求的频率和格式相似的方式请求检查和报告。`
        }
      },
      b: {
        title: { en: "Enforcement", cn: "执法" },
        content: {
          en: `(1) Suspension or revocation of registration.—The primary Federal payment stablecoin regulator of a permitted payment stablecoin issuer that is not a State qualified payment stablecoin issuer with a payment stablecoin with a consolidated total outstanding issuance of less than $10,000,000,000 may prohibit the permitted payment stablecoin issuer from issuing payment stablecoins, if the primary Federal payment stablecoin regulator determines that such permitted payment stablecoin issuer, or an institution-affiliated party of the permitted payment stablecoin issuer is willfully or recklessly violating or has willfully or recklessly violated—
(A) this Act or any regulation or order issued under this Act; or
(B) any condition imposed in writing by the primary Federal payment stablecoin regulator in connection with a written agreement entered into between the permitted payment stablecoin issuer and the primary Federal payment stablecoin regulator.

(2) Cease-and-desist proceedings.—If the primary Federal payment stablecoin regulator of a permitted payment stablecoin issuer that is not a State qualified payment stablecoin issuer with a payment stablecoin with a consolidated total outstanding issuance of less than $10,000,000,000 has reasonable cause to believe that the permitted payment stablecoin issuer or any institution-affiliated party of the permitted payment stablecoin issuer is violating, has violated, or is attempting to violate this Act, any regulation or order issued under this Act, or any written agreement entered into with the primary Federal payment stablecoin regulator or condition imposed in writing by the primary Federal payment stablecoin regulator in connection with any application or other request, the primary Federal payment stablecoin regulator may, by provisions that are mandatory or otherwise, order the permitted payment stablecoin issuer or institution-affiliated party of the permitted payment stablecoin issuer to—
(A) cease and desist from such violation or practice; or
(B) take affirmative action to correct the conditions resulting from any such violation or practice.

(3) Removal and prohibition authority.—The primary Federal payment stablecoin regulator of a permitted payment stablecoin issuer that is not a State qualified payment stablecoin issuer may remove an institution-affiliated party of the permitted payment stablecoin issuer from the position or office of that institution-affiliated party or prohibit further participation in the affairs of the permitted payment stablecoin issuer or of all such permitted payment stablecoin issuers by that institution-affiliated party, if the primary Federal payment stablecoin regulator determines that—
(A) the institution-affiliated party has knowingly committed a violation or attempted violation of this Act or any regulation or order issued under this Act; or
(B) the institution-affiliated party has knowingly committed a violation of any provision of subchapter II of chapter 53 of title 31, United States Code.

(4) Procedures.—
(A) In general.—If a primary Federal payment stablecoin regulator identifies a violation or attempted violation of this Act or makes a determination under paragraph (1), (2), or (3), the primary Federal payment stablecoin regulator shall comply with the procedures set forth in subsections (b) and (e) of section 8 of the Federal Deposit Insurance Act (12 U.S.C. 1818) or subsections (e) and (g) of section 206 the Federal Credit Union Act (12 U.S.C. 1786(e) and (g)), as applicable.
(B) Judicial review.—A person aggrieved by a final action under this subsection may obtain judicial review of such action exclusively as provided in section 8(h) of the Federal Deposit Insurance Act (12 U.S.C. 1818(h)) or section 206(j) of the Federal Credit Union Act (12 U.S.C. 1786(j)), as applicable.
(C) Injunction.—A primary Federal payment stablecoin regulator may, at the discretion of the regulator, follow the procedures provided in section 8(i)(1) of the Federal Deposit Insurance Act (12 U.S.C. 1818(i)(1)) or section 206(k)(1) of the Federal Credit Union Act (12 U.S.C. 1786(k)(1)), as applicable, for judicial enforcement of any effective and outstanding notice or order issued under this subsection.
(D) Temporary cease-and-desist proceedings.—If a primary Federal payment stablecoin regulator determines that a violation or attempted violation of this Act or an action with respect to which a determination was made under paragraph (1), (2), or (3), or the continuation thereof, is likely to cause insolvency or significant dissipation of assets or earnings of a permitted payment stablecoin issuer, or is likely to weaken the condition of the permitted payment stablecoin issuer or otherwise prejudice the interests of the customers of the permitted payment stablecoin issuer prior to the completion of the proceedings conducted under this paragraph, the primary Federal payment stablecoin regulator may follow the procedures provided in section 8(c) of the Federal Deposit Insurance Act (12 U.S.C. 1818(c)) or section 206(f) of the Federal Credit Union Act (12 U.S.C. 1786(f)), as applicable, to issue a temporary cease and desist order.

(5) Civil money penalties.—Unless otherwise specified in this Act, the civil money penalties for violations of this Act consist of the following:
(A) Failure to be approved.—Any person that issues a United States dollar-denominated payment stablecoin in violation of section 3, and any institution-affiliated party of such a person who knowingly participates in issuing such a payment stablecoin, shall be liable for a civil penalty of not more than $100,000 for each day during which such payment stablecoins are issued.
(B) First tier.—Except as provided in subparagraph (A), a permitted payment stablecoin issuer or institution-affiliated party of such permitted payment stablecoin issuer that materially violates this Act or any regulation or order issued under this Act, or that materially violates any condition imposed in writing by the appropriate primary Federal payment stablecoin regulator in connection with a written agreement entered into between the permitted payment stablecoin issuer and that primary Federal payment stablecoin regulator, shall be liable for a civil penalty of not more than $100,000 for each day during which the violation continues.
(C) Second tier.—Except as provided in subparagraph (A), and in addition to the penalties described in subparagraph (B), a permitted payment stablecoin issuer or institution-affiliated party of such permitted payment stablecoin issuer who knowingly participates in a violation of any provision of this Act, or any regulation or order issued under this Act, shall be liable for a civil penalty of not more than an additional $100,000 for each day during which the violation continues.
(D) Procedure.—Any penalty imposed under this paragraph may be assessed and collected by the appropriate primary Federal payment stablecoin regulator pursuant to the procedures set forth in section 8(i)(2) of the Federal Deposit Insurance Act (12 U.S.C. 1818(i)(2)) or section 206(k)(2) of the Federal Credit Union Act (12 U.S.C. 1786(k)(2)), as applicable.
(E) Notice and orders after separation from service.—The resignation, termination of employment or participation, or separation of an institution-affiliated party (including a separation caused by the closing of a permitted payment stablecoin issuer) shall not affect the jurisdiction and authority of a primary Federal payment stablecoin regulator to issue any notice or order and proceed under this subsection against any such party, if such notice or order is served before the end of the 6-year period beginning on the date on which such party ceased to be an institution-affiliated party with respect to such permitted payment stablecoin issuer.

(6) Non-applicability to a state qualified payment stablecoin issuer.—Notwithstanding anything in this subsection to the contrary, this subsection shall not apply to a State qualified payment stablecoin issuer.`,
          cn: `（1）暂停或撤销注册。——如果许可的支付型稳定币发行人不是合并流通发行总额低于100亿美元的支付型稳定币的州合格支付型稳定币发行人，该许可的支付型稳定币发行人的主要联邦支付型稳定币监管机构可禁止该许可的支付型稳定币发行人发行支付型稳定币，如果该主要联邦支付型稳定币监管机构确定该许可的支付型稳定币发行人或该许可的支付型稳定币发行人的机构关联方正在故意或轻率地违反或已故意或轻率地违反——
（A）本法案或根据本法案发布的任何规章或命令；或
（B）主要联邦支付型稳定币监管机构就许可的支付型稳定币发行人与主要联邦支付型稳定币监管机构之间签订的书面协议书面施加的任何条件。

（2）停止和终止程序。——如果许可的支付型稳定币发行人不是合并流通发行总额低于100亿美元的支付型稳定币的州合格支付型稳定币发行人，该许可的支付型稳定币发行人的主要联邦支付型稳定币监管机构有合理理由相信该许可的支付型稳定币发行人或该许可的支付型稳定币发行人的任何机构关联方正在违反、已违反或试图违反本法案、根据本法案发布的任何规章或命令，或与主要联邦支付型稳定币监管机构签订的任何书面协议或主要联邦支付型稳定币监管机构就任何申请或其他请求书面施加的条件，该主要联邦支付型稳定币监管机构可通过强制性或其他条款命令该许可的支付型稳定币发行人或该许可的支付型稳定币发行人的机构关联方——
（A）停止和终止该违规行为或做法；或
（B）采取积极行动纠正任何该等违规行为或做法导致的状况。

（3）免职和禁止权。——如果许可的支付型稳定币发行人不是州合格支付型稳定币发行人，该许可的支付型稳定币发行人的主要联邦支付型稳定币监管机构可将该许可的支付型稳定币发行人的机构关联方从该机构关联方的职位或职务上免职，或禁止该机构关联方进一步参与该许可的支付型稳定币发行人或所有该等许可的支付型稳定币发行人的事务，如果该主要联邦支付型稳定币监管机构确定——
（A）该机构关联方明知故犯地实施了违反或试图违反本法案或根据本法案发布的任何规章或命令的行为；或
（B）该机构关联方明知故犯地违反了《美国法典》第31编第53章第二分章的任何条款。

（4）程序。——
（A）一般规定。——如果主要联邦支付型稳定币监管机构识别出违反或试图违反本法案的行为或根据第(1)、(2)或(3)款作出决定，该主要联邦支付型稳定币监管机构应遵守《联邦存款保险法》第8条(b)和(e)款（《美国法典》第12编第1818条）或《联邦信用合作社法》第206条(e)和(g)款（《美国法典》第12编第1786条(e)和(g)款）规定的程序（如适用）。
（B）司法审查。——因本款下最终行动而受损的人可按照《联邦存款保险法》第8条(h)款（《美国法典》第12编第1818条(h)款）或《联邦信用合作社法》第206条(j)款（《美国法典》第12编第1786条(j)款）（如适用）的规定专门获得对该行动的司法审查。
（C）禁令。——主要联邦支付型稳定币监管机构可酌情按照《联邦存款保险法》第8条(i)款第(1)项（《美国法典》第12编第1818条(i)款第(1)项）或《联邦信用合作社法》第206条(k)款第(1)项（《美国法典》第12编第1786条(k)款第(1)项）（如适用）规定的程序，对根据本款发布的任何有效且未决的通知或命令寻求司法执行。
（D）临时停止和终止程序。——如果主要联邦支付型稳定币监管机构确定违反或试图违反本法案的行为或根据第(1)、(2)或(3)款作出决定的行为或其延续可能导致许可的支付型稳定币发行人资不抵债或资产或收益的重大耗散，或可能在根据本款进行的程序完成之前削弱许可的支付型稳定币发行人的状况或以其他方式损害许可的支付型稳定币发行人客户的利益，该主要联邦支付型稳定币监管机构可按照《联邦存款保险法》第8条(c)款（《美国法典》第12编第1818条(c)款）或《联邦信用合作社法》第206条(f)款（《美国法典》第12编第1786条(f)款）（如适用）规定的程序发布临时停止和终止令。

（5）民事罚款。——除非本法案另有规定，违反本法案的民事罚款包括以下内容：
（A）未获批准。——任何违反第3条发行以美元计价的支付型稳定币的人，以及任何明知故犯地参与发行该支付型稳定币的该等人的机构关联方，应对发行该等支付型稳定币的每一天承担不超过10万美元的民事罚款。
（B）第一级。——除（A）分款规定外，许可的支付型稳定币发行人或该许可的支付型稳定币发行人的机构关联方实质性违反本法案或根据本法案发布的任何规章或命令，或实质性违反适当的主要联邦支付型稳定币监管机构就许可的支付型稳定币发行人与该主要联邦支付型稳定币监管机构之间签订的书面协议书面施加的任何条件，应对违规持续的每一天承担不超过10万美元的民事罚款。
（C）第二级。——除（A）分款规定外，且除（B）分款所述处罚外，许可的支付型稳定币发行人或该许可的支付型稳定币发行人的机构关联方明知故犯地参与违反本法案任何条款或根据本法案发布的任何规章或命令，应对违规持续的每一天承担不超过额外10万美元的民事罚款。
（D）程序。——根据本款施加的任何罚款可由适当的主要联邦支付型稳定币监管机构按照《联邦存款保险法》第8条(i)款第(2)项（《美国法典》第12编第1818条(i)款第(2)项）或《联邦信用合作社法》第206条(k)款第(2)项（《美国法典》第12编第1786条(k)款第(2)项）（如适用）规定的程序进行评估和收取。
（E）离职后的通知和命令。——机构关联方的辞职、终止雇用或参与或离职（包括因许可的支付型稳定币发行人关闭导致的离职）不影响主要联邦支付型稳定币监管机构发布任何通知或命令并根据本款对任何该等当事方提起程序的管辖权和权力，如果该通知或命令在该当事方不再是该许可的支付型稳定币发行人的机构关联方之日起6年期间结束前送达。

（6）不适用于州合格支付型稳定币发行人。——尽管本款有任何相反规定，本款不适用于州合格支付型稳定币发行人。`
        }
      },
      c: {
        title: { en: "Rule of Construction", cn: "解释规则" },
        content: {
          en: `Nothing in this Act may be construed to modify or otherwise affect any right or remedy under any Federal consumer financial law, including 12 U.S.C. 5515 and 15 U.S.C. 41 et seq.`,
          cn: `本法案中的任何内容不得被解释为修改或以其他方式影响任何联邦消费者金融法下的任何权利或救济，包括《美国法典》第12编第5515条和《美国法典》第15编第41条及以下。`
        }
      }
    }
  },

  section7: {
    number: "7",
    title: {
      en: "STATE QUALIFIED PAYMENT STABLECOIN ISSUERS",
      cn: "州合格支付型稳定币发行人"
    },
    uscode: "12 USC 5906",
    subsections: {
      a: {
        title: { en: "In General", cn: "一般规定" },
        content: {
          en: `A State payment stablecoin regulator shall have supervisory, examination, and enforcement authority over all State qualified payment stablecoin issuers of such State.`,
          cn: `州支付型稳定币监管机构应对该州所有州合格支付型稳定币发行人拥有监督、检查和执法权。`
        }
      },
      b: {
        title: { en: "Authority To Enter Into Agreements With the Board", cn: "与委员会签订协议的权力" },
        content: {
          en: `A State payment stablecoin regulator may enter into a memorandum of understanding with the Board, by mutual agreement, under which the Board may participate in the supervision, examination, and enforcement of this Act with respect to the State qualified payment stablecoin issuers of such State.`,
          cn: `州支付型稳定币监管机构可经双方同意与委员会签订谅解备忘录，根据该备忘录，委员会可参与对该州州合格支付型稳定币发行人的本法案监督、检查和执法。`
        }
      },
      c: {
        title: { en: "Sharing of Information", cn: "信息共享" },
        content: {
          en: `A State payment stablecoin regulator and the Board shall share information on an ongoing basis with respect to a State qualified payment stablecoin issuer of such State, including a copy of the initial application and any accompanying documents.`,
          cn: `州支付型稳定币监管机构和委员会应就该州的州合格支付型稳定币发行人持续共享信息，包括初始申请副本和任何随附文件。`
        }
      },
      d: {
        title: { en: "Rulemaking", cn: "规则制定" },
        content: {
          en: `A State payment stablecoin regulator may issue orders and rules under section 4 applicable to State qualified payment stablecoin issuers to the same extent as the primary Federal payment stablecoin regulators issue orders and rules under section 4 applicable to permitted payment stablecoin issuers that are not State qualified payment stablecoin issuers.`,
          cn: `州支付型稳定币监管机构可根据第4条发布适用于州合格支付型稳定币发行人的命令和规则，其程度与主要联邦支付型稳定币监管机构根据第4条发布适用于非州合格支付型稳定币发行人的许可的支付型稳定币发行人的命令和规则相同。`
        }
      },
      e: {
        title: { en: "Enforcement Authority in Unusual and Exigent Circumstances", cn: "异常和紧急情况下的执法权" },
        content: {
          en: `(1) Board.—
(A) In general.—Subject to subparagraph (C), under unusual and exigent circumstances that the Board determines to exist, the Board may, after not less than 48 hours' prior written notice to the applicable State payment stablecoin regulator, take an enforcement action against a State qualified payment stablecoin issuer or an institution-affiliated party of such issuer for violations of this Act during such unusual and exigent circumstances.
(B) Rulemaking.—Consistent with section 13, the Board shall issue rules to set forth the unusual and exigent circumstances in which the Board may act under this paragraph.
(C) Limitations.—If, after unusual and exigent circumstances are determined to exist pursuant to subparagraph (A), the Board determines that there is reasonable cause to believe that the continuation by a State qualified payment stablecoin issuer of any activity constitutes a serious risk to the financial safety, soundness, or stability of the State qualified payment stablecoin issuer, the Board may impose such restrictions as the Board determines to be necessary to address such risk during such unusual and exigent circumstances, which may include limitations on redemptions of payment stablecoins, and which shall be issued in the form of a directive, with the effect of a cease and desist order that has become final, to the State qualified payment stablecoin issuer and any of its affiliates, limiting—
    (i) transactions between the State qualified payment stablecoin issuer, a holding company, and the subsidiaries or affiliates of either the State qualified payment stablecoin issuer or the holding company; and
    (ii) any activities of the State qualified payment stablecoin issuer that might create a serious risk that the liabilities of a holding company and the affiliates of the holding company may be imposed on the State qualified payment stablecoin issuer.
(D) Review of directive.—
    (i) Administrative review.—
        (I) In general.—After a directive described in subparagraph (C) is issued, the applicable State qualified payment stablecoin issuer, or any institution-affiliated party of the State qualified payment stablecoin issuer subject to the directive, may object and present to the Board, in writing, the reasons why the directive should be modified or rescinded.
        (II) Automatic lapse of directive.—If, after 10 days after the receipt of a response described in subclause (I), the Board does not affirm, modify, or rescind the directive, the directive shall automatically lapse.
    (ii) Judicial review.—
        (I) In general.—If the Board affirms or modifies a directive pursuant to clause (i), any affected party may immediately thereafter petition the United States district court for the district in which the main office of the affected party is located, or in the United States District Court for the District of Columbia, to stay, modify, terminate, or set aside the directive.
        (II) Relief for extraordinary cause.—Upon a showing of extraordinary cause, an affected party may petition for relief under subclause (I) without first pursuing or exhausting the administrative remedies under clause (i).

(2) Comptroller.—
(A) In general.—Subject to subparagraph (C), under unusual and exigent circumstances determined to exist by the Comptroller, the Comptroller shall, after not less than 48 hours' prior written notice to the applicable State payment stablecoin regulator, take an enforcement action against a State qualified payment stablecoin issuer that is a nonbank entity for violations of this Act.
(B) Rulemaking.—Consistent with section 13, the Comptroller shall issue rules to set forth the unusual and exigent circumstances in which the Comptroller may act under this paragraph.
(C) Limitations.—If, after unusual and exigent circumstances are determined to exist under subparagraph (A), the Comptroller determines that there is reasonable cause to believe that the continuation of any activity by a State qualified payment stablecoin issuer that is a nonbank entity constitutes a serious risk to the financial safety, soundness, or stability of the State qualified payment stablecoin issuer that is a nonbank entity, the Comptroller shall impose such restrictions as the Comptroller determines to be necessary to address such risk during such unusual and exigent circumstances, which may include limitations on redemption of payment stablecoins, and which shall be issued in the form of a directive, with the effect of a cease and desist order that has become final, to the State qualified payment stablecoin issuer that is a nonbank entity and any of its affiliates, limiting—
    (i) transactions between the State qualified payment stablecoin issuer, a holding company, and the subsidiaries or affiliates of either the State qualified payment stablecoin issuer or the holding company; and
    (ii) any activities of the State qualified payment stablecoin issuer that might create a serious risk that the liabilities of a holding company and the affiliates of the holding company may be imposed on the State qualified payment stablecoin issuer.
(D) Review of directive.—
    (i) Administrative review.—
        (I) In general.—After a directive described in subparagraph (C) is issued, the applicable Federal qualified payment stablecoin issuer, or any institution-affiliated party of the Federal qualified payment stablecoin issuer subject to the directive, may object and present to the Comptroller, in writing, the reasons that the directive should be modified or rescinded.
        (II) Automatic lapse of directive.—If, after 10 days after the receipt of a response described in subclause (I), the Comptroller does not affirm, modify, or rescind the directive, the directive shall automatically lapse.
    (ii) Judicial review.—
        (I) In general.—If the Comptroller affirms or modifies a directive pursuant to clause (i), any affected party may immediately thereafter petition the United States district court for the district in which the main office of the affected party is located, or in the United States District Court for the District of Columbia, to stay, modify, terminate, or set aside the directive.
        (II) Relief for extraordinary cause.—Upon a showing of extraordinary cause, an affected party may petition for relief under subclause (I) without first pursuing or exhausting the administrative remedies under clause (i).`,
          cn: `（1）委员会。——
（A）一般规定。——在满足（C）分款规定的前提下，在委员会确定存在的异常和紧急情况下，委员会可在提前不少于48小时书面通知适用的州支付型稳定币监管机构后，对州合格支付型稳定币发行人或该发行人的机构关联方在该异常和紧急情况期间违反本法案的行为采取执法行动。
（B）规则制定。——根据第13条，委员会应发布规则，规定委员会可根据本款采取行动的异常和紧急情况。
（C）限制。——如果在根据（A）分款确定存在异常和紧急情况后，委员会确定有合理理由相信州合格支付型稳定币发行人继续从事任何活动对该州合格支付型稳定币发行人的金融安全、稳健或稳定构成严重风险，委员会可在该异常和紧急情况期间施加委员会认为必要的限制以应对该风险，该限制可包括对支付型稳定币赎回的限制，并应以指令形式发布，具有已生效的停止和终止令的效力，发给该州合格支付型稳定币发行人及其任何关联方，限制——
    （i）州合格支付型稳定币发行人、控股公司以及州合格支付型稳定币发行人或控股公司的子公司或关联方之间的交易；以及
    （ii）州合格支付型稳定币发行人可能造成控股公司及其关联方的负债被施加于州合格支付型稳定币发行人的严重风险的任何活动。
（D）指令审查。——
    （i）行政审查。——
        （I）一般规定。——在发布（C）分款所述指令后，适用的州合格支付型稳定币发行人或受该指令约束的州合格支付型稳定币发行人的任何机构关联方可提出异议并以书面形式向委员会陈述该指令应被修改或撤销的理由。
        （II）指令自动失效。——如果在收到第（I）目所述回复后10天内，委员会未确认、修改或撤销该指令，该指令应自动失效。
    （ii）司法审查。——
        （I）一般规定。——如果委员会根据第(i)目确认或修改指令，任何受影响方可随即向受影响方主要办事处所在地区的美国地区法院或美国哥伦比亚特区地区法院提起诉讼，请求中止、修改、终止或撤销该指令。
        （II）特殊情况下的救济。——在证明存在特殊情况时，受影响方可在未首先寻求或穷尽第(i)目规定的行政救济的情况下根据第（I）目提起救济请求。

（2）货币监理署。——
（A）一般规定。——在满足（C）分款规定的前提下，在货币监理署确定存在的异常和紧急情况下，货币监理署应在提前不少于48小时书面通知适用的州支付型稳定币监管机构后，对属于非银行实体的州合格支付型稳定币发行人违反本法案的行为采取执法行动。
（B）规则制定。——根据第13条，货币监理署应发布规则，规定货币监理署可根据本款采取行动的异常和紧急情况。
（C）限制。——如果在根据（A）分款确定存在异常和紧急情况后，货币监理署确定有合理理由相信属于非银行实体的州合格支付型稳定币发行人继续从事任何活动对该属于非银行实体的州合格支付型稳定币发行人的金融安全、稳健或稳定构成严重风险，货币监理署应在该异常和紧急情况期间施加货币监理署认为必要的限制以应对该风险，该限制可包括对支付型稳定币赎回的限制，并应以指令形式发布，具有已生效的停止和终止令的效力，发给该属于非银行实体的州合格支付型稳定币发行人及其任何关联方，限制——
    （i）州合格支付型稳定币发行人、控股公司以及州合格支付型稳定币发行人或控股公司的子公司或关联方之间的交易；以及
    （ii）州合格支付型稳定币发行人可能造成控股公司及其关联方的负债被施加于州合格支付型稳定币发行人的严重风险的任何活动。
（D）指令审查。——
    （i）行政审查。——
        （I）一般规定。——在发布（C）分款所述指令后，适用的联邦合格支付型稳定币发行人或受该指令约束的联邦合格支付型稳定币发行人的任何机构关联方可提出异议并以书面形式向货币监理署陈述该指令应被修改或撤销的理由。
        （II）指令自动失效。——如果在收到第（I）目所述回复后10天内，货币监理署未确认、修改或撤销该指令，该指令应自动失效。
    （ii）司法审查。——
        （I）一般规定。——如果货币监理署根据第(i)目确认或修改指令，任何受影响方可随即向受影响方主要办事处所在地区的美国地区法院或美国哥伦比亚特区地区法院提起诉讼，请求中止、修改、终止或撤销该指令。
        （II）特殊情况下的救济。——在证明存在特殊情况时，受影响方可在未首先寻求或穷尽第(i)目规定的行政救济的情况下根据第（I）目提起救济请求。`
        }
      },
      f: {
        title: { en: "Effect on State Law", cn: "对州法律的影响" },
        content: {
          en: `(1) Host state law.—Notwithstanding any other provision of law, the laws of a host State, including laws relating to consumer protection, shall only apply to the activities conducted in the host State by an out-of-State State qualified payment stablecoin issuer to the same extent as such laws apply to the activities conducted in the host State by an out-of-State Federal qualified payment stablecoin issuer.

(2) Home state law.—If any host State law is determined not to apply under paragraph (1), the laws of the home State of the State qualified payment stablecoin issuer shall govern the activities of the permitted payment stablecoin issuer conducted in the host State.

(3) Applicability.—
(A) In general.—This subsection shall only apply to an out-of-State State qualified payment stablecoin issuer chartered, licensed, or otherwise authorized to do business by a State that has a certification in place pursuant to section 4(c) of this Act.
(B) Exclusion.—The laws applicable to an out-of-State qualified payment stablecoin issuer under paragraph (1) exclude host State laws governing the chartering, licensure, or other authorization to do business in the host State as a permitted payment stablecoin issuer pursuant to this Act.

(4) Rule of construction.—Except for State laws relating to the chartering, licensure, or other authorization to do business as a permitted payment stablecoin issuer, nothing in this Act shall preempt State consumer protection laws, including common law, and the remedies available thereunder.`,
          cn: `（1）东道州法律。——尽管有任何其他法律规定，东道州的法律，包括与消费者保护相关的法律，仅在与该等法律适用于外州联邦合格支付型稳定币发行人在东道州开展的活动相同的程度上适用于外州州合格支付型稳定币发行人在东道州开展的活动。

（2）母州法律。——如果根据第(1)款确定任何东道州法律不适用，州合格支付型稳定币发行人母州的法律应管辖许可的支付型稳定币发行人在东道州开展的活动。

（3）适用性。——
（A）一般规定。——本款仅适用于经根据本法案第4条(c)款取得认证的州特许、许可或以其他方式授权营业的外州州合格支付型稳定币发行人。
（B）排除。——根据第(1)款适用于外州合格支付型稳定币发行人的法律不包括东道州关于根据本法案在东道州作为许可的支付型稳定币发行人特许、许可或以其他方式授权营业的法律。

（4）解释规则。——除与作为许可的支付型稳定币发行人特许、许可或以其他方式授权营业相关的州法律外，本法案中的任何内容不得优先于州消费者保护法，包括普通法及其项下可获得的救济。`
        }
      }
    }
  },

  section8: {
    number: "8",
    title: {
      en: "ANTI-MONEY LAUNDERING PROTECTIONS",
      cn: "反洗钱保护"
    },
    uscode: "12 USC 5907",
    subsections: {
      a: {
        title: { en: "Payment Stablecoins Issued by a Foreign Payment Stablecoin Issuer", cn: "外国支付型稳定币发行人发行的支付型稳定币" },
        content: {
          en: `(1) In general.—A payment stablecoin that is issued by a foreign payment stablecoin issuer may not be publicly offered, sold, or otherwise made available for trading in the United States by a digital asset service provider unless the foreign payment stablecoin issuer has the technological capability to comply and complies with the terms of any lawful order.

(2) Enforcement.—
(A) Authority.—The Secretary of the Treasury shall have the authority to designate any foreign issuer that publicly offers, sells, or otherwise makes available a payment stablecoin in violation of paragraph (1) as noncompliant.
(B) Designation as noncompliant.—Not later than 30 days after the Department of the Treasury has identified a foreign payment stablecoin issuer of any payment stablecoin trading in the United States that is in violation of paragraph (1), the Secretary of the Treasury, in coordination with relevant Federal agencies, may, pursuant to the authority under subparagraph (A), designate the foreign payment stablecoin issuer as noncompliant and notify the foreign payment stablecoin issuer in writing of the designation.

(3) Appeal.—A determination of noncompliance under this subsection is subject to judicial review in the United States Court of Appeals for the District of Columbia Circuit.`,
          cn: `（1）一般规定。——由外国支付型稳定币发行人发行的支付型稳定币不得由数字资产服务提供商在美国公开发售、销售或以其他方式提供交易，除非该外国支付型稳定币发行人具有遵守任何合法命令条款的技术能力并予以遵守。

（2）执法。——
（A）权力。——财政部长有权将任何违反第(1)款公开发售、销售或以其他方式提供支付型稳定币的外国发行人指定为不合规。
（B）指定为不合规。——在财政部识别出违反第(1)款在美国交易的任何支付型稳定币的外国支付型稳定币发行人后30天内，财政部长可与相关联邦机构协调，根据（A）分款的权力将该外国支付型稳定币发行人指定为不合规，并以书面形式通知该外国支付型稳定币发行人该指定。

（3）上诉。——根据本款作出的不合规认定可在美国哥伦比亚特区巡回上诉法院受到司法审查。`
        }
      },
      b: {
        title: { en: "Publication of Designation; Prohibition on Secondary Trading", cn: "指定的公布；禁止二级交易" },
        content: {
          en: `(1) In general.—If a foreign payment stablecoin issuer does not come into compliance with the lawful order within 30 days from the date of issuance of the written notice described in subsection (a), except as provided in subsection (c), the Secretary of the Treasury shall—
(A) publish the determination of noncompliance in the Federal Register, including a statement on the failure of the foreign payment stablecoin issuer to comply with the lawful order after the written notice; and
(B) issue a notification in the Federal Register prohibiting digital asset service providers from facilitating secondary trading of payment stablecoins issued by the foreign payment stablecoin issuer in the United States.

(2) Effective date of prohibition.—The prohibition on facilitation of secondary trading described in paragraph (1) shall become effective on the date that is 30 days after the date of issue of notification of the prohibition in the Federal Register.

(3) Expiration of prohibition.—
(A) In general.—The prohibition on facilitation of secondary trading described in paragraph (1)(B) shall expire upon the Secretary of the Treasury's determination that the foreign payment stablecoin issuer is no longer noncompliant.
(B) Rulemaking.—Consistent with section 13, the Secretary of the Treasury shall specify the criteria that a noncompliant foreign issuer must meet for the Secretary of the Treasury to determine that the foreign payment stablecoin issuer is no longer noncompliant.
(C) Publication.—Upon a determination under subparagraph (A), the Secretary of the Treasury shall publish the determination in the Federal Register, including a statement detailing how the foreign payment stablecoin issuer has met the criteria described in subparagraph (B).

(4) Civil monetary penalties.—The Secretary of the Treasury may impose a civil monetary penalty as follows:
(A) Digital asset service providers.—Any digital asset service provider that knowingly violates a prohibition under paragraph (1)(B) shall be subject to a civil monetary penalty of not more than $100,000 per violation per day.
(B) Foreign payment stablecoin issuers.—Any foreign payment stablecoin issuer that knowingly continues to publicly offer a payment stablecoin in the United States after publication of the determination of noncompliance under paragraph (1)(A) shall be subject to a civil monetary penalty of not more than $1,000,000 per violation per day, and the Secretary of the Treasury may seek an injunction in a district court of the United States to bar the foreign payment stablecoin issuer from engaging in financial transactions in the United States or with United States persons.
(C) Determination of the number of violations.—For purposes of determining the number of violations for which to impose a penalty under subparagraph (A) or (B), separate acts of noncompliance are a single violation when the acts are the result of a common or substantially overlapping originating cause. Notwithstanding the foregoing, the Secretary of Treasury may determine that multiple acts of noncompliance constitute separate violations if such acts were the result of gross negligence, a reckless disregard for, or a pattern of indifference to, money laundering, financing of terrorism, or sanctions evasion requirements.
(D) Commencement of civil actions.—The Secretary of the Treasury may commence a civil action against a foreign payment stablecoin issuer in a district court of the United States to—
    (i) recover a civil monetary penalty assessed under subparagraph (A) or (B);
    (ii) seek an injunction to bar the foreign payment stablecoin issuer from engaging in financial transactions in the United States or with United States persons; or
    (iii) seek an injunction to stop a digital asset service provider from offering on the platform of the digital asset service provider payment stablecoins issued by the foreign payment stablecoin issuer.`,
          cn: `（1）一般规定。——如果外国支付型稳定币发行人在(a)款所述书面通知发出之日起30天内未遵守合法命令，除(c)款另有规定外，财政部长应——
（A）在《联邦公报》上公布不合规认定，包括关于该外国支付型稳定币发行人在收到书面通知后未能遵守合法命令的声明；并且
（B）在《联邦公报》上发布通知，禁止数字资产服务提供商为该外国支付型稳定币发行人发行的支付型稳定币在美国的二级交易提供便利。

（2）禁令生效日期。——第(1)款所述禁止为二级交易提供便利的禁令应在《联邦公报》发布该禁令通知之日起30天后生效。

（3）禁令到期。——
（A）一般规定。——第(1)款(B)项所述禁止为二级交易提供便利的禁令应在财政部长确定该外国支付型稳定币发行人不再不合规时到期。
（B）规则制定。——根据第13条，财政部长应明确不合规外国发行人必须满足的标准，以使财政部长确定该外国支付型稳定币发行人不再不合规。
（C）公布。——在根据（A）分款作出认定后，财政部长应在《联邦公报》上公布该认定，包括详细说明该外国支付型稳定币发行人如何满足（B）分款所述标准的声明。

（4）民事罚款。——财政部长可施加以下民事罚款：
（A）数字资产服务提供商。——任何明知故犯地违反第(1)款(B)项禁令的数字资产服务提供商应被处以每次违规每天不超过10万美元的民事罚款。
（B）外国支付型稳定币发行人。——任何在第(1)款(A)项公布不合规认定后仍明知故犯地继续在美国公开发售支付型稳定币的外国支付型稳定币发行人应被处以每次违规每天不超过100万美元的民事罚款，且财政部长可向美国地区法院寻求禁令，禁止该外国支付型稳定币发行人在美国或与美国人进行金融交易。
（C）违规次数的确定。——就确定根据（A）或（B）分款施加罚款的违规次数而言，当多项不合规行为是由共同或基本重叠的根源导致时，该等单独的不合规行为构成一次违规。尽管有上述规定，如果该等行为是由于严重疏忽、对反洗钱、恐怖主义融资或制裁规避要求的轻率漠视或漠视模式导致的，财政部长可认定多项不合规行为构成单独违规。
（D）提起民事诉讼。——财政部长可在美国地区法院对外国支付型稳定币发行人提起民事诉讼，以——
    （i）追偿根据（A）或（B）分款评估的民事罚款；
    （ii）寻求禁令，禁止该外国支付型稳定币发行人在美国或与美国人进行金融交易；或
    （iii）寻求禁令，阻止数字资产服务提供商在其平台上提供该外国支付型稳定币发行人发行的支付型稳定币。`
        }
      },
      c: {
        title: { en: "Waiver and Licensing Authority Exemptions", cn: "豁免和许可权例外" },
        content: {
          en: `(1) In general.—The Secretary of the Treasury may offer a waiver, general license, or specific license to any United States person engaging in secondary trading described in subsection (b)(1)(B) on a case-by-case basis if the Secretary determines that—
(A) prohibiting secondary trading would adversely affect the financial system of the United States; or
(B) the foreign payment stablecoin issuer is taking tangible steps to remedy the failure to comply with the lawful order that resulted in the noncompliance determination under subsection (a).

(2) National security waiver.—The Secretary of the Treasury, in consultation with the Director of National Intelligence and the Secretary of State, may waive the application of the secondary trading restrictions under subsection (b)(1)(B) if the Secretary of the Treasury determines that the waiver is in the national security interest of the United States.

(3) Waiver for intelligence and law enforcement activities.—The head of a department or agency may waive the application of this section with respect to—
(A) activities subject to the reporting requirements under title V of the National Security Act of 1947 (50 U.S.C. 3091 et seq.), or any authorized intelligence activities of the United States; or
(B) activities necessary to carry out or assist law enforcement activity of the United States.

(4) Report required.—Not later than 7 days after issuing a waiver or a license under paragraph (1), (2), or (3), the Secretary of the Treasury shall submit to the chairs and ranking members of the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives, a report, which may include a classified annex, if applicable, including the text of the waiver or license, as well as the facts and circumstances justifying the waiver determination, and provide a briefing on the report.`,
          cn: `（1）一般规定。——财政部长可逐案向参与(b)款第(1)项(B)目所述二级交易的任何美国人提供豁免、一般许可或特定许可，如果财政部长确定——
（A）禁止二级交易将对美国金融系统产生不利影响；或
（B）外国支付型稳定币发行人正在采取切实措施补救导致根据(a)款作出不合规认定的未能遵守合法命令的问题。

（2）国家安全豁免。——财政部长在与国家情报总监和国务卿协商后，如果财政部长确定该豁免符合美国国家安全利益，可豁免(b)款第(1)项(B)目规定的二级交易限制的适用。

（3）情报和执法活动豁免。——部门或机构负责人可就以下活动豁免本条的适用——
（A）受《1947年国家安全法》第五篇（《美国法典》第50编第3091条及以下）报告要求约束的活动，或美国任何授权的情报活动；或
（B）执行或协助美国执法活动所必需的活动。

（4）报告要求。——在根据第(1)、(2)或(3)款发布豁免或许可后7天内，财政部长应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会的主席和资深成员提交一份报告（如适用，可包含机密附件），包括豁免或许可的文本以及证明豁免决定合理的事实和情况，并就该报告进行简报。`
        }
      },
      d: {
        title: { en: "Rule of Construction", cn: "解释规则" },
        content: {
          en: `Nothing in this Act shall be construed as altering the existing authority of the Secretary of the Treasury to block, restrict, or limit transactions involving payment stablecoins that reference or are denominated in United States dollars that are subject to the jurisdiction of the United States.`,
          cn: `本法案中的任何内容不得被解释为改变财政部长现有的阻止、限制或限定涉及以美元为参考或以美元计价且受美国管辖的支付型稳定币交易的权力。`
        }
      }
    }
  },

  section9: {
    number: "9",
    title: {
      en: "ANTI-MONEY LAUNDERING INNOVATION",
      cn: "反洗钱创新"
    },
    uscode: "12 USC 5908",
    subsections: {
      a: {
        title: { en: "Public Comment", cn: "公众意见征询" },
        content: {
          en: `Beginning on the date that is 30 days after the date of enactment of this Act, and for a period of 60 days thereafter, the Secretary of the Treasury shall seek public comment to identify innovative or novel methods, techniques, or strategies that regulated financial institutions use, or have the potential to use, to detect illicit activity, such as money laundering, involving digital assets, including comments with respect to—
(1) application program interfaces;
(2) artificial intelligence;
(3) digital identity verification; and
(4) use of blockchain technology and monitoring.`,
          cn: `自本法案颁布之日起30天后开始，并在此后60天内，财政部长应征求公众意见，以识别受监管金融机构使用或有潜力使用的创新或新颖方法、技术或策略，以检测涉及数字资产的非法活动（如洗钱），包括就以下方面的意见——
（1）应用程序接口；
（2）人工智能；
（3）数字身份验证；以及
（4）区块链技术的使用和监控。`
        }
      },
      b: {
        title: { en: "Treasury Research", cn: "财政部研究" },
        content: {
          en: `(1) In general.—Upon completion of the public comment period described in subsection (a), the Secretary of the Treasury shall conduct research on the innovative or novel methods, techniques, or strategies that regulated financial institutions use, or have the potential to use, to detect illicit activity, such as money laundering, involving digital assets that were identified in such public comment period.

(2) Research factors.—With respect to each innovative or novel method, technique, or strategy described in paragraph (1), the Financial Crimes Enforcement Network shall evaluate and consider the following factors against existing methods, techniques, or strategies:
(A) Improvements in the ability of financial institutions to detect illicit activity involving digital assets.
(B) Costs to regulated financial institutions.
(C) The amount and sensitivity of information that is collected or reviewed.
(D) Privacy risks associated with the information that is collected or reviewed.
(E) Operational challenges and efficiency considerations.
(F) Cybersecurity risks.
(G) Effectiveness of methods, techniques, or strategies at mitigating illicit finance.`,
          cn: `（1）一般规定。——在(a)款所述公众意见征询期结束后，财政部长应对在该公众意见征询期内识别出的受监管金融机构使用或有潜力使用的创新或新颖方法、技术或策略进行研究，以检测涉及数字资产的非法活动（如洗钱）。

（2）研究因素。——就第(1)款所述的每种创新或新颖方法、技术或策略，金融犯罪执法网络应对照现有方法、技术或策略评估和考虑以下因素：
（A）金融机构检测涉及数字资产非法活动能力的改进。
（B）受监管金融机构的成本。
（C）收集或审查的信息数量和敏感性。
（D）与收集或审查的信息相关的隐私风险。
（E）运营挑战和效率考量。
（F）网络安全风险。
（G）方法、技术或策略在减轻非法金融方面的有效性。`
        }
      },
      c: {
        title: { en: "Treasury Risk Assessment", cn: "财政部风险评估" },
        content: {
          en: `As part of the national strategy for combating terrorist and other illicit financing required under sections 261 and 262 of the Countering America's Adversaries Through Sanctions Act (Public Law 115-44; 131 Stat. 934), the Secretary of the Treasury shall consider—
(1) the source of illicit activity, such as money laundering and sanctions evasion involving digital assets;
(2) the effectiveness of and gaps in existing methods, techniques, and strategies used by regulated financial institutions in detecting illicit activity, such as money laundering, involving digital assets;
(3) the impact of existing regulatory frameworks on the use and development of innovative methods, techniques, or strategies by regulated financial institutions; and
(4) any foreign jurisdictions that pose a high risk of facilitating illicit activity through the use of digital assets to obtain fiat currency.`,
          cn: `作为《通过制裁反击美国敌人法》第261条和第262条（公法第115-44号；131 Stat. 934）要求的打击恐怖主义和其他非法融资国家战略的一部分，财政部长应考虑——
（1）涉及数字资产的非法活动（如洗钱和制裁规避）的来源；
（2）受监管金融机构在检测涉及数字资产的非法活动（如洗钱）方面使用的现有方法、技术和策略的有效性及差距；
（3）现有监管框架对受监管金融机构使用和开发创新方法、技术或策略的影响；以及
（4）任何通过使用数字资产获取法定货币来为非法活动提供便利的高风险外国司法管辖区。`
        }
      },
      d: {
        title: { en: "FinCEN Guidance or Rulemaking", cn: "金融犯罪执法网络指导或规则制定" },
        content: {
          en: `Not later than 3 years after the date of enactment of this Act, the Financial Crimes Enforcement Network shall issue public guidance and notice and comment rulemaking, based on the results of the research and risk assessments required under this section, relating to the following:
(1) The implementation of innovative or novel methods, techniques, or strategies by regulated financial institutions to detect illicit activity involving digital assets.
(2) Standards for payment stablecoin issuers to identify and report illicit activity involving the payment stablecoin of a permitted payment stablecoin issuer, including, fraud, cybercrime, money laundering, financing of terrorism, sanctions evasion, or insider trading.
(3) Standards for payment stablecoin issuers' systems and practices to monitor transactions on blockchains, digital asset mixing services, tumblers, or other similar services that mix payment stablecoins in such a way as to make such transaction or the identity of the transaction parties less identifiable.
(4) Tailored risk management standards for financial institutions interacting with decentralized finance protocols.`,
          cn: `在本法案颁布之日起3年内，金融犯罪执法网络应根据本条要求的研究和风险评估结果，就以下事项发布公开指导以及通知和评论规则制定：
（1）受监管金融机构实施创新或新颖方法、技术或策略以检测涉及数字资产的非法活动。
（2）支付型稳定币发行人识别和报告涉及许可的支付型稳定币发行人的支付型稳定币的非法活动的标准，包括欺诈、网络犯罪、洗钱、恐怖主义融资、制裁规避或内幕交易。
（3）支付型稳定币发行人监控区块链上交易、数字资产混币服务、混币器或以使该交易或交易方身份更难识别的方式混合支付型稳定币的其他类似服务的系统和做法标准。
（4）为与去中心化金融协议交互的金融机构量身定制的风险管理标准。`
        }
      },
      e: {
        title: { en: "Recommendations and Report to Congress", cn: "向国会提交的建议和报告" },
        content: {
          en: `(1) In general.—Not later than 180 days after the date of enactment of this Act, the Secretary of the Treasury shall submit to the chairs and ranking members of the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a report on—
(A) legislative and regulatory proposals to allow regulated financial institutions to develop and implement novel and innovative methods, techniques, or strategies to detect illicit activity, such as money laundering and sanctions evasion, involving digital assets;
(B) the results of the research and risk assessments conducted pursuant to this section;
(C) efforts to support the ability of financial institutions to implement novel and innovative methods, techniques, or strategies to detect illicit activity, such as money laundering and sanctions evasion, involving digital assets;
(D) the extent to which transactions on distributed ledgers, digital asset mixing services, tumblers, or other similar services that mix payment stablecoins in such a way as to make such transaction or the identity of the transaction parties less identifiable may facilitate illicit activity; and
(E) legislative recommendations relating to the scope of the term "digital asset service provider" and the application of that term to decentralized finance.

(2) Classified annex.—A report under this section may include a classified annex, if applicable.`,
          cn: `（1）一般规定。——在本法案颁布之日起180天内，财政部长应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会的主席和资深成员提交以下报告——
（A）允许受监管金融机构开发和实施新颖和创新方法、技术或策略以检测涉及数字资产的非法活动（如洗钱和制裁规避）的立法和监管提案；
（B）根据本条进行的研究和风险评估的结果；
（C）支持金融机构实施新颖和创新方法、技术或策略以检测涉及数字资产的非法活动（如洗钱和制裁规避）的能力的努力；
（D）分布式账本上的交易、数字资产混币服务、混币器或以使该交易或交易方身份更难识别的方式混合支付型稳定币的其他类似服务可能为非法活动提供便利的程度；以及
（E）关于「数字资产服务提供商」一词范围及该术语对去中心化金融适用的立法建议。

（2）机密附件。——根据本条提交的报告可包含机密附件（如适用）。`
        }
      },
      f: {
        title: { en: "Rule of Construction", cn: "解释规则" },
        content: {
          en: `Nothing in this section shall be construed to limit the existing authority of the Secretary of the Treasury or the primary Federal payment stablecoin regulators to, prior to the submission of a report required under this section, use existing exemptive authorities, the no-action letter process, or rulemaking authorities in a manner that encourages regulated financial institutions to adopt novel or innovative methods, techniques, or strategies to detect illicit activity, such as money laundering, involving digital assets.`,
          cn: `本条中的任何内容不得被解释为限制财政部长或主要联邦支付型稳定币监管机构在提交本条要求的报告之前，以鼓励受监管金融机构采用新颖或创新方法、技术或策略来检测涉及数字资产的非法活动（如洗钱）的方式使用现有豁免权、无异议函程序或规则制定权的现有权力。`
        }
      }
    }
  },

  section10: {
    number: "10",
    title: {
      en: "CUSTODY OF PAYMENT STABLECOIN RESERVE AND COLLATERAL",
      cn: "支付型稳定币储备金和抵押品的托管"
    },
    uscode: "12 USC 5909",
    subsections: {
      a: {
        title: { en: "In General", cn: "一般规定" },
        content: {
          en: `A person may only engage in the business of providing custodial or safekeeping services for the payment stablecoin reserve, the payment stablecoins used as collateral, or the private keys used to issue permitted payment stablecoins if the person—
(1) is subject to—
(A) supervision or regulation by a primary Federal payment stablecoin regulator or a primary financial regulatory agency described under subparagraph (B) or (C) of section 2(12) of the Dodd-Frank Wall Street Reform and Consumer Protection Act (12 U.S.C. 5301(12)); or
(B) supervision by a State bank supervisor, as defined under section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813), or a State credit union supervisor, as defined under section 6003 of the Anti-Money Laundering Act of 2020 (31 U.S.C. 5311 note), and such State bank supervisor or State credit union supervisor makes available to the Board such information as the Board determines necessary and relevant to the categories of information under subsection (d); and
(2) complies with the requirements under subsection (b), unless such person holds such property in accordance with similar requirements as required by a primary Federal payment stablecoin regulator, the Securities and Exchange Commission, or the Commodity Futures Trading Commission.`,
          cn: `一人仅可在满足以下条件时从事为支付型稳定币储备金、用作抵押品的支付型稳定币或用于发行许可的支付型稳定币的私钥提供托管或保管服务的业务——
（1）受以下机构的监督或监管——
（A）主要联邦支付型稳定币监管机构或《多德-弗兰克华尔街改革和消费者保护法》第2条第(12)款(B)或(C)分款（《美国法典》第12编第5301条第(12)款）所述的主要金融监管机构；或
（B）《联邦存款保险法》第3条（《美国法典》第12编第1813条）定义的州银行监督官或《2020年反洗钱法》第6003条（《美国法典》第31编第5311条注释）定义的州信用合作社监督官的监督，且该州银行监督官或州信用合作社监督官向委员会提供委员会认为与(d)款下信息类别必要且相关的信息；并且
（2）遵守(b)款规定的要求，除非该人按照主要联邦支付型稳定币监管机构、证券交易委员会或商品期货交易委员会要求的类似要求持有该等财产。`
        }
      },
      b: {
        title: { en: "Customer Property Requirement", cn: "客户财产要求" },
        content: {
          en: `A person described in subsection (a) shall, with respect to other property described in that subsection—
(1) treat and deal with the payment stablecoins, private keys, cash, and other property of a person for whom or on whose behalf the person described in that subsection receives, acquires, or holds payment stablecoins, private keys, cash, and other property (hereinafter referred to in this section as the "customer") as belonging to such customer and not as the property of such person; and
(2) take such steps as are appropriate to protect the payment stablecoins, private keys, cash, and other property of a customer from the claims of creditors of the person.`,
          cn: `(a)款所述人员就该款所述的其他财产应——
（1）将(a)款所述人员为之或代为接收、取得或持有支付型稳定币、私钥、现金和其他财产的人（以下在本条中称为「客户」）的支付型稳定币、私钥、现金和其他财产视为并作为属于该客户的财产而非该人员的财产处理；并且
（2）采取适当措施保护客户的支付型稳定币、私钥、现金和其他财产免受该人员债权人的追索。`
        }
      },
      c: {
        title: { en: "Commingling Prohibited", cn: "禁止混同" },
        content: {
          en: `(1) In general.—Payment stablecoin reserves, payment stablecoins, cash, and other property of a permitted payment stablecoin issuer or customer shall be separately accounted for by a person described in subsection (a) and shall be segregated from and not be commingled with the assets of the person.

(2) Exceptions.—Notwithstanding paragraph (1) or subsection (b)—
(A) the payment stablecoin reserves, payment stablecoins, cash, and other property of a permitted payment stablecoin issuer or customer may, for convenience, be commingled and deposited in an omnibus account holding the payment stablecoin reserves, payment stablecoins, cash, and other property of more than 1 permitted payment stablecoin issuer or customer at a State chartered depository institution, an insured depository institution, national bank, or trust company, and any payment stablecoin reserves in the form of cash held in the form of a deposit liability at a depository institution shall not be subject to any requirement relating to the separation of such cash from the property of the applicable depository institution;
(B) such share of the payment stablecoin reserves, payment stablecoins, cash, and other property of the permitted payment stablecoin issuer or customer that shall be necessary to transfer, adjust, or settle a transaction or transfer of assets may be withdrawn and applied to such purposes, including the payment of commissions, taxes, storage, and other charges lawfully accruing in connection with the provision of services by a person described in subsection (a);
(C) in accordance with such terms and conditions as a primary Federal payment stablecoin regulator may prescribe by rule, regulation, or order, any payment stablecoin reserves, payment stablecoins, cash, and other property described in this subsection may be commingled and deposited in permitted payment stablecoin issuer or customer accounts with payment stablecoin reserves, payment stablecoins, cash, and other property received by the person and required by the primary Federal payment stablecoin regulator to be separately accounted for, treated as, and dealt with as belonging to such permitted payment stablecoin issuers or customers; or
(D) an insured depository institution that provides custodial or safekeeping services for payment stablecoin reserves shall be permitted to hold payment stablecoin reserves in the form of cash on deposit provided such treatment is consistent with Federal law.

(3) Customer priority.—With respect to payment stablecoins held by a person described in subsection (a) for a customer, with or without the segregation required under paragraph (1), the claims of the customer against such person with respect to such payment stablecoins shall have priority over the claims of any person other than the claims of another customer with respect to payment stablecoins held by such person described in subsection (a), unless the customer expressly consents to the priority of such other claim.`,
          cn: `（1）一般规定。——许可的支付型稳定币发行人或客户的支付型稳定币储备金、支付型稳定币、现金和其他财产应由(a)款所述人员单独核算，并应与该人员的资产分离且不得混同。

（2）例外。——尽管有第(1)款或(b)款的规定——
（A）为方便起见，许可的支付型稳定币发行人或客户的支付型稳定币储备金、支付型稳定币、现金和其他财产可混同并存入州特许存款机构、受保存款机构、国民银行或信托公司持有多个许可的支付型稳定币发行人或客户的支付型稳定币储备金、支付型稳定币、现金和其他财产的综合账户，且以存款负债形式在存款机构以现金形式持有的任何支付型稳定币储备金不受任何关于将该现金与适用存款机构财产分离的要求的约束；
（B）许可的支付型稳定币发行人或客户的支付型稳定币储备金、支付型稳定币、现金和其他财产中为转让、调整或结算交易或资产转移所必需的份额可被提取并用于该等目的，包括支付与(a)款所述人员提供服务相关而依法产生的佣金、税款、存储费和其他费用；
（C）根据主要联邦支付型稳定币监管机构通过规则、法规或命令规定的条款和条件，本款所述的任何支付型稳定币储备金、支付型稳定币、现金和其他财产可与该人员收到的且主要联邦支付型稳定币监管机构要求单独核算、视为并作为属于该等许可的支付型稳定币发行人或客户的财产处理的支付型稳定币储备金、支付型稳定币、现金和其他财产混同并存入许可的支付型稳定币发行人或客户账户；或
（D）为支付型稳定币储备金提供托管或保管服务的受保存款机构应被允许以存款现金形式持有支付型稳定币储备金，但该处理方式须与联邦法律一致。

（3）客户优先权。——就(a)款所述人员为客户持有的支付型稳定币而言，无论是否按照第(1)款要求进行分离，客户对该人员就该等支付型稳定币的债权应优先于任何其他人的债权，但另一客户就(a)款所述人员持有的支付型稳定币的债权除外，除非客户明确同意该等其他债权的优先地位。`
        }
      },
      d: {
        title: { en: "Regulatory Information", cn: "监管信息" },
        content: {
          en: `A person described under subsection (a) shall submit to the applicable primary Federal payment stablecoin regulator information concerning the person's business operations and processes to protect customer assets, in such form and manner as the primary regulator shall determine.`,
          cn: `(a)款所述人员应按照主要监管机构确定的形式和方式，向适用的主要联邦支付型稳定币监管机构提交有关该人员保护客户资产的业务运营和流程的信息。`
        }
      },
      e: {
        title: { en: "Exclusion", cn: "排除" },
        content: {
          en: `The requirements of this section shall not apply to any person solely on the basis that such person engages in the business of providing hardware or software to facilitate a customer's own custody or safekeeping of the customer's payment stablecoins or private keys.`,
          cn: `本条的要求不得仅因某人从事提供硬件或软件以便利客户自行托管或保管其支付型稳定币或私钥的业务而适用于该人。`
        }
      }
    }
  },

  section11: {
    number: "11",
    title: {
      en: "TREATMENT OF PAYMENT STABLECOIN ISSUERS IN INSOLVENCY PROCEEDINGS",
      cn: "破产程序中支付型稳定币发行人的处理"
    },
    uscode: "12 USC 5910",
    subsections: {
      a: {
        title: { en: "In General", cn: "一般规定" },
        content: {
          en: `Subject to section 507(e) of title 11, United States Code, as added by subsection (d), in any insolvency proceeding of a permitted payment stablecoin issuer under Federal or State law, including any proceeding under that title and any insolvency proceeding administered by a State payment stablecoin regulator with respect to a permitted payment stablecoin issuer—
(1) the claim of a person holding payment stablecoins issued by the permitted payment stablecoin issuer shall have priority, on a ratable basis with the claims of other persons holding such payment stablecoins, over the claims of the permitted payment stablecoin issuer and any other holder of claims against the permitted payment stablecoin issuer, with respect to required payment stablecoin reserves;
(2) notwithstanding any other provision of law, including the definition of "claim" under section 101(5) of title 11, United States Code, any person holding a payment stablecoin issued by the permitted payment stablecoin issuer shall be deemed to hold a claim; and
(3) the priority under paragraph (1) shall not apply to claims other than those arising directly from the holding of payment stablecoins.`,
          cn: `在满足依据(d)款增补的《美国法典》第11编第507条(e)款规定的前提下，在许可的支付型稳定币发行人根据联邦或州法律进行的任何破产程序中，包括根据该编进行的任何程序以及州支付型稳定币监管机构就许可的支付型稳定币发行人管理的任何破产程序——
（1）持有许可的支付型稳定币发行人发行的支付型稳定币的人的债权，就必要支付型稳定币储备金而言，应与持有该等支付型稳定币的其他人的债权按比例优先于许可的支付型稳定币发行人的债权以及对许可的支付型稳定币发行人持有债权的任何其他人的债权；
（2）尽管有任何其他法律规定，包括《美国法典》第11编第101条第(5)款对「债权」的定义，任何持有许可的支付型稳定币发行人发行的支付型稳定币的人应被视为持有债权；并且
（3）第(1)款规定的优先权不适用于直接因持有支付型稳定币而产生的债权以外的债权。`
        }
      },
      b: {
        title: { en: "Definitions (Amendment to Title 11)", cn: "定义（对第11编的修订）" },
        content: {
          en: `Section 101 of title 11, United States Code, is amended by adding after paragraph (40B) the following:
"(40C) The terms 'payment stablecoin' and 'permitted payment stablecoin issuer' have the meanings given those terms in section 2 of the GENIUS Act.".`,
          cn: `《美国法典》第11编第101条修订如下，在第(40B)款后增加：
「(40C)『支付型稳定币』和『许可的支付型稳定币发行人』两词的含义与《GENIUS法案》第2条中赋予该等术语的含义相同。」`
        }
      },
      c: {
        title: { en: "Automatic Stay (Amendment to Section 362)", cn: "自动中止（对第362条的修订）" },
        content: {
          en: `Section 362 of title 11, United States Code, is amended—
(1) on subsection (a)—
(A) on paragraph (7), by striking "and";
(B) on paragraph (8), by striking the period and inserting "; and"; and
(C) by adding at the end the following:
"(9) the redemption of payment stablecoins issued by the permitted payment stablecoin issuer, from payment stablecoin reserves required to be maintained under section 4 of the GENIUS Act."; and
(2) on subsection (d)—
(A) on paragraph (3)(B)(ii), by striking "or" at the end;
(B) on paragraph (4)(B), by striking the period at the end and inserting "; or"; and
(C) by inserting after paragraph (4) the following:
"(5) with respect to the redemption of payment stablecoins held by a person, if the court finds, subject to the motion and attestation of the permitted payment stablecoin issuer, which shall be filed on the petition date or as soon as practicable thereafter, there are payment stablecoin reserves available for distribution on a ratable basis to similarly situated payment stablecoin holders, provided that the court shall use best efforts to enter a final order to begin distributions under this paragraph not later than 14 days after the date of the required hearing.".`,
          cn: `《美国法典》第11编第362条修订如下——
（1）关于(a)款——
（A）关于第(7)款，删除「和」；
（B）关于第(8)款，删除句号并插入「；和」；以及
（C）在末尾增加：
「(9) 从根据《GENIUS法案》第4条要求维持的支付型稳定币储备金中赎回许可的支付型稳定币发行人发行的支付型稳定币。」；以及
（2）关于(d)款——
（A）关于第(3)款(B)项第(ii)目，删除末尾的「或」；
（B）关于第(4)款(B)项，删除末尾的句号并插入「；或」；以及
（C）在第(4)款后插入：
「(5) 就某人持有的支付型稳定币的赎回而言，如果法院认定，在满足许可的支付型稳定币发行人应于申请日或此后尽快提交的动议和证明的前提下，存在可按比例分配给类似情况支付型稳定币持有人的支付型稳定币储备金，但法院应尽最大努力在必要听证日期后14天内发布最终命令以开始根据本款进行分配。」`
        }
      },
      d: {
        title: { en: "Priority in Bankruptcy Proceedings (Amendment to Section 507)", cn: "破产程序中的优先权（对第507条的修订）" },
        content: {
          en: `Section 507 of title 11, United States Code, is amended—
(1) on subsection (a), the matter preceding paragraph (1), by striking "The following" and inserting "Subject to subsection (e), the following"; and
(2) by adding at the end the following:

"(e) Notwithstanding subsection (a), if a payment stablecoin holder is not able to redeem all outstanding payment stablecoin claims from required payment stablecoin reserves maintained by the permitted payment stablecoin issuer, any such remaining claim arising from a person's holding of a payment stablecoin issued by the permitted payment stablecoin issuer shall be a claim against the estate and shall have first priority over any other claim, including over any expenses and claims that have priority under that subsection, to the extent compliance with section 4 of the GENIUS Act would have required additional reserves to be maintained by the permitted payment stablecoin issuer for payment stablecoin holders.".`,
          cn: `《美国法典》第11编第507条修订如下——
（1）关于(a)款，第(1)款之前的引言部分，删除「以下」并插入「在满足(e)款规定的前提下，以下」；以及
（2）在末尾增加：

「(e) 尽管有(a)款的规定，如果支付型稳定币持有人无法从许可的支付型稳定币发行人维持的必要支付型稳定币储备金中赎回所有未偿付的支付型稳定币债权，任何该等因某人持有许可的支付型稳定币发行人发行的支付型稳定币而产生的剩余债权应为对财产的债权，并应优先于任何其他债权，包括优先于根据该款享有优先权的任何费用和债权，其范围为遵守《GENIUS法案》第4条本应要求许可的支付型稳定币发行人为支付型稳定币持有人维持的额外储备金的程度。」`
        }
      },
      e: {
        title: { en: "Payment Stablecoin Reserves (Amendment to Section 541)", cn: "支付型稳定币储备金（对第541条的修订）" },
        content: {
          en: `Section 541(b) of title 11, United States Code, is amended—
(1) on paragraph (9), the matter following subparagraph (B), by striking "or" at the end;
(2) on paragraph (10)(C), by striking the period and inserting "; or"; and
(3) by inserting after paragraph (10) the following:
"(11) required payment stablecoin reserves under section 4 of the GENIUS Act, provided that notwithstanding the exclusion of such reserves from the property of the estate, section 362 of this title shall apply to such reserves.".`,
          cn: `《美国法典》第11编第541条(b)款修订如下——
（1）关于第(9)款，(B)分款之后的部分，删除末尾的「或」；
（2）关于第(10)款(C)项，删除句号并插入「；或」；以及
（3）在第(10)款后插入：
「(11) 根据《GENIUS法案》第4条要求的支付型稳定币储备金，但尽管该等储备金从财产中排除，本编第362条应适用于该等储备金。」`
        }
      },
      f: {
        title: { en: "Intervention (Amendment to Section 1109)", cn: "介入（对第1109条的修订）" },
        content: {
          en: `Section 1109 of title 11, United States Code, is amended by adding at the end the following:
"(c) The Comptroller of the Currency or State payment stablecoin regulator (as defined in section 2 of the GENIUS Act) shall raise, and shall appear and be heard on, any issue, including the protection of customers, in a case under this chapter in which the debtor is a permitted payment stablecoin issuer.".`,
          cn: `《美国法典》第11编第1109条修订如下，在末尾增加：
「(c) 货币监理署署长或州支付型稳定币监管机构（如《GENIUS法案》第2条所定义）应在债务人为许可的支付型稳定币发行人的本章案件中提出任何问题（包括客户保护问题），并应出庭并就该等问题陈述意见。」`
        }
      },
      g: {
        title: { en: "Application of Existing Insolvency Law", cn: "现有破产法的适用" },
        content: {
          en: `In accordance with otherwise applicable law, an insolvency proceeding with respect to a permitted payment stablecoin issuer shall occur as follows:
(1) A depository institution (as defined in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813)) shall be resolved by the Federal Deposit Insurance Corporation, National Credit Union Administration, or State payment stablecoin regulator, as applicable.
(2) A subsidiary of a depository institution (as defined in section 3 of the Federal Deposit Insurance Act (12 U.S.C. 1813)) or a nonbank entity may be considered a debtor under title 11, United States Code.`,
          cn: `根据其他适用法律，许可的支付型稳定币发行人的破产程序应按以下方式进行：
（1）存款机构（如《联邦存款保险法》第3条（《美国法典》第12编第1813条）所定义）应由联邦存款保险公司、国家信用合作社管理局或州支付型稳定币监管机构（如适用）处置。
（2）存款机构（如《联邦存款保险法》第3条（《美国法典》第12编第1813条）所定义）的子公司或非银行实体可被视为《美国法典》第11编下的债务人。`
        }
      },
      h: {
        title: { en: "Study by Primary Federal Payment Stablecoin Regulators", cn: "主要联邦支付型稳定币监管机构的研究" },
        content: {
          en: `(1) Study required.—The primary Federal payment stablecoin regulators shall perform a study of the potential insolvency proceedings of permitted payment stablecoin issuers, including an examination of—
(A) existing gaps in the bankruptcy laws and rules for permitted payment stablecoin issuers;
(B) the ability of payment stablecoin holders to be paid out in full in the event a permitted payment stablecoin issuer is insolvent; and
(C) the utility of orderly insolvency administration regimes and whether any additional authorities are needed to implement such regimes.

(2) Report.—Not later than 3 years after the date of enactment of this Act, the primary Federal payment stablecoin regulators shall submit to the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a report that contains all findings of the study under paragraph (1), including any legislative recommendations.`,
          cn: `（1）研究要求。——主要联邦支付型稳定币监管机构应对许可的支付型稳定币发行人的潜在破产程序进行研究，包括审查——
（A）现有针对许可的支付型稳定币发行人的破产法律和规则中的空白；
（B）在许可的支付型稳定币发行人资不抵债时支付型稳定币持有人获得全额赔付的能力；以及
（C）有序破产管理制度的效用以及是否需要任何额外授权来实施该等制度。

（2）报告。——在本法案颁布之日起3年内，主要联邦支付型稳定币监管机构应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会提交一份报告，其中包含根据第(1)款进行的研究的所有发现，包括任何立法建议。`
        }
      }
    }
  },

  section12: {
    number: "12",
    title: {
      en: "INTEROPERABILITY STANDARDS",
      cn: "互操作性标准"
    },
    uscode: "12 USC 5912",
    subsections: {
      main: {
        title: { en: "Interoperability Standards", cn: "互操作性标准" },
        content: {
          en: `The primary Federal payment stablecoin regulators, in consultation with the National Institute of Standards and Technology, other relevant standard-setting organizations, and State bank and credit union regulators, shall assess and, if necessary, may, pursuant to section 553 of title 5, United States Code, and in a manner consistent with the National Technology Transfer and Advancement Act of 1995 (Public Law 104-113), prescribe standards for permitted payment stablecoin issuers to promote compatibility and interoperability with—
(1) other permitted payment stablecoin issuers; and
(2) the broader digital finance ecosystem, including accepted communications protocols and blockchains, permissioned or public.`,
          cn: `主要联邦支付型稳定币监管机构在与国家标准与技术研究院、其他相关标准制定组织以及州银行和信用合作社监管机构协商后，应进行评估，并在必要时，可根据《美国法典》第5编第553条，并以符合《1995年国家技术转让和促进法》（公法第104-113号）的方式，为许可的支付型稳定币发行人制定标准，以促进与以下方面的兼容性和互操作性——
（1）其他许可的支付型稳定币发行人；以及
（2）更广泛的数字金融生态系统，包括公认的通信协议和区块链（许可链或公链）。`
        }
      }
    }
  },

  section13: {
    number: "13",
    title: {
      en: "RULEMAKING",
      cn: "规则制定"
    },
    uscode: "12 USC 5913",
    subsections: {
      a: {
        title: { en: "In General", cn: "一般规定" },
        content: {
          en: `Not later than 1 year after the date of enactment of this Act, each primary Federal payment stablecoin regulator, the Secretary of the Treasury, and each State payment stablecoin regulator shall promulgate regulations to carry out this Act through appropriate notice and comment rulemaking.`,
          cn: `在本法案颁布之日起1年内，各主要联邦支付型稳定币监管机构、财政部长和各州支付型稳定币监管机构应通过适当的通知和评论规则制定程序颁布实施本法案的规章。`
        }
      },
      b: {
        title: { en: "Coordination", cn: "协调" },
        content: {
          en: `Federal payment stablecoin regulators, the Secretary of the Treasury, and State payment stablecoin regulators should coordinate, as appropriate, on the issuance of any regulations to implement this Act.`,
          cn: `联邦支付型稳定币监管机构、财政部长和州支付型稳定币监管机构应酌情就发布实施本法案的任何规章进行协调。`
        }
      },
      c: {
        title: { en: "Report Required", cn: "报告要求" },
        content: {
          en: `Not later than 180 days after the effective date of this Act, each Federal banking agency shall submit to the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a report that confirms and describes the regulations promulgated to carry out this Act.`,
          cn: `在本法案生效之日起180天内，各联邦银行机构应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会提交一份报告，确认并描述为实施本法案而颁布的规章。`
        }
      }
    }
  },

  section14: {
    number: "14",
    title: {
      en: "STUDY ON NON-PAYMENT STABLECOINS",
      cn: "非支付型稳定币研究"
    },
    subsections: {
      a: {
        title: { en: "Study by Treasury", cn: "财政部研究" },
        content: {
          en: `(1) Study.—The Secretary of the Treasury, in consultation with the Board, the Comptroller, the Corporation, the Securities and Exchange Commission, and the Commodity Futures Trading Commission shall carry out a study of non-payment stablecoins, including endogenously collateralized payment stablecoins.

(2) Report.—Not later than 365 days after the date of the enactment of this Act, the Secretary of the Treasury shall provide to the Committee on Banking, Housing, and Urban Affairs of the Senate and the Committee on Financial Services of the House of Representatives a report that contains all findings made in carrying out the study under paragraph (1), including an analysis of—
(A) the categories of non-payment stablecoins, including the benefits and risks of technological design features;
(B) the participants in non-payment stablecoin arrangements;
(C) utilization and potential utilization of non-payment stablecoins;
(D) the nature of reserve compositions;
(E) types of algorithms being employed;
(F) governance structure, including aspects of decentralization;
(G) the nature of public promotion and advertising; and
(H) the clarity and availability of consumer notices disclosures.

(3) Classified annex.—A report under this section may include a classified annex, if applicable.`,
          cn: `（1）研究。——财政部长应与委员会、货币监理署、公司、证券交易委员会和商品期货交易委员会协商，对非支付型稳定币进行研究，包括内生抵押支付型稳定币。

（2）报告。——在本法案颁布之日起365天内，财政部长应向参议院银行、住房和城市事务委员会以及众议院金融服务委员会提交一份报告，其中包含根据第(1)款进行的研究的所有发现，包括对以下方面的分析——
（A）非支付型稳定币的类别，包括技术设计特点的益处和风险；
（B）非支付型稳定币安排的参与者；
（C）非支付型稳定币的使用情况和潜在使用情况；
（D）储备组成的性质；
（E）所采用的算法类型；
（F）治理结构，包括去中心化方面；
（G）公开推广和广告的性质；以及
（H）消费者通知披露的清晰度和可获得性。

（3）机密附件。——根据本条提交的报告可包含机密附件（如适用）。`
        }
      },
      b: {
        title: { en: "Endogenously Collateralized Payment Stablecoin Defined", cn: "内生抵押支付型稳定币的定义" },
        content: {
          en: `In this section, the term "endogenously collateralized payment stablecoin" means any digital asset—
(1) the originator of which has represented will be converted, redeemed, or repurchased for a fixed amount of monetary value; and
(2) that relies solely on the value of another digital asset created or maintained by the same originator to maintain the fixed price.`,
          cn: `在本条中，「内生抵押支付型稳定币」一词是指任何数字资产——
（1）该数字资产的发起人已声明将按固定货币价值金额进行转换、赎回或回购；并且
（2）该数字资产仅依靠同一发起人创建或维护的另一数字资产的价值来维持固定价格。`
        }
      }
    }
  },

  section15: {
    number: "15",
    title: {
      en: "REPORTS",
      cn: "报告"
    },
    uscode: "12 USC 5914",
    subsections: {
      a: {
        title: { en: "Annual Reporting Requirement", cn: "年度报告要求" },
        content: {
          en: `Beginning on the date that is 1 year after the date of enactment of this Act, and annually thereafter, the primary Federal payment stablecoin regulators, in consultation with State payment stablecoin regulators, as necessary, shall submit to the Committee on Banking, Housing, and Urban Affairs of the Senate, the Committee on Financial Services of the House of Representatives, and the Director of the Office of Financial Research a report, which may include a classified annex, if applicable, on the status of the payment stablecoin industry, including—
(1) a summary of trends in payment stablecoin activities;
(2) a summary of the number of applications for approval as a permitted payment stablecoin issuer under section 5, including aggregate approvals and rejections of applications; and
(3) a description of the potential financial stability risks posed to the safety and soundness of the broader financial system by payment stablecoin activities.`,
          cn: `自本法案颁布之日起1年后开始，此后每年，主要联邦支付型稳定币监管机构应在必要时与州支付型稳定币监管机构协商，向参议院银行、住房和城市事务委员会、众议院金融服务委员会和金融研究办公室主任提交一份关于支付型稳定币行业状况的报告（如适用，可包含机密附件），包括——
（1）支付型稳定币活动趋势的摘要；
（2）根据第5条申请成为许可的支付型稳定币发行人的申请数量摘要，包括申请的批准和拒绝总数；以及
（3）支付型稳定币活动对更广泛金融系统的安全稳健构成的潜在金融稳定风险的描述。`
        }
      },
      b: {
        title: { en: "FSOC Report", cn: "金融稳定监督委员会报告" },
        content: {
          en: `The Financial Stability Oversight Council shall incorporate the findings in the report under subsection (a) into the annual report of the Council required under section 112(a)(2)(N) of the Financial Stability Act of 2010 (12 U.S.C. 5322(a)(2)(N)).`,
          cn: `金融稳定监督委员会应将(a)款报告中的调查结果纳入《2010年金融稳定法》第112条(a)款第(2)项(N)目（《美国法典》第12编第5322条(a)款第(2)项(N)目）要求的委员会年度报告。`
        }
      }
    }
  },

  section16: {
    number: "16",
    title: {
      en: "AUTHORITY OF BANKING INSTITUTIONS",
      cn: "银行机构的权力"
    },
    uscode: "12 USC 5915",
    subsections: {
      a: {
        title: { en: "Rule of Construction", cn: "解释规则" },
        content: {
          en: `Nothing in this Act may be construed to limit the authority of a depository institution, Federal credit union, State credit union, national bank, or trust company to engage in activities permissible pursuant to applicable State and Federal law, including—
(1) accepting or receiving deposits or shares (in the case of a credit union), and issuing digital assets that represent those deposits or shares;
(2) utilizing a distributed ledger for the books and records of the entity and to effect intrabank transfers; and
(3) providing custodial services for payment stablecoins, private keys of payment stablecoins, or reserves backing payment stablecoins.`,
          cn: `本法案中的任何内容不得被解释为限制存款机构、联邦信用合作社、州信用合作社、国民银行或信托公司从事根据适用州和联邦法律许可的活动的权力，包括——
（1）接受或收取存款或股份（就信用合作社而言），并发行代表该等存款或股份的数字资产；
（2）将分布式账本用于实体的账簿和记录以及进行银行内部转账；以及
（3）为支付型稳定币、支付型稳定币的私钥或支持支付型稳定币的储备金提供托管服务。`
        }
      },
      b: {
        title: { en: "Regulatory Review", cn: "监管审查" },
        content: {
          en: `Entities regulated by the primary Federal payment stablecoin regulators are authorized to engage in the payment stablecoin activities and investments contemplated by this Act, including acting as a principal or agent with respect to any payment stablecoin and payment of fees to facilitate customer transactions. The primary Federal payment stablecoin regulators shall review all existing guidance and regulations, and if necessary, amend or promulgate new regulations and guidance, to clarify that regulated entities are authorized to engage in such activities and investments.`,
          cn: `受主要联邦支付型稳定币监管机构监管的实体有权从事本法案预期的支付型稳定币活动和投资，包括就任何支付型稳定币作为委托人或代理人行事以及支付费用以促进客户交易。主要联邦支付型稳定币监管机构应审查所有现有指导意见和规章，并在必要时修订或颁布新的规章和指导意见，以澄清受监管实体有权从事该等活动和投资。`
        }
      },
      c: {
        title: { en: "Treatment of Custody Activities", cn: "托管活动的处理" },
        content: {
          en: `The appropriate Federal banking agency, the National Credit Union Administration (in the case of a credit union), and the Securities and Exchange Commission may not require a depository institution, national bank, Federal credit union, State credit union, or trust company, or any affiliate thereof—
(1) to include digital assets held in custody that are not owned by the entity as a liability on the financial statement or balance sheet of the entity, including payment stablecoin custody or safekeeping activities; or
(2) to hold in custody or safekeeping regulatory capital against digital assets and reserves backing such assets described in section 4(a)(1)(A), except as necessary to mitigate against operational risks inherent in custody or safekeeping services, as determined by—
(A) the appropriate Federal banking agency;
(B) the National Credit Union Administration (in the case of a credit union);
(C) a State bank supervisor; or
(D) a State credit union supervisor.`,
          cn: `适当的联邦银行机构、国家信用合作社管理局（就信用合作社而言）和证券交易委员会不得要求存款机构、国民银行、联邦信用合作社、州信用合作社或信托公司或其任何关联方——
（1）将非实体所有的托管数字资产作为负债列入实体的财务报表或资产负债表，包括支付型稳定币托管或保管活动；或
（2）就第4条(a)款第(1)项(A)目所述的数字资产和支持该等资产的储备金持有托管或保管监管资本，但为减轻托管或保管服务固有的运营风险所必需的情况除外，该等情况由以下机构确定——
（A）适当的联邦银行机构；
（B）国家信用合作社管理局（就信用合作社而言）；
（C）州银行监督官；或
（D）州信用合作社监督官。`
        }
      },
      d: {
        title: { en: "State-chartered Depository Institutions", cn: "州特许存款机构" },
        content: {
          en: `(1) In general.—A depository institution chartered under the banking laws of a State, that has a subsidiary that is a permitted payment stablecoin issuer, may engage in the business of money transmission or provide custodial services through the permitted payment stablecoin issuer in any State if such State-chartered depository institution is—
(A) required by the laws or regulations of the home State to establish and maintain adequate liquidity, and such liquidity is regularly reassessed by the home State banking supervisor to take into account any changes in the financial condition and risk profile of the institution, including any uninsured deposits maintained by such institution; and
(B) required by the laws or regulations of the home State to establish and maintain adequate capital, and such capital is regularly reassessed by the home State banking supervisor to take into account any changes in the financial condition and risk profile of the institution, including any uninsured deposits maintained by such institution.

(2) Rule of construction.—Nothing in this section shall limit, or be construed to limit, the authority of a host State bank regulator, to perform examinations of a depository institution's subsidiary permitted payment stablecoin issuer or activities conducted through the permitted payment stablecoin issuer to ensure compliance with host State consumer protection laws that the host State bank regulator has specific jurisdiction to enforce, which shall apply to such institution consistent with section 7(f).`,
          cn: `（1）一般规定。——根据州银行法特许的存款机构，如果其子公司为许可的支付型稳定币发行人，可在任何州通过许可的支付型稳定币发行人从事货币转移业务或提供托管服务，如果该州特许存款机构——
（A）根据母州的法律或法规要求建立和维持充足的流动性，且该流动性由母州银行监督官定期重新评估，以考虑机构财务状况和风险状况的任何变化，包括该机构维持的任何未受保存款；并且
（B）根据母州的法律或法规要求建立和维持充足的资本，且该资本由母州银行监督官定期重新评估，以考虑机构财务状况和风险状况的任何变化，包括该机构维持的任何未受保存款。

（2）解释规则。——本条中的任何内容不得限制或被解释为限制东道州银行监管机构对存款机构子公司许可的支付型稳定币发行人或通过许可的支付型稳定币发行人开展的活动进行检查的权力，以确保遵守东道州银行监管机构有特定执法管辖权的东道州消费者保护法，该等法律应按照第7条(f)款适用于该机构。`
        }
      },
      e: {
        title: { en: "Definitions", cn: "定义" },
        content: {
          en: `In this section:
(1) Home state.—The term "home State" means the State by which the depository institution is chartered.
(2) Host state.—The term "host State" means a State in which a depository institution establishes a branch, solicits customers, or otherwise engages in business activities, other than the home State.`,
          cn: `在本条中：
（1）母州。——「母州」一词是指存款机构获得特许的州。
（2）东道州。——「东道州」一词是指存款机构设立分支机构、招揽客户或以其他方式从事商业活动的州，母州除外。`
        }
      }
    }
  },

  section17: {
    number: "17",
    title: {
      en: "AMENDMENTS TO CLARIFY THAT PAYMENT STABLECOINS ARE NOT SECURITIES OR COMMODITIES AND PERMITTED PAYMENT STABLECOIN ISSUERS ARE NOT INVESTMENT COMPANIES",
      cn: "澄清支付型稳定币非证券或商品且许可的支付型稳定币发行人非投资公司的修订"
    },
    subsections: {
      a: {
        title: { en: "Investment Advisers Act of 1940", cn: "《1940年投资顾问法》" },
        content: {
          en: `Section 202(a)(18) of the Investment Advisers Act of 1940 (15 U.S.C. 80b-2(a)(18)) is amended by adding at the end the following: "The term 'security' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act.".`,
          cn: `《1940年投资顾问法》第202条(a)款第(18)项（《美国法典》第15编第80b-2条(a)款第(18)项）修订如下，在末尾增加：「『证券』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」`
        }
      },
      b: {
        title: { en: "Investment Company Act of 1940", cn: "《1940年投资公司法》" },
        content: {
          en: `The Investment Company Act of 1940 (15 U.S.C. 80a-1 et seq.) is amended—
(1) on section 2(a)(36) of the Act (15 U.S.C. 80a-2(a)(36)), by adding at the end the following: "The term 'security' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act."; and
(2) on section 3(c)(3) of the Act (15 U.S.C. 80a-3(c)(3)), by inserting "any permitted payment stablecoin issuer, as such term is defined in section 2 of the GENIUS Act;" after "therefor;".`,
          cn: `《1940年投资公司法》（《美国法典》第15编第80a-1条及以下）修订如下——
（1）关于该法第2条(a)款第(36)项（《美国法典》第15编第80a-2条(a)款第(36)项），在末尾增加：「『证券』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」；以及
（2）关于该法第3条(c)款第(3)项（《美国法典》第15编第80a-3条(c)款第(3)项），在「therefor;」后插入「任何许可的支付型稳定币发行人，该术语的定义见《GENIUS法案》第2条；」。`
        }
      },
      c: {
        title: { en: "Securities Act of 1933", cn: "《1933年证券法》" },
        content: {
          en: `Section 2(a)(1) of the Securities Act of 1933 (15 U.S.C. 77b(a)(1)) is amended by adding at the end the following: "The term 'security' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act.".`,
          cn: `《1933年证券法》第2条(a)款第(1)项（《美国法典》第15编第77b条(a)款第(1)项）修订如下，在末尾增加：「『证券』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」`
        }
      },
      d: {
        title: { en: "Securities Exchange Act of 1934", cn: "《1934年证券交易法》" },
        content: {
          en: `Section 3(a)(10) of the Securities Exchange Act of 1934 (15 U.S.C. 78c(a)(10)) is amended by adding at the end the following: "The term 'security' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act.".`,
          cn: `《1934年证券交易法》第3条(a)款第(10)项（《美国法典》第15编第78c条(a)款第(10)项）修订如下，在末尾增加：「『证券』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」`
        }
      },
      e: {
        title: { en: "Securities Investor Protection Act of 1970", cn: "《1970年证券投资者保护法》" },
        content: {
          en: `Section 16(14) of the Securities Investor Protection Act of 1970 (15 U.S.C. 78lll(14)) is amended by adding at the end the following: "The term 'security' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act.".`,
          cn: `《1970年证券投资者保护法》第16条第(14)款（《美国法典》第15编第78lll条第(14)款）修订如下，在末尾增加：「『证券』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」`
        }
      },
      f: {
        title: { en: "Commodity Exchange Act", cn: "《商品交易法》" },
        content: {
          en: `Section 1a(9) of the Commodity Exchange Act (7 U.S.C. 1a(9)) is amended by adding at the end the following: "The term 'commodity' does not include a payment stablecoin issued by a permitted payment stablecoin issuer, as such terms are defined in section 2 of the GENIUS Act.".`,
          cn: `《商品交易法》第1a条第(9)款（《美国法典》第7编第1a条第(9)款）修订如下，在末尾增加：「『商品』一词不包括许可的支付型稳定币发行人发行的支付型稳定币，该等术语的定义见《GENIUS法案》第2条。」`
        }
      }
    }
  },

  section18: {
    number: "18",
    title: {
      en: "EXCEPTION FOR FOREIGN PAYMENT STABLECOIN ISSUERS AND RECIPROCITY FOR PAYMENT STABLECOINS ISSUED IN OVERSEAS JURISDICTIONS",
      cn: "外国支付型稳定币发行人的例外和海外司法管辖区发行的支付型稳定币的互惠"
    },
    uscode: "12 USC 5916",
    subsections: {
      a: {
        title: { en: "In General", cn: "一般规定" },
        content: {
          en: `The prohibitions under section 3 shall not apply to a foreign payment stablecoin issuer if all of the following apply:
(1) The foreign payment stablecoin issuer is subject to regulation and supervision by a foreign payment stablecoin regulator of a foreign country, a territory of the United States, Puerto Rico, Guam, American Samoa, or the Virgin Islands that has a regulatory and supervisory regime with respect to payment stablecoins that the Secretary of the Treasury determines, pursuant to subsection (b), is comparable to the regulatory and supervisory regime established under this Act, including, in particular, the requirements under section 4(a).
(2) The foreign payment stablecoin issuer is registered with the Comptroller pursuant to subsection (c).
(3) The foreign payment stablecoin issuer holds reserves in a United States financial institution sufficient to meet liquidity demands of United States customers, unless otherwise permitted under a reciprocal arrangement established pursuant to subsection (d).
(4) The foreign country in which the foreign payment stablecoin issuer is domiciled and regulated is not subject to comprehensive economic sanctions by the United States or in a jurisdiction that the Secretary of the Treasury has determined to be a jurisdiction of primary money laundering concern.`,
          cn: `第3条的禁止规定不适用于外国支付型稳定币发行人，如果满足以下所有条件：
（1）该外国支付型稳定币发行人受外国、美国领土、波多黎各、关岛、美属萨摩亚或维尔京群岛的外国支付型稳定币监管机构的监管和监督，且财政部长根据(b)款确定该外国支付型稳定币监管机构的支付型稳定币监管制度与本法案建立的监管制度具有可比性，特别是第4条(a)款规定的要求。
（2）该外国支付型稳定币发行人根据(c)款向货币监理署注册。
（3）该外国支付型稳定币发行人在美国金融机构持有足以满足美国客户流动性需求的储备金，除非根据(d)款建立的互惠安排另有许可。
（4）该外国支付型稳定币发行人注册地和受监管所在的外国未受美国全面经济制裁，或不在财政部长认定为主要洗钱关注司法管辖区的司法管辖区内。`
        }
      },
      b: {
        title: { en: "Treasury Determination", cn: "财政部认定" },
        content: {
          en: `(1) In general.—The Secretary of the Treasury may make a determination as to whether a foreign country has a regulatory and supervisory regime that is comparable to the requirements established under this Act, including the requirements under section 4(a). The Secretary of the Treasury may make such a determination only upon a recommendation from each other member of the Stablecoin Certification Review Committee. Prior to such determination taking effect, the Secretary of the Treasury shall publish in the Federal Register a justification for such determination, including how the foreign country's regulatory and supervisory regime is comparable to the requirements established under this Act, including the requirements under section 4(a).

(2) Request.—A foreign payment stablecoin issuer or a foreign payment stablecoin regulator may request from the Secretary of the Treasury a determination under paragraph (1).

(3) Timing for determination.—If a foreign payment stablecoin issuer or foreign payment stablecoin regulator requests a determination under paragraph (2), the Secretary of the Treasury shall render a decision on the determination not later than 210 days after the receipt of a substantially complete determination request.

(4) Rescission of determination.—
(A) In general.—The Secretary of the Treasury may, in consultation with the Federal payment stablecoin regulators, rescind a determination made under paragraph (1), if the Secretary determines that the regulatory regime of such foreign country is no longer comparable to the requirements established under this Act. Prior to such rescission taking effect, the Secretary of the Treasury shall publish in the Federal Register a justification for the rescission.
(B) Limited safe harbor.—If the Secretary of the Treasury rescinds a determination pursuant to subparagraph (A), a digital asset service provider shall have 90 days before the offer or sale of a payment stablecoin issued by the foreign payment stablecoin issuer that is the subject of the rescinded determination shall be in violation of section 3.

(5) Public notice.—The Secretary of the Treasury shall keep and make publicly available a current list of foreign countries for which a determination under paragraph (1) has been made.

(6) Rulemaking.—Not later than 1 year after the date of enactment of this Act, the Secretary of the Treasury shall issue such rules as may be required to carry out this section.`,
          cn: `（1）一般规定。——财政部长可就外国是否具有与本法案建立的要求（包括第4条(a)款规定的要求）具有可比性的监管制度作出认定。财政部长仅可在稳定币认证审查委员会其他每位成员的推荐下作出该认定。在该认定生效之前，财政部长应在《联邦公报》上公布该认定的理由，包括该外国的监管制度如何与本法案建立的要求（包括第4条(a)款规定的要求）具有可比性。

（2）请求。——外国支付型稳定币发行人或外国支付型稳定币监管机构可向财政部长请求根据第(1)款作出认定。

（3）认定时限。——如果外国支付型稳定币发行人或外国支付型稳定币监管机构根据第(2)款请求认定，财政部长应在收到实质完整的认定请求后210天内就该认定作出决定。

（4）认定撤销。——
（A）一般规定。——财政部长可与联邦支付型稳定币监管机构协商后撤销根据第(1)款作出的认定，如果财政部长确定该外国的监管制度不再与本法案建立的要求具有可比性。在该撤销生效之前，财政部长应在《联邦公报》上公布撤销的理由。
（B）有限安全港。——如果财政部长根据（A）分款撤销认定，数字资产服务提供商应有90天时间，在此之后发售或销售该被撤销认定所涉外国支付型稳定币发行人发行的支付型稳定币方构成违反第3条。

（5）公开通知。——财政部长应保存并公开提供根据第(1)款已作出认定的外国的最新名单。

（6）规则制定。——在本法案颁布之日起1年内，财政部长应发布实施本条可能需要的规则。`
        }
      },
      c: {
        title: { en: "Registration and Ongoing Monitoring", cn: "注册和持续监督" },
        content: {
          en: `(1) Registration.—
(A) In general.—A foreign payment stablecoin issuer may offer or sell payment stablecoins using a digital asset service provider if the foreign payment stablecoin issuer is registered with the Comptroller.
(B) Registration approval.—A registration of a foreign payment stablecoin issuer filed in accordance with this section shall be deemed approved on the date that is 30 days after the date the Comptroller receives the registration, unless the Comptroller notifies the foreign payment stablecoin issuer in writing that such registration has been rejected.
(C) Standards for rejection.—In determining whether to reject a foreign payment stablecoin issuer's registration, the Comptroller shall consider—
    (i) the final determination of the Secretary of the Treasury under this section;
    (ii) the financial and managerial resources of the United States operations of the foreign payment stablecoin issuer;
    (iii) whether the foreign payment stablecoin issuer will provide adequate information to the Comptroller as the Comptroller determines is necessary to determine compliance with this Act;
    (iv) whether the foreign payment stablecoin presents a risk to the financial stability of the United States; and
    (v) whether the foreign payment stablecoin issuer presents illicit finance risks to the United States.
(D) Procedure for appeal.—If the Comptroller rejects a registration, not later than 30 days after the date of receipt of such rejection, the foreign payment stablecoin issuer may appeal the rejection by notifying the Comptroller of the request to appeal.
(E) Rulemaking.—Pursuant to section 13 of this Act, the Comptroller shall issue rules relating to the standards for approval of registration requests and the process for appealing denials of such registration requests.
(F) Public notice.—The Comptroller shall keep and make publicly available a current list of foreign payment stablecoin issuer registrations that have been approved.

(2) Ongoing monitoring.—A foreign payment stablecoin issuer shall—
(A) be subject to reporting, supervision, and examination requirements as determined by the Comptroller; and
(B) consent to United States jurisdiction relating to the enforcement of this Act.

(3) Lack of compliance.—
(A) Comptroller action.—The Comptroller may, in consultation with the Secretary of the Treasury, rescind approval of a registration of a foreign payment stablecoin issuer under this subsection if the Comptroller determines that the foreign payment stablecoin issuer is not in compliance with the requirements of this Act, including for maintaining insufficient reserves or posing an illicit finance risk or financial stability risk. Prior to such rescission taking effect, the Comptroller shall publish in the Federal Register a justification for the rescission.
(B) Secretary action.—The Secretary of the Treasury, in consultation with the Comptroller, may revoke a registration of a foreign payment stablecoin issuer under this subsection if the Secretary determines that reasonable grounds exist for concluding that the foreign payment stablecoin issuer presents economic sanctions evasion, money laundering, or other illicit finance risks, or, as applicable, violations, or facilitation thereof.`,
          cn: `（1）注册。——
（A）一般规定。——外国支付型稳定币发行人如果已向货币监理署注册，可使用数字资产服务提供商发售或销售支付型稳定币。
（B）注册批准。——根据本条提交的外国支付型稳定币发行人注册应在货币监理署收到注册之日起30天后被视为获得批准，除非货币监理署书面通知该外国支付型稳定币发行人该注册已被拒绝。
（C）拒绝标准。——在决定是否拒绝外国支付型稳定币发行人的注册时，货币监理署应考虑——
    （i）财政部长根据本条作出的最终认定；
    （ii）外国支付型稳定币发行人美国业务的财务和管理资源；
    （iii）外国支付型稳定币发行人是否将向货币监理署提供货币监理署认为确定遵守本法案所必需的充分信息；
    （iv）该外国支付型稳定币是否对美国金融稳定构成风险；以及
    （v）该外国支付型稳定币发行人是否对美国构成非法金融风险。
（D）上诉程序。——如果货币监理署拒绝注册，在收到该拒绝之日后30天内，外国支付型稳定币发行人可通过通知货币监理署上诉请求来对拒绝提出上诉。
（E）规则制定。——根据本法案第13条，货币监理署应发布关于注册请求批准标准以及对该等注册请求拒绝提出上诉的程序的规则。
（F）公开通知。——货币监理署应保存并公开提供已获批准的外国支付型稳定币发行人注册的最新名单。

（2）持续监督。——外国支付型稳定币发行人应——
（A）受货币监理署确定的报告、监督和检查要求的约束；并且
（B）同意接受与本法案执行相关的美国管辖。

（3）不合规。——
（A）货币监理署行动。——货币监理署可与财政部长协商后撤销根据本款对外国支付型稳定币发行人注册的批准，如果货币监理署确定该外国支付型稳定币发行人未遵守本法案的要求，包括维持不足的储备金或构成非法金融风险或金融稳定风险。在该撤销生效之前，货币监理署应在《联邦公报》上公布撤销的理由。
（B）财政部长行动。——财政部长可与货币监理署协商后撤销根据本款对外国支付型稳定币发行人的注册，如果财政部长确定有合理理由得出该外国支付型稳定币发行人存在经济制裁规避、洗钱或其他非法金融风险，或（如适用）违规行为或为其提供便利的结论。`
        }
      },
      d: {
        title: { en: "Reciprocity", cn: "互惠" },
        content: {
          en: `(1) In general.—The Secretary of the Treasury may create and implement reciprocal arrangements or other bilateral agreements between the United States and jurisdictions with payment stablecoin regulatory regimes that are comparable to the requirements established under this Act. The Secretary of the Treasury shall consider whether the jurisdiction's requirements for payment stablecoin issuers include—
(A) similar requirements to those under section 4(a);
(B) adequate anti-money laundering and counter-financing of terrorism program and sanction compliance standards; and
(C) adequate supervisory and enforcement capacity to facilitate international transactions and interoperability with United States dollar-denominated payment stablecoins issued overseas.

(2) Publication.—Not later than 90 days prior to the entry into force of any arrangement or agreement under paragraph (1), the Secretary of the Treasury shall publish the arrangement or agreement in the Federal Register.

(3) Completion.—The Secretary of the Treasury should complete the arrangements under this subsection not later than the date that is 2 years after the date of enactment of this Act.`,
          cn: `（1）一般规定。——财政部长可创建和实施美国与具有与本法案建立的要求具有可比性的支付型稳定币监管制度的司法管辖区之间的互惠安排或其他双边协议。财政部长应考虑该司法管辖区对支付型稳定币发行人的要求是否包括——
（A）与第4条(a)款规定类似的要求；
（B）充分的反洗钱和反恐融资计划及制裁合规标准；以及
（C）充分的监督和执法能力，以促进国际交易以及与在海外发行的以美元计价的支付型稳定币的互操作性。

（2）公布。——在根据第(1)款的任何安排或协议生效前不少于90天，财政部长应在《联邦公报》上公布该安排或协议。

（3）完成。——财政部长应在本法案颁布之日起2年内完成根据本款的安排。`
        }
      }
    }
  },

  section19: {
    number: "19",
    title: {
      en: "DISCLOSURE RELATING TO PAYMENT STABLECOINS",
      cn: "关于支付型稳定币的披露"
    },
    subsections: {
      main: {
        title: { en: "Disclosure Relating to Payment Stablecoins", cn: "关于支付型稳定币的披露" },
        content: {
          en: `Section 13104(a)(3) of title 5, United States Code, is amended, on the first sentence, by striking ", or any deposits" and inserting ", any payment stablecoins issued by a permitted payment stablecoin issuer aggregating $5,000 or less held, or any deposits".`,
          cn: `《美国法典》第5编第13104条(a)款第(3)项修订如下，在第一句中，删除「，或任何存款」并插入「，所持有的许可的支付型稳定币发行人发行的总计5,000美元或以下的任何支付型稳定币，或任何存款」。`
        }
      }
    }
  },

  section20: {
    number: "20",
    title: {
      en: "EFFECTIVE DATE",
      cn: "生效日期"
    },
    uscode: "12 USC 5901 note",
    subsections: {
      main: {
        title: { en: "Effective Date", cn: "生效日期" },
        content: {
          en: `This Act, and the amendments made by this Act, shall take effect on the earlier of—
(1) the date that is 18 months after the date of enactment of this Act; or
(2) the date that is 120 days after the date on which the primary Federal payment stablecoin regulators issue any final regulations implementing this Act.

Approved July 18, 2025.`,
          cn: `本法案及本法案作出的修订应于以下日期中较早者生效——
（1）本法案颁布之日起18个月后的日期；或
（2）主要联邦支付型稳定币监管机构发布实施本法案的任何最终规章之日起120天后的日期。

2025年7月18日批准。`
        }
      }
    }
  }
};

export default fullTranslation;
