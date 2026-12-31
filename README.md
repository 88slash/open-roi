<div align="center">
  <img src="./public/brand-logo.jpg" width="96" alt="算清 OpenROI Logo" style="border-radius: 22px;" />

  <h1>算清 · OpenROI</h1>

  <p><strong>算清什么时候挣钱，再决定要不要出发。</strong></p>
  <p>免费开源、纯本地运行的创业回本与 ROI 计算器。拖动 5 个滑块，30 秒算出回本周期、保底准备金、盈亏平衡点与真实资金 ROI。</p>

  <p>
    <a href="https://github.com/88slash/open-roi/stargazers">
      <img src="https://img.shields.io/github/stars/88slash/open-roi?style=flat-square&color=10B981" alt="GitHub Stars" />
    </a>
    <img src="https://img.shields.io/badge/Templates-54-09090B?style=flat-square" alt="54 Industry Templates" />
    <img src="https://img.shields.io/badge/Currencies-12-09090B?style=flat-square" alt="12 Currencies" />
    <img src="https://img.shields.io/badge/Languages-24-09090B?style=flat-square" alt="24 Languages" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Local-10B981?style=flat-square" alt="100% Local" />
  </p>
</div>

---

## 为什么是算清 OpenROI

- **5 个滑块，零门槛上手**：只调启动资金、月固定支出、定价、单位成本与销量，点击数字即可精确输入，无需懂财务报表。
- **逐月现金流精算引擎**：支持交易型、订阅 SaaS、流量商单三类商业模型，真实计算前期爬坡、退货损耗、平台抽佣、投流占比、订阅流失与税费，自动捕捉现金流最低谷并提示保底准备金。
- **目标反推与三情景压测**：指定目标回本月份反算所需销量或定价；自动排序 4 大利润杠杆，同屏对比保守 / 基准 / 乐观情景，支持一键导出 CSV 与摘要报告。
- **全球化开箱即用**：内置 **54 套行业真实模板**（10 大赛道）、**12 国主流货币**参考汇率换算、**24 种界面语言**（含阿拉伯语、希伯来语、波斯语 RTL 支持）。
- **纯本地零上传**：无需登录，无需付费，所有测算数据仅保存在浏览器 `localStorage`。
- **Liquid Glass 双主题界面**：基于共享 WebGL2 引擎绘制的液态玻璃控件，完整适配纯黑暗色与瓷白亮色。

## 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 运行类型检查与生产构建
pnpm build

# 运行代码检查
pnpm lint

# 运行国际化与引擎测试
pnpm test
```

## 技术栈

- React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- WebGL2 Liquid Glass 组件层（`@ui-sdk/core` / `@ui-sdk/react`）
- Vitest + Oxlint

## 仓库地址

[github.com/88slash/open-roi](https://github.com/88slash/open-roi)

欢迎点个 Star 支持开源，或提交 Issue / PR 补充更多行业模板与本地化翻译。
