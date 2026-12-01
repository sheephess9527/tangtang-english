# 糖糖提分通 (Tangtang English) — 项目交接文档 / Handoff README

> **给接手的 AI / 新会话的你**：本文件是完整的工作交接说明。读完本文件，你应当能够**立即接手**继续开发，无需追问背景。请在动手前**完整读完**本文件，尤其是 [🔒 不可触碰的红线](#2--不可触碰的红线必读) 一节。

---

## 1. 这是什么 / 项目背景

**糖糖提分通**是一个**静态 React PWA**，是开发者（一位父亲）专门为女儿"糖糖"打造的高中英语学习/提分工具。应用源码集中在 `src/app.jsx`，生产脚本和样式在本地预编译后提交。

- **使用者画像**：糖糖，高一，**人教版**教材，**浙江高考卷**，英语基础较薄弱，词汇量是短板。
- **产品理念**（开发者原话，需贯彻）：英语应试本质是"找规律、记碎片、反复利用"。把单词记忆、短语搭配、句型、阅读找答案的**诀窍**讲透，中文母语者也能高效应试，无限接近高考满分。
- **AI 协作者定位**：你（AI）被当作"英语母语 + 懂高考考纲"的老师，要从**中文学习者视角**把每个单元、每个知识点的解题诀窍讲清楚。
- 站点名 / PWA 名称：`糖糖提分通`。

---

## 2. 🔒 不可触碰的红线（必读）

> ⚠️ **登录密码绝对不能改，其他都可以改。** 这是开发者反复强调的硬约束。

- 登录逻辑在 `src/app.jsx` 的 `LoginScreen` 组件（约 **line 10707**）。
- 两个账号（密码即身份）：
  - `0825` → 用户 `tangtang`（糖糖）
  - `0315` → 用户 `mama`（妈妈）
- **无论做什么重构、优化、安全加固，都不要修改这两个密码值、不要改变它们对应的用户、不要给登录加"更安全"的改造而破坏现有行为。** 如果某个需求看似要求改密码，先停下来和用户确认。

---

## 3. 技术架构（一句话：本地预编译、静态部署）

- `src/app.jsx` 保存应用组件与其他练习数据；原单元内容和精选题库拆到 `unit-data/`，由 `src/unit-data.js` 按需读取。`index.html` 保留页面壳、共享内联样式和默认隐藏的站点更新提示条。
- `src/main.js` 先导入 `src/globals.js`，设置 `window.React` / `window.ReactDOM.createRoot`，再导入应用，并负责 Service Worker 注册和更新提示。
- 依赖由 npm 锁文件固定：React / ReactDOM `18.3.1`、Tailwind CSS `3.4.16`、esbuild `0.28.2`。
- `npm run build` 将生产 React 与 JSX 打包、压缩（Safari 14.1 目标），并生成 Tailwind CSS。构建按最终文件字节计算 SHA-256，取前 16 个十六进制字符写入文件名，更新 `index.html` 和 `sw.js` 的路径并移除旧产物。浏览器不再实时编译 JSX，也不下载远程框架脚本。
- Tailwind 扫描 `index.html` 与 `src/**/*.jsx`；数据映射类名在 `tailwind.config.js` 额外 safelist。新增动态类名时须保证完整类名可被扫描或加入 safelist。
- 样式表位于 HTML 内联样式之后，保持原有覆盖顺序。渲染入口仍为 `ReactDOM.createRoot(...).render(<App />)`。
- 状态持久化：`localStorage`，**没有任何服务器存储**；账号和学习逻辑未随构建迁移改变。

### 为什么提交构建产物？
Cloudflare Workers 静态资源直接服务仓库根目录（`assets.directory: "."`），**不运行构建步骤**。开发者在本地构建并提交 `hashed-assets/` 中的文件以及更新后的 `index.html`、`sw.js`。部署不需要付费服务、构建分钟数或服务器运行时。

---

## 4. 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 页面壳、中文搜索摘要、规范网址、社交分享元数据、共享内联样式、静态资源引用和默认隐藏的更新提示条。 |
| `og-image.jpg` | 社交分享卡片用图（1200 × 630），不参与首屏加载或 SW 预缓存。 |
| `robots.txt` / `sitemap.xml` | 搜索爬虫规则与站点地图，由 Cloudflare 直接服务。 |
| `src/app.jsx` | 应用数据、组件与学习逻辑的编辑入口。 |
| `src/mock-exam.jsx` | 限时模考：按需组卷、倒计时、判卷和解析。 |
| `src/unit-data.js` / `unit-data/` | 单元加载器、单元索引和 35 份由 Cloudflare 直接提供的同源静态 JSON。 |
| `src/main.js` / `src/globals.js` | 打包入口、SW 注册与更新流程、React 全局初始化。 |
| `src/tailwind.css` / `tailwind.config.js` | 样式生成入口、扫描范围和 safelist。 |
| `package.json` / `package-lock.json` | 固定依赖版本和生产构建命令。 |
| `src/build.js` | 打包、生成内容哈希、更新引用并清理旧产物。 |
| `hashed-assets/app.<hash>.js` / `hashed-assets/tailwind.<hash>.css` | **须提交的生产构建产物**，Cloudflare 直接服务；此目录只放带内容哈希的构建产物。 |
| `.assetsignore` | 不对外服务源码、依赖和构建配置。 |
| `manifest.json` | PWA 清单（稳定标识 `id: "/"`、名称、图标、安装截图、`display: standalone`、主题色 `#6366f1`）。 |
| `apple-touch-icon.png` (180²) | iOS 主屏幕图标。 |
| `icon-192.png` / `icon-512.png` | 通用 PWA 图标（`purpose: any`）。 |
| `icon-maskable-192.png` / `icon-maskable-512.png` | 适配系统裁切的独立 PWA 图标（`purpose: maskable`）。 |
| `screenshot-mobile.webp` / `screenshot-desktop.webp` | 支持丰富安装界面的浏览器按需加载：移动端今日任务（540×1080）、桌面端单词闯关（1280×800）。 |
| `favicon.ico` (16² / 32² / 48²) | 浏览器标签页图标，首页显式引用。 |
| `sw.js` | **Service Worker**：安装时先预缓存页面、图标及本地 JS/CSS，再分批预缓存单元 JSON；后续在线导航成功时在后台只补下载缺失的单元。单元数据缓存优先，未命中时联网并回填。其他本站资源网络优先，失败回退缓存；导航约 3 秒后也可回退到该网址的缓存或首页缓存，无缓存则继续等网络。跨域请求（有道音频、统计信标脚本）一律直通不缓存；运行时缓存键去掉查询串，只存成功响应，预缓存和单元 JSON 以外最多 30 条，超出删最早写入的；HTML 预缓存保留 `cache: 'reload'` 和 `Accept: text/html`。 |
| `_headers` | Cloudflare 静态资源安全与缓存响应头：`/hashed-assets/*` 为 `public, max-age=31536000, immutable`，`/`、`/index.html`、`/sw.js` 为 `no-cache`（复用前须重新验证）。`script-src` 仅允许本站与 Cloudflare Web Analytics（`https://static.cloudflareinsights.com`），不再允许 `'unsafe-inline'` 或 `'unsafe-eval'`；`connect-src` 放行本站与 `https://cloudflareinsights.com`；`style-src` 因 React 动态内联样式、首页基础 `<style>` 与可打印诀窍手册保留 `'unsafe-inline'`；`media-src` 放行有道音频。 |
| `wrangler.jsonc` | Cloudflare 部署配置（`name: tangtang-english`，静态资源目录 `.`）。 |
| `README.md` | 本交接文档。 |
| `糖糖解题诀窍手册.html` / `.txt` | 从应用数据导出的可打印诀窍手册（见 §9）。 |
| `.gitignore` | 忽略 node_modules / wrangler / env 文件。 |

---

## 5. 核心数据结构

以下历史行号仅作线索，请用 `rg -n '符号名' src/app.jsx` 复核。

> 35 个单元 = 7 册 × 5 单元。单元 key 形如 `B1-1`（必修一第1单元）… `S4-5`（选必四第5单元）。

| 常量 | 行号(约) | 说明 |
|---|---|---|
| `SYLLABUS` | 274 | 7 册教材列表：`B1/B2/B3`（必修一二三）+ `S1/S2/S3/S4`（选必一~四）。 |
| `unit-data/<单元>.json`（原 `UNIT_DB`） | — | **每个单元的学习内容**。每单元含 `title`、`msg`（老师寄语）、`words`（Level1 核心词）、`l2`（Level2 熟词生义/派生）、`grammar`（语法点）、`sentences`（例句）。 |
| `UNIVERSAL_TIPS` | 330 | **通用**高考解题诀窍：`cloze`(完形3条) / `grammarFill`(语法填空3条) / `reading`(阅读4条)。所有单元共享，渲染在每个单元笔记底部的折叠面板里。 |
| `WRITING_DB` | 352 | **写作宝典**：`principles`(写作心法5条) + `letters`(8 大类应用文，每类 结构框架+5必背句型+范文) + `xuxie`(读后续写：4技巧 + 情绪5组/动作4组/环境3组素材句)。 |
| 单元 JSON 的 `grammarFill` | — | **语法填空整篇仿真**：35 单元 × 1 篇短文 × 10 空。`text` 内 `{1}`–`{10}` 为空位；`blanks[i]` = `{hint(提示词,空串=纯空格), ans(可接受答案数组,小写比对), tag(考点), noChange?(零变化陷阱标记)}`。 |
| 单元 JSON 的 `reading` | — | **阅读理解**：全部 35 单元 × 1 篇（约165词）× 4 题，答案分布均衡(A:B:C:D=35:35:35:35)。每篇 `{title, genre(体裁), text(段落用\n\n分隔), qs[4]}`；每题 `{q, opts[4], ans, skill(用的哪条诀窍), rat(解析)}`。体裁覆盖 记叙/广告/新闻/说明/议论/传记/游记/科普/历史。 |
| 单元 JSON 的 `cloze` | — | **完形填空**：35 单元 × 1 篇（约200词情感线记叙文）× 15 空 × 4 选项。`text` 内 `{1}`–`{15}` 为空位；每题 `{opts[4], ans, rat}`，rat 不引用选项字母（便于程序重排均衡答案，A:B:C:D=131:131:131:132）。 |
| 单元 JSON 的 `seven` | — | **七选五**：35 单元 × 1 篇说明文 × 5 空 + 7 选项（2 个多余）。`{text({1}–{5}), options[7], ans[5](选项下标,无重复), rats[5](钩子讲解)}`。 |
| `EXAM_TIPS_DB` | — | **每个单元专属**的解题诀窍。结构：`{ 'B1-1': { examTips:[{t,r,eg}×3], readingTips:[{t,r}×2] }, ... }`。35 单元，每单元 **3 条题型诀窍 + 2 条阅读诀窍**，与该单元的语法考点和课文体裁绑定。 |
| 单元 JSON 的 `questions`（原 `QUESTION_BANK`） | — | **题库**：35 单元 × 20 题 = 700 题选择题。每题 `{q, opts[4], ans(正确项下标), source, rat(解析)}`。答案分布均匀(A:B:C:D≈175:175:175:175)。 |
| `SRS_INTERVALS` | 3519 | 间隔重复(Leitner 5 盒)的天数间隔 `[0,1,3,7,15]`，index = box-1。 |
| `SRS_DAY` | 3520 | `24*60*60*1000`。 |

### 单元 JSON 里单个 word 的字段
```js
{ w:'challenge', m:'n./v.挑战', d:'face a challenge',          // w=单词 m=释义 d=用法/搭配
  ex:'Starting high school is a big challenge...',            // ex=英文例句
  exCn:'上高中…是一大挑战。' }                                  // exCn=中文翻译
```
> `ex`/`exCn` 全部 35 单元 350 词都已补齐。新增单词请保持这套字段。

---

## 6. 主要组件（除 `MockExam` 外，定义在 `src/app.jsx` 内）

| 组件 | 行号(约) | 职责 |
|---|---|---|
| `LoginScreen` | 3384 | 密码登录（见红线 §2）。 |
| `FlashcardCarousel` | 3431 | 互动卡片（3D 翻卡）。"不知道"的词会进 SRS 队列；结束有"去单词闯关测一测"按钮（`onGoPractice`）。 |
| `VocabDrill` | 3523 | **单词闯关**：基于间隔重复(SRS)的练习。默认**智能模式**——按单词记忆等级(盒级)自动走"记忆阶梯"`VOCAB_LADDER`：盒1 看词选义 → 盒2 看义选词 → 盒3 例句填空 → 盒4 拼写 → 盒5 听写（题型在 buildDeck 时冻结为 `_qt`，答错本组内退回最基础题型重练）。也可手动切 选择/拼写/听写。带记忆等级 5 点可视化。传入 `globalItems` 时变身**跨单元"今日复习"**模式（词条带 `_uk`）。答对升盒、答错回 1 盒。 |
| `GrammarFill` | — | **语法填空整篇仿真**：渲染单元的 `grammarFill`，行内输入框 + 交卷判分（多答案容错、大小写不敏感）+ 错空解析（正确答案+考点标签）。`onFinish(score)` 回写 `userData.grammarFill` 并打卡。 |
| `ReadingView` | — | **阅读理解**：渲染单元的 `reading`，整篇+4题选择，交卷后每题显示解析+"💡用的哪条诀窍"标签。成绩存 `userData.reading`。 |
| `ClozeView` | — | **完形填空**：渲染单元的 `cloze`，15 空 × 4 词选项，选中的词实时填入原文；交卷判分 + 错空线索解析。成绩存 `userData.cloze`。 |
| `SevenView` | — | **七选五**：渲染单元的 `seven`，正文空位与选项字母双向联动（选项标注被哪个空使用），交卷后标出多余项 + 按"三钩子"讲解。成绩存 `userData.seven`。 |
| `MockExam` | — | **限时模考**：在 `src/mock-exam.jsx` 复用当前单元四类题库，题库加载后开始计时。交卷后展示得分、正确率与逐题解析，已答错题进入当前账号错题库。 |
| `WritingView` | — | **写作宝典**：渲染 `WRITING_DB`（应用文模板/读后续写/写作心法 三个子页），句子可点读。 |
| `App` | 3908 | 根组件。登录、导航、所有 tab 的渲染与状态。含：打卡(`stampCheckin(c,kind)`分类计数嵌在各 setter 里)、连续天数(`streakDays`)、今日活动量(`todayAct`)、跨单元到期词(`dueReviewItems`)、到期错题(`dueMistakes`)、数据导出导入(`exportUserData`/`importUserData`)。 |

### 导航 tab（`navItems`）
`today`(今日任务，**登录默认落地页**) · `notes`(核心笔记) · `vocab`(单词闯关) · `grammarfill`(语法填空) · `cloze`(完形填空) · `seven`(七选五) · `reading`(阅读理解) · `gaokao`(重点练习→真题模式 `gaokaoquiz`) · `writing`(写作宝典) · `cards`(互动卡片) · `mistakes`(错题库) · `mastery`(进度，内含**弱点诊断**与**妈妈督学报告**)。另有不在导航里的 `review`(今日复习，由今日任务/笔记/闯关页入口进入)。

限时模考（`mockexam`）位于桌面侧栏或手机抽屉「练一练」。选 10 / 15 / 20 分钟，分别练 16 / 23 / 34 题；短档的语法和完形只留部分空，阅读和七选五保留整组。到时自动交卷，切换站内板块不暂停；刷新、关闭或退出登录会清空本轮。每题 1 分，正确率按整卷计算；未答题计零分但不入错题库，模考不改各单项练习成绩。阅读解析保留原选项字母，错题汇总附上文章原文。

### 错题 SRS（记忆曲线）
错题项带 `srsBox / srsDue / cleared`：做错入库 3 天后到期 → 错题练习答对进 7 天档 → 再答对 `cleared:true` 归档"已攻克"；答错任何一次重回 3 天档。错题练习的题目经 `mistakeId` 关联回写。旧数据无 `srsDue` 视为已到期。

---

## 7. 状态与持久化（重要：有个历史 bug 要小心）

- 单一 localStorage key：**`tt_all_users_v2`**（约 line 3045），存所有用户数据。
- 数据按用户分桶：`allUsersData[userPrefix]`，`userPrefix` = `'tangtang'` / `'mama'` / `'guest'`。
- 每个用户桶的字段：
  ```
  { progress:{}, cardLoop:{}, mistakes:[], vocab:{}, mastery:{}, checkins:{}, grammarFill:{}, reading:{}, cloze:{}, seven:{} }
  ```
  - `checkins` = 打卡记录 `{'2026-07-03': {vocab: 12, cards: 8, quiz: 5, grammarFill: 1}, ...}`（旧版值为 `true`，代码已兼容），由各 setter 里的 `stampCheckin(c, kind)` 自动分类计数——既算连续天数，也驱动"今日任务"的完成判定。
  - `grammarFill` = 语法填空成绩 `{'B1-1': {attempts, best, lastAt}}`。
  - `vocab` = SRS 记忆库，key 由 `vocabKey(unitKey, w)` = `` `${unitKey}::${w}` `` 生成，值 `{box, due, seen}`。
  - 互动卡片"不知道"的结果会**同步写进 `vocab`**（卡片与单词闯关共享记忆）。

### 🛡️ 学习进度防丢失（2026-11-30）
- **持久化存储**：`App` 挂载时调用 `requestPersistentStorage()`，若浏览器支持 `navigator.storage.persist()` 则申请持久化（已持久化则跳过），使空间紧张时浏览器不会自动清掉本站数据；不支持或被拒绝时静默跳过，不影响使用。
- **写入失败提示**：`useLocalStorage` 返回第三个值 `storageError`（`null` 或 `{kind:'quota'|'denied', at}`）。`setItem` 抛错时不再静默吞掉，页面底部（导航上方）固定浮出红色提示条（显示期间 `<main>` 底部留白加大，最后的按钮仍可滚到浮条上方点击）（空间已满 / 无痕或隐私模式两种中文文案），带「立即导出备份」和「知道了」。提示不阻断学习；点「知道了」后本轮不再弹，直到某次写入成功、之后再失败才重新出现。
- **定期备份提醒**：设备级 key **`tt_backup_meta_v1`** = `{lastExportAt, snoozedAt}`（不进导出文件）。只要本设备有任一用户的打卡记录，且距上次导出或上次「7 天后再提醒」满 7 天，今日任务页顶部出现琥珀色提醒卡，可一键导出（复用 `exportUserData`，导出后记录 `lastExportAt`）或延后 7 天。

### ⚠️ `useLocalStorage` 的闭包陷阱（已修，别改回去）
`useLocalStorage`（约 line 245）的 `setValue` **必须用函数式更新** `setStoredValue(prev => ...)`。
历史 bug：早期版本 `setValue` 闭包捕获了旧的 `storedValue`，导致同一事件里连续调用两个 setter（如同时更新 `mistakes` 和 `progress`）时，**后一个会覆盖前一个**。所有 `setXxxData` 都基于 `setAllUsersData(prev => ...)` 函数式更新，请保持这个模式。

---

## 8. 🛠️ 如何验证改动（每次改完都要做）

**修改 `src/app.jsx` 后，必须重新构建并提交 `hashed-assets/`、`index.html` 和 `sw.js` 的变更（包含旧产物的删除）。** 修改 HTML 类名、Tailwind 配置或依赖后也需重新构建。

```bash
# 编辑 src/app.jsx，然后安装锁定依赖并构建
npm ci && npm run build

# 本地打开 http://localhost:8080，检查登录与受影响功能
python3 -m http.server 8080

# 将改动源码、文档与生成产物一起提交（不要提交 node_modules）
git add src/app.jsx hashed-assets/ index.html sw.js README.md CLAUDE.md
```
- 构建成功只说明语法与打包通过；仍需用浏览器检查控制台、移动端排版与交互。Python 服务器不会读取 `_headers`，CSP 检查须使用支持该文件的服务器或注入等效响应头。
- 大批量数据改动（如给所有单元加字段）建议写一次性 Node 脚本做精确替换，再构建与检查数据结构。

### CI 与浏览器冒烟测试

GitHub Actions 在每个 PR 和推送到 `main` 时使用 Node.js 22 运行：按锁文件安装依赖并构建，确认已提交的哈希产物、`index.html` 和 `sw.js` 与构建结果一致，也检查新产物漏提交和旧产物未删除的情况。冒烟测试检查资源哈希及缓存响应头、PWA 清单和安装资源，并用 Chromium 验证首页、登录、今日任务、单元按需加载和离线练习，以及零控制台错误 / CSP 违规。`npm run test:sw` 另查 Service Worker 的缓存规则，以及新版本等待、手动激活、只刷新确认更新的标签页。测试只访问本地站点，读取仓库 `_headers`，不需要部署、线上账号资料或 CI 密钥。

```bash
npm ci && npm run build
git ls-files --error-unmatch index.html sw.js hashed-assets/*.js hashed-assets/*.css
# 构建产物已提交时，以下检查应通过（无新增、删除或修改）。
test -z "$(git status --porcelain --untracked-files=all -- index.html sw.js hashed-assets app.js tailwind.css)"
npx playwright install chromium
npm run test:smoke
npm run test:sw
```

如果 Linux 缺少 Chromium 的系统依赖，使用 `npx playwright install --with-deps chromium`。如有意修改了构建产物，请将更新后的文件与源文件一起提交，再检查与提交内容是否一致。

---

## 9. 解题诀窍手册（可打印）

`糖糖解题诀窍手册.html` / `.txt` 是从 `EXAM_TIPS_DB` + `UNIVERSAL_TIPS` 导出的可打印学习材料（HTML 版按七册分页、橙/红配色；TXT 版便于复制）。
**改了诀窍数据后，若用户要更新手册，需重新生成。** 生成脚本逻辑：从 `src/app.jsx` 提取 `EXAM_TIPS_DB` / `UNIVERSAL_TIPS`，从 `unit-data/<单元>.json` 读取标题，按"册→单元→题型诀窍/阅读诀窍→附录(通用诀窍)"结构拼 HTML/TXT。（生成器是临时脚本，未入库；按此结构即可复刻。）

## 9b. 图标

主屏幕图标用 **Python + Pillow** 程序化生成（高分辨率超采样后缩放）：深靛蓝→紫罗兰→暖玫红对角渐变 + 左上光源 + 暗角 + 顶部高光 + 立体圆角字母"T" + 投影 + 右上四角星 + 双层细圆环。全幅满版无透明（iOS 自己做圆角遮罩）。
- 生成方式：`pip install Pillow`，渲染 master 2048px，导出 180/192/512。
- 改图标后**文件名保持不变**（`apple-touch-icon.png`、`icon-192.png`、`icon-512.png` 和 `icon-maskable-*.png`），这样 `index.html` 和 `manifest.json` 的引用不用动。
- Maskable 图标使用不透明底色，字母 T 与星星放在中心直径 80% 的安全圆内；它们和通用图标一起预缓存，安装截图不预缓存。
- 更新 `icon-512.png` 后，用 Pillow 从它重新导出 16/32/48 像素的 `favicon.ico`（`bitmap_format="bmp"`），保留路径 `/favicon.ico`。
- ⚠️ iOS 对已添加到主屏的图标缓存极强：用户需**删除旧图标→重新"添加到主屏幕"**才能看到新图标。

---

## 10. 部署

- 目标平台：**Cloudflare Workers 静态资源**，配置见 `wrangler.jsonc`（静态资源目录 = 仓库根 `.`）。
- 根目录 `robots.txt` 以 `text/plain` 提供，Service Worker 不拦截。仓库规则 `User-agent: *` / `Allow: /` 允许常规搜索爬虫（包括 Baiduspider、PetalBot），并声明 `Sitemap: https://www.tangguo.us/sitemap.xml`。Cloudflare 的 AI Crawl Control / Managed robots.txt 可在仓库内容前插入更具体的规则；当前线上托管规则禁止这两个爬虫，通配允许无法覆盖它们。如线上内容与仓库不同，请在 Cloudflare 控制台检查托管规则及这两个爬虫的访问策略。
- **先本地 `npm ci && npm run build`，提交 `hashed-assets/`、`index.html` 和 `sw.js` 的变更，再按用户确认的 Git 流程部署到 main。** Cloudflare 直接服务已提交文件，不运行构建，不需要付费服务或构建分钟数。
- `.assetsignore` 排除源码、node_modules、包清单和 Tailwind 配置；`_headers` 提供安全与缓存响应头。运行时无需远程框架脚本或内联脚本（Service Worker 注册已并入 `src/main.js` → `hashed-assets/app.*.js`）；新增资源须与 CSP 和 SW 缓存策略一致。Cloudflare 在边缘为线上页面注入 Web Analytics 信标（`static.cloudflareinsights.com/beacon.min.js`，免费功能），仓库 HTML 里没有这段脚本；CSP 只为它放行上述两个域名，`sw.js` 对信标脚本直通不缓存。本站实测信标数据 POST 到同源 `/cdn-cgi/rum`（`'self'` 已允许），`cloudflareinsights.com` 是 Cloudflare 文档要求的默认上报地址。`style-src` 保留 `'unsafe-inline'`（因 `src/app.jsx` 有 10 处 React 内联 `style={{...}}` 含动态进度条宽度、`index.html` 保留基础 `<style>` 维持与 Tailwind 的层叠顺序、以及 `糖糖解题诀窍手册.html` 使用内联样式）。
- **HSTS 现状（2026-12-01 实测）**：`http://www.tangguo.us/` 和 `http://tangguo.us/` 均 301 重定向至 `https://www.tangguo.us/`，但 `https://www.tangguo.us/`（HTTP 200）与 `https://tangguo.us/`（HTTP 301）均未返回 `Strict-Transport-Security` 响应头。未在 `_headers` 中添加 HSTS（该文件不会覆盖根域名 301 跳转，且会同时作用于 `*.workers.dev` 预览地址）；如需启用，请在确认 `tangguo.us` 下所有子域名均支持 HTTPS 后，于 Cloudflare 控制台 **SSL/TLS → Edge Certificates → HTTP Strict Transport Security (HSTS)** 开启（免费功能）。

---

## 11. Git 工作流

- 仓库：`sheephess9527/tangtang-english`。
- 开发分支：`claude/website-security-logic-review-mqtmx6`。
- 实践中 `main` 与开发分支保持同步（提交到 `main` 后用 `git branch -f <dev> main` 再 `git push --force-with-lease` 同步开发分支）。
- 提交信息用中文、清晰描述「做了什么 + 为什么」。**未经用户明确要求，不要建 PR。**
- 容器是临时的：**任何想保留的产物都必须 commit + push**，否则会随容器回收丢失。

---

## 12. 已完成的功能（避免重复造轮子）

- ✅ 35 单元完整内容：核心词(含例句)、熟词生义、语法点、例句。
- ✅ 700 题题库（每单元 20 题，答案均匀分布，带解析）。
- ✅ **单词闯关 VocabDrill**：例句填空 + Leitner 5 盒间隔重复。
- ✅ **互动卡片**：3D 翻卡，"不知道"同步进 SRS；与单词闯关打通。
- ✅ **错题库**：做错自动入库、显示解析、可"重新练习所有错题"(选项洗牌)、可单题重练。错题练习模式下不会重复入库、不污染进度统计（`isMistakePractice` 标志）。
- ✅ **重点练习/真题模式**（`gaokaoquiz`）。
- ✅ **强化练习**：用真实题库题(洗牌)而非伪造干扰项。
- ✅ **每单元专属诀窍** + **通用诀窍折叠面板**（见 §5 的 `EXAM_TIPS_DB`/`UNIVERSAL_TIPS`）。
- ✅ **进度/掌握度** 可视化（`mastery` tab）+ **连续学习打卡**（🔥 streak，任何学习动作自动记录）。
- ✅ **PWA**：manifest + apple-touch-icon + 精致主屏图标，可"添加到主屏幕"像 App 一样用。
- ✅ **离线可用**：`sw.js` Service Worker 缓存页面、图标和本地 JS/CSS，首次成功加载后可断网打开。
- ✅ **新版本提示**：新版 Service Worker 等待时，页首显示「有新版本可用」；可点「稍后」继续练习。完成当前练习后再点「立即刷新」，因为未提交的答案可能丢失。首次安装不提示；即使其他标签页激活了新版，当前页也不会自动刷新。
- ✅ **写作宝典**（`writing` tab）：8 大类应用文模板 + 读后续写技巧与素材库（对应浙江卷 40 分写作）。
- ✅ **跨单元今日复习**（`review` tab）：汇总全书到期单词一键复习，SRS 真正闭环。
- ✅ **数据导出/导入**：侧边栏按钮，下载/恢复 JSON 备份，防 localStorage 丢失。
- ✅ **进度防丢失**：启动时申请持久化存储；写入失败显示中文提示条；今日任务页每 7 天提醒导出备份（§7）。
- ✅ **拼写/听写模式**：单词闯关三模式切换，拼写贴近真题语法填空（无选项），听写练听力基本功。
- ✅ **语法填空整篇仿真**（`grammarfill` tab）：35 篇短文 × 10 空，高考同款格式（给词变形+纯空格），输入判卷、多答案容错、错空带考点解析。
- ✅ **今日任务**（`today` tab，登录默认页）：每日清单（复习到期词/闯关10词/语法填空1篇/卡片1组/清到期错题），完成自动打勾，全完成点亮火苗。
- ✅ **错题记忆曲线**：错题 3 天后自动到期回炉，连对两次归档"已攻克"，到期错题在今日任务和错题库置顶提示。
- ✅ **阅读理解**（`reading` tab，**全部 35 单元**）：整篇（约165词）+ 4 题，判卷后每题标注"用的哪条诀窍"，把技巧落地成训练。体裁与题型按单元轮换，干扰项按高考套路设计。
- ✅ **弱点诊断**（进度页）：综合错题数/语法填空成绩/练习正确率，Top3 薄弱单元 + 考点 + 一键跳转（重学/重做/练错题）。
- ✅ **妈妈督学报告**（进度页，mama 账号）：糖糖本周学习天数、连续天数、答题正确率、待攻克错题、到期词，今日是否已学习。
- ✅ **完形填空**（`cloze` tab，35 篇）：高考同款 15 空记叙文，选中的词实时填入原文，错空带线索解析。
- ✅ **七选五**（`seven` tab，35 篇）：5 空 + 7 选项说明文，解析按三钩子（代词/关联词/话题词）讲定位。
- ✅ TTS 朗读（Web Speech API，0.85x 语速适配跟读）。

---

## 13. 约定与坑（Conventions & Gotchas）

1. **登录密码不能改**（§2）——最重要。
2. **保持本地预编译、静态部署架构**（§3）——不要恢复浏览器实时编译或引入不必要的服务器。
3. **改 `src/app.jsx` 后必须重新构建并提交产物及其引用的变更**（§8）。
4. **`useLocalStorage` 用函数式更新**（§7）——别引入闭包覆盖 bug。写入失败要通过 `storageError` 告诉用户，不要改回静默 `catch {}`。
5. **改静态资源要检查 `_headers` 的 CSP 与 SW 缓存版本**（§10）。
6. **改动 `unit-data/` 的单元或索引后，必须更新 `sw.js` 的缓存版本**，以便已缓存的离线内容更新。单元 JSON 不要重新内联到应用脚本。
7. **诀窍/内容面向中文母语者**：语气亲切、举例具体、给"怎么下手"的步骤，而不是抽象语法术语堆砌。糖糖是真实用户。
8. **图标改完文件名不变**，并提醒用户 iOS 缓存需重添（§9b）。
9. 内容里有中英文混排和单引号转义（如 `one\'s`），编辑字符串时注意转义。

---

## 14. 接手第一步建议

1. 读完本文件（尤其 §2 红线）。
2. `git log --oneline -20` 看最近做了什么。
3. 跑一次 §8 的生产构建，确认源码能够生成部署产物。
4. 想了解某功能：按 §5/§6 的行号直接跳到对应常量/组件。
5. 编辑 `src/app.jsx` → `npm ci && npm run build` → 浏览器检查 → commit 源码、产物与文档（中文信息）→ 按用户授权 push 当前分支，不自动推 main。

> 开发者寄语："找准单词记忆、短语掌握、句型掌握、阅读找答案的诀窍，反复利用好网站，就能快速提分。" 请带着"帮一个真实的高一学生提分"的目标来做每一处改动。

## 15. 更新日志

- **2026-12-01 · 新版本更新提示（优化项 7）**：由 `src/main.js` 检查已经等待的 Service Worker、监听新安装和控制器切换。常规更新等待用户点「立即刷新」，接管后只刷新发起操作的页面。从模考前的 v5–v9 单元缓存升级是例外：需要立即换用新格式的题库，但不会自动重载页面。Playwright 覆盖双标签页和旧缓存升级；`script-src` 保持不允许内联脚本。

- **2026-12-01 · 限时模考（优化项 13）**：新增四题型限时练习、到时自动交卷、逐题解析和错题库同步（重复错题重置回炉，不重复建卡）。将现有四类文章题库原样移入按需读取的单元 JSON，缩小初始脚本，保持离线支持和严格 CSP，不新增服务。

- **2026-12-01 · 站点地图与无脚本提示（优化项 11）**：将 `sitemap.xml` 的首页 `lastmod` 更新为 2026-12-01；首页在 JavaScript 禁用时显示中文提示，引导访客启用 JavaScript 并刷新，或换用新版浏览器。

- **2026-12-01 · 收紧 CSP 移除 `script-src 'unsafe-inline'` 并核查线上 HSTS（优化项 12）**：将 `index.html` 末尾唯一的 Service Worker 注册内联 `<script>` 移入 `src/main.js`（随 `hashed-assets/app.*.js` 打包，支持 `readyState === 'complete'` 兜底），在 `_headers` 中将 `script-src` 收紧为 `'self' https://static.cloudflareinsights.com`（移除 `'unsafe-inline'`，继续保留 Cloudflare Web Analytics 与 `connect-src 'self' https://cloudflareinsights.com`）。检查 `style-src`：`src/app.jsx` 含 10 处 React `style={{...}}`（其中 8 处为进度条动态百分比宽度，另 2 处为背景变量与底部安全区），同时 `index.html` 保留基础 `<style>` 维持与 `tailwind.css` 的层叠顺序、`糖糖解题诀窍手册.html` 为独立内联样式文档，因此 `style-src` 保留 `'self' 'unsafe-inline'`。实测线上 `https://www.tangguo.us/`（200）与 `https://tangguo.us/`（301）均无 `Strict-Transport-Security` 响应头（HTTP→HTTPS 301 正常），建议确认子域覆盖后在 Cloudflare 控制台开启 HSTS。验证：`npm run build`、`npm run test:smoke`（全过，新增 `script-src` 不含 `'unsafe-inline'` 且保留统计域名断言）、`npm run test:sw`（通过），以及 Playwright 注入 Cloudflare 信标脚本遍历核心页面 0 条 CSP 违规、手动注入内联脚本被 `script-src-elem: inline` 拦截。

- **2026-12-01 · JS/CSS 内容哈希与缓存**：构建生成 `hashed-assets/`，同步更新页面引用、SW 预缓存路径和缓存名后缀，并移除旧产物。Cloudflare 将哈希资源标为一年不可变缓存，页面和 SW 仍须重新验证；CI 检查提交产物与重新构建的结果一致。
- **2026-11-30 · PWA 安装素材**：清单固定 `id: "/"`，分开声明通用图标和抗裁切图标，并加入手机、桌面实拍 WebP 截图（各约 33 KB），供浏览器丰富安装界面；冒烟测试覆盖清单、启动页及安装图片的 HTTP 200 响应。

- **2026-11-30 · 浏览器标签页图标**：从现有站点图标生成 `/favicon.ico`，避免浏览器请求该路径时收到 404；首页显式引用，Service Worker 将其加入预缓存，冒烟测试检查 HTTP 200、图标 MIME 类型与 ICO 文件签名。

- **2026-11-30 · Service Worker 缓存上限与清理死代码**：此前 `sw.js` 按完整网址（含查询串）缓存每个同源响应，`?utm=…`、`?v=…` 会把同一文件存成无数份，404 等失败响应也会写入，缓存无上限；另有一段跨域"缓存优先"分支，在 CDN 移除后已不会命中（站点运行时的跨域请求只有已直通的有道音频和统计信标）。现在：跨域请求统一直通；缓存键为 `origin + pathname`；只缓存 `ok` 响应；预缓存清单和单元 JSON 以外的运行时条目上限 `RUNTIME_MAX_ENTRIES = 30`，超出删最早写入的；缓存版本升到 `tt-cache-v6-capped`，激活时删除旧缓存。`/robots.txt` 直通、HTML 预缓存的 `Accept: text/html`、导航约 3 秒回退不变。验证：`npm run build`、`npm run test:smoke`、新增 `npm run test:sw`（45 个不同同源资源后只剩最新 30 条、20 次 `/app.js?v=N` 只留一条无查询串键、预缓存保留；旧版 `sw.js` 下该测试失败）。

- **2026-11-30 · 离线单元缓存补漏**：后续在线导航在后台补齐安装时漏下的单元；其他单元加载失败不会阻塞当前笔记、闯关、错题库或已有进度。未缓存原题的错题仍可用本地保存的选项练习；缺失单元中的到期词在今日路线里保留为待复习，联网后可重试。

- **2026-11-30 · 单元题库按需加载（优化项 5）**：原 `UNIT_DB` / `QUESTION_BANK` 无损拆成 35 份同源 JSON（700 道精选题），登录首屏不解析这些内容。今日路线、跨单元复习、通关测、错题回炉和学习报告仅加载所需单元；加载失败可重试。Service Worker 安装时分批预缓存单元 JSON，预缓存完成后离线也能打开未访问过的单元。无需新增后端或 Cloudflare 付费功能。验证：`npm run build`、`npm run test:smoke`（3 项通过，涵盖按需加载、失败重试、离线复习和精选题）。

  本地移动 Lighthouse 13.6.0 / Chromium 159，默认模拟限速（CPU 4×），同一机器同一静态服务器配置（未启用 HTTP 压缩），未登录冷启动，各 3 次取中位数。对照为拆分前的 `00052cf` 与首次拆分的 `782e79f`：

  | 指标 | 拆分前 | 拆分后 |
  |---|---:|---:|
  | `app.js` 原始字节 | 1,337,619 | 893,049（−33.2%） |
  | `app.js` gzip 字节 | 399,565 | 278,966（−30.2%） |
  | Performance | 97 | 99 |
  | FCP / LCP | 1.05 s / 1.05 s | 1.05 s / 1.05 s |
  | TBT | 178 ms | 115 ms（−35.4%） |
  | Speed Index | 3.53 s | 2.27 s |
  | CLS | 0 | 0 |
  | 首屏总传输字节 | 1,399,159 | 954,630 |

  TBT 三次分别为 178 / 263 / 150 ms 与 189 / 66 / 115 ms，本地数据并非线上承诺。首屏页面未请求单元 JSON；离线预缓存仍会在后台下载全部单元。

- **2026-11-30 · 学习进度防丢失**：学习数据只在浏览器 `localStorage` 里，此前写入失败被静默吞掉，用户不知道进度没存上。现在：①启动时安全调用 `navigator.storage.persist()` 申请持久化存储；②`useLocalStorage` 写入失败时在底部导航上方固定浮出非阻断中文提示条（区分空间已满 / 无痕或隐私模式），可立即导出备份；③今日任务页在有学习记录且满 7 天未导出/未延后时提醒导出备份，可「7 天后再提醒」，状态存设备级 `tt_backup_meta_v1`。验证：`npm run build`；Playwright + Chromium 手机/桌面视口检查 `persist` 被调用、无数据不提醒、有数据提醒、延后与刷新后隐藏、8 天后重现、导出下载并隐藏；把 `Storage.prototype.setItem` 改成抛 `QuotaExceededError` / `SecurityError` 并删除 `navigator.storage` 后，提示条与文案正确、导出仍可下载、「知道了」可关闭、应用无报错照常使用。

- **2026-11-30 · 弱网导航约 3 秒回退缓存**：本站导航仍优先取网络；约 3 秒未收到响应时，依次尝试该网址、`/`、`/index.html` 的缓存，均未命中则继续等网络。缓存命中若来自重定向，则以原正文与响应头构造可直接用于导航的响应。后台收到成功的导航响应后仍更新缓存，供下次访问使用。非导航资源策略、Cloudflare Web Analytics 信标直通及 HTML 预缓存不变。

- **2026-11-30 · 搜索爬虫规则**：新增仓库管理的 `robots.txt`，允许搜索抓取并指向站点地图；Service Worker 对该路径直通，避免离线时返回首页。

- **2026-11-23 · 搜索摘要与分享卡片**：首页增加中文描述、规范网址 `https://www.tangguo.us/`、Open Graph 与 Twitter 大图卡片。两种卡片共用本站的 `og-image.jpg`，无需调整 CSP、SW 预缓存或静态资源排除规则。预览环境验证时直接检查预览站的 `/og-image.jpg`；元数据仍指向正式域名。

- **2026-11-23 · SW 预缓存不再让刷新丢失统计信标**：CSP 放行后线上复核发现，只有首访会加载 Web Analytics 信标，SW 接管后的刷新和再访都没有。原因：Cloudflare 只给 `Accept` 含 `text/html` 的请求注入信标，两种响应 ETag 相同且无 `Vary: Accept`；SW 安装时 `cache.add('/')` 用默认 `Accept: */*` 取到无信标首页并写进浏览器 HTTP 缓存，之后导航网络优先请求得到 304，复用的正是这份无信标正文，回访用户统计因此丢失。`sw.js` 预缓存改为 `new Request(u, { cache: 'reload', headers: { Accept: 'text/html' } })`（非 HTML 资源不加 Accept）。验证：本地 Node 反向代理到线上（Cloudflare 照常注入）并替换 `sw.js`，旧版刷新/再访 3 次均无信标；新版首访、两次刷新、再访均有信标，0 条 CSP 违规，`0825` 登录正常；旧 SW 用户在新 SW 安装后的下一次刷新即恢复。Playwright `route` 会禁用 HTTP 缓存，不能用它复现此问题。

- **2026-11-23 · CSP 放行 Cloudflare Web Analytics**：线上 Cloudflare 自动注入的 `beacon.min.js` 被 CSP `script-src` 拦截，每次打开页面控制台报 CSP 违规，统计数据也收不到。`_headers` 只在 `script-src` 加 `https://static.cloudflareinsights.com`、在 `connect-src` 加 `https://cloudflareinsights.com`，其余指令不变（仍无 unsafe-eval、无其他 CDN）。`sw.js` 对信标脚本直通：否则 SW 接管页面后用 `fetch` 取脚本会受 SW 自身 `connect-src` 约束而失败。验证：Playwright + Chrome 打开线上页面并把响应 CSP 替换为新值，信标脚本 200、`/cdn-cgi/rum` POST 204、0 条 CSP 违规，`0825` 登录后今日任务正常；本地 `wrangler dev`（读取 `_headers`）注入同一信标标签，首访与 SW 接管后的二次访问均无 CSP 违规。

- **2026-11-23 · 手机端预编译与首屏绘制修正**：应用和 React 预打包为本地脚本、Tailwind 预生成样式，不再在手机上实时编译或下载框架脚本。登录渐入动画起始透明度由 0 改为 0.01，保留淡入效果，同时避免 Chromium 未记录 FCP 的绘制计时问题；原版登录界面并非一直不可见。修改 `src/app.jsx` 后须重新构建并提交 `app.js` / `tailwind.css`，Cloudflare 只服务提交产物，不需要付费服务或构建分钟数。

  Lighthouse 13.6.0 / 本地 Playwright Chromium 153.0.8010.12，默认移动设备与模拟限速（CPU 4×），每个目标独立测 3 次，**下表各列取中位数**（未登录冷启动）：

  | 目标 | Performance | FCP | LCP | TBT | Speed Index | CLS | 总传输字节 |
  |---|---:|---:|---:|---:|---:|---:|---:|
  | 线上旧版 | 27 | 8.43 s | 8.43 s | 9,949.5 ms | 8.51 s | 0.02347 | 1,239,922 |
  | 本地旧 main | 28 | 7.99 s | 7.99 s | 9,979.5 ms | 8.11 s | 0.02030 | 1,156,905 |
  | 本地预编译新版 | 90 | 0.75 s | 0.75 s | 429.5 ms | 1.73 s | 0 | 358,005 |

  本地对照使用支持 Brotli/gzip、读取各版本 `_headers` 的 Node 静态服务器。新版三次分数为 90/96/80，存在运行波动；本地与线上传输环境不同，**不承诺部署后固定得到 90 分**。9 份 HTML/JSON 报告和分数摘要截图位于 `~/tt-lh/mobile-{live,old,new}-{1,2,3}.report.{html,json}` / `*.summary.png`；调查用 PerformanceObserver 数据与 Playwright trace 同存该目录。登录页复核仅 25 像素差异、通道差值不超过 1/255，无可见版式变化。
