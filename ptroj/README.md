# PtrOJ · 指针特训营

单文件纯前端站点（`index.html`），GitHub Pages: https://yuderui2008.github.io/gaoshu/ptroj/

- 72 道内置指针题（P1001–P1072），每题 5 个测试点（共 360 个）、提示、逐步讲解、内存图示、踩坑与参考代码；真实 GCC 在线评测（Godbolt 主 / Piston / Wandbox，局域网时另有手机代理通道）。
  - 第 3 轮新增 P1061–P1072 期末综合题：学生链表有序插入、整行单词逆序、动态矩阵转置、链表去重保序、最长单词动态复制、结构体双模式排序、单词频次、矩阵鞍点、回调 filter 筛偶数、链表奇偶分拆、压缩连续重复字符、动态成绩表统计。
- 学习手册 16 章、内存实验室（遍历 + swap/链表头插/二级指针/malloc 多场景单步推演）、45 题概念题池（每轮抽 10 题）+ 20 张速查闪卡。
- **期末冲刺模式**（`#/sprint`）：限时套卷，概念 10 题 × 2 分（按类别均衡抽）+ 编程 5 题 × 16 分（优先到期错题/未解决、专题分散、偏向综合题，按测试点比例给分），90 分钟到时自动交卷；答题自动保存可续考，编程可运行样例自测；交卷报告含总分、用时、逐题讲解与弱项分析，成绩同步错题本/概念弱项；判题通道故障时标「待重试」不记成绩，可只重判未判题。
- 技能树 / 掌握度 / 错因标签 / 间隔复习（1/3/7/21 天）/ 收藏 / 每题个人笔记。
- 输入输出对照推演（先预测样例输出）、错题自动复盘讲解（按错因标签）、概念题与题目联动推荐。
- 进度存浏览器 localStorage；记录页可导出/导入进度码（兼容旧导出码，含冲刺记录与进行中套卷）。
  损坏数据自愈：类型不对的本地数据（手改/旧版本/异常导入）会被清洗成合法形状，不整站崩溃；
  导入先全量校验再写入，不合格自创题会被剔除并报告。

## 可拓展架构

站内「拓展」页（`#/extend`）即设置与文档中心。

### 1. 加题：数据与呈现分离
内置题是源码中 `const PROBLEMS = [...]` 纯数据段，加题只加一条对象，不改呈现代码：

```json
{
  "id": "P1073", "title": "新题", "diff": 1,
  "tags": ["指针", "字符串"], "tokens": ["*"],
  "desc": "<p>题面 HTML</p>", "inFmt": "<p>输入</p>", "outFmt": "<p>输出</p>",
  "samples": [{"in": "1 2", "out": "3"}],
  "tests": [{"in": "1 2", "out": "3"}],
  "hint": "<p>提示</p>", "starter": "#include <stdio.h>...",
  "sol": {"explain": "<p>逐步讲解+内存图</p>", "alt": "<p>踩坑</p>", "code": "参考代码"}
}
```

新题记得把 id 加进 `SKILL_NODES` 对应专题，技能树/掌握度才会计数（8 专题正好覆盖 72 道内置题）。

### 2. 自创题与 JSON 题单导入（不改源码）
- 拓展页表单添加自创题，存 `localStorage: ptroj_custom_problems`，启动时校验合并，可判题/收藏/记笔记/进错题本。
- 导入 JSON 题单：数组、`{"problems":[...]}` 或单题对象均可；字段同上，`desc/hint` 可写纯文本，`sol/starter` 可省略。校验：id 为 1–24 位字母/数字/`_`/`-`（保留字 `__proto__` 等拒绝）且不与已有重复、title 非空、tests 1–20 组字符串 in/out、samples 至多 5 组字符串 in/out、diff ∈ {0,1,2}、各字段长度上限；一次至多导入 200 题，不合格跳过并报告，存储空间不足时回滚。
- 可导出自己的题单 JSON 分享；删除自创题不删进度记录。
- 程序化：`PtrData.addProblems([...])` 返回 `{added, errors}`；`PtrData.listCustom()`、`PtrData.removeCustom(id)`、`PtrData.validate(p, existingIds)`。

### 3. 插件 / 模块注册
```js
PtrPlugins.register({
  id: 'my-plugin', name: '我的插件', desc: '说明',
  menu: { label: '我的页', hash: '#/extend' },   // 菜单入口自动进顶栏（hash 须以 #/ 开头）
  init(api) { /* api: {store, esc, featureOn, problems(), data: PtrData} */ }
});
```
现有功能（技能树、掌握度、错题复习、概念测验、内存实验室、笔记、收藏、推演、自动复盘、自创题、期末冲刺）均已模块化登记在 `window.PtrPlugins.list`，拓展页可查看。

### 4. 功能开关
拓展页开关各模块（含期末冲刺），存 `localStorage: ptroj_features`，立即生效；关闭「自创题」只隐藏加载、不删数据。

### 5. 数据兼容
进度导出包含 `ptroj_custom_problems`、`ptroj_features`、`ptroj_sprint`（冲刺历史）、`ptroj_sprint_session`（进行中套卷）及各题草稿；旧导出码（无新字段）仍可导入，已解决记录不丢。每题个人笔记存 `ptroj_notes`。
