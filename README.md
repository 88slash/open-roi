<div align="center">
  <img src="./public/brand-logo.png" width="88" alt="算清 OpenROI Logo" />

  <h1>算清 · OpenROI</h1>

  <p><strong>算清什么时候挣钱，再决定要不要出发。</strong></p>
  <p>免费开源、纯本地运行的创业回本与 ROI 精算器<br />只调 5 个大白话滑块，30 秒算出回本周期、保底准备金、盈亏平衡点与真实资金 ROI</p>

  <p>
    <a href="https://github.com/88slash/open-roi/stargazers">
      <img src="https://img.shields.io/github/stars/88slash/open-roi?style=flat-square&label=Stars&color=10B981&labelColor=09090B" alt="GitHub Stars" />
    </a>
    <img src="https://img.shields.io/badge/Industry%20Models-54-09090B?style=flat-square&labelColor=18181B" alt="54 Industry Templates" />
    <img src="https://img.shields.io/badge/Currencies-12-09090B?style=flat-square&labelColor=18181B" alt="12 Currencies" />
    <img src="https://img.shields.io/badge/Languages-24%20(incl.%20RTL)-09090B?style=flat-square&labelColor=18181B" alt="24 Languages" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Local--First-10B981?style=flat-square&labelColor=09090B" alt="100% Local-First" />
  </p>

  <p>
    <a href="#界面预览">界面预览</a> ·
    <a href="#为什么是算清-openroi">核心优势</a> ·
    <a href="#精算引擎架构">精算引擎</a> ·
    <a href="#54-套行业模型">行业模板</a> ·
    <a href="#快速开始">快速开始</a>
  </p>
</div>

<br />

## 界面预览

<div align="center">
  <img src="./docs/preview-landing-dark.png" width="100%" alt="算清 OpenROI 首页预览（暗色模式）" />
  <br /><br />
  <img src="./docs/preview-workspace-dark.png" width="100%" alt="算清 OpenROI 精算工作台预览（暗色模式）" />
</div>

> 基于共享 WebGL2 引擎绘制的 Liquid Glass 液态玻璃控件，完整适配纯黑暗色与瓷白亮色双主题，并支持阿拉伯语 / 希伯来语 / 波斯语 RTL 排版。

---

## 为什么是算清 OpenROI

大多数人算账只有两条路：要么对着 Excel 公式手忙脚乱，要么用简陋的“利润 ÷ 投入”公式得出失真的静态数字。**算清 OpenROI** 把专业财务建模藏进幕后，把直白清晰的商业决策交到你眼前：

| 维度 | 传统静态 ROI 计算器 | 手写 Excel 模型 | **算清 OpenROI** |
| :--- | :---: | :---: | :---: |
| 上手门槛 | 低 | 高（需懂公式与报表） | **5 个大白话滑块，点击数字即可精确输入** |
| 前期爬坡 / 亏损缓冲 | 不支持 | 需手动搭表 | **内置 `smoothstep` 爬坡曲线，自动测算保底准备金** |
| 真实损耗建模 | 忽略 | 易漏项 | **退货率、平台抽佣、投流占比、订阅流失、税费全覆盖** |
| 商业模式适配 | 单一交易 | 需多套模板 | **交易型 / 订阅 SaaS / 流量商单 3 大模型一键切换** |
| 目标反推与压测 | 不支持 | 需装求解器插件 | **内置回本目标反推、三情景压测与 4 大利润杠杆排序** |
| 全球化与隐私 | 仅单币种/需登录 | 本地但难分享 | **54 套模型 · 12 国货币 · 24 种语言 · 纯本地零上传** |

---

## 精算引擎架构

底层引擎位于 [`src/engine/roiEngine.ts`](./src/engine/roiEngine.ts) 与 [`src/engine/goalSeek.ts`](./src/engine/goalSeek.ts)，不依赖后端接口，所有计算均在浏览器内实时完成：

```mermaid
flowchart LR
    A["5 项核心输入<br/>启动资金 / 固定支出<br/>定价 / 成本 / 销量"] --> C["逐月现金流引擎<br/>roiEngine.ts"]
    B["进阶参数与自定义项<br/>爬坡 / 退货 / 抽佣 / 投流<br/>流失 / 增长 / 税费 / 分期项"] --> C
    C --> D["回本周期与保底准备金<br/>线性插值 · 现金最低谷"]
    C --> E["财务指标与 SaaS 单元经济<br/>ROI · NPV · 二分法 IRR<br/>LTV / CAC / MRR"]
    C --> F["决策推演与压测<br/>目标反推 goalSeek<br/>保守 / 基准 / 乐观 · 4 大杠杆"]
    D --> G["可视化与导出<br/>回本曲线 · 方案横向对比<br/>CSV 账本 · 一键复制摘要"]
    E --> G
    F --> G
```

### 核心财务能力

- **3 类商业模式引擎**：
  - `transactional`（交易型）：单品零售、餐饮茶饮、电商带货、本地门店等单次交易模型。
  - `subscription`（订阅 SaaS）：内置初始订阅数、月流失率（Churn）、获客成本（CAC）、LTV、LTV/CAC、CAC 回本期与期末 MRR 测算。
  - `traffic`（流量商单）：自媒体 IP、播客赞助、内容专栏等商单流量模型。
- **自定义收支项**：支持 `initial`（一次性启动项）、`fixed_monthly`（月固定支出）、`variable_per_unit`（单件变动成本）、`revenue_percent`（营收比例抽佣/费用）与 `extra_revenue`（附加收入），并可指定起止生效月份。
- **反向目标推演（Goal Seek）**：输入目标回本月份（如 6 个月），自动反算达成目标所需的销量或定价路径。
- **三情景压测与杠杆排序**：同屏输出保守 / 基准 / 乐观三档快照，并自动量化提价、增单、降本与减固定开支 4 大利润杠杆的影响。
- **方案留存与导出**：支持多方案横向对比、另存为我的自定义模板、导出 UTF-8 CSV 逐月账本与一键复制结构化摘要报告（数据全部保存在浏览器 `localStorage`）。

---

## 54 套行业模型

覆盖 **10 大赛道、54 套预校准行业模板**，打开即用，也可从空白模型自由定制：

| 赛道 | 模板数 | 覆盖场景 |
| :--- | :---: | :--- |
| 餐饮茶饮与烘焙 | 6 | 咖啡馆、奶茶加盟、轻食外卖、烘焙工作室、精酿小酒馆、社区快餐 |
| 电商与直播零售 | 6 | 抖音带货、小红书轻品牌、拼多多淘宝、跨境亚马逊、独立站、私域团购 |
| SaaS 与 AI 独立开发 | 6 | AI 订阅工具、B2B SaaS、独立 App、浏览器插件、微信小程序、模板组件 |
| 本地生活与实体服务 | 6 | 美甲美睫、宠物洗护、24h 自助棋牌台球、私教健身、汽美、家政收纳 |
| 个人副业与轻资产试水 | 6 | 闲鱼严选、AI 定制服务、周末市集摆摊、摄影约拍、民宿短租改造等 |
| 内容创作与自媒体 IP | 5 | 小红书商单、B 站 / YouTube、知识付费 IP、付费专栏、播客赞助 |
| 教育培训与知识服务 | 5 | 录播训练营、1 对 1 咨询陪跑、线下自习室、少儿兴趣班、职业考证 |
| B2B 专业服务与外包 | 5 | 品牌设计、定制开发、短视频代运营、出海财税、AI 自动化实施 |
| 文创潮玩与硬件研发 | 5 | 3D 打印潮玩、文创周边、Kickstarter 硬件、主理人服装、居家香薰 |
| 流量投放与营销活动 | 4 | 信息流投流测算、KOL 达人种草、线下快闪展会、私域裂变活动 |

---

## 全球化支持

- **12 国主流货币**（一键按参考汇率等值换算，或选择保留原数字仅切币种）：
  `CNY` · `USD` · `EUR` · `GBP` · `JPY` · `HKD` · `TWD` · `SGD` · `AUD` · `CAD` · `KRW` · `AED`
- **24 种界面语言**（全量文案、54 套行业模板及动态引擎结论均通过 Vitest 完整性校验，按需懒加载分包）：
  `简体中文` · `繁體中文` · `English` · `日本語` · `한국어` · `Español` · `Français` · `Deutsch` · `Português (Brasil)` · `Italiano` · `Nederlands` · `Polski` · `Svenska` · `Türkçe` · `Русский` · `Українська` · `العربية (RTL)` · `עברית (RTL)` · `فارسی (RTL)` · `हिन्दी` · `Bahasa Indonesia` · `Bahasa Melayu` · `Tiếng Việt` · `ไทย`

---

## 快速开始

环境要求：Node.js 20+ 与 pnpm。

```bash
# 克隆仓库
git clone https://github.com/88slash/open-roi.git
cd open-roi

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

常用脚本：

```bash
pnpm build     # TypeScript 类型检查 + Vite 生产构建
pnpm preview   # 本地预览生产构建产物
pnpm lint      # 运行 Oxlint 代码检查
pnpm test      # 运行引擎与 24 语言完整性测试（Vitest）
```

---

## 项目结构

```text
open-roi/
├── docs/                          # README 展示截图
├── public/                        # favicon.svg、logo.svg、brand-logo.png
└── src/
    ├── components/
    │   ├── LandingPage.tsx        # 首页与实时演练舞台
    │   ├── CalculatorWorkspace.tsx# 精算工作台主界面
    │   ├── MetricSliderControl.tsx# 核心参数滑块与精确输入
    │   ├── AdvancedCustomizer.tsx # 进阶财务参数与自定义收支项
    │   ├── CashflowChart.tsx      # 累计回本曲线与月度收支图
    │   ├── DecisionTabs.tsx       # 目标反推 / 三情景压测 / 账本导出
    │   ├── TemplateLibraryModal.tsx # 54 套行业模板检索弹窗
    │   ├── PlanCompareModal.tsx   # 多方案横向对比弹窗
    │   ├── BrandLogo.tsx          # 算清 OpenROI 矢量标志
    │   ├── GitHubStarButton.tsx   # 实时 GitHub Star 计数按钮
    │   ├── LanguageSwitcher.tsx   # 24 语言搜索切换器
    │   └── liquid-glass/          # WebGL2 液态玻璃组件层
    ├── data/                      # 10 大行业、54 套模板与 12 国货币配置
    ├── engine/                    # roiEngine.ts、goalSeek.ts 与单元测试
    ├── i18n/                      # 24 语言包、模板翻译与完整性测试
    ├── types/                     # TypeScript 类型定义
    └── utils/                     # 金额 / 回本周期格式化工具
```

---

## 技术栈

- **前端框架**：React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- **交互与视觉**：WebGL2 Liquid Glass 组件层（`@ui-sdk/core` / `@ui-sdk/react`）+ Lucide Icons
- **质量保障**：Vitest + Oxlint

---

## 参与贡献

欢迎提交 Issue 或 PR 一起完善 **算清 OpenROI**：

- 补充更多真实校准的行业模板（`src/data/templatesPart*.ts` 与对应 `src/i18n/templates/`）
- 润色各语种翻译（提交前运行 `pnpm test` 确保 24 语言字段与占位符 100% 对齐）
- 优化财务模型算法、图表交互或移动端体验

如果这个工具帮你在投入真金白银前算清了一笔账，欢迎前往 [88slash/open-roi](https://github.com/88slash/open-roi) 点一个 **Star** 支持开源。
