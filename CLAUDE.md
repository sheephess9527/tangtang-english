# CLAUDE.md

本文件是每次会话自动加载的操作指南 + 项目全景 + 更新日志。任何 AI 接手本项目，先读完本文件即可掌握网站现状、约束与历史。完整背景另见 `README.md`。

## 🔴 给任何 AI 的第一条指令：改完必须更新本文件（最高优先级，无例外）
- **不管你做了什么修改——加功能、修 bug、改文案、调样式、重构、删代码——完成后都必须同步更新 CLAUDE.md**，并和代码放在同一个 commit 里。
- 具体要更新：①「功能全景」（新增/改动/删除的模块）②「更新日志」（在顶部追加一条：日期缩写 + 做了什么 + 为什么）③受影响的「关键数据/组件位置」「存储桶」「设计原则」等小节。行号会随代码增删而漂移，更新时用 grep 复核后再写。
- 这条规则本身也不许删。它是本项目多 AI/多会话协作不失忆的唯一保证——上一个 AI 偷懒不写，下一个 AI 就得从 14000 行里重新考古。
- 判断标准：如果你的改动会让本文件现有的任何一句话变得不准确，就必须改到准确为止。

## 项目一句话
`糖糖提分通`：一位父亲为女儿"糖糖"做的 **React PWA** 英语提分工具。应用源码集中在 `src/app.jsx`，`index.html` 保留页面壳与内联样式。线上 https://www.tangguo.us/ ，由 Cloudflare 从 `main` 分支自动部署；构建产物随代码提交。

## 学情（2026-09 更新，据家长确认）
- **浙江 · 高二 · 英语偏弱**（此前记为高一，2026 秋季学年起为高二）。人教版教材，网站作为校内学习的补充。
- 远期目标：高考英语尽量只扣 10 分左右（按 150 满分口径约 140）。**具体考试年份、当前分数、分项失分尚未确认**——正常学制推算约 2028 年高考，待核实。
- 因此：不要在文案里承诺提分幅度；不要把旧年份的命题习惯当作未来考试规律；"浙江卷"相关表述应可核对（浙江省教育考试院 https://www.zjzs.net/col/col17/ ）。

## 功能全景（当前网站做了什么，按用户动线）
- **无脚本提示**：禁用 JavaScript 时，首页 `index.html` 的 `<noscript>` 显示中文提示，引导访客启用 JavaScript 并刷新，或换用新版浏览器。
- **弱网与离线打开**：首次成功加载后，页面可离线打开；导航优先用网络，等待约 3 秒后可回退到该网址或首页的缓存，没有缓存则继续等网络。离线缓存有上限（预缓存和单元 JSON 以外最多 30 条，同一文件不因查询串重复存）。
- **PWA 安装**：清单用 `id: "/"` 保持安装身份稳定，提供独立的通用与抗裁切图标；支持丰富安装界面的浏览器可按需展示手机今日任务和桌面单词闯关截图。
- **新版本提示**：新版 Service Worker 就绪后页首显示可关闭的中文提示，提醒先完成当前练习；只有点「立即刷新」的标签页会重载。首次安装不提示，其他标签页接管新版也不会打断当前练习。
- **单元内容按需加载**：登录首屏只带单元索引；进入学习后按当前功能加载所需单元的笔记与题库。核心单元加载失败可重试；跨单元复习、薄弱单元和报告的补充内容按需加载，缺失时不阻塞页面。错题库可直接使用本地保存的错题。Service Worker 安装时分批预缓存全部 35 单元，完成后未打开过的单元也可离线学习。
- **搜索与分享**：首页 `index.html` 的 `<head>` 提供中文搜索摘要、规范网址及 Open Graph / Twitter 大图卡片；卡片图 `og-image.jpg` 仅供分享抓取，不参与首屏加载或 SW 预缓存。仓库根目录的 `robots.txt` 允许常规搜索爬虫（包括 Baiduspider、PetalBot），并声明 `Sitemap: https://www.tangguo.us/sitemap.xml`。
- **浏览器标签页图标**：首页显式引用 `/favicon.ico`；与 PWA / iOS 主屏幕图标使用同一设计。
- **登录（4 账号，数据各自隔离）**：`0825`糖糖（主用户）· `0315`妈妈（督学报告）· `9999`爸爸（独立试用）· `0000`管理员（全账户总览）。
- **预编译静态资源**：React 与应用打包为本地 JS，Tailwind CLI 生成 CSS；两者使用内容哈希文件名，可在浏览器缓存一年，页面和 SW 仍须重新验证。手机不再执行 Babel 或下载 React/Tailwind CDN 脚本，学习功能和账号保持不变。本地移动 Lighthouse 三次中位数 90 分（旧 main 28、线上旧版 27），测量口径与完整指标见 README §15，不等同于线上部署后的保证值。
- **持续集成**：PR 与推送到 `main` 时检查提交的构建产物是否最新，验证 PWA 清单及安装资源，并用 Chromium 对首页、登录、今日任务、单元按需加载和离线练习执行冒烟测试，另测 Service Worker 缓存上限。
- **今日任务（落地页 = 每日自适应学习路线）**：登录默认页。按糖糖的真实数据自动排 6-7 步：①温故到期单元 ②复习到期旧词 ③学新词 ④补薄弱语法点 ⑤针对性练习（错题优先）⑥**今日题型轮换**（周一完形/周二七选五/周三阅读/周四精听/周五续写训练/周六词块/周日卡片）⑦1 分钟总结。每步可展开看"为什么安排/今天最需要/完成后/明天会怎样"。底部「看得见的成长」面板（学过词/牢固词/攻克错题/连续天数/达标单元）+「本周板块覆盖」7 格打勾。
- **学一学**：核心笔记（单元词汇 w/m/d/ex + 语法 + 例句，单词行有"档案"入口）· 词块工坊（一个词四层：含义→搭配→例句→自己造句，存"我的好句本"）· 互动卡片 · 写作宝典（含**续写训练**+应用文训练两个四步训练器、应用文模板、续写素材、写作心法）。
- **练一练**：单词闯关（记忆阶梯智能配题型）· 句子精听（变速+听主旨+抓细节+逐句对照）· 语法填空 35 篇 · 完形 35 篇 · 七选五 35 篇 · 阅读 35 单元 · **限时模考**（当前单元四题型，10/15/20 分钟，自动交卷、逐题解析、错题回炉）· 重点练习（=单元综合测验，含预热卡/当轮复现/错因标注/连错退阶/一句话解析）。
- **查漏补缺**：错题库 2.0（记忆曲线回炉 + 知识点归集 + 遮答案自测 + 举一反三变式题 + 筛选置顶 + 汇总导出）· 进度页（单元掌握清单/掌握度%/通关测徽章/基础分级/弱点诊断/本周错因分析/督学报告/管理员总览）。
- **掌握闭环**：单元通关测（80% 点亮徽章）→ 通关后 3/7/15 天温故抽查 → 今日路线自动置顶提醒。
- **发音**：任意英文可点读，三层兜底（系统本地语音 → 有道在线发音 → 提示条）。
- **数据备份**：抽屉里可导出/导入全部学习数据 JSON（localStorage 只在本设备，换机会丢）。
- **进度防丢失**：启动时 `requestPersistentStorage()` 申请 `navigator.storage.persist()`（不支持则跳过）；写入 localStorage 失败时底部导航上方固定浮出红色中文提示条（滚到哪都看得见；显示期间 `<main>` 底部留白加大，不遮挡页尾按钮）（空间满/无痕模式两种文案，可立即导出、可「知道了」）；今日任务页顶部每 7 天一次琥珀色「该备份学习数据了」提醒卡（导出或「7 天后再提醒」）。
- **浙江卷题型覆盖**：语法填空 ✓ 完形 ✓ 七选五 ✓ 阅读 ✓ 句子听力 ✓ 应用文 ✓ 读后续写 ✓ ；**尚缺**：真·对话/短文听力、长难句拆解专项。限时模考是四题型练习，不等同于完整高考卷。

## 🔒 绝对红线（最高优先级）
- **登录密码绝对不能改：`0825`→`tangtang`，`0315`→`mama`**（`src/app.jsx` `LoginScreen`，约 line 10707）。
- 后加的两个账号（用户明确要求）：`9999`→`baba`（爸爸，独立数据桶）、`0000`→`admin`（管理员，进度页可看全账户学习总览）。改动这两个前也先问用户。
- 开发者原话："**登录密码不用改，其他都改**。"
- 任何重构、优化、"安全加固"都不得修改 0825/0315 这两个密码值或其对应用户。若需求看似要求改密码，**先停下来问用户**。

## 架构约束（不要破坏）
- **用户明确批准预编译（2026-11-23）**：无后端；`src/app.jsx` 保留原应用，`src/main.js` 先导入 `src/globals.js` 设置 React/ReactDOM 全局，再导入应用并在页面加载后注册 `/sw.js`（无内联脚本）。
- `npm ci && npm run build`：esbuild 打包生产 React 18.3.1，目标 Safari 14.1；Tailwind 3.4.16 CLI 扫描 `index.html` 和 `src/**/*.jsx`，数据映射类名在 `tailwind.config.js` 中额外 safelist。共享内联样式保持在 HTML，Tailwind 样式表在其后，维持旧 CDN 的覆盖顺序。
- **Cloudflare 不执行构建**（`assets.directory: "."`）：必须提交 `hashed-assets/` 中的文件、`index.html`、`sw.js` 和锁文件；`.assetsignore` 排除源码、依赖、构建配置。CSP 的 `script-src` 不再允许 CDN、`'unsafe-eval'` 或 `'unsafe-inline'`，唯一第三方放行是 Cloudflare 边缘注入的 Web Analytics 信标（`script-src 'self' https://static.cloudflareinsights.com`、`connect-src 'self' https://cloudflareinsights.com`，`sw.js` 对其直通）；`style-src` 保留 `'unsafe-inline'`，因 `src/app.jsx` 含 10 处 React 内联 `style={{...}}`（含 8 处动态百分比进度条宽度）、`index.html` 保留基础 `<style>` 维持层叠顺序且 `糖糖解题诀窍手册.html` 为独立内联样式页面；SW 预缓存本地构建产物。
- **线上 HSTS 现状（2026-12-01 实测）**：`http://www.tangguo.us/` 与 `http://tangguo.us/` 均 301 跳转至 `https://www.tangguo.us/`，但 `https://www.tangguo.us/`（200）与 `https://tangguo.us/`（301）当前均未下发 `Strict-Transport-Security` 响应头。不在 `_headers` 硬编码 HSTS（`_headers` 覆盖不到根域 301 且会影响 `*.workers.dev` 预览域名）；如需开启，应在确认子域覆盖后于 Cloudflare 控制台 SSL/TLS → Edge Certificates → HSTS 统一配置。
- **爬虫规则**：`/robots.txt` 由 Cloudflare 以纯文本服务，`sw.js` 对其直通。AI Crawl Control / Managed robots.txt 可在文件前插入托管规则；若线上结果与仓库不同，检查控制台设置（包括 Baiduspider、PetalBot 的访问策略）。
- **修改 `src/app.jsx` 后，必须重新构建并提交产物及引用的变更**：编辑源码 → `npm ci && npm run build` → 浏览器检查 → 同一提交包含源码、`hashed-assets/`（含旧产物的删除）、`index.html`、`sw.js` 的变更和文档。Cloudflare 不替你构建，无需付费服务或构建分钟数。

## 改完必做：生产构建校验（否则线上白屏）
```bash
npm ci
npm run build
```

## CI 与无头浏览器验证
`.github/workflows/ci.yml` 使用 Node.js 22 构建，检查哈希产物、`index.html` 和 `sw.js` 是否与提交一致（包括漏提交和已过时的文件）。本地运行 `npm ci && npm run build` 后，用 `npx playwright install chromium` 安装浏览器，再运行 `npm run test:smoke`。测试自动启动本地服务，读取 `_headers`，检查哈希和缓存响应头、PWA 清单及安装资源、首页、今日任务、单元按需加载和离线练习、控制台和 CSP，不部署站点。`npm run test:sw`（`tests/sw-cache.spec.js`，CI 也跑）检查 SW 缓存键去查询串、运行时条目上限与预缓存保留。其他功能及布局仍需单独验证；Python 静态服务器不会自动发送 `_headers` 中的响应头。

## 关键数据/组件位置（行号约值，改前用 grep 复核）
- SW 更新：`src/main.js` 的 `watchServiceWorkerUpdates` 检查等待中的新版并监听 `controllerchange`；`index.html` 存放默认隐藏的提示条。`sw.js` 通常只在收到 `SKIP_WAITING` 后跳过等待；从模考前的 v5–v9 单元缓存迁移时直接激活新版，但不自动重载页面。测试在 `tests/sw-cache.spec.js`（`npm run test:sw`）。
- 静态产物：`src/build.js` 以最终字节生成 SHA-256 文件名（前 16 位），同步更新页面引用、SW 预缓存路径及缓存名的哈希后缀。只有 `hashed-assets/` 中的哈希产物使用 `public, max-age=31536000, immutable`；`/`、`/index.html`、`/sw.js` 使用 `no-cache`。只改单元数据等非 JS/CSS 预缓存内容时，仍须手动提高 `sw.js` 的版本数字。
- 单元数据：`unit-data/<单元>.json` 存 35 单元学习内容（`words` 含 w/m/d/ex/exCn）、700 道精选题（`questions`，无 meta/难度字段）及四套文章题库（`grammarFill` 空格带 tag、`reading` 题带 skill、`cloze`、`seven`）。原内联数据库已迁出。`unit-data/index.json` 共用于应用与 SW；`src/unit-data.js` 管理单元读取和缓存；`src/app.jsx` 的 `useRequiredUnits` / `useUnitAction` 协调界面和练习操作。
- 其他数据仍在 `src/app.jsx`：`WRITING_DB` 写作宝典 · `EXAM_TIPS_DB` 每单元诀窍 · `SRS_INTERVALS` · `VOCAB_LADDER` 单词记忆阶梯 · `MISTAKE_CAUSES` 错因六分类 · `WRITING_TRAIN_DB` 写作四步训练3套。行号会漂移，用 rg 按符号定位。
- 限时模考：`src/mock-exam.jsx` 的 `MockExam` 点开始才读取当前单元，加载后冻结题目和截止时间；切换板块隐藏界面但不停表，刷新/登出不保留本轮。得分与正确率按全卷每题 1 分（未答计零），不改各单项成绩。`syncMockMistakes` 只同步已答错题，按单元+题型+题号的 `mockKey` 去重，在既有错题桶保存原文语境和选择项供错题自测、回炉。
- 组件：`LoginScreen` · `FlashcardCarousel` · `VocabDrill`(智能模式按盒1-5配题型，globalItems=跨单元今日复习) · `GrammarFill` · `ReadingView` · `ClozeView` · `SevenView` · `WritingView`(secTabs：续写训练/应用文训练/应用文模板/续写素材/写作心法) · `XuxieTrainer`(读后续写四步训练，数据 `XUXIE_TRAIN_DB`：读懂原文→抓伏笔→定走向→句子升格→谋篇成段→对照范文，打卡复用 writingTrain) · `WRITING_TRAIN_DB`(应用文四步训练) · `ChunkWorkshop`(词块工坊：含义→搭配→例句→造句，好句本存 mySentences) · `ListeningView`(句子精听：变速/主旨/细节/对照) · `App`（行号会漂，改前 grep）
- 动态出题器(10537 起)：`buildThemeMeaningQ/buildContextWordQ/buildCollocationQ/buildGrammarInContextQ/buildGrammarErrorQ/buildSentenceInferenceQ/buildWritingStrategyQ`，产出带 `meta:{type,data}`；`buildReinforcementQs(meta)` 强化小题。**题库题 meta 为 null**——所有依赖 meta 的功能都要有兜底（现有兜底：从题干/选项文本匹配本单元单词）。
- 测验流程(App 内)：`startQuiz` 出预热卡(showWarmup 考点速览) → `handleAnswer`(答错：建错题卡+当轮复现 `_retry`≤2 不计分不入库、wrongStreak 连错计数) → 解析区(一句话记住+折叠详解、错因标注 `setMistakeCause`、连错≥2 退阶提示、下一题延迟2秒 nextReady) → `nextQuestion` 结算(分母只算非 `_retry` 题)。
- 掌握体系：`unitTier`(补基础/跟教材/本单元扎实评级，数据不足返回 null) · `unitMasteryPercent`(**无任何作答记录返回 `null` → 显示"未评估"**；只把练过的维度按权重归一化，词汇40/语法填空25/正确率20/错题清零15) · `keyWatchWords` 盯防词 · `startPassExam` 单元通关测(12题80%达标，存 unitCert 桶) · `startUnitReview` 温故抽查(通关后3/7/15天，dueUnitReviews 驱动今日路线置顶卡) · 单词档案弹窗 `dossier`。
- 错题体系：SRS(`srsBox/srsDue/cleared/clearedAt`，新错3天回炉/回炉答对进7天档/回炉答错次日再来+当轮复现/连对两次攻克) · **同题不重复建卡**（再错重置现有卡+`lapses`+1，含已攻克的复活）· 复现题 `_retry` 不写 SRS · 错因 `cause` 字段 · `buildMistakeReport/copyMistakeReport/exportMistakeReport` 汇总复制/导出TXT · 进度页"本周错因分析"。
- 错题考点识别 `mistakePointOf`（精准级联，勿退回只匹配题干词）：meta 直读 → ①解析含"搭配"且定位到词=搭配类 → ②单元语法标题/语法填空tag 关键词与解析打分（`pointTokens` 中文滑窗二字+英文≥4字母+字面 -ed/-ing，`scoreTokens` 强术语+2 阈值2）→ ②b `GRAMMAR_RULES` 通用措辞模式兜底 → ③选项>解析>题干顺序匹配单元词=词义类 → ④待归类。举一反三 `pointVariantQs`：语法类优先用 `buildGrammarAppQ` 把语法填空同考点的空抠成单句应用题（`matchFillIdxs`/`grammarFillSentence`，不用 lookbehind 兼容老 Safari）；`startSimilarPractice`/`startVariantCheck` 共用。
- 错题库 UI 约定：卡片默认折叠+**遮答案自测**（先想再翻，主动回忆是错题本的核心价值，勿改回答案直接外露）· 到期在前、`lapses` 多的置顶（🔥错N次徽章）· 单元/错因筛选 chips · 预告条(今天/明天/7天/攻克率) · 删除有 confirm。
- **今日题型轮换 `WEEK_ROTATION`**（模块级常量，紧跟 `MISTAKE_CAUSES`）：7 条按 `day`(0=周日) 排的板块，字段 `tab/kind/need/label/emoji/why/todo/gain`，可选 `sec` 用于深链写作宝典子页。`rotationOfToday()` 取当天那条；完成态 = `todayAct[kind] >= need`。**设计意图：糖糖只跟今日路线走，抽屉里的模块她不会主动点开——轮换是让已建成模块真正到达她的唯一通道，别把这一步从路线里去掉。** 深链用 `writingInitSec` state → `WritingView` 的 `initialSec` prop，离开 writing tab 时自动清空（否则会一直被顶到续写训练）。
- 今日任务页 = 自适应路线（温故卡→到期词→新词→薄弱语法点→针对性练习→今日题型轮换→总结）+ 成长面板（含本周板块覆盖 7 格）；完成态由 `checkins[今天]` 分类计数驱动（kind：quiz/cards/vocab/grammarFill/mistakes/reading/cloze/seven/chunks/listening/writingTrain/summary/unitCert，`stampCheckin` 累加；只打卡不动数据用 `stampOnlyCheckin`）。
- 发音三层：`speakText(text, rate)` 唯一入口 → ①系统语音合成（**优先 localService 本地语音**——Chrome 的 Google 网络语音在国内静默无声；忽略 canceled/interrupted 伪错误；规避 cancel/speak 竞态）→ ②失败自动切有道在线发音 `playFallbackAudio`（dict.youdao.com/dictvoice，`_headers` CSP 的 media-src 已白名单、sw.js 对该域直通不缓存，失败过一次本会话直走此通道）→ ③都不行才弹 audioTip。`playAudio` 是 0.85 速薄封装。**不要**回退成"cancel 后立即 speak"或"不分本地/网络随便挑语音"的写法。
- 35 单元 = 7 册×5：key 形如 `B1-1`…`S4-5`。`sw.js` 离线缓存页面、本地 JS/CSS、图标和单元 JSON；导航回退缓存后，`event.waitUntil` 仍让成功的网络响应更新缓存。单元数据缓存优先，改动 JSON 或索引后必须更新 SW 缓存版本。跨域请求一律直通（有道音频、统计信标；新增第三方资源无需再加 SW 例外，但仍要改 CSP）；运行时缓存经 `putRuntime`：键 `cacheKey` = origin+pathname（去查询串，单元 JSON 也按此键）、只存 `ok` 响应、预缓存清单和单元 JSON（`isPinned`）以外最多 `RUNTIME_MAX_ENTRIES`(30) 条，超出删最早写入的。预缓存必须走 `precacheRequest`（`cache: 'reload'`，HTML 带 `Accept: text/html`），否则会把无统计信标的首页写进 HTTP 缓存。

## 状态/存储坑
- 学习数据单一 localStorage key `tt_all_users_v2`；另有设备级 `tt_backup_meta_v1` = `{lastExportAt, snoozedAt}` 只管备份提醒，不进导出文件；按用户分桶 `{progress,cardLoop,mistakes,vocab,mastery,checkins,grammarFill,reading,cloze,seven,listening,mySentences,unitCert}`。
- **`useLocalStorage`(约 line 41) 必须用函数式更新 `setStoredValue(prev=>...)`**。它返回 `[value, setValue, storageError]`；写入失败分类见 `storageErrorKind`，错误状态用 `setTimeout` 推迟设置（更新器在渲染阶段执行，不能直接 setState）。**不要改回静默 `catch (e) {}`**——用户必须知道进度没存上。历史 bug：闭包捕获旧值导致同一事件里后一个 setter 覆盖前一个。所有 `setXxxData` 都基于 `setAllUsersData(prev=>...)`，保持此模式。
- 数据只在本设备浏览器里：妈妈/管理员报告只能看同设备数据；换机/清缓存会丢，导出备份功能在抽屉里。

## UI 约定
- 手机端主导航是**底部 5 tab**（今日/单词/语法/阅读/错题）；其余功能走右上角抽屉（学一学：笔记/词块工坊/卡片/写作，练一练：单词/精听/语法填空/完形/七选五/阅读/限时模考/重点练习，查漏补缺：错题/进度，navGroups）。桌面端为左侧栏+顶部横向 tab。
- 色彩语义（新功能配色遵守）：紫=单词/词块 · 靛=语法填空 · 青=完形 · 紫红=七选五 · 天蓝=阅读 · teal=精听 · 琥珀=今日复习/到期/退阶提示 · 玫红=错题/盯防词 · 橙=打卡火苗 · 粉=妈妈督学 · 靛蓝=管理员 · 绿=成功/攻克/通关。
- 视觉体系：body 极光渐变背景(fixed) · .card/.card-lg 内顶高光 · .page-enter 切页动画 · prefers-reduced-motion 已适配。改样式优先改 <style> 里的共享类。
- 登录 `.float-in` 的 `floatIn` 动画从 `opacity: 0.01` 开始，保留淡入外观且允许首帧被记录为内容绘制。不要改回 0：预编译版在 Chromium 153/156 会出现界面可见却不触发 FCP 的计时盲区，导致 Lighthouse NO_FCP；禁用动画或起始 0.01 的对照均可恢复 FCP。
- iOS 适配：viewport-fit=cover + 底部导航 env(safe-area-inset-bottom)；状态栏用 default（勿改回 black-translucent）。
- 切 tab/切单元自动回页顶；切单元保持当前页面（仅测验中跳回笔记）。

## 产品设计原则（多轮迭代沉淀，新功能遵守）
- 糖糖的真实特点：**任务导向，做题前不看笔记、做题后不看解析**。对策是改流程不是劝：把内容塞进做题必经之路（预热卡）、让不看解析立刻付出代价（答错当轮复现）、把阅读成本降到一行（一句话解析）。
- **不做硬门槛/锁功能**（讨论过并否决）：低分不锁下一模块，改用正向徽章（通关测）+ 温和提示（连错退阶卡可跳过）。挫败感管理优先于强制补弱。
- 反馈要具体不要空话：成长面板只和昨天的自己比；评价语说"你已经能 XX"而不是"再接再厉"。

## 🚫 教学正确性红线（2026-09 外部教学评估后新增，最容易犯且危害最大）
写任何讲解、口诀、诀窍、解析前必读。糖糖是真实学生，**写错的规则她会当真去用，直接导致失分**。

- **不写绝对化断言**：禁用"无例外/必考/永远/绝不/只能/直接选/最浪费时间"。全站已清零，别再引入。改用"通常/多数情况/先判断…再…"。
- **不编统计数字**："99% 的正确答案""80% 的干扰项"这类没有来源的百分比一律不写。可以说"最常见的三类干扰项"。
- **位置口诀不能代替句法分析**。已修正的三个典型错误，别改回去：
  - -ed/-ing 不是按"人/物"分，而是按"感受者的状态(-ed) / 引发感受的性质(-ing)"——人也可以是 an interesting teacher。
  - 形容词/副词不是按"名词前/动词后"分——**系动词后接形容词**（She looks happy）。
  - 语法填空无提示词时先分析句子成分再定词性；**表目的的 to do 是不定式标记，不是连词**。
  - `be used to doing`（习惯于）/ `be used to do`（被用来做）/ `used to do`（过去常常）三者必须区分，不能笼统说"to 后面绝不接原形"。
- **阅读策略不能写成禁令**："全文通读=浪费时间"是错的。细节题可定位，主旨/推断/结构题必须读懂全文。七选五的"钩子"是证据不是投票，不能"对上两个就锁定"。
- **释义要词性对应**：`volunteer` 是"n.志愿者；v.自愿做"，不能写成"n./v.自愿"。
- 新增内容若涉及语法规则，参照 British Council / Cambridge 的表述核对，别凭印象写。
- **已全站审计过一次**（2026-09，210 条语法讲解 + 10 条通用口诀 + 350 个语法填空考点标签逐条读完）。下列易错点已修正，**别再写回错的版本**：
  - `refer to` **有**被动：`be referred to as`（被称为）是高频搭配。只有 belong to / consist of / happen 这类状态或发生类动词才真的无被动。
  - 作主语的不仅是 -ing，**不定式 to do 也能作主语**（To read is fun）；形式主语句型是 `It is + adj + to do`，不是"It is…doing"。
  - `prohibit/ban sb from doing` 的 **from 不能省**；能省 from 的是 `prevent sb (from) doing`。
  - `Located in/Compared with` 不是"永远用过去分词"：主语被定位/被比较才用 -ed，主语主动去比较用 -ing（Comparing…, Considering…）。
  - `possible/probable` 不是"主语只能是 It"：忌用人作主语（×He is possible to come），但事物可以（A cure is possible）。
  - `without/but for` 含蓄虚拟要分时间：指过去 would have done，**指现在 would do**（Without water, we would die）。
  - "只接 -ing 的动词"口诀里**不能含 stop**：stop doing（停止做）vs stop to do（停下来去做）意思不同；remember/forget/try 同理。
  - `be worth` 还可接名词（worth a try / worth the effort），不是"只有 be worth doing 一种形式"。
  - 定语从句别教成"看空格前的名词"：先行词可能被介词短语隔开，且要看关系词在从句里的成分（whom 作宾语、whose 表所属）。
  - 否定前缀 il-/ir-/im- 只是常见规律，有 unlimited、unreal 等例外。
- **阅读诀窍 readingTips 也已全审（70 条，2026-09 第三轮）**，下列同样别写回去：
  - 指代题**不是"就近原则"**：出题人常在更近的位置放干扰名词，要按单复数一致 + 意思讲得通 + 代入验证来定，不能只凭"读起来通顺"。
  - 观点态度题：believe/argue/suggest 这类词后面**要先看主语是谁**（Scientists argue ≠ 作者观点）；且没有这些信号词的句子也可能带作者立场（评价性形容词/副词）。
  - 转折(but/however)后**往往**是作者强调的重点，不能说成"转折后才是真实态度"（原有 4 处已软化）。
  - 段落主题句**可能在段中或段末**，不能教成"直接看首句选最像的"；全文主旨要综合各段，首尾段只是线索。
  - 细节题的"顺序原则"只是大致规律，且**不适用于主旨/推断/写作目的题**——该回看全文就回看，不能写"不要倒回去翻"。
  - 不写"绝不读整段/不要逐句读"这类阅读禁令；不写"话题词对上八成确定"这类编造概率。
- **全站教学内容已 100% 审计完毕**（2026-09 第四轮）。覆盖：语法讲解 210 条、阅读诀窍 70 条、通用口诀 10 条、语法填空考点标签 350 个、题库解析 700 条、阅读/完形/七选五解析 840 条、单词条目 350 个。方法：①机械校验（答案越界/选项重复/空解析/例句是否含目标词）②全量模式扫描（7 类已知错误措辞）③抽样精读（题库 236 题占 34%、阅读+七选五+完形 210 条覆盖全部 35 单元）。**结论：题目答案与解析质量高，未发现答案错误；结构性问题 0 处。**后续新增内容仍须遵守本节全部红线。

## 📊 指标诚实红线（同上，外部评估指出的第二类问题）
- **没有数据就显示"未评估"，绝不给默认分**。历史 bug：`unitMasteryPercent` 在无错题时把清零率按 1 计入，导致零作答单元凭空显示"掌握度 15%"。现在该函数**只统计真的练过的维度并按权重归一化，全无数据时返回 `null`**，调用方必须处理 null。
- **"今天没有这项任务"≠"今天完成了这项任务"**。今日路线的步骤支持 `noop` 标记（如无到期词时的复习步骤），noop 不计入进度分子分母，界面显示"今天无需做"。缺失单元中的到期词仍按本地学习记录计入待复习，联网后可重试加载。
- **不给带高考能力暗示的标签**。单元分级第三档已从"冲高考"改名为"本单元扎实"，并在说明里写明"这是不限时、可重复作答、只限本单元的练习表现，不代表高考水平"。
- 显示百分比时尽量给出分母/来源；不要把不同难度、不同题型混成一个总正确率再据此判断考试水平。

## 内容创作准则
- 面向**中文母语**的高一学生：语气亲切、举例具体、给"怎么下手"的步骤。糖糖是真实用户。
- 单元笔记和精选题直接改对应的 `unit-data/<单元>.json`，不要重新内联；编辑后校验 JSON 并更新 `sw.js` 的缓存版本。
- 字符串内有中英文混排与转义（如 `one\'s`），编辑时注意。

## Git 工作流
- 仓库 `sheephess9527/tangtang-english`；开发分支 `claude/adaptive-english-learning-75mtrw`。
- 本仓库节奏：提交推送到开发分支后，**经用户确认**再 `git checkout main && git merge --ff-only <dev> && git push origin main`（Cloudflare 从 main 自动部署），然后切回开发分支。用户说"合并推送"即执行。
- 提交信息用**中文**，说清"做了什么+为什么"。**未经明确要求不要建 PR。**
- 容器临时：想保留的产物必须 commit + push。
- **每个 commit 都要带上 CLAUDE.md 的对应更新**（见顶部第一条指令）——功能全景、更新日志、受影响的组件/桶/设计原则。这不是可选项。

## 图标
- 用 Python+Pillow 生成。**文件名保持不变**（`apple-touch-icon.png`、`icon-192.png`、`icon-512.png` 和 `icon-maskable-*.png`），避免改引用。抗裁切图标使用不透明底色，字母 T 与星星在中心直径 80% 的安全圆内。
- `manifest.json` 分开声明 `any` 和 `maskable` 图标；`sw.js` 预缓存两类图标。手机/桌面 WebP 安装截图（`screenshot-*.webp`）由浏览器按需加载，不加入预缓存。
- `favicon.ico` 用 Pillow 从 `icon-512.png` 导出 16/32/48 像素的 BMP 帧，由 Cloudflare 静态资源服务并纳入 SW 预缓存；不修改 manifest 或 iOS 图标。
- 提醒用户：iOS 主屏图标缓存极强，需删除旧图标→重新"添加到主屏幕"才更新；页面内容可通过更新提示刷新，无需为了更新内容重新添加图标。

## 更新日志（最新在上；每次改动后必须在此追加一条）
> 格式：`提交简述 —— 做了什么 / 为什么`。这是给下一个 AI 的记忆，别省。

- **12-01 兼容旧版单元缓存** —— 从 v5–v9 预缓存升级时直接激活新 SW 而不重载页面，Playwright 验证升级前旧缓存不能用查询串绕过、升级后能打开今日任务 / 防止新版应用读到缺少模考字段的旧题库。

- **12-01 新版本更新提示（优化项 7）** —— SW 就绪后显示可关闭的中文提示，新版等待用户刷新或旧页面关闭；补上双标签页 Playwright 测试，禁用 SW 时不监听更新 / 避免自动重载打断练习。

- **12-01 模考阅读解析** —— 逐题保留原始选项与字母 / 能把解析中提到的 A/B/C/D 对回选项。

- **12-01 模考错题汇总** —— 复制和导出的错题汇总附上原文 / 填空题缺少文章时无法离线复习。

- **12-01 限时模考（优化项 13）** —— 新增四题型限时练习，手动或到时自动交卷后判分、展示解析并同步已答错题；模考错题 ID 包含单元、题型、题号，既避免撞 ID，也能防止原语法空被当成新变式题 / 用现有单元题库练答题节奏；把四类文章移入按需加载的单元 JSON，减少首屏脚本体积，不增加后端。

- **12-01 站点地图与无脚本提示（优化项 11）** —— 将 `sitemap.xml` 的首页 `lastmod` 更新为 2026-12-01，并在首页加入中文 `<noscript>` 提示 / 让搜索引擎获知首页更新，也让无法运行 JavaScript 的访客知道如何继续。

- **12-01 收紧 CSP 移除 script-src unsafe-inline 并核查线上 HSTS** —— 将 `index.html` 中唯一的 Service Worker 注册内联 `<script>` 移入 `src/main.js`（随 `hashed-assets/app.*.js` 打包），从 `_headers` 的 `script-src` 移除 `'unsafe-inline'`，保留 Cloudflare Web Analytics（`static.cloudflareinsights.com` / `cloudflareinsights.com`）；`style-src` 因 `src/app.jsx` 10 处 React 内联 `style={{...}}`（8 处动态进度条宽度）、`index.html` 基础 `<style>` 及 `糖糖解题诀窍手册.html` 保留 `'unsafe-inline'`。冒烟测试补充断言确保 `script-src` 不含 `'unsafe-inline'` 且保留统计域名。实测线上 `https://www.tangguo.us/` 与 `https://tangguo.us/` 均无 `Strict-Transport-Security` 头（HTTP→HTTPS 301 生效），建议确认子域覆盖后在 Cloudflare 控制台开启。验证见 README §15。

- **12-01 JS/CSS 内容哈希与缓存** —— 构建同步生成哈希产物、页面引用和 SW 预缓存路径，并清理旧产物；CI 检查这些文件是否最新 / 内容不变时可复用一年缓存，文件改动后通过新网址加载，页面和 SW 仍须重新验证。
- **11-30 PWA 安装素材** —— 清单增加稳定标识、独立抗裁切图标和手机/桌面 WebP 截图 / 让系统裁切保留品牌标志，并让支持的浏览器展示更丰富的安装界面。冒烟测试检查清单和安装资源可达；`tt-cache-v8-pwa-icons` 预缓存新图标并保留已有的 favicon、单元数据预缓存及运行时缓存上限。

- **11-30 浏览器标签页图标** —— 新增 `/favicon.ico` 并在首页声明，避免默认图标请求 404；更新 SW 预缓存版本，冒烟测试检查状态码、MIME 类型和文件签名。

- **11-30 SW 缓存上限与清理死代码** —— `sw.js` 删掉已不会命中的跨域缓存优先分支（跨域统一直通）；运行时缓存键去掉查询串、只存成功响应、预缓存和单元 JSON 以外最多 30 条并淘汰最早写入的；缓存版本升到 `tt-cache-v6-capped`；新增 `npm run test:sw` 并进 CI / 原来按完整网址缓存，`?utm=`、`?v=` 和 404 会让缓存无限增长。信标与 `/robots.txt` 直通、HTML 预缓存 Accept、导航 3 秒回退不变。验证见 README §15。

- **11-30 今日路线冒烟测试稳定化** —— 恢复联网后的复习验证使用确定的拼写答案，不依赖随机洗牌的选项位置。

- **11-30 离线到期词保留待复习** —— 今日路线不会把未缓存单元的到期词当作已清零；联网后可在原步骤重试。

- **11-30 缺失跨单元数据不阻塞学习** —— 复习与报告的附加单元失败时，当前笔记、闯关和已有进度仍可用；错题库用本地记录展示，找不到原题时用保存的选项练习。

- **11-30 单元离线缓存补漏** —— 在线导航成功后后台重试未缓存的单元，只下载缺失项；首次安装时个别单元下载失败也不会一直缺失。

- **11-30 单元题库按需加载** —— 把 `UNIT_DB` / `QUESTION_BANK` 原样拆成 35 份静态 JSON，减小登录首屏脚本；Service Worker 分批缓存以保留离线学习。验证与对照数据见 README §15。

- **11-30 学习进度防丢失** —— 启动时安全申请 `navigator.storage.persist()`；`useLocalStorage` 写入失败不再静默，返回 `storageError` 并在底部导航上方固定浮出非阻断中文提示条（滚到哪都看得见）（可立即导出备份）；今日任务页按 `tt_backup_meta_v1` 每 7 天提醒导出备份，可延后 7 天 / 学习数据只在本设备浏览器，空间满、无痕模式或浏览器清理都会让进度悄悄丢失，需要让用户知道并养成备份习惯。验证见 README §15。

- **11-30 弱网导航约 3 秒回退缓存** —— 本站导航保持网络优先；约 3 秒未收到响应时依次尝试该网址、`/`、`/index.html` 的缓存，避免弱网下长时间白屏。Cloudflare 会将 `/index.html` 重定向到 `/`，若缓存命中带重定向标记，则重新构造响应供导航使用。无缓存则继续等网络，迟到的成功响应仍会更新缓存；统计信标直通、HTML 预缓存与非导航策略不变。

- **11-30 搜索爬虫规则** —— 新增允许抓取并声明站点地图的 `robots.txt`；该路径不走 Service Worker，避免被离线首页替代。

- **11-30 GitHub Actions CI 与冒烟测试** —— 构建并对比已提交的静态产物，用 Chromium 检查首页、登录、今日任务及控制台/CSP，避免过时文件或启动回归进入主分支。

- **11-23 搜索摘要与分享卡片** —— 为首页补齐中文描述、正式站规范网址与 Open Graph / Twitter 元数据；使用同源轻量 JPEG 分享图（1200 × 630），不修改 CSP、SW 预缓存或静态资源排除清单。

- **11-23 关闭 Workers Observability** —— `wrangler.jsonc` 的 `observability.enabled` 由 `true` 改为 `false` / 按用户确认的调整执行：本站是纯静态资源（`assets.directory: "."`）、没有 Worker 脚本逻辑，不需要 Workers Logs 采样，关掉以减少不必要的观测数据量与开销。不影响部署、页面访问与 Cloudflare Web Analytics 统计（Web Analytics 是另一套，独立于 Workers Observability）。

- **11-23 SW 预缓存修复刷新丢信标** —— Cloudflare 只对 `Accept` 含 `text/html` 的请求注入 Web Analytics 信标，有无信标两版 ETag 相同；SW 安装时 `cache.add('/')`（`Accept: */*`）把无信标首页写进 HTTP 缓存，之后刷新 304 复用它，只有首访计入统计。`sw.js` 新增 `precacheRequest`：`cache: 'reload'`，`/` 和 `*.html` 带 `Accept: text/html`。用反向代理到线上的方式验证（Playwright route 会禁用 HTTP 缓存，复现不了）：修复后首访/刷新/再访均有信标，旧 SW 用户更新后下一次刷新恢复。详见 README §15。

- **11-23 CSP 放行 Cloudflare Web Analytics** —— 线上 Cloudflare 自动注入的 `static.cloudflareinsights.com/beacon.min.js` 被 `script-src` 拦截，每次加载都有 CSP 控制台报错、统计失效。`_headers` 只给 `script-src` 加 `https://static.cloudflareinsights.com`、`connect-src` 加 `https://cloudflareinsights.com`，其余指令不变；`sw.js` 对信标脚本 `return` 直通（SW 的 fetch 受其自身 connect-src 约束，缓存优先分支会让二次访问失败）。本站实测上报走同源 `/cdn-cgi/rum`。验证：线上页面替换为新 CSP 后信标 200、rum 204、0 条 CSP 违规、0825 登录正常；本地 wrangler dev 首访与 SW 接管二次访问均无违规。详见 README §15。

- **11-23 预编译替代浏览器编译 + 首屏绘制计时复核** —— 按用户明确授权引入固定版本 npm 构建，将原 Babel 块原样移到 `src/app.jsx`，提交本地 React/JS 与 Tailwind CSS 产物，收紧 CSP 并更新 SW；避免手机每次解析 Babel 和依赖 CDN。**修改 `src/app.jsx` 后必须重新构建并提交 `app.js` / `tailwind.css`**。默认移动 Lighthouse 13.6.0、Chromium 153，每目标三次独立运行，逐指标中位数：线上旧版 27 分 / FCP=LCP 8.43s / TBT 9949.5ms / SI 8.51s / CLS 0.02347 / 1,239,922B；本地旧 main 28 分 / 7.99s / 9979.5ms / 8.11s / 0.02030 / 1,156,905B；本地新版 90 分 / 0.75s / 429.5ms / 1.73s / 0 / 358,005B。三次新版分数 90/96/80，不保证线上固定分数。用禁用动画的临时副本及 1×/4× CPU 观测隔离 NO_FCP：起始透明度 0 时界面最终可见但 FCP 缺失，改登录渐入起始为 0.01 后恢复；不是持续白屏。旧版和新版首次背景绘制时 root 均可为空，不能只归因于 defer。十屏对照中九屏逐像素一致，修正后登录复核仍仅 25 像素差异、通道差值不超过 1/255；账号与学习逻辑未改。报告/截图/trace 在 `~/tt-lh/`，口径见 README §15。

- **全站教学内容审计收官（第四轮，本次）**—— 用户要求"全部审"。把剩余的 700 题库解析 + 140 阅读题解析 + 175 七选五解析 + 完形解析 + 350 个单词条目 + 70 句单元例句全部纳入：①机械校验（ans 越界/选项重复/空解析/例句是否含目标词）→ **结构性问题 0 处**（唯一告警是 extra-curricular 因连字符导致的误报）②全量 1540 条解析按 7 类已知错误措辞扫描 → 仅命中 6 条且多为文章原文引用，非教学断言 ③精读题库 236 题（占 34%，覆盖全部 35 单元 + 所有语法类题）+ 阅读/七选五/完形 210 条 → **答案全部正确，未发现答案错误**。共修 8 处措辞：题库 3 处重复"动词作主语须用动名词"（漏 to do，与第二轮已修红线冲突）、"例子作用题永远问"、Comparing 的说法与第二轮修正对齐、虚拟语气 were 补注"考试规范用法"、shock/defeat 两个词性释义精确化 / **结论：题库与解析质量高，之前几轮发现的错误集中在"讲解/口诀"类内容，而非题目本身。** 至此全站教学内容 100% 审计完毕。
- **阅读诀窍审计（第三轮）**—— 用户追问"所有单元都查过了吗"，核实后发现前两轮只覆盖了「语法讲解」（35/35 单元的 UNIT_DB grammar + EXAM_TIPS examTips，共 210 条），**readingTips 70 条只修过 B1-1 的 2 条**。补审全部 70 条，又找出 8 类共 12 处并修正：指代题误教"就近原则+读着通顺就是答案"（硬错误，干扰名词常更近）、观点态度题"无信号词即客观事实"且未区分信号词后的主语是谁（逻辑错误）、"转折后才是真实态度"×4 处绝对化、段落大意机械等同首句且"不要逐句读"、"全文主旨看首段+末段"（与第一轮已修的 B1-1 同款错误在 B1-5 复发）、细节题顺序原则写成"不要倒回去翻"、"绝不读整段"、七选五"话题词对上八成确定"（编造概率）；另修 READING_DB 中一条把"就近原则"当通则的解析 / **危险信号：外部报告点名的 2 条阅读错误恰好都出自 readingTips，2/2 全错——同一批内容里剩下的 68 条果然也有问题。教训是审计要按"内容类型"穷尽，不能只按报告点名的位置修。**
- **全站语法讲解审计（第二轮）**—— 把 210 条语法讲解（UNIT_DB grammar 105 + EXAM_TIPS examTips 105）、10 条通用口诀、350 个语法填空考点标签全部抽出逐条核对，又找出 11 处问题并修正：refer to 误标"无被动"（×2，be referred to as 是高频搭配）、"动词必须加-ing 才能作主语"（漏了 to do，且"It is…doing"句型错误）、prohibit 的 from 误标"有时可省"、"Located/Compared 作状语永远用过去分词"（漏了 Comparing/Considering 主动式）、"possible/probable 主语只能是 It"、含蓄虚拟只讲过去漏讲现在、"只接-ing 动词"口诀含 stop（stop to do 陷阱）、be worth 漏了接名词、定从教成"看空格前的名词"、否定前缀规律未标例外 / **上一轮只修了外部报告点名的地方，这轮是主动全量排查——同类错误往往不止报告抓到的那几处。** 语法填空的 350 个标签经核查是逐空说明（"冠词 a 后填名词"指的是那个空前面确实有冠词），不是普适规则，未改动。
- **教学正确性大修 + 指标诚实化**（afea85b，据外部教学评估报告 2026-09）—— ①修正 22 处会误导孩子的讲解：-ed/-ing 不按人/物分、形副词不按位置分（系动词后用形容词）、be used to 三种结构区分、语法填空无提示词先分析成分（目的 to 是不定式非连词）、阅读不再禁止通读、删除"99%正确答案""80%干扰项"等无依据统计、七选五钩子不是投票、主旨题首尾段只是线索、volunteer 补"志愿者"义、全站清零"必考/无例外"、语法填空 6 处"人用-ed/物用-ing"标签改为按语义表述；②修掉零作答显示"掌握度15%"的真 bug（无错题时清零率按 1 计入），改为无数据返回 null 显示"未评估"、只统计练过的维度；③"无到期词"不再算完成一项（noop 不计入进度，显示"今天无需做"）；④单元分级"冲高考"改名"本单元扎实"并注明是不限时可重复的单元内练习表现 / **外部评估发现网站在教孩子错的规则、并用默认值制造虚假的掌握信号——这两类问题比缺功能严重得多。** 另：评估提到的"(confuse)(confuse) 重复"经核查不是 bug，是两个不同空位刻意对比 -ed/-ing。
- **今日题型周轮换 + 本周板块覆盖**（20c3ec7）—— 今日路线新增"今日题型"步骤，一周七天轮完形/七选五/阅读/精听/续写/词块/卡片；成长面板加 7 格覆盖打勾 / **诊断出的真问题：网站有 14 个模块，但今日路线只覆盖 5 个，词块工坊、句子精听、写作/续写训练等 7 个模块躺在抽屉里，糖糖跟着路线走就永远碰不到——不是缺功能，是已建成的功能到不了她面前。**
- **读后续写四步训练**（883e7bf）—— 新增 `XuxieTrainer`+`XUXIE_TRAIN_DB`（2 篇），把 25 分大题从"看素材"变成六步可练（读懂→伏笔→走向→升格→成段→范文）/ 补上浙江卷占分最大却唯一没训练的题型。
- **错题考点识别精准化 + 真题式举一反三**（be0e679）—— `mistakePointOf` 改为"读解析定考点"的四级级联、新增固定搭配类；`buildGrammarAppQ` 用语法填空真句改造成单句应用题 / 用户嫌错题"太弱智"，要求分类精准、举一反三是真新题。
- **错题本 2.0**（ac1aea7）—— 遮答案自测、变式题防背答案、`lapses` 顽固置顶、回炉预告条、删除加确认 / 原错题库是"错误陈列馆"不是复习工具。
- **发音三层兜底**（d176c00 / 31fb947 / 30a9535）—— 优先本地语音避开 Chrome 网络语音、系统语音失败自动切有道在线发音、忽略 canceled 伪错误 / 用户在 Mac/Safari/手机多端反馈无声，逐一根治。
- **错题汇总导出**（503b2f6 / d1944db）—— 按知识点分组的 TXT/复制，含考点讲解+逐题解析 / 方便发老师、打印复习。
- **修复错题重做三缺陷**（f339946）—— 同题不重复建卡、回炉答错次日再来（不再蒙混）、回炉也当轮复现 / 用户实测发现重做机制有问题。
- **掌握体系四件套**（13d15c0）—— 单元掌握清单/掌握度%、单元通关测徽章、单词档案、单元温故（3/7/15 天）/ 让"掌握每个单元/知识点/词"变得可见可考可钻可保鲜。
- **做题流程四改造**（e532a23）—— 预热卡、答错当轮复现、一句话解析、下一题延迟 2 秒 / 针对"做题前不看笔记、做题后不看解析"。
- **词块工坊/句子精听/写作四步/成长面板**（cfec6ee）—— 四个新模块一次上 / 补词块记忆、听力闭环、写作训练、正向反馈。
- **错题知识点归集 + 练类似题**（b6badda）—— 错题按考点归类，可"学一学/练类似题"。
- **管理员 0000 + 爸爸 9999**（78591a8 / 071e17e）—— 新增两账号。
- **错因诊断 + 基础能力分级**（591f07a）—— 六类错因标注+周报、单元补基础/跟教材/冲高考评级。
- **每日自适应学习路线**（d03fc54）—— 今日任务从固定清单升级为按数据生成的路线（本轮迭代起点）。
- （更早：题型覆盖、记忆阶梯、阅读扩充、弱点诊断、督学报告、离线缓存等见 `git log`）
