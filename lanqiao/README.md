# 蓝桥杯复习 · C/C++ 大学 A 组

静态复习站（OJ 式界面）：首页统计、章节学习（8 章 62 节）、题库表格与题目分栏编辑器、
130 道练习在线判题（Judge0，716 个测试点）、40 张模板闪卡、11 个算法动画、提交记录。
另有模拟考试（5 填空 + 5 编程，150 分计时交卷）、10 道填空题判题、错题 1/3/7/21 天
间隔复习队列、每日一题、学习热力图、Ctrl+K 全局搜索、学习路径/专题掌握度/错因复盘/
分级提示/成就。每题带讲解（新题详细讲解：逐步拆解+踩坑+复杂度+举一反三；旧题讲解要点）、
样例逐步推演、提交前自检与复杂度估算、按错因一键生成复盘讲解。
提交未 AC 时自动弹出纠错面板（规则引擎）：编译报错中文化+行号定位、WA 输出模式分析
（差1/顺序/溢出/格式/边界）、RE/TLE 原因、代码静态坑检测，分级提示不直接给答案；
可通过 `window.AutoFix.rules.push(fn)` 追加自定义纠错规则。
进度与提交记录保存在浏览器 localStorage，换设备不互通。

在线地址：https://yuderui2008.github.io/gaoshu/lanqiao/
记录页可生成 LQPROG1 进度码（AC/错题/打卡/模拟考统计，含自创题与题单），
复制发给 Alan 或粘贴进 Muse 进度看板同步；也可粘贴进度码导入恢复（合并，兼容旧版进度码）。

## 拓展指南（自己加功能）

站内 `#/extend` 页有完整说明，要点：

- **数据与呈现分离**：`data.js` 是数据（`CHAPTERS` 章节、`PROBLEMS` 基础题库 100 道、
  `EXTRA_PROBLEMS` 扩容题库、`CARDS` 闪卡），`index.html` 是呈现/判题逻辑。
  加题只往 `EXTRA_PROBLEMS` 追加题目对象，不改逻辑。题目字段：
  `id`（唯一，英文小写+短横线）、`title`、`topic`、`difficulty`（简单/中等/较难/困难）、
  `statement`、`input`、`output`、`hint`、`solution`（C++17 参考解法）、
  `sample_input`、`sample_output`、`tests`（`[{input,expected}]`，至少 5 个）、
  `explain`（`{level,steps[],pitfalls[],complexity,variant}`）。
  参考解法入库前先本地 g++ 编译跑通全部测试点，期望输出逐字一致。
- **插件/模块注册**：`window.LQPlugins.register({id,name,desc,core,menu:{label,hash},route,init})`。
  现有功能（路径/闪卡/动画/模拟考/讲解/推演/自检/自动复盘/笔记/自创题/拓展/搜索）都已登记，
  在站内 `#/settings` 设置页可开关（存 localStorage `lq_plugins`，核心模块不可关），
  关掉的模块菜单入口隐藏、页面不可达，进度不受影响。
- **自创题 / 题单导入**：站内 `#/custom` 页可表单添加自己的题目（题面/样例/测试点/解法可选，
  存 localStorage `lq_customProblems`，有测试点即可判题，每题可写个人复盘笔记），
  也可 JSON 导入：题单 `{"name":"题单名","ids":["knapsack","lis"]}`（合并进学习路径页）、
  自创题 `{"problems":[{...题目对象...}]}`。导入前校验格式并报告未知 ID/缺字段。
  自创题与题单（`lq_customLists`）随 LQPROG1 进度码一起导出导入。
- **兼容性**：旧 localStorage 进度键与旧版 LQPROG1 进度码（无自创题字段）均可直接导入；
  新题 ID 与旧题不冲突。
