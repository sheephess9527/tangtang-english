import { getUnitData, getUnitQuestions, loadUnits, resolveUnitKey, unitKeys } from './unit-data.js';

        const { useState, useMemo, useEffect, useLayoutEffect, useCallback, useRef } = React;

        // ==========================================
        // 1. 原生 SVG 图标库
        // ==========================================
        const SvgIcon = ({ children, className, onClick }) => (
          <svg onClick={onClick} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            {children}
          </svg>
        );
        const GraduationCap = (p) => <SvgIcon {...p}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></SvgIcon>;
        const CheckCircle2 = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></SvgIcon>;
        const XCircle = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></SvgIcon>;
        const ChevronDown = (p) => <SvgIcon {...p}><path d="m6 9 6 6 6-6"/></SvgIcon>;
        const Volume2 = (p) => <SvgIcon {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></SvgIcon>;
        const BookOpen = (p) => <SvgIcon {...p}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></SvgIcon>;
        const Target = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></SvgIcon>;
        const AlertCircle = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></SvgIcon>;
        const BarChart3 = (p) => <SvgIcon {...p}><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></SvgIcon>;
        const Layers = (p) => <SvgIcon {...p}><path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></SvgIcon>;
        const Zap = (p) => <SvgIcon {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></SvgIcon>;
        const Award = (p) => <SvgIcon {...p}><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.11"/></SvgIcon>;
        const RotateCcw = (p) => <SvgIcon {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></SvgIcon>;
        const Lightbulb = (p) => <SvgIcon {...p}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></SvgIcon>;
        const X = (p) => <SvgIcon {...p}><path d="M18 6 6 18M6 6l12 12"/></SvgIcon>;
        const Book = (p) => <SvgIcon {...p}><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></SvgIcon>;
        const Brain = (p) => <SvgIcon {...p}><path d="M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.142 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></SvgIcon>;
        const Menu = (p) => <SvgIcon {...p}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></SvgIcon>;
        const ChevronRight = (p) => <SvgIcon {...p}><path d="m9 18 6-6-6-6"/></SvgIcon>;
        const PenLine = (p) => <SvgIcon {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></SvgIcon>;
        const Flame = (p) => <SvgIcon {...p}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></SvgIcon>;
        const Download = (p) => <SvgIcon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></SvgIcon>;
        const FileText = (p) => <SvgIcon {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></SvgIcon>;
        const ListChecks = (p) => <SvgIcon {...p}><path d="m3 7 2 2 4-4"/><path d="m3 17 2 2 4-4"/><line x1="13" y1="6" x2="21" y2="6"/><line x1="13" y1="18" x2="21" y2="18"/></SvgIcon>;
        const Upload = (p) => <SvgIcon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></SvgIcon>;

        // ==========================================
        // 2. 本地持久化 Hook (安全降级)
        // ==========================================
        // 写入失败分类：空间满 / 浏览器禁止保存（无痕、隐私设置）
        const storageErrorKind = (e) => {
            const quota = e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22 || e.code === 1014);
            return quota ? 'quota' : 'denied';
        };
        // 第三个返回值 storageError：null 表示正常；{ kind, at } 表示最近一次读/写失败（数据只留在内存，刷新即丢）
        const useLocalStorage = (key, initialValue) => {
            const [storageError, setStorageError] = useState(null);
            const [storedValue, setStoredValue] = useState(() => {
                try {
                    const item = window.localStorage.getItem(key);
                    return item ? JSON.parse(item) : initialValue;
                } catch (error) {
                    console.warn(`Local storage access disabled. Falling back to memory state for ${key}.`);
                    return initialValue;
                }
            });
            // Use functional updater so multiple calls within one event batch
            // chain correctly (each gets the output of the previous, not stale closure).
            const setValue = (value) => {
                setStoredValue(prev => {
                    const next = value instanceof Function ? value(prev) : value;
                    let err = null;
                    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch (e) { err = { kind: storageErrorKind(e), at: Date.now() }; }
                    // 更新器在渲染阶段执行，状态提示推迟到下一轮事件循环再设置
                    setTimeout(() => setStorageError(old => (err ? err : (old ? null : old))), 0);
                    if (err) console.warn(`Local storage write failed for ${key} (${err.kind}).`);
                    return next;
                });
            };
            return [storedValue, setValue, storageError];
        };

        // 启动时申请持久化存储：浏览器同意后，空间紧张时不会自动清掉本站 localStorage（不支持的浏览器静默跳过）
        const requestPersistentStorage = () => {
            try {
                const st = typeof navigator !== 'undefined' && navigator.storage;
                if (!st || typeof st.persist !== 'function') return;
                const already = typeof st.persisted === 'function' ? st.persisted() : Promise.resolve(false);
                Promise.resolve(already).then(p => (p ? true : st.persist())).catch(() => {});
            } catch (e) {}
        };

        // ==========================================
        // 3. 100% 真实教材三件套底层数据库 (全面扩容深度语法版)
        // ==========================================
        const SYLLABUS = [
          { id: 'B1', name: '必修第一册' }, { id: 'B2', name: '必修第二册' },
          { id: 'B3', name: '必修第三册' }, { id: 'S1', name: '选择性必修一' },
          { id: 'S2', name: '选择性必修二' }, { id: 'S3', name: '选择性必修三' },
          { id: 'S4', name: '选择性必修四' }
        ];

        // ==========================================
        // 3.5 通用解题总口诀 & 单元专属考点诀窍库
        // ==========================================
        const UNIVERSAL_TIPS = {
            cloze: [
                { t: '完形4步法', r: '① 通读全文抓主线（人物+情感走向：开心/难过/成长/克服困难）→ ② 先看空格所在的句子，再往前后找线索——线索可能在上一段或下一句，不限于附近几个词 → ③ 抓逻辑词：but/however/yet 提示语义走向相反（不等于选反义词）；so/therefore 顺承；because/since 原因 → ④ 填完回读整段，检查逻辑、搭配、指代是否都说得通，光凭"读起来顺"不够。' },
                { t: '近义词辨析：看搭配，不看意思', r: '4个选项意思相近时，比谁的固定搭配跟题目里的词更配对：make up one\'s mind（决定）/ pay attention to（注意）/ take measures（采取措施）/ go through（经历）。看到这些组合里缺的那个词就填，不要靠感觉。' },
                { t: '情感词靠语境判断', r: '出现描述人物心情的空，先判断语境：遭遇困难/失败/压力 → worried / frustrated / anxious / confused；得到帮助/赞美/成功 → proud / excited / grateful / relieved。往上找原因，往下找结果，情感词答案就夹在中间。' },
            ],
            grammarFill: [
                { t: '语法填空两步法（括号有词时）', r: '第1步：判断词性（这个词在句中是名词/动词/形容词/副词/连词？）→ 第2步：判断形式（动词：时态/语态/非谓语；名词：单复数/所有格；形容词/副词：比较级/最高级）。不要跳步骤——词性错了，形式再对也是0分。' },
                { t: '无提示词：先分析成分，再定词性', r: '位置只是线索，先分析句子成分再定词性：句子缺主语或宾语 → 名词/代词；修饰名词或在系动词后 → 形容词；修饰动词、形容词 → 副词；句子缺谓语 → 动词（再判断时态语态）；两个句子之间缺连接 → 连词或关系词（转折 but／条件 if／时间 when／原因 because）。表目的用不定式 to do，那是不定式标记，不是连词。另外别忘了冠词、介词、代词这些小词也常设空。' },
                { t: '语法填空高频陷阱3条', r: '① 看到"look forward to / be used to / be devoted to"等结构里的 to 是介词，后接 doing 或名词；但 used to do（过去常常）与 be used to do（被用来做）里的 to 不是介词，先看意思 ② 定语从句谓语的单复数跟先行词，不跟关系词 ③ 情态动词后永远接动词原形（包括被动：情态+be+过去分词）。' },
            ],
            reading: [
                { t: '做阅读的正确顺序', r: '先把题目全部扫一遍，把关键词（人名/数字/地名/NOT/EXCEPT）在每道题旁边画圈 → 带着这些关键词回文章定位 → 在关键词出现的句子附近读2-3句 → 选最接近那句话意思的选项。这套定位法适合细节题；主旨题、推断题、结构题必须先把文章读懂，不能只扫关键词。' },
                { t: '正确答案 = 原文换个说法', r: '阅读题的正确答案，多数是原文某句的"同义改写"——意思相同，词汇不同。与原文用词一模一样的选项往往是陷阱。推断题则可能要综合文章多处信息，不一定有唯一对应句。训练方法：做完题后找到原文对应句，把正确选项和原文对着看，学会"recognize that A = B"。' },
                { t: '排除错误选项的3个特征', r: '① 范围错：原文说"some"，选项说"all"；原文说"many"，选项说"every"（扩大/缩小范围）② 无中生有：文章根本没提这件事 ③ 因果颠倒：原文A导致B，选项写B导致A。这是最常见的三类干扰项。' },
                { t: '七选五：三个"钩子"定位法', r: '① 代词钩：选项里有it/they/this/these → 找上下文中对应的名词 ② 关联词钩：However（转折）/ Besides/Furthermore（补充）/ Therefore（结论）/ For example（举例）→ 配对上下文逻辑 ③ 话题词钩：选项的关键名词与空格上下文一致 → 找话题词对应的选项。钩子是证据不是投票：空格前、空格后和整段逻辑要同时对得上；只要有一处矛盾，这个选项就不能选。' },
            ],
        };

                // ==========================================
        // 3.4 写作宝典（应用文 15 分 + 读后续写 25 分 = 浙江卷 40 分）
        // ==========================================
        const WRITING_DB = {
            principles: [
                { t: '字数与结构：三段定天下', r: '应用文 80 词左右，正文固定 3 段：开头一句点明身份和来意 → 中间按题目要点展开（每个要点 1-2 句，缺一个要点扣一档）→ 结尾客套 + 期待回复。开头绕弯子 = 浪费字数 + 印象分下降。' },
                { t: '提档三件套', r: '① 高级句型至少 2 个（定语从句 / 非谓语开头 / Only倒装 任选）② 连接词至少 3 个（Firstly / What\'s more / Therefore / In a word）③ 卷面整洁不涂改。改卷老师平均 30 秒看一篇，第一印象基本就是分数。' },
                { t: '低级词替换表（背下来直接用）', r: 'very good→fantastic / marvelous；very important→essential / vital；think→maintain / hold the view that；many→a great many / numerous；happy→delighted / overjoyed；tired→exhausted；but→however / nevertheless；so→therefore / as a result。' },
                { t: '读后续写：先读懂再动笔', r: '续写 25 分的第一杀手是"接不上"。动笔前必做：① 划出原文人物 + 情节冲突 ② 圈出两段续写的首句（它们规定了情节方向）③ 找伏笔（原文特意提到的物品/人物一定要用上）。情节合理 > 语言华丽。' },
                { t: '读后续写：动作 + 情绪交替推进', r: '高分续写的节奏：一句动作（他做了什么）→ 一句情绪/心理（他感到什么）→ 再一句动作。全是动作像流水账，全是心理像散文。结尾一定呼应主题：成长 / 感恩 / 勇气 / 爱。' },
            ],
            letters: [
                {
                    type: '建议信', scene: '给朋友/笔友提建议：学习方法、如何过节、健康生活等',
                    frame: '① 得知你的困扰，写信来提建议 → ② 建议 2-3 条，每条 = 建议 + 理由/好处 → ③ 希望有帮助，期待回信',
                    phrases: [
                        { e: 'I\'m sorry to hear that you are having trouble learning Chinese.', c: '很遗憾听说你在学中文方面遇到了困难。（开头）' },
                        { e: 'Here are a few suggestions that might be helpful.', c: '以下几条建议或许有帮助。（引出建议）' },
                        { e: 'To begin with, it would be a good idea to watch Chinese films with subtitles.', c: '首先，看带字幕的中文电影会是个好主意。（建议1）' },
                        { e: 'What\'s more, why not join a language club, where you can practise with native speakers?', c: '另外，何不加入语言社团？在那里你可以和母语者练习。（建议2+定语从句加分）' },
                        { e: 'I hope you will find these suggestions helpful, and I\'m looking forward to your good news.', c: '希望这些建议有用，期待你的好消息。（结尾）' },
                    ],
                    sample: { en: 'Dear Jim,\n    I\'m sorry to hear that you are having trouble learning Chinese. Here are a few suggestions that might be helpful.\n    To begin with, it would be a good idea to watch Chinese films with subtitles, which can make learning more enjoyable. What\'s more, why not join a language club, where you can practise speaking with native speakers? Finally, don\'t be afraid of making mistakes — the more you speak, the faster you will improve.\n    I hope you will find these suggestions helpful. Looking forward to your good news.\nYours,\nLi Hua', cn: '大意：听说你学中文有困难 → 三条建议（看电影/进社团/别怕犯错）→ 希望有帮助。注意 which 和 where 两个从句是提分点。' }
                },
                {
                    type: '邀请信', scene: '邀请外教/朋友参加活动：文化节、比赛、讲座等',
                    frame: '① 代表 XX 邀请你参加 XX 活动 → ② 活动详情：时间地点 + 内容安排（2-3 项）+ 为什么值得来 → ③ 期待你的到来，盼复',
                    phrases: [
                        { e: 'On behalf of the Student Union, I\'m writing to invite you to attend our Chinese Culture Festival.', c: '我代表学生会写信邀请你参加中国文化节。（开头，on behalf of 提分）' },
                        { e: 'The activity is scheduled to take place in the school hall from 3 to 5 p.m. on Friday, June 20th.', c: '活动定于6月20日周五下午3-5点在学校礼堂举行。（时间地点一句话说完）' },
                        { e: 'A variety of activities will be organized, ranging from paper-cutting to dumpling-making.', c: '将组织丰富多彩的活动，从剪纸到包饺子。（ranging from...to 提分）' },
                        { e: 'It would be a great honor if you could come and enjoy it with us.', c: '如果你能来和我们同乐，将是莫大的荣幸。（客套）' },
                        { e: 'Please let me know your decision at your earliest convenience.', c: '请尽早告知你的决定。（盼复）' },
                    ],
                    sample: { en: 'Dear Mr. Smith,\n    On behalf of the Student Union, I\'m writing to invite you to our Chinese Culture Festival, which aims to help foreign friends better understand Chinese traditions.\n    The festival is scheduled to take place in the school hall from 3 to 5 p.m. on Friday, June 20th. A variety of activities will be organized, ranging from paper-cutting to dumpling-making. As a big fan of Chinese culture, you will surely find it interesting and rewarding.\n    It would be a great honor if you could come. Please let me know your decision soon.\nYours,\nLi Hua', cn: '大意：代表学生会邀请 → 时间地点+活动内容+为什么适合你 → 盼复。which 从句、ranging from 是亮点。' }
                },
                {
                    type: '申请信', scene: '申请加入社团/志愿者/参加交换项目',
                    frame: '① 得知 XX 招募，我写信申请 → ② 我的优势 2-3 条（英语好/有经验/热心）+ 如果入选我会怎么做 → ③ 恳请考虑，盼复',
                    phrases: [
                        { e: 'Learning that volunteers are wanted for the coming sports meet, I\'m writing to apply for the position.', c: '得知运动会招募志愿者，我写信申请。（非谓语开头，提分）' },
                        { e: 'There are several reasons why I\'m qualified for the job.', c: '有几个理由说明我能胜任。（引出优势）' },
                        { e: 'First, I have a good command of English, which enables me to communicate with foreign guests freely.', c: '第一，我英语好，这让我能自如地与外宾交流。（优势+which从句）' },
                        { e: 'In addition, I once served as a volunteer in the city marathon, so I\'m rich in experience.', c: '另外，我曾在城市马拉松做过志愿者，经验丰富。（用事实说话）' },
                        { e: 'I would appreciate it if you could give me the opportunity. I\'m looking forward to your reply.', c: '如蒙给我机会，不胜感激。期待回复。（appreciate it if 必背）' },
                    ],
                    sample: { en: 'Dear Sir or Madam,\n    Learning that volunteers are wanted for the coming International Culture Week, I\'m writing to apply for the position.\n    There are several reasons why I\'m qualified for the job. First, I have a good command of English, which enables me to communicate with foreign guests freely. In addition, I once served as a volunteer in the city marathon, so I\'m rich in relevant experience. If given the chance, I will spare no effort to do the job well.\n    I would appreciate it if you could consider my application. I\'m looking forward to your reply.\nYours,\nLi Hua', cn: '大意：得知招募→申请 → 两条优势+入选后的承诺 → 恳请考虑。非谓语开头、which 从句、appreciate it if 三个亮点。' }
                },
                {
                    type: '感谢信', scene: '感谢外教/朋友/志愿者的帮助',
                    frame: '① 写信表达诚挚感谢 → ② 回顾对方帮了什么 + 这帮助带来的改变（具体！）→ ③ 再次感谢 + 欢迎来做客/保持联系',
                    phrases: [
                        { e: 'I\'m writing to express my sincere gratitude for your generous help.', c: '写信对你慷慨的帮助表达诚挚谢意。（开头必背）' },
                        { e: 'But for your help, I couldn\'t have made such great progress in spoken English.', c: '要不是你的帮助，我的口语不可能有这么大进步。（含蓄虚拟语气，高级！）' },
                        { e: 'It was you who encouraged me to open my mouth and speak up.', c: '正是你鼓励我开口大胆说。（强调句，提分）' },
                        { e: 'Words fail to convey my gratitude to you.', c: '言语无法表达我对你的感激。（高级客套）' },
                        { e: 'I do hope you can visit my hometown some day so that I can show you around.', c: '真心希望你能来我家乡，让我带你四处看看。（do 强调+邀请收尾）' },
                    ],
                    sample: { en: 'Dear Ms. Green,\n    I\'m writing to express my sincere gratitude for your patient guidance during the past year.\n    When I first came to your class, I was too shy to speak English in public. It was you who kept encouraging me to open my mouth. But for your help, I couldn\'t have won the first prize in the English Speech Contest last week. This experience has given me great confidence.\n    Words fail to convey my gratitude. I do hope you can visit my hometown some day so that I can show you around.\nYours,\nLi Hua', cn: '大意：致谢 → 回顾（曾经害羞→你鼓励→拿了演讲一等奖）→ 再次感谢+邀请。强调句和虚拟语气是两个大亮点。' }
                },
                {
                    type: '道歉信', scene: '因故失约/损坏物品/打扰他人而道歉',
                    frame: '① 为 XX 事真诚道歉 → ② 解释原因（合理、简短）+ 提出补救方案 → ③ 再次致歉 + 请求谅解',
                    phrases: [
                        { e: 'I\'m writing to make a sincere apology to you for failing to attend your birthday party.', c: '为未能参加你的生日聚会，我写信真诚道歉。（开头必背）' },
                        { e: 'The reason is that my grandma suddenly fell ill and I had to look after her in hospital.', c: '原因是我奶奶突然生病，我必须在医院照顾她。（解释原因）' },
                        { e: 'To make up for it, I\'d like to invite you to dinner this weekend — how does that sound?', c: '为了弥补，我想这周末请你吃饭——你觉得怎么样？（补救方案）' },
                        { e: 'I hope you can accept my apology and understand my situation.', c: '希望你能接受我的道歉、理解我的处境。（请求谅解）' },
                        { e: 'Again, I\'m terribly sorry for any inconvenience caused.', c: '再次为带来的不便深表歉意。（结尾加强）' },
                    ],
                    sample: { en: 'Dear Anna,\n    I\'m writing to make a sincere apology to you for failing to attend your birthday party last Saturday.\n    I had been looking forward to it for days, but that morning my grandma suddenly fell ill and I had to accompany her to hospital. I didn\'t even have time to inform you in advance. To make up for it, I\'d like to invite you to dinner this weekend, when I will give you the present I prepared.\n    I hope you can understand my situation. Again, I\'m terribly sorry.\nYours,\nLi Hua', cn: '大意：道歉 → 原因（奶奶生病陪护）+ 补救（周末请吃饭+补礼物）→ 请求谅解。when 引导的非限制性从句是亮点。' }
                },
                {
                    type: '求助/咨询信', scene: '向外教/笔友请教问题、咨询课程或活动信息',
                    frame: '① 写信是想请你帮个忙/咨询 XX → ② 具体说明困难或想了解的 2-3 个问题 → ③ 感谢 + 盼复',
                    phrases: [
                        { e: 'I\'m writing to ask you a favor: could you help me improve my English writing?', c: '写信想请你帮个忙：能帮我提高英语写作吗？（开头直接）' },
                        { e: 'I wonder if you could recommend some suitable books for a beginner like me.', c: '不知你能否给我这样的初学者推荐一些合适的书。（I wonder if 客气提问）' },
                        { e: 'Another question is whether the summer course is open to high school students.', c: '另一个问题是暑期课程是否对高中生开放。（whether 从句）' },
                        { e: 'I would be grateful if you could reply at your earliest convenience.', c: '如能尽早回复，将不胜感激。（结尾必背）' },
                        { e: 'Thank you in advance for your kind help.', c: '提前感谢你的热心帮助。（结尾客套）' },
                    ],
                    sample: { en: 'Dear Professor Lee,\n    I\'m Li Hua, a senior high school student who is a big fan of your online history lectures. I\'m writing to ask for some information about your summer course.\n    First, I wonder if the course is open to high school students. Second, could you tell me how to sign up and whether there is any fee? Additionally, it would be great if you could recommend some books to read in advance.\n    I would be grateful if you could reply at your earliest convenience. Thank you!\nYours,\nLi Hua', cn: '大意：自我介绍+来意 → 三个问题（是否开放/如何报名/推荐书目）→ 盼复。问题用 I wonder if / whether 包装显得礼貌。' }
                },
                {
                    type: '通知', scene: '以学生会名义通知讲座/活动/安排变更',
                    frame: '① 标题 NOTICE + 一句话说明活动 → ② 时间、地点、对象、内容、要求（条理清晰）→ ③ 欢迎参加 + 落款（学生会+日期）',
                    phrases: [
                        { e: 'An English lecture on Western table manners will be given in the school hall.', c: '一场关于西方餐桌礼仪的英语讲座将在学校礼堂举行。（一句话点明活动）' },
                        { e: 'It is scheduled to begin at 3:00 p.m. on Friday, May 10th, and will last about two hours.', c: '定于5月10日周五下午3点开始，持续约两小时。（时间说清楚）' },
                        { e: 'All students interested in it are welcome to attend.', c: '欢迎所有感兴趣的同学参加。（对象）' },
                        { e: 'Those who want to take part are required to sign up at the office before Wednesday.', c: '想参加的同学须在周三前到办公室报名。（要求+定语从句）' },
                        { e: 'Please arrive on time and take notes if necessary.', c: '请准时到场，必要时做笔记。（注意事项）' },
                    ],
                    sample: { en: 'NOTICE\n    An English lecture on Western table manners will be given in the school hall, delivered by Professor Smith from Oxford University.\n    It is scheduled to begin at 3:00 p.m. on Friday, May 10th, and will last about two hours. All students interested in it are welcome. Those who want to attend are required to sign up at the Student Union office before Wednesday. Please arrive on time.\n    Don\'t miss the chance!\nThe Student Union\nMay 6th', cn: '大意：标题→什么活动谁来讲 → 时间/对象/报名方式/要求 → 号召。通知不用 Dear 开头，落款是单位+日期。' }
                },
                {
                    type: '倡议书', scene: '发起倡议：环保、读书、运动、节约粮食等',
                    frame: '① 指出现状/问题，发出倡议 → ② 具体行动 3 条（从我做起，可操作）→ ③ 呼吁大家一起行动，展望美好结果',
                    phrases: [
                        { e: 'As is known to all, plastic pollution has become a serious problem.', c: '众所周知，塑料污染已成为严重问题。（点明现状）' },
                        { e: 'Therefore, we propose that everyone (should) do the following things.', c: '因此我们倡议每个人做到以下几点。（propose that+虚拟，高级）' },
                        { e: 'First, use cloth bags instead of plastic ones when shopping.', c: '第一，购物时用布袋代替塑料袋。（行动要具体）' },
                        { e: 'Only in this way can we make a real difference to our environment.', c: '只有这样我们才能真正改变环境。（Only倒装，重磅加分）' },
                        { e: 'Let\'s join hands and take action right now — every small effort counts!', c: '让我们携手立即行动——每一份小努力都很重要！（呼吁收尾）' },
                    ],
                    sample: { en: 'Dear fellow students,\n    As is known to all, food waste has become a serious problem on campus. To build a green school, we hereby propose the following.\n    First, order only what you can eat in the canteen. Second, take the "Clear Your Plate" challenge and encourage your friends to join. Third, share leftover-free tips on the class board. Only in this way can we truly reduce waste.\n    Let\'s join hands and take action right now — every small effort counts!\nThe Student Union', cn: '大意：指出浪费粮食问题→倡议 → 三条具体行动 → Only 倒装 + 呼吁。倡议书的行动一定要"具体可做"，不要空喊口号。' }
                },
            ],
            xuxie: {
                tips: [
                    { t: '第一步：三划原文', r: '划人物关系 → 划情节冲突（谁遇到了什么困难）→ 划伏笔道具（原文特意提到的物品、天气、人物，续写里必须用上，这是改卷老师checking的"协同性"）。' },
                    { t: '第二步：两个首句定框架', r: '第一段首句通常是"事情继续发展/尝试解决"，第二段首句通常是"转折/结果出现"。先想清楚两段各写什么（每段 5-6 句），再动笔。' },
                    { t: '节奏公式：动作→情绪→动作', r: '一句动作推进情节，一句心理/情绪描写增加感染力，交替进行。忌讳整段全是 He did... Then he did...（流水账没有分）。' },
                    { t: '结尾必须点题升华', r: '最后 1-2 句呼应全文主题：成长感悟 / 亲情友情 / 勇气坚持。背几个万能结尾：That night, I understood the true meaning of... / Tears welled up in my eyes — not of sadness, but of gratitude.' },
                ],
                emotions: [
                    { name: '紧张 / 害怕', items: [
                        { e: 'My heart was pounding wildly against my chest.', c: '我的心在胸口狂跳。' },
                        { e: 'A wave of panic washed over me and my palms began to sweat.', c: '一阵恐慌涌上心头，我的手心开始出汗。' },
                        { e: 'Frozen with fear, she couldn\'t move a single step.', c: '她吓呆了，一步也挪不动。（非谓语开头加分）' },
                    ]},
                    { name: '开心 / 激动', items: [
                        { e: 'Her eyes lit up with excitement at the news.', c: '听到消息，她的眼睛激动得亮了起来。' },
                        { e: 'He jumped up and down, unable to contain his joy.', c: '他高兴得跳来跳去，抑制不住喜悦。' },
                        { e: 'A broad smile spread across her face.', c: '她的脸上绽开灿烂的笑容。' },
                    ]},
                    { name: '感动 / 温暖', items: [
                        { e: 'Tears welled up in my eyes — not of sadness, but of gratitude.', c: '泪水涌上我的眼眶——不是因为难过，而是因为感激。（万能结尾）' },
                        { e: 'A warm current surged through my heart.', c: '一股暖流涌上心头。' },
                        { e: 'Deeply touched, I hugged her tightly without a word.', c: '我深受感动，一言不发地紧紧抱住她。' },
                    ]},
                    { name: '伤心 / 失望', items: [
                        { e: 'His heart sank when he saw the result.', c: '看到结果，他的心一沉。' },
                        { e: 'She bit her lip, fighting back tears.', c: '她咬着嘴唇，强忍泪水。' },
                        { e: 'A sense of loss overwhelmed me at that moment.', c: '那一刻，一种失落感将我淹没。' },
                    ]},
                    { name: '惊讶 / 意外', items: [
                        { e: 'He froze, his eyes widening in disbelief.', c: '他愣住了，难以置信地睁大眼睛。（独立主格加分）' },
                        { e: 'To her astonishment, the box was completely empty.', c: '令她震惊的是，盒子完全是空的。' },
                        { e: 'I couldn\'t believe my eyes — it was Dad standing at the door.', c: '我不敢相信自己的眼睛——站在门口的正是爸爸。' },
                    ]},
                ],
                actions: [
                    { name: '跑 / 追（代替 run）', items: [
                        { e: 'He dashed out of the room and raced down the street.', c: '他冲出房间，沿街飞奔。（dash/race 比 run 高级）' },
                        { e: 'She sprinted towards the finish line with all her strength.', c: '她用尽全力向终点冲刺。' },
                        { e: 'Out of breath, he finally caught up with the old man.', c: '他上气不接下气，终于追上了老人。' },
                    ]},
                    { name: '看 / 观察（代替 look）', items: [
                        { e: 'He stared at the letter, his hands trembling slightly.', c: '他盯着那封信，双手微微颤抖。' },
                        { e: 'She glanced around nervously before knocking at the door.', c: '敲门前，她紧张地环顾四周。' },
                        { e: 'The boy fixed his eyes on the medal, lost in thought.', c: '男孩目不转睛地盯着奖牌，陷入沉思。' },
                    ]},
                    { name: '说 / 喊（代替 say）', items: [
                        { e: '"We made it!" he exclaimed, punching the air.', c: '"我们成功了！"他挥拳喊道。（exclaim+动作）' },
                        { e: 'She whispered a "thank you", her voice trembling with emotion.', c: '她轻声说了句"谢谢"，声音因激动而颤抖。' },
                        { e: '"Never give up," Grandpa murmured, patting me on the shoulder.', c: '"永远别放弃，"爷爷轻声说，拍了拍我的肩。' },
                    ]},
                    { name: '哭 / 笑（更有画面感）', items: [
                        { e: 'Tears streamed down her cheeks as she read the note.', c: '读着字条，泪水顺着她的脸颊流下。' },
                        { e: 'He burst into laughter, all his worries melting away.', c: '他大笑起来，所有的烦恼烟消云散。（独立主格）' },
                        { e: 'She managed a weak smile through her tears.', c: '她含着泪勉强挤出一丝微笑。' },
                    ]},
                ],
                scenery: [
                    { name: '渲染紧张压抑', items: [
                        { e: 'Dark clouds were gathering, and the wind began to howl.', c: '乌云密布，狂风开始呼啸。' },
                        { e: 'The room fell into dead silence; even a pin drop could be heard.', c: '房间陷入死寂，连针掉在地上都能听见。' },
                    ]},
                    { name: '烘托温馨明快', items: [
                        { e: 'The golden sunlight streamed through the window, warming everything it touched.', c: '金色的阳光洒进窗户，温暖了它触及的一切。' },
                        { e: 'Birds were singing merrily in the trees, as if celebrating for us.', c: '鸟儿在枝头欢快歌唱，仿佛在为我们庆祝。（as if 拟人）' },
                    ]},
                    { name: '表现时间流逝 / 转场', items: [
                        { e: 'Time seemed to freeze at that moment.', c: '那一刻，时间仿佛凝固了。' },
                        { e: 'Before I knew it, the sun had already set behind the hills.', c: '不知不觉，太阳已落到山后。（过去完成时）' },
                    ]},
                ],
            },
        };

        // ==========================================
        // 3.45 语法填空整篇仿真（每单元 1 篇 × 10 空，高考同款格式：给词变形 + 纯空格）
        //      blanks[i]: hint=括号提示词(空串=纯空格) / ans=可接受答案数组(小写比对) / tag=考点
        // ==========================================
        const GRAMMAR_FILL_DB = {
            'B1-1': { title: 'My New Life at Senior High', text: "Life in senior high school is full of challenges. On my first day, I was completely {1} (confuse) by the timetable, and the first maths problem was even more {2} (confuse). Luckily, my teacher gave me some {3} (use) advice. She told me to make a study schedule and follow it {4} (strict). Now I am getting used to {5} (manage) my time well. I also take part in extra-curricular {6} (activity), which help me relax. As a monitor, I should be responsible {7} the class. I am looking forward to {8} (improve) my English. With effort, every problem has a {9} (solve), and my teenage life will be busy but {10} (wonder).", blanks: [
                { hint: 'confuse', ans: ['confused'], tag: '-ed 表感受者的状态（我感到困惑）' },
                { hint: 'confuse', ans: ['confusing'], tag: '-ing 表引发感受的性质（令人困惑的）' },
                { hint: 'use', ans: ['useful'], tag: '名词前用形容词' },
                { hint: 'strict', ans: ['strictly'], tag: '修饰动词用副词' },
                { hint: 'manage', ans: ['managing'], tag: 'be used to 的 to 是介词+doing' },
                { hint: 'activity', ans: ['activities'], tag: '可数名词复数' },
                { hint: '', ans: ['for'], tag: 'be responsible for 固定搭配' },
                { hint: 'improve', ans: ['improving'], tag: 'look forward to + doing' },
                { hint: 'solve', ans: ['solution'], tag: '冠词 a 后填名词' },
                { hint: 'wonder', ans: ['wonderful'], tag: '表语用形容词' },
            ] },
            'B1-2': { title: 'A Trip to Singapore', text: "Dear Chris, I'm so excited! We {1} (fly) to Singapore this Saturday — the tickets have already been booked. Last month we applied {2} our visas, and yesterday they finally arrived. Look! Mum {3} (check) the weather report for the trip now. The tourist {4} (attract) there are said to be {5} (amaze), and we plan to go {6} (sightsee) in the old streets every morning. The hotel offers comfortable {7} (accommodate) at a good price. My brother stayed at home last summer, but this year he {8} (come) with us — he is packing his suitcase at the moment. It is best to pack light so that we can move around {9} (easy). I can hardly wait {10} (share) my photos with you!", blanks: [
                { hint: 'fly', ans: ['are flying', 'will fly', 'are going to fly'], tag: '位移动词进行时表将来（已订票，最佳答案）' },
                { hint: '', ans: ['for'], tag: 'apply for + 某物（申请签证）' },
                { hint: 'check', ans: ['is checking'], tag: 'now → 现在进行时' },
                { hint: 'attract', ans: ['attractions'], tag: '形容词 tourist 后填名词复数' },
                { hint: 'amaze', ans: ['amazing'], tag: '-ing 表引发感受的性质（令人惊叹的）' },
                { hint: 'sightsee', ans: ['sightseeing'], tag: 'go doing 固定搭配' },
                { hint: 'accommodate', ans: ['accommodation', 'accommodations'], tag: '形容词后填名词' },
                { hint: 'come', ans: ['is coming'], tag: '进行时表将来（对比 last summer）' },
                { hint: 'easy', ans: ['easily'], tag: '修饰动词用副词' },
                { hint: 'share', ans: ['to share'], tag: 'wait to do 固定搭配' },
            ] },
            'B1-3': { title: 'The Road to Fitness', text: "{1} matters most in sports is not winning but never giving up. My cousin Lin used to be weak, so he decided that something must {2} (do) about it. Every morning he runs on the {3} (track) near his home, and his diet {4} (balance) carefully by his mother every day. He believes athletes should {5} (keep) a positive attitude even after failure. Last month, he competed {6} the school swimming match. Though he didn't win, the crowd cheered {7} (loud) for his determination. Sweat never lies — his {8} (strong) has improved greatly. Now he is {9} (physical) fit and full of energy. His story tells us that great {10} (determine) leads to success.", blanks: [
                { hint: '', ans: ['what'], tag: 'What 引导主语从句（缺主语）' },
                { hint: 'do', ans: ['be done'], tag: '情态动词被动：must be done' },
                { hint: 'track', ans: ['track'], tag: '原词（考0变化辨析）', noChange: true },
                { hint: 'balance', ans: ['is balanced'], tag: '一般现在时被动（every day）' },
                { hint: 'keep', ans: ['keep'], tag: '情态动词后接原形（零变化陷阱）', noChange: true },
                { hint: '', ans: ['in'], tag: 'compete in 固定搭配' },
                { hint: 'loud', ans: ['loudly'], tag: '修饰动词用副词' },
                { hint: 'strong', ans: ['strength'], tag: '物主代词后填名词' },
                { hint: 'physical', ans: ['physically'], tag: '修饰形容词 fit 用副词' },
                { hint: 'determine', ans: ['determination'], tag: '形容词 great 后填名词' },
            ] },
            'B1-4': { title: 'After the Earthquake', text: "Last month, a terrible earthquake hit a small town, {1} (cause) great damage. Many buildings {2} (destroy) in a few seconds. The rescue team, {3} arrived within hours, worked day and night. A little boy {4} parents were trapped under the ruins kept calling for help. The rescuers {5} finally saved him were praised by everyone. People who {6} (be) trapped were taken to a safe shelter quickly. Doctors made great {7} (effort) to treat the injured, telling them to stay {8} (calm) and breathe slowly. The town is now being rebuilt, and those {9} survived will never forget the kindness they received. It was a disaster, but also {10} lesson about love and courage.", blanks: [
                { hint: 'cause', ans: ['causing'], tag: '现在分词作结果状语' },
                { hint: 'destroy', ans: ['were destroyed'], tag: '过去时被动（被摧毁）' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指物（逗号后不能用that）' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（男孩的父母）' },
                { hint: '', ans: ['who', 'that'], tag: '定语从句指人作主语' },
                { hint: 'be', ans: ['were'], tag: '从句谓语跟先行词 people（复数+过去）' },
                { hint: 'effort', ans: ['efforts'], tag: 'make great efforts 固定搭配' },
                { hint: 'calm', ans: ['calm'], tag: 'stay + 形容词作表语', noChange: true },
                { hint: '', ans: ['who', 'that'], tag: '定语从句指人作主语' },
                { hint: '', ans: ['a'], tag: '不定冠词（一次教训）' },
            ] },
            'B1-5': { title: 'The Journey of Learning English', text: "English is a global language {1} which people from different countries communicate. At first, I found {2} difficult to remember so many new words. My teacher told me that vocabulary refers {3} the words we must master, and she showed me a system {4} which I could review words regularly. I really appreciate {5} (she) help. Now I have a positive {6} (attitude) towards learning. The word 'dragon', for example, is a {7} (symbol) of good luck in China, which shows language and culture are closely connected. Though I still struggle {8} grammar sometimes, I am becoming more {9} (fluence) than before. I would appreciate {10} if you could share your learning methods with me.", blanks: [
                { hint: '', ans: ['through', 'with', 'in'], tag: '介词+which：communicate through/with' },
                { hint: '', ans: ['it'], tag: 'find it adj to do 形式宾语' },
                { hint: '', ans: ['to'], tag: 'refer to 固定搭配' },
                { hint: '', ans: ['with', 'by'], tag: '介词+which：用这个系统复习' },
                { hint: 'she', ans: ['her'], tag: '名词前用形容词性物主代词' },
                { hint: 'attitude', ans: ['attitude'], tag: '原词：attitude towards（考搭配）', noChange: true },
                { hint: 'symbol', ans: ['symbol'], tag: '原词：a symbol of（考搭配）', noChange: true },
                { hint: '', ans: ['with'], tag: 'struggle with 固定搭配' },
                { hint: 'fluence', ans: ['fluent'], tag: 'more 后接形容词比较结构' },
                { hint: '', ans: ['it'], tag: 'appreciate it if 固定句型' },
            ] },
            'B2-1': { title: 'Protecting Our Heritage', text: "Cultural heritage is the memory of a nation, so it is well worth {1} (protect). In my hometown, an ancient temple {2} (build) over 800 years ago still stands by the river. To prevent it {3} being damaged, the local government has taken many measures. Visitors are limited to 500 a day, and a digital copy of every wall painting {4} (create) last year. There is no doubt {5} these measures are effective. The temple, {6} attracts thousands of tourists, has become a symbol of the city. Experts also made a {7} (propose) to promote traditional crafts among young people. I strongly believe {8} keeping a balance between development and protection is possible. Nothing is more {9} (value) than passing our culture on to the next {10} (generate).", blanks: [
                { hint: 'protect', ans: ['protecting'], tag: 'be worth doing 死规定' },
                { hint: 'build', ans: ['built'], tag: '过去分词作后置定语（被建造）' },
                { hint: '', ans: ['from'], tag: 'prevent...from doing（被动from不省）' },
                { hint: 'create', ans: ['was created'], tag: '过去时被动（last year）' },
                { hint: '', ans: ['that'], tag: '同位语从句（doubt 的内容）' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指物' },
                { hint: 'propose', ans: ['proposal'], tag: '冠词 a 后填名词' },
                { hint: '', ans: ['that'], tag: 'believe that 宾语从句（句子完整）' },
                { hint: 'value', ans: ['valuable'], tag: 'more 后接形容词' },
                { hint: 'generate', ans: ['generation'], tag: '形容词 next 后填名词' },
            ] },
            'B2-2': { title: 'Saving the Tibetan Antelope', text: "The Tibetan antelope is a species living on the plateau. Years ago, its number dropped {1} (sharp) because of illegal hunting, and its habitat {2} (destroy) at that time. It is high time that we {3} (take) action. Luckily, a nature reserve {4} (set) up right now to give them a safer home. Thanks to these {5} (effect) measures, the number is recovering. However, some other species are still in danger of becoming {6} (extinction). Scientists warn that it is {7} (legal) to hunt wild animals, and whoever breaks the law will be punished. The alarm {8} (ring) — we must reduce the threat {9} human activities cause. Only by living in harmony with wildlife {10} we build a beautiful planet.", blanks: [
                { hint: 'sharp', ans: ['sharply'], tag: '修饰动词用副词' },
                { hint: 'destroy', ans: ['was being destroyed', 'was destroyed'], tag: '过去(进行)被动' },
                { hint: 'take', ans: ['took', 'should take'], tag: 'It is high time that + 过去式' },
                { hint: 'set', ans: ['is being set'], tag: '现在进行时被动（right now）' },
                { hint: 'effect', ans: ['effective'], tag: '名词前用形容词' },
                { hint: 'extinction', ans: ['extinct'], tag: 'become + 形容词' },
                { hint: 'legal', ans: ['illegal'], tag: '否定前缀 il-（语义：违法）' },
                { hint: 'ring', ans: ['is ringing', 'has rung'], tag: '警钟正在敲响' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句作宾语（threat 被 cause）' },
                { hint: '', ans: ['can'], tag: 'Only+状语句首 → 部分倒装' },
            ] },
            'B2-3': { title: 'Life Online', text: "The Internet has changed our lives greatly since it {1} (invent). Now we have easy access to {2} (inform) from all over the world. Great progress {3} (make) in online education in the past few years. It is convenient {4} students to attend classes at home. However, problems have appeared as well. Some netizens' private information {5} (steal) recently, which reminds us to update our passwords {6} (regular). Besides, a lot of fake news spreads quickly, so we should think {7} (critical) before believing anything online. Experts suggest that parents monitor {8} children spend their time online. The Internet is a tool — {9} it brings benefits or harm depends on the {10} (use) themselves.", blanks: [
                { hint: 'invent', ans: ['was invented'], tag: 'since + 过去时被动' },
                { hint: 'inform', ans: ['information'], tag: 'access to + 名词（不可数）' },
                { hint: 'make', ans: ['has been made'], tag: '现在完成时被动（in the past few years）' },
                { hint: '', ans: ['for'], tag: 'It is convenient for sb to do' },
                { hint: 'steal', ans: ['has been stolen', 'was stolen'], tag: 'recently → 完成时被动' },
                { hint: 'regular', ans: ['regularly'], tag: '修饰动词用副词' },
                { hint: 'critical', ans: ['critically'], tag: '修饰动词 think 用副词' },
                { hint: '', ans: ['how', 'where'], tag: '宾语从句：监督孩子如何/在哪上网' },
                { hint: '', ans: ['whether'], tag: 'whether...or... 主语从句' },
                { hint: 'use', ans: ['users'], tag: '冠词后名词（使用者，复数）' },
            ] },
            'B2-4': { title: 'A Kingdom of Stories', text: "The United Kingdom consists {1} four parts, and each has its own traditions. Last summer I visited an ancient castle {2} (locate) on a hill in Scotland. The castle, with its walls {3} (paint) hundreds of years ago, belongs {4} a noble family. What surprised me most {5} (be) its unusual architecture. Our guide, a {6} (generosity) old man, told us many puzzles about its history. The collection of old maps {7} (display) in the hall attracts many curious visitors every year. That is {8} the castle is famous for. I took many photos, some of {9} were shared online. It was a(n) {10} (forget) experience indeed.", blanks: [
                { hint: '', ans: ['of'], tag: 'consist of 固定搭配（无被动）' },
                { hint: 'locate', ans: ['located'], tag: '过去分词作后置定语' },
                { hint: 'paint', ans: ['painted'], tag: 'with+名词+过去分词（被画）' },
                { hint: '', ans: ['to'], tag: 'belong to 固定搭配（主动无被动）' },
                { hint: 'be', ans: ['was'], tag: '主语从句作主语谓语用单数（过去）' },
                { hint: 'generosity', ans: ['generous'], tag: '冠词+___+名词 → 形容词' },
                { hint: 'display', ans: ['displayed'], tag: '过去分词作后置定语（被展出）' },
                { hint: '', ans: ['what'], tag: 'what 引导表语从句（for 缺宾语）' },
                { hint: '', ans: ['which'], tag: '介词 of + which（不能用that）' },
                { hint: 'forget', ans: ['unforgettable'], tag: '否定前缀+able（难忘的）' },
            ] },
            'B2-5': { title: 'The Power of Music', text: "{1} (move) by the beautiful melody, the audience stood up and applauded. This was young pianist Lin Yao's first {2} (perform) on the big stage. Born in an ordinary family, Lin showed extraordinary {3} (talented) at the age of five. It suddenly occurred to her father {4} the girl deserved a chance. To everyone's {5} (relieve), years of hard training finally paid off. {6} (compare) with other players, Lin has more previous experience of failure, {7} makes her calmer in competitions. When asked about her secret, she smiled: \"Practice, and never react {8} (nervous) to mistakes.\" Her original works {9} (perform) by many musicians since last year. Music, she believes, is a language {10} everyone can understand.", blanks: [
                { hint: 'move', ans: ['moved'], tag: '句首-ed作状语（观众被感动）' },
                { hint: 'perform', ans: ['performance'], tag: '序数词后填名词' },
                { hint: 'talented', ans: ['talent'], tag: '形容词后填名词' },
                { hint: '', ans: ['that'], tag: 'It occurred to sb that 固定句型' },
                { hint: 'relieve', ans: ['relief'], tag: "to one's + 情感名词" },
                { hint: 'compare', ans: ['compared'], tag: 'Compared with 句首作状语' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: 'nervous', ans: ['nervously'], tag: '修饰动词用副词' },
                { hint: 'perform', ans: ['have been performed'], tag: 'since → 完成时被动' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句作宾语（understand的宾语）' },
            ] },
            'B3-1': { title: 'The Spring Festival at Grandma\'s', text: "Every year, my family gathers at Grandma's house for the Spring Festival, {1} origin dates back thousands of years. {2} makes this festival special is the atmosphere of family love. It is a custom {3} people eat dumplings and stay up late on New Year's Eve. Grandma always decorates the house {4} red lanterns, believing red drives away bad luck. The moment {5} which we set off fireworks is my favourite. A typical {6} (celebrate) also includes giving lucky money. Last year, my little cousin asked {7} the money was always in red envelopes. Grandma explained that red is a {8} (typical) Chinese colour of joy. Festivals range {9} ancient ones to modern ones, but the belief {10} family comes first never changes.", blanks: [
                { hint: '', ans: ['whose'], tag: '定语从句表所属（节日的起源）' },
                { hint: '', ans: ['what'], tag: 'What 主语从句（makes 缺主语）' },
                { hint: '', ans: ['that'], tag: '同位语从句解释 custom' },
                { hint: '', ans: ['with'], tag: 'decorate...with 固定搭配' },
                { hint: '', ans: ['at', 'during', 'in'], tag: '介词+which（在那一刻）' },
                { hint: 'celebrate', ans: ['celebration'], tag: '冠词+形容词后填名词' },
                { hint: '', ans: ['why'], tag: '宾语从句：问为什么' },
                { hint: 'typical', ans: ['typical'], tag: '原词：名词前形容词', noChange: true },
                { hint: '', ans: ['from'], tag: 'range from...to 固定搭配' },
                { hint: '', ans: ['that'], tag: '同位语从句解释 belief' },
            ] },
            'B3-2': { title: 'A Life That Makes a Difference', text: "Doctor Lin Qiaozhi devoted her whole life {1} helping women and children. {2} she cared about most was her patients' health rather than fame. Born in 1901, she found {3} hard for women to receive medical training at that time, but she never gave up. It is estimated that she delivered over 50,000 babies in her {4} (life). She thought it a great honour {5} (serve) the people. Even after she retired, she made outstanding {6} (contribute) to medical charity. Her moral courage and {7} (virtuous) still inspire us today. {8} is willing to work hard, like Dr. Lin, deserves our respect. Tough as the road was, she overcame every difficulty {9} (patient). Her story proves that {10} matters is not how long you live, but how you live.", blanks: [
                { hint: '', ans: ['to'], tag: 'devote...to doing（to是介词）' },
                { hint: '', ans: ['what'], tag: 'What 主语从句（cared about 缺宾语）' },
                { hint: '', ans: ['it'], tag: 'find it hard to do 形式宾语' },
                { hint: 'life', ans: ['lifetime', 'life'], tag: '物主代词后填名词', noChange: true },
                { hint: 'serve', ans: ['to serve'], tag: 'think it an honour to do' },
                { hint: 'contribute', ans: ['contributions'], tag: 'make contributions to 固定搭配' },
                { hint: 'virtuous', ans: ['virtue', 'virtues'], tag: '并列名词（and 前后一致）' },
                { hint: '', ans: ['whoever'], tag: 'Whoever 引导主语从句（任何人）' },
                { hint: 'patient', ans: ['patiently'], tag: '修饰动词用副词' },
                { hint: '', ans: ['what'], tag: 'what 主语从句（matters 缺主语）' },
            ] },
            'B3-3': { title: 'A City of Many Cultures', text: "San Francisco is a city {1} diverse cultures live in harmony. When {2} (visit) Chinatown last year, I was amazed by its lively atmosphere. The district, {3} history goes back to the 1850s, is home to thousands of Chinese Americans. Many of them admit {4} (miss) their hometown, but they have also earned respect through hard work. If {5} (give) a chance, I would love to stay longer. A local guide told us that early immigrants sought gold here, and a small {6} (minor) of them made a fortune. Their descendants keep the traditions {7} (alive) today. What impressed me most was a museum {8} (build) to record this history. Though {9} (tire), I felt the trip was worthwhile — the city taught me {10} diversity means.", blanks: [
                { hint: '', ans: ['where'], tag: 'where 引导定语从句（在城市里）' },
                { hint: 'visit', ans: ['visiting'], tag: '状从省略：When (I was) visiting' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（街区的历史）' },
                { hint: 'miss', ans: ['missing'], tag: 'admit + doing' },
                { hint: 'give', ans: ['given'], tag: '状从省略：If (I were) given（被给予）' },
                { hint: 'minor', ans: ['minority'], tag: '冠词+形容词后填名词' },
                { hint: 'alive', ans: ['alive'], tag: 'keep + 宾语 + 形容词', noChange: true },
                { hint: 'build', ans: ['built'], tag: '过去分词作后置定语' },
                { hint: 'tire', ans: ['tired'], tag: '状从省略：Though (I was) tired' },
                { hint: '', ans: ['what'], tag: '宾语从句缺宾语用 what' },
            ] },
            'B3-4': { title: 'Reaching for the Stars', text: "China's space industry has attached great importance {1} exploration since the 1950s. The first satellite, Dongfanghong-1, {2} (launch) in 1970, marked a new age. Scientists {3} have worked so hard must have made countless sacrifices — we can imagine how difficult it {4} (be) in those years. Today, our astronauts {5} (train) for new missions right now, and a new space station is to {6} (complete) in the near future. The universe holds many {7} (mystery), such as black holes, {8} gravity is so strong that even light cannot escape. Some resources on the moon may {9} (use) to benefit mankind one day. Our signal to the stars is clear: we come in peace, with curiosity and {10} (determine).", blanks: [
                { hint: '', ans: ['to'], tag: 'attach importance to（to是介词）' },
                { hint: 'launch', ans: ['launched'], tag: '过去分词作后置定语（被发射）' },
                { hint: '', ans: ['who', 'that'], tag: '定语从句指人作主语' },
                { hint: 'be', ans: ['was'], tag: '感叹句谓语（过去）' },
                { hint: 'train', ans: ['are training', 'are being trained'], tag: 'right now → 现在进行时' },
                { hint: 'complete', ans: ['be completed'], tag: 'be to be done（计划被完成）' },
                { hint: 'mystery', ans: ['mysteries'], tag: 'many 后可数名词复数' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（黑洞的引力）' },
                { hint: 'use', ans: ['be used'], tag: '情态动词被动：may be used' },
                { hint: 'determine', ans: ['determination'], tag: '介词 with 后填名词' },
            ] },
            'B3-5': { title: 'The Million Pound Bank Note', text: "Have you read The Million Pound Bank Note, a play {1} (write) by Mark Twain? Henry, a poor American, lands in London by accident. Without money or friends, he {2} (starve) on the street — but for a strange bet between two rich brothers, he would have remained penniless. They give him a million-pound note, and people's attitudes change {3} (immediate). Waiters who once judged him {4} his appearance now treat him like a king. The scene {5} the restaurant owner counts the money again and again is really {6} (amuse). The play shows that a large {7} (amount) of money can test human nature. Henry, {8} (honest) speaking, remains genuine and kind. If people today {9} (read) this play carefully, they would understand: good manners cost nothing, but {10} (patient) and honesty are priceless.", blanks: [
                { hint: 'write', ans: ['written'], tag: '过去分词作后置定语（被写）' },
                { hint: 'starve', ans: ['is starving', 'starves'], tag: '故事现在时叙述' },
                { hint: 'immediate', ans: ['immediately'], tag: '修饰动词用副词' },
                { hint: '', ans: ['by', 'from'], tag: 'judge by/from 固定搭配' },
                { hint: '', ans: ['where', 'in which'], tag: '定语从句（在场景里）' },
                { hint: 'amuse', ans: ['amusing'], tag: '-ing 表引发感受的性质（令人发笑的）' },
                { hint: 'amount', ans: ['amount'], tag: 'a large amount of 固定搭配', noChange: true },
                { hint: 'honest', ans: ['honestly'], tag: 'honestly speaking 插入语' },
                { hint: 'read', ans: ['read'], tag: '虚拟语气：对现在假设用过去式（read过去式同形）', noChange: true },
                { hint: 'patient', ans: ['patience'], tag: '并列主语填名词' },
            ] },
            'S1-1': { title: 'Tu Youyou and Her Great Discovery', text: "Tu Youyou, {1} won the Nobel Prize in 2015, is a scientist committed to {2} (fight) malaria. In the 1960s, the disease was spreading, and under no circumstances {3} scientists allowed to give up the research. Tu and her team read thousands of ancient books, many of {4} recorded traditional Chinese medicine. After 190 failed experiments, they finally made a {5} (remark) discovery — artemisinin. The medicine, {6} (obtain) from a common plant, has saved millions of lives. It was a profound achievement {7} changed the world. Tu once said that honours belonged to the whole team, {8} showed her modesty. Her academic spirit — never stop {9} (evaluate) and improving — is worth {10} (learn) from by every student.", blanks: [
                { hint: '', ans: ['who'], tag: '非限制性定语从句指人（逗号后不能用that）' },
                { hint: 'fight', ans: ['fighting'], tag: 'be committed to + doing' },
                { hint: '', ans: ['were'], tag: '否定短语句首 → 部分倒装' },
                { hint: '', ans: ['which'], tag: 'many of which（介词后不能用that）' },
                { hint: 'remark', ans: ['remarkable'], tag: '冠词后接形容词+名词' },
                { hint: 'obtain', ans: ['obtained'], tag: '过去分词作定语（被提取）' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句指物作主语' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: 'evaluate', ans: ['evaluating'], tag: 'stop doing（停止做）' },
                { hint: 'learn', ans: ['learning'], tag: 'be worth doing 死规定' },
            ] },
            'S1-2': { title: 'Life in 2050', text: "What will life be like in 2050? Scientists predict that by then, people {1} (live) in smart houses with everything connected. At this time next year, engineers {2} (test) driverless buses in our city. AI doctors are likely {3} (detect) diseases much earlier than humans, and warnings {4} (send) to patients' watches automatically. With technology {5} (develop) so fast, many jobs will disappear, {6} others will be created. Some people worry about security, and their concern is {7} (understand). However, an efficient system with strict rules {8} (design) right now to protect privacy. It is predicted that clean energy, {9} is both cheap and endless, will power our homes. The future belongs to those who prepare for it {10} (innovative).", blanks: [
                { hint: 'live', ans: ['will be living', 'will live'], tag: '将来(进行)时：by then' },
                { hint: 'test', ans: ['will be testing'], tag: 'at this time next year → 将来进行时' },
                { hint: 'detect', ans: ['to detect'], tag: 'be likely to do' },
                { hint: 'send', ans: ['will be sent'], tag: '将来时被动（被发送）' },
                { hint: 'develop', ans: ['developing'], tag: 'with复合结构（技术主动发展）' },
                { hint: '', ans: ['while', 'but', 'and'], tag: '连词表对比/并列' },
                { hint: 'understand', ans: ['understandable'], tag: '表语形容词（可以理解的）' },
                { hint: 'design', ans: ['is being designed'], tag: '现在进行时被动（right now）' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指物' },
                { hint: 'innovative', ans: ['innovatively'], tag: '修饰动词用副词' },
            ] },
            'S1-3': { title: 'A Walk in the National Park', text: "{1} (visit) a national park is like walking into a living museum. Last month, our class went to a wetland park, {2} appeal lies in its untouched beauty. {3} (protect) the environment, visitors are prohibited {4} feeding the wild birds. Our guide said that {5} (conserve) water and energy is everyone's duty, and even a small action makes a difference. Wandering along the paths, we observed birds {6} (build) their nests. The scenery was so fascinating {7} we forgot the time. The park charges no fee, but the number of visitors {8} (limit) to 2,000 per day, which is a wise theme of management. Broad forests, visible stars at night, fresh air — all these remind us {9} nature gives us and why it is worth {10} (preserve).", blanks: [
                { hint: 'visit', ans: ['visiting'], tag: '-ing作主语（谓语is单数）' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（公园的魅力）' },
                { hint: 'protect', ans: ['to protect'], tag: '不定式作目的状语' },
                { hint: '', ans: ['from'], tag: 'prohibit...from doing' },
                { hint: 'conserve', ans: ['conserving'], tag: '-ing作主语（谓语is单数）' },
                { hint: 'build', ans: ['building'], tag: 'observe sb doing（正在筑巢）' },
                { hint: '', ans: ['that'], tag: 'so...that 结果状语从句' },
                { hint: 'limit', ans: ['is limited'], tag: '一般现在时被动（被限制）' },
                { hint: '', ans: ['what'], tag: '宾语从句缺宾语用 what' },
                { hint: 'preserve', ans: ['preserving'], tag: 'be worth doing' },
            ] },
            'S1-4': { title: 'The Silent Language', text: "Body language plays an important role in communication, and people cannot avoid {1} (use) it. Different cultures, however, interpret gestures {2} (different). In some countries, nodding means agreement, while in others it {3} (do) mean the same thing — it can even mean \"no\"! My foreign friend Anna admitted {4} (feel) confused when she first came to China. She suggested {5} (make) a list of local gestures, which proved really helpful. Now she doesn't mind {6} (ask) about cultural differences at all; her hobby is {7} (observe) how people interact. Once, seeing me wave my hand, she thought I was angry, but I {8} explain that it was merely a greeting. It is appropriate {9} learners to keep practising {10} they master these unspoken rules.", blanks: [
                { hint: 'use', ans: ['using'], tag: 'avoid + doing' },
                { hint: 'different', ans: ['differently'], tag: '修饰动词用副词' },
                { hint: 'do', ans: ["doesn't"], tag: 'do 否定强调（并不意味着）' },
                { hint: 'feel', ans: ['feeling', 'having felt'], tag: 'admit + doing' },
                { hint: 'make', ans: ['making'], tag: 'suggest + doing' },
                { hint: 'ask', ans: ['being asked'], tag: "mind + being done（被问）" },
                { hint: 'observe', ans: ['observing'], tag: '-ing作表语（爱好是观察）' },
                { hint: '', ans: ['did'], tag: 'do/did 强调谓语（我确实解释了）' },
                { hint: '', ans: ['for'], tag: 'It is appropriate for sb to do' },
                { hint: '', ans: ['until', 'till', 'before'], tag: '连词：直到掌握为止' },
            ] },
            'S1-5': { title: 'The Father of Hybrid Rice', text: "Yuan Longping devoted his life to a dream: {1} (attain) high rice yields to feed the world. In the 1960s, food shortage was a serious problem, and it was essential that a solution {2} (find) quickly. It was in the rice fields {3} Yuan spent most of his time. Facing doubts, he held a conventional-breaking belief {4} hybrid rice could greatly increase production. After years of hard work, he and his team obtained {5} (astonish) results — yields rose by more than 20 percent. His innovation {6} (regard) as a great breakthrough worldwide since then. Even in his eighties, he insisted on {7} (examine) the fields in person every day. It is no exaggeration to say that his expansion of agricultural science tackled world hunger {8} (effective). He once said, \"I am merely a farmer {9} knows some science.\" Such modesty, together with his achievements, {10} (make) him a true pioneer.", blanks: [
                { hint: 'attain', ans: ['attaining', 'to attain'], tag: '同位语解释 dream' },
                { hint: 'find', ans: ['be found', 'should be found'], tag: 'essential that + (should)+原形被动' },
                { hint: '', ans: ['that'], tag: '强调句：It was...that（强调地点状语）' },
                { hint: '', ans: ['that'], tag: '同位语从句解释 belief' },
                { hint: 'astonish', ans: ['astonishing'], tag: '-ing 表引发感受的性质（惊人的结果）' },
                { hint: 'regard', ans: ['has been regarded'], tag: 'since then → 完成时被动' },
                { hint: 'examine', ans: ['examining'], tag: 'insist on + doing（to/on是介词类考法）' },
                { hint: 'effective', ans: ['effectively'], tag: '修饰动词用副词' },
                { hint: '', ans: ['who', 'that'], tag: '定语从句指人作主语' },
                { hint: 'make', ans: ['makes', 'made'], tag: 'together with 不影响主语单数' },
            ] },
            'S2-1': { title: 'The Doctor Who Fought Cholera', text: "In 1854, a severe outbreak of cholera hit London, and thousands of victims {1} (expose) to the deadly disease. Most people believed that bad air was to {2} (blame), but Dr John Snow suspected the water {3} being the real cause. To prove his theory, he investigated every case and marked the deaths on a map, {4} showed that most victims lived near one water pump. The evidence was so convincing {5} the government removed the pump handle {6} (immediate). The number of new cases dropped {7} (sharp) soon afterwards. Snow's {8} (conclude) — that polluted water caused the disease — changed public health forever. His scientific characteristic, curiosity plus careful analysis, {9} (praise) ever since. Today, whenever an unknown disease appears, scientists still follow the method {10} Snow created.", blanks: [
                { hint: 'expose', ans: ['were exposed'], tag: 'be exposed to（过去被动）' },
                { hint: 'blame', ans: ['blame'], tag: 'be to blame 主动表被动', noChange: true },
                { hint: '', ans: ['of'], tag: 'suspect...of 固定搭配' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代地图' },
                { hint: '', ans: ['that'], tag: 'so...that 结果状语从句' },
                { hint: 'immediate', ans: ['immediately'], tag: '修饰动词用副词' },
                { hint: 'sharp', ans: ['sharply'], tag: '修饰动词用副词' },
                { hint: 'conclude', ans: ['conclusion'], tag: '物主代词后填名词' },
                { hint: 'praise', ans: ['has been praised'], tag: 'ever since → 完成时被动' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句作宾语' },
            ] },
            'S2-2': { title: 'Bridging Two Cultures', text: "{1} (encourage) by her parents, Xie Lei went to study in the UK last year. At first, she found it hard to adapt {2} the new environment. {3} (face) with a totally different teaching style, she once doubted herself. Her tutor advised her to participate {4} class discussions actively instead of just listening. She also joined a host family, {5} helped her understand British culture better. Gradually, she qualified {6} an excellent exchange student. \"Studying abroad is a complex but {7} (reward) journey,\" she recalled. \"You must be ambitious, and more {8} (important), stay true to yourself.\" Now she is engaged {9} building a bridge between the two cultures, motivating more students {10} (chase) their dreams.", blanks: [
                { hint: 'encourage', ans: ['encouraged'], tag: '句首-ed作状语（被鼓励）' },
                { hint: '', ans: ['to'], tag: 'adapt to 固定搭配' },
                { hint: 'face', ans: ['faced'], tag: '(Being) faced with 固定表达' },
                { hint: '', ans: ['in'], tag: 'participate in 固定搭配' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代这件事' },
                { hint: '', ans: ['as'], tag: 'qualify as（成为合格的…）' },
                { hint: 'reward', ans: ['rewarding'], tag: '-ing 表引发感受的性质（有回报的）' },
                { hint: 'important', ans: ['importantly'], tag: 'more importantly 插入语' },
                { hint: '', ans: ['in'], tag: 'be engaged in 固定搭配' },
                { hint: 'chase', ans: ['to chase'], tag: 'motivate sb to do' },
            ] },
            'S2-3': { title: 'The Art of Chinese Cuisine', text: "Chinese cuisine, {1} is famous worldwide, consists {2} eight major styles. Each style is closely associated {3} its local climate and culture. In the south, people prefer rice, {4} in the north, wheat is the main food. A proper Chinese dinner usually includes a minimum {5} four dishes and one soup. My aunt, an {6} (exception) cook, says the trick lies in balance: colour, smell and taste must all {7} (consider). She gives priority to fresh ingredients and never uses {8} (freeze) food. Last week she made an elegant dish {9} (call) \"Buddha Jumps over the Wall\", which consumed five hours. Modest as she is, she admits her cooking {10} (improve) greatly over the years.", blanks: [
                { hint: '', ans: ['which'], tag: '非限制性定语从句指物' },
                { hint: '', ans: ['of'], tag: 'consist of（无被动）' },
                { hint: '', ans: ['with'], tag: 'be associated with 固定搭配' },
                { hint: '', ans: ['while'], tag: 'while 表对比（南米北面）' },
                { hint: '', ans: ['of'], tag: 'a minimum of + 数字' },
                { hint: 'exception', ans: ['exceptional'], tag: '冠词+___+名词 → 形容词' },
                { hint: 'consider', ans: ['be considered'], tag: '情态动词被动' },
                { hint: 'freeze', ans: ['frozen'], tag: '过去分词作定语（被冷冻的）' },
                { hint: 'call', ans: ['called'], tag: '过去分词作后置定语（被称为）' },
                { hint: 'improve', ans: ['has improved'], tag: 'over the years → 现在完成时' },
            ] },
            'S2-4': { title: 'Across Canada by Train', text: "{1} (locate) in northern North America, Canada is the second largest country in the world. Last month, my cousin took a train trip across it, covering a distance {2} more than 4,000 kilometres. {3} (compare) with flying, travelling by rail offers more spectacular scenery. The route passes the Rocky Mountains, {4} peaks are covered with snow all year round. Her camera, {5} (buy) just for the trip, was busy the whole time! The population of Canada is a mixture {6} people from all over the world, and effective measures {7} (take) to protect minority cultures over the years. In Toronto, she visited an urban market {8} sells food from fifty countries. The trip was slightly tiring but {9} (absolute) worthwhile. \"Only when you cross a vast land {10} you feel how large the world is,\" she said.", blanks: [
                { hint: 'locate', ans: ['located'], tag: 'Located in 句首作状语' },
                { hint: '', ans: ['of'], tag: 'a distance of + 数字' },
                { hint: 'compare', ans: ['compared'], tag: 'Compared with 句首作状语' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（山的峰顶）' },
                { hint: 'buy', ans: ['bought'], tag: '过去分词作定语（被买）' },
                { hint: '', ans: ['of'], tag: 'a mixture of 固定搭配' },
                { hint: 'take', ans: ['have been taken'], tag: 'over the years → 完成时被动' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句指物作主语' },
                { hint: 'absolute', ans: ['absolutely'], tag: '修饰形容词用副词' },
                { hint: '', ans: ['can', 'do', 'will'], tag: 'Only+状语句首 → 主句倒装' },
            ] },
            'S2-5': { title: 'First Aid Saves Lives', text: "First aid is the temporary help given before a doctor arrives, and {1} (master) basic skills is vital for everyone. If {2} (treat) in time, an injury may get worse quickly. Take bleeding as an example: apply pressure {3} the wound with a clean bandage, and the bleeding will usually stop within minutes. It is essential that the wound {4} (keep) clean to prevent infection. When someone gets burned, cool the burned area with running water — this is far more {5} (help) than ice. If the victim shows severe symptoms, such as {6} (breathe) difficulties, call 120 without delay. A knowledge of first aid techniques makes {7} possible to save a life {8} doctors arrive. Last term, our school organized a training course, {9} we learned these skills. Remember: quick and correct reactions truly make a {10} (different).", blanks: [
                { hint: 'master', ans: ['mastering'], tag: '-ing作主语（谓语is单数）' },
                { hint: 'treat', ans: ['not treated'], tag: '状从省略+否定：若不及时处理' },
                { hint: '', ans: ['to'], tag: 'apply pressure to 固定搭配' },
                { hint: 'keep', ans: ['be kept', 'should be kept'], tag: 'essential that+(should)+原形被动' },
                { hint: 'help', ans: ['helpful'], tag: 'more 后接形容词' },
                { hint: 'breathe', ans: ['breathing'], tag: '-ing作定语（呼吸困难）' },
                { hint: '', ans: ['it'], tag: 'make it possible to do 形式宾语' },
                { hint: '', ans: ['before'], tag: '连词：在医生到达之前' },
                { hint: '', ans: ['where', 'in which'], tag: '定语从句（在课程中）' },
                { hint: 'different', ans: ['difference'], tag: 'make a difference 固定搭配' },
            ] },
            'S3-1': { title: 'A Visit to the Art Museum', text: "If I {1} (be) you, I would not miss the new exhibition at the city art museum. I wish I {2} (have) more time to enjoy it last Sunday! The exhibition, from a realistic perspective, shows how Chinese painting {3} (develop) over 2,000 years. One landscape painting is worthy {4} special attention: its visual technique influenced generations of artists. The painter's reputation was established when he was alive, {5} was rare at that time. By coincidence, I met my art teacher there, and she explained the {6} (influence) styles of different dynasties. Were I a painter, I {7} (spend) a whole month copying these works. The sculptures on the second floor, {8} (rank) among the finest in Asia, are also impressive. Art, {9} its various forms, records the soul of a {10} (civilise).", blanks: [
                { hint: 'be', ans: ['were'], tag: '虚拟语气 If I were you' },
                { hint: 'have', ans: ['had had'], tag: 'wish对过去的遗憾：had done' },
                { hint: 'develop', ans: ['has developed', 'developed'], tag: 'over 2000 years 完成时' },
                { hint: '', ans: ['of'], tag: 'be worthy of 固定搭配' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: 'influence', ans: ['influential'], tag: '名词前用形容词' },
                { hint: 'spend', ans: ['would spend'], tag: '虚拟语气主句 would+原形' },
                { hint: 'rank', ans: ['ranking', 'ranked'], tag: '分词作定语（跻身…之列）' },
                { hint: '', ans: ['in', 'with'], tag: '介词：以各种形式' },
                { hint: 'civilise', ans: ['civilisation', 'civilization'], tag: '冠词后填名词' },
            ] },
            'S3-2': { title: 'Saying Goodbye to Bad Habits', text: "It is high time that we {1} (talk) about healthy lifestyles. My uncle used to be addicted {2} smoking and alcohol. The doctor warned that if he didn't quit, his health would suffer {3} (serious). What made things worse was his negative attitude — he doubted {4} he could ever succeed. Then a dynamic change happened: his daughter was born. He decided to make a {5} (decide) at once. The first weeks were the toughest, and he had to repeat one sentence to himself: \"Self-discipline {6} (reward) me in the end.\" Whenever he wanted a cigarette, he chewed gum {7} (instead). Half a year later, he had lost weight, and his mental state improved {8} (obvious). The whole family felt proud of {9} he had achieved. His story proves that quitting a bad habit is hard, but sticking to it makes you {10} (strong) than before.", blanks: [
                { hint: 'talk', ans: ['talked', 'should talk'], tag: 'It is high time that + 过去式' },
                { hint: '', ans: ['to'], tag: 'be addicted to（to是介词）' },
                { hint: 'serious', ans: ['seriously'], tag: '修饰动词用副词' },
                { hint: '', ans: ['whether', 'if'], tag: '宾语从句：是否' },
                { hint: 'decide', ans: ['decision'], tag: 'make a decision 固定搭配' },
                { hint: 'reward', ans: ['will reward'], tag: '将来时（最终会回报我）' },
                { hint: 'instead', ans: ['instead'], tag: '副词位置（作状语）', noChange: true },
                { hint: 'obvious', ans: ['obviously'], tag: '修饰动词用副词' },
                { hint: '', ans: ['what'], tag: '介词后缺宾语用 what 从句' },
                { hint: 'strong', ans: ['stronger'], tag: 'than 前用比较级' },
            ] },
            'S3-3': { title: 'Our Fight Against Climate Change', text: "It is carbon emissions {1} have caused most of the global warming over the past decades. Greenhouse gases trap heat in the atmosphere, and scientists find it urgent {2} (cut) the use of fossil fuels. The warming has already resulted {3} more extreme weather — a comprehensive report shows that natural disasters have doubled since the 1980s. If we fail to act, the results could be a {4} (catastrophe) for the whole ecology. Fortunately, many governments have adopted new policies {5} (reduce) emissions. Clean energy, {6} costs keep falling, is spreading fast. As students, we can also make a difference: ride bicycles, save paper and avoid {7} (waste) food. {8} sounds like a small effort actually counts. Only by working together {9} we protect the planet — our one and only home, {10} all life depends.", blanks: [
                { hint: '', ans: ['that'], tag: '强调句 It is...that' },
                { hint: 'cut', ans: ['to cut'], tag: 'find it urgent to do 形式宾语' },
                { hint: '', ans: ['in'], tag: 'result in（导致）' },
                { hint: 'catastrophe', ans: ['catastrophe'], tag: '冠词后名词（灾难）', noChange: true },
                { hint: 'reduce', ans: ['to reduce'], tag: '不定式作目的状语/定语' },
                { hint: '', ans: ['whose'], tag: '定语从句表所属（清洁能源的成本）' },
                { hint: 'waste', ans: ['wasting'], tag: 'avoid + doing' },
                { hint: '', ans: ['what', 'whatever'], tag: 'What 主语从句（sounds 缺主语）' },
                { hint: '', ans: ['can'], tag: 'Only+方式状语句首 → 倒装' },
                { hint: '', ans: ['on', 'upon'], tag: '介词+which：depend on' },
            ] },
            'S3-4': { title: 'Shackleton\'s Great Rescue', text: "In 1914, explorer Ernest Shackleton led an expedition to the Antarctic. But his ship was crushed by ice, {1} (leave) 27 men on the frozen sea. Shackleton made every man {2} (believe) one thing: nobody would be abandoned. The crew watched their leader {3} (give) his own food to the weak, which built up their courage. He managed {4} (sail) 1,300 kilometres in a small lifeboat to seek help — by no means {5} an easy task in the stormy ocean. When he finally reached the whaling station, he didn't rest; he turned {6} to be more determined than ever, organizing rescue attempt after attempt. It took four tries, but every single man survived, {7} turned the failed expedition into a legend of endurance. As one crew member wrote, they persevered because their leader let them {8} (see) hope every day. His resolution and {9} (qualify) as a leader still teach us today: when facing adversity, what matters most is the courage never {10} (surrender).", blanks: [
                { hint: 'leave', ans: ['leaving'], tag: '现在分词作结果状语' },
                { hint: 'believe', ans: ['believe'], tag: 'make sb do（省to，零变化陷阱）', noChange: true },
                { hint: 'give', ans: ['give', 'giving'], tag: 'watch sb do/doing', noChange: true },
                { hint: 'sail', ans: ['to sail'], tag: 'manage to do（设法成功做到）' },
                { hint: '', ans: ['was it', 'was that'], tag: 'by no means 句首 → 倒装' },
                { hint: '', ans: ['out'], tag: 'turn out 固定搭配（结果是）' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: 'see', ans: ['see'], tag: 'let sb do（省to，零变化陷阱）', noChange: true },
                { hint: 'qualify', ans: ['qualification', 'qualifications'], tag: '并列名词（and 连接）' },
                { hint: 'surrender', ans: ['to surrender'], tag: 'courage to do（不定式作定语）' },
            ] },
            'S3-5': { title: 'The Magic of Poetry', text: "Poetry is a special form of language {1} conveys emotions that ordinary words cannot express. The belief {2} poems must rhyme is not always true — modern poetry is quite flexible in format. A good poem uses concrete images: instead of saying \"I am sad\", a poet writes, \"The rain knocks {3} my window all night.\" The {4} (repeat) of key words creates a rhythmic effect, which makes poems easy {5} (remember). By no means {6} poetry only for poets; everyone can enjoy it. Last week our class tried {7} (translate) an English poem into Chinese, and we found that a minimum of words can carry a maximum of {8} (emotional). The news {9} our translation won a school prize delighted everyone. Poetry, {10} (honest) speaking, has opened a new window for us.", blanks: [
                { hint: '', ans: ['that', 'which'], tag: '定语从句指物作主语' },
                { hint: '', ans: ['that'], tag: '同位语从句解释 belief（不能用which）' },
                { hint: '', ans: ['on', 'at'], tag: 'knock on/at 固定搭配' },
                { hint: 'repeat', ans: ['repetition'], tag: '冠词后填名词' },
                { hint: 'remember', ans: ['to remember'], tag: 'easy to do 固定结构' },
                { hint: '', ans: ['is'], tag: 'by no means 句首 → 倒装' },
                { hint: 'translate', ans: ['translating', 'to translate'], tag: 'try doing尝试/try to do设法' },
                { hint: 'emotional', ans: ['emotion', 'emotions'], tag: 'of 后填名词' },
                { hint: '', ans: ['that'], tag: '同位语从句解释 news' },
                { hint: 'honest', ans: ['honestly'], tag: 'honestly speaking 插入语' },
            ] },
            'S4-1': { title: 'Looking Back on That Summer', text: "It is the first time that I {1} (write) about that unforgettable summer. When I arrived at my grandpa's village three years ago, the harvest {2} (already begin). Grandpa asked me to help, and by the end of the first day, I {3} (learn) how to use the tools. One evening, he showed me a specific box {4} he kept old photos. Looking at a vivid picture of my father as a boy, I {5} (sudden) understood: Grandpa had raised the whole family through decades of hard work. The outcome of that summer was beyond my expectation — I learned to reflect {6} what really matters in life. In contrast {7} city life, village days were simple but rich. Before I left, Grandpa gave me the box, {8} I treasure to this day. That explicit lesson — happiness lies in hard work and gratitude — {9} (shape) my life ever since. Whenever I feel lost, I recall that summer and the incident {10} changed me.", blanks: [
                { hint: 'write', ans: ['have written'], tag: 'It is the first time that + 现在完成时' },
                { hint: 'already begin', ans: ['had already begun'], tag: '过去的过去 → 过去完成时' },
                { hint: 'learn', ans: ['had learned', 'had learnt'], tag: 'by the end of + 过去时间 → had done' },
                { hint: '', ans: ['where', 'in which'], tag: '定语从句（在盒子里）' },
                { hint: 'sudden', ans: ['suddenly'], tag: '修饰动词用副词' },
                { hint: '', ans: ['on', 'upon'], tag: 'reflect on 固定搭配' },
                { hint: '', ans: ['to', 'with'], tag: 'in contrast to/with 固定搭配' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指物' },
                { hint: 'shape', ans: ['has shaped'], tag: 'ever since → 现在完成时' },
                { hint: '', ans: ['that', 'which'], tag: '定语从句指物作主语' },
            ] },
            'S4-2': { title: 'Zhong Nanshan: A Hero of Our Time', text: "It is widely acknowledged {1} Dr Zhong Nanshan is one of the most iconic figures in Chinese medicine. Born into a doctor's family, he has been committed to {2} (save) lives for over 60 years. In 2003, when an unknown disease broke out, he made an extraordinary decision: \"Send the most severe patients {3} me.\" His profound knowledge, combined with persistent research, {4} (enable) the country to control the disease at last. In 2020, at the age of 84, he {5} (rush) to Wuhan without hesitation, which moved the whole nation. Countless lives {6} (save) since then thanks to his team's efforts. A true genius never stops learning — even today, he keeps {7} (acknowledge) young doctors' new ideas. His breakthrough in respiratory medicine won him a patent and countless honours, but {8} he values most is patients' trust. Such is his influence {9} thousands of young people have chosen medicine as their career. He proves that a hero is simply an ordinary person with an {10} (influence) sense of duty.", blanks: [
                { hint: '', ans: ['that'], tag: 'It is acknowledged that 固定句型' },
                { hint: 'save', ans: ['saving'], tag: 'be committed to + doing' },
                { hint: '', ans: ['to'], tag: 'send...to（送到我这里）' },
                { hint: 'enable', ans: ['enabled'], tag: '主语是knowledge（单数），过去时' },
                { hint: 'rush', ans: ['rushed'], tag: '过去时（2020年）' },
                { hint: 'save', ans: ['have been saved'], tag: 'since then → 完成时被动' },
                { hint: 'acknowledge', ans: ['acknowledging'], tag: 'keep + doing' },
                { hint: '', ans: ['what'], tag: 'what 主语从句（values 缺宾语）' },
                { hint: '', ans: ['that'], tag: 'Such is...that 结果从句' },
                { hint: 'influence', ans: ['influential'], tag: '冠词+___+名词 → 形容词' },
            ] },
            'S4-3': { title: 'Remembering the Past, Choosing Peace', text: "Standing in front of the war memorial, I felt the weight of history. In 1937, war {1} (declare) on this land, and millions of innocent people suffered. {2} (visit) the museum last year, I saw letters written by young soldiers, many of {3} never returned home. They sacrificed their lives at the cost {4} everything they had, defending justice and their homeland. One letter, {5} (write) by a 19-year-old, said: \"If I fall, tell my mother I fought with honor.\" Reading those words, {6} could hold back tears. The exhibition reminds us {7} peace should never be taken for granted. Today, some countries still suffer from conflicts and violence, {8} makes remembering history more meaningful. {9} (build) a peaceful world, every nation needs moral courage — the courage to declare: never again. May the victims rest in peace, and may we, the living, guard peace {10} (firm).", blanks: [
                { hint: 'declare', ans: ['was declared'], tag: '过去时被动（战争被宣布）' },
                { hint: 'visit', ans: ['visiting'], tag: '现在分词作状语（主语我主动参观）' },
                { hint: '', ans: ['whom'], tag: 'many of whom（介词后指人）' },
                { hint: '', ans: ['of'], tag: 'at the cost of 固定搭配' },
                { hint: 'write', ans: ['written'], tag: '过去分词作定语（被写）' },
                { hint: '', ans: ['nobody', 'no one', 'few'], tag: '语义：没人能忍住眼泪' },
                { hint: '', ans: ['that'], tag: 'remind sb that 宾语从句' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: 'build', ans: ['to build'], tag: '不定式作目的状语' },
                { hint: 'firm', ans: ['firmly'], tag: '修饰动词用副词' },
            ] },
            'S4-4': { title: 'A Shared Future for Mankind', text: "Only when nations work together {1} the world enjoy real stability. In recent years, China has taken the initiative {2} (promote) international cooperation. The Belt and Road projects, many of {3} focus on green development, have benefited dozens of countries. Not until people share resources fairly {4} true equality be achieved. Sustainable development is a case {5} everyone's interests are connected: no country can tackle climate change alone. Through joint {6} (consult), countries have reached agreements on cutting emissions. Diversity should be respected — differences in culture make the world colourful rather than {7} (divide). As a Chinese saying {8} (go), \"A single flower does not make a spring.\" The reforms we carry out today are {9} (joint) shaping tomorrow. Harmony, in the end, is not the absence of differences, but the wisdom {10} (live) with them.", blanks: [
                { hint: '', ans: ['can', 'will'], tag: 'Only when 句首 → 主句倒装' },
                { hint: 'promote', ans: ['to promote'], tag: 'take the initiative to do' },
                { hint: '', ans: ['which'], tag: 'many of which（介词后指物）' },
                { hint: '', ans: ['can', 'will'], tag: 'Not until 句首 → 主句倒装' },
                { hint: '', ans: ['where'], tag: 'where 引导抽象地点定语从句' },
                { hint: 'consult', ans: ['consultation', 'consultations'], tag: '形容词后填名词' },
                { hint: 'divide', ans: ['divided'], tag: 'rather than 后保持形容词化（分裂的）' },
                { hint: 'go', ans: ['goes'], tag: '谚语说 → 一般现在时三单' },
                { hint: 'joint', ans: ['jointly'], tag: '修饰动词用副词' },
                { hint: 'live', ans: ['to live'], tag: '不定式作定语（与差异共处的智慧）' },
            ] },
            'S4-5': { title: 'When I Met an AI Assistant', text: "Last week, our school invited an engineer to introduce artificial intelligence. She said that AI {1} (change) our lives faster than we expected. A student asked her {2} AI would replace human teachers one day. She smiled and replied that machines {3} (be) good at giving information, but real education needed human hearts. She showed us a virtual classroom, {4} students could do simulation experiments safely. The technology enables disabled children {5} (attend) classes from home, {6} was impossible in the past. Of course, new breakthroughs also bring problems about ethics — for example, {7} should be responsible if an AI makes a mistake? The engineer told us that her team {8} (work) on these questions since 2020. Her initial vision remains unchanged: technology should serve mankind. After the lecture, my friend said she {9} (decide) to study computer science the day before. As for me, the application of AI is exciting, but {10} attracts me more is the wisdom to use it well.", blanks: [
                { hint: 'change', ans: ['was changing', 'would change'], tag: '间接引语：时态退一步' },
                { hint: '', ans: ['whether', 'if'], tag: '间接引语一般疑问句用 whether/if' },
                { hint: 'be', ans: ['were'], tag: '间接引语：时态退一步（复数）' },
                { hint: '', ans: ['where', 'in which'], tag: '定语从句（在虚拟教室里）' },
                { hint: 'attend', ans: ['to attend'], tag: 'enable sb to do' },
                { hint: '', ans: ['which'], tag: '非限制性定语从句指代整件事' },
                { hint: '', ans: ['who'], tag: '疑问词：谁来负责' },
                { hint: 'work', ans: ['had been working', 'had worked', 'has been working'], tag: 'since 2020 + 间接引语' },
                { hint: 'decide', ans: ['had decided'], tag: 'the day before → 过去的过去' },
                { hint: '', ans: ['what'], tag: 'what 主语从句（attracts 缺主语）' },
            ] },
        };

        // ==========================================
        // 3.46 阅读理解训练（试点：必修一 5 篇；每篇 4 题，题型=细节/数字/推断/猜词/主旨）
        //      qs[i].skill 标注该题用的解题诀窍，判卷后展示，让诀窍落地
        // ==========================================
        const READING_DB = {
            "B1-1": {
                "title": "Fitting In at Senior High",
                "genre": "记叙文 · 成长",
                "text": "When Li Ming started senior high school last September, he felt lost. The campus was three times bigger than his old school, and his new classmates all seemed smarter than him. In the first month, he failed two maths tests and thought about giving up his dream of college.\n\nEverything changed when his English teacher, Ms Chen, asked him to join the school radio station. \"Your voice is a gift,\" she said. At first, Li Ming refused because he was afraid of making mistakes. But Ms Chen told him something he still remembers: \"Confidence doesn't come before success — it comes from small steps.\" He started by reading a two-minute news report every Friday. Slowly, his English improved, and so did his other subjects.\n\nNow, one year later, Li Ming leads the radio station. When new students say they feel nervous, he always smiles and tells them his own story.",
                "qs": [
                    {
                        "q": "How did Li Ming feel when he first entered senior high school?",
                        "opts": [
                            "Confident and excited.",
                            "Bored with his classes.",
                            "Lost and stressed.",
                            "Angry with his teacher."
                        ],
                        "ans": 2,
                        "skill": "细节题：回原文定位",
                        "rat": "定位第一段 \"he felt lost\"、\"failed two maths tests and thought about giving up\"——他感到迷茫、有压力。A 与原文相反；B、D 原文未提。"
                    },
                    {
                        "q": "Why did Li Ming refuse to join the radio station at first?",
                        "opts": [
                            "He feared making mistakes.",
                            "He disliked reading news.",
                            "He was too busy with maths.",
                            "His teacher forced him to study."
                        ],
                        "ans": 0,
                        "skill": "细节题：because 后找原因",
                        "rat": "定位第二段 \"he refused because he was afraid of making mistakes\"，A 是原文同义改写（fear = be afraid of）。其余选项无原文依据。"
                    },
                    {
                        "q": "What does Ms Chen's advice suggest?",
                        "opts": [
                            "Confidence grows through small actions.",
                            "Success always comes quickly.",
                            "Talent matters more than effort.",
                            "Students should avoid difficult tasks."
                        ],
                        "ans": 0,
                        "skill": "推断题：答案是原文的合理延伸",
                        "rat": "\"Confidence doesn't come before success — it comes from small steps\" 的合理延伸就是 A：自信从小行动中积累。B、C、D 都与这句话矛盾。"
                    },
                    {
                        "q": "What is the best title for the text?",
                        "opts": [
                            "A Famous School Radio Station",
                            "How to Pass Maths Tests",
                            "Small Steps, Big Changes",
                            "A Strict English Teacher"
                        ],
                        "ans": 2,
                        "skill": "主旨题：首尾段+中心句",
                        "rat": "全文讲李明通过\"每周两分钟\"的小步骤走出迷茫、获得成长，C 概括全文。A、B、D 都只是局部细节，范围太窄。"
                    }
                ]
            },
            "B1-2": {
                "title": "Green Lake Weekend Tours",
                "genre": "应用文 · 广告",
                "text": "Looking for a weekend escape? Join our Green Lake Tours!\n\nTour A: Lakeside Walk (Saturday)\nEnjoy a guided 5-kilometre walk along the lake, visit the 800-year-old Stone Bridge, and taste local snacks at the fishing village. Departure: 8:30 a.m. Price: $25 per person.\n\nTour B: Mountain View (Sunday)\nTake the cable car up Cloud Mountain for a breathtaking view of the whole lake. The tour includes a picnic lunch. Departure: 9:00 a.m. Price: $40 per person, $30 for students with ID cards.\n\nBooking: Book online at least two days in advance. Groups of ten or more get a 20% discount on either tour. Children under six travel free with an adult.\n\nNote: Tour B may be cancelled in bad weather. In that case, visitors can get a full refund or change to Tour A for free.",
                "qs": [
                    {
                        "q": "How much should a student with an ID card pay for Tour B?",
                        "opts": [
                            "$40.",
                            "$25.",
                            "$30.",
                            "$20."
                        ],
                        "ans": 2,
                        "skill": "数字题：直接定位价格",
                        "rat": "定位 Tour B 的价格行：\"$30 for students with ID cards\"。别被 $40（成人价）和 $25（Tour A 价格）干扰——数字题一定看清\"哪个项目、哪类人\"。"
                    },
                    {
                        "q": "What can visitors do on Tour A?",
                        "opts": [
                            "Take a cable car.",
                            "Visit an ancient bridge.",
                            "Have a picnic lunch.",
                            "Swim in the lake."
                        ],
                        "ans": 1,
                        "skill": "细节题：按板块定位",
                        "rat": "Tour A 板块提到 \"visit the 800-year-old Stone Bridge\"，B 中 ancient 是 800-year-old 的同义改写。A、C 属于 Tour B；D 原文未提。"
                    },
                    {
                        "q": "If Tour B is cancelled because of rain, visitors can ______.",
                        "opts": [
                            "get a full refund or join Tour A free",
                            "get half of their money back",
                            "only wait for the next Sunday",
                            "complain to the tour guide"
                        ],
                        "ans": 0,
                        "skill": "细节题：Note/注意事项必出题",
                        "rat": "广告类文章的 Note 部分几乎必出题：原文 \"get a full refund or change to Tour A for free\" 就是 A。B\"退一半\"篡改了数字，属于偷换细节。"
                    },
                    {
                        "q": "How can a group of twelve save money?",
                        "opts": [
                            "By booking on the departure day.",
                            "By using the group discount.",
                            "By bringing children under six.",
                            "By showing student ID cards."
                        ],
                        "ans": 1,
                        "skill": "细节题：条件匹配",
                        "rat": "\"Groups of ten or more get a 20% discount\"——12 人满足\"十人及以上\"，用团体折扣。A 与\"提前两天预订\"矛盾；C、D 与\"12人团省钱\"无关。"
                    }
                ]
            },
            "B1-3": {
                "title": "The Slowest Runner",
                "genre": "记叙文 · 体育励志",
                "text": "At the city marathon last year, most eyes were on the fastest runners. Mine were on the slowest one.\n\nHer name was Granny Zhao, aged 68. She had started running only three years before, after a serious illness almost took her life. \"The doctor said walking would help my recovery,\" she told reporters, wiping the sweat from her face. \"So I walked. Then one day, I ran a little. And I never stopped.\"\n\nDuring the race, her legs shook and her speed dropped, but she refused to get on the rescue bus. Young runners passed her, then turned back to run beside her and cheer her on. When she finally crossed the finish line — five hours and forty minutes after the start — the crowd stood up and clapped as if she had won the championship.\n\nIn a way, she had. The prize she won was not a medal, but the belief that it is never too late to start.",
                "qs": [
                    {
                        "q": "Why did Granny Zhao start running?",
                        "opts": [
                            "To win a marathon medal.",
                            "To become famous in the city.",
                            "To help her body recover.",
                            "To make young friends."
                        ],
                        "ans": 2,
                        "skill": "细节题：找原因看引语",
                        "rat": "定位她的原话：\"The doctor said walking would help my recovery\"——先走路助康复，后来才开始跑。C 是同义改写。A、B、D 无原文依据。"
                    },
                    {
                        "q": "What happened during the race?",
                        "opts": [
                            "She gave up halfway.",
                            "Young runners encouraged her.",
                            "She took the rescue bus.",
                            "She finished first in her group."
                        ],
                        "ans": 1,
                        "skill": "细节题：动作链定位",
                        "rat": "原文 \"turned back to run beside her and cheer her on\"，B 中 encourage = cheer on（同义改写）。A、C 与 \"refused to get on the rescue bus\" 相反。"
                    },
                    {
                        "q": "The underlined phrase \"In a way, she had\" means she had ______.",
                        "opts": [
                            "broken the marathon record",
                            "received a real medal",
                            "lost the race completely",
                            "won something more valuable"
                        ],
                        "ans": 3,
                        "skill": "猜词/句意题：看上下文",
                        "rat": "往下看下一句：\"The prize she won was not a medal, but the belief...\"——她赢得的是比奖牌更珍贵的东西（信念）。理解代词和省略要看前后句。"
                    },
                    {
                        "q": "What does the story mainly tell us?",
                        "opts": [
                            "It is never too late to begin.",
                            "Marathons are dangerous for old people.",
                            "Fast runners deserve more attention.",
                            "Doctors give the best training advice."
                        ],
                        "ans": 0,
                        "skill": "主旨题：末段点题",
                        "rat": "记叙文主旨常在末段升华句：\"it is never too late to start\"，A 是其同义改写。B、C、D 均与文章立场相反或无关。"
                    }
                ]
            },
            "B1-4": {
                "title": "Dog Hero of the Landslide",
                "genre": "新闻报道 · 灾难救援",
                "text": "XINHUA, Tuesday — A rescue dog named Leo has become a national hero after helping save six people from a landslide in a mountain village last Friday.\n\nHeavy rain had fallen for three days before the disaster happened at about 5 a.m., when most villagers were still asleep. Mud and rocks buried more than twenty houses within minutes. Rescue teams arrived two hours later, but thick mud made the search extremely difficult.\n\nThat was when Leo went to work. Trained to smell people trapped under ruins, the four-year-old dog located six survivors in the first day, including a two-month-old baby sleeping in her mother's arms. \"Every minute matters in a rescue,\" said Leo's trainer, Mr Wang. \"Machines can lift rocks, but they cannot smell hope. Leo can.\"\n\nAll six survivors were taken to hospital and are now in stable condition. The search for two missing villagers continues.",
                "qs": [
                    {
                        "q": "When did the landslide happen?",
                        "opts": [
                            "At about 5 a.m. last Friday.",
                            "On Tuesday evening.",
                            "Three days before the rain.",
                            "Two hours after the rescue."
                        ],
                        "ans": 0,
                        "skill": "新闻五要素：when",
                        "rat": "新闻导语和第二段给出时间：\"last Friday\" + \"at about 5 a.m.\"。B 是发稿时间；C 因果颠倒（雨下了三天才发生灾害）；D 顺序颠倒。"
                    },
                    {
                        "q": "What made the search difficult?",
                        "opts": [
                            "The cold weather.",
                            "The thick mud.",
                            "The dark night.",
                            "The broken roads."
                        ],
                        "ans": 1,
                        "skill": "细节题：关键词定位",
                        "rat": "原文 \"thick mud made the search extremely difficult\"，直接对应 B。其余选项听起来合理，但原文没提——阅读只认原文，不认想象。"
                    },
                    {
                        "q": "What can we learn about Leo?",
                        "opts": [
                            "He is two months old.",
                            "He lifted rocks for the rescue team.",
                            "He found all eight villagers.",
                            "He was trained to find people under ruins."
                        ],
                        "ans": 3,
                        "skill": "细节题：数字陷阱排除",
                        "rat": "原文 \"Trained to smell people trapped under ruins\" → D。A 的\"两个月\"是被救婴儿的年龄（数字张冠李戴）；B 是机器做的事；C \"还有两人失踪\"，说 all 就错了。"
                    },
                    {
                        "q": "What did Mr Wang mean by \"they cannot smell hope\"?",
                        "opts": [
                            "Machines work faster than dogs.",
                            "Dogs can find survivors that machines cannot.",
                            "Rescue work needs no machines.",
                            "Hope has a special smell."
                        ],
                        "ans": 1,
                        "skill": "推断题：理解比喻",
                        "rat": "\"闻到希望\"是比喻：狗能嗅出被困的幸存者（=希望），机器不能。B 是这句话的合理解读。C 走极端（no machines）；D 按字面理解比喻，都是典型错误选项。"
                    }
                ]
            },
            "B1-5": {
                "title": "Do You Speak \"Singlish\"?",
                "genre": "说明文 · 语言文化",
                "text": "When English travels around the world, it changes. In Singapore, many people speak \"Singlish\" — a lively mix of English, Chinese and Malay. A Singaporean might say \"Can lah!\" to mean \"Yes, no problem!\"\n\nLanguage experts hold different attitudes towards this. Some worry that Singlish may harm students' standard English, which they need for exams and international business. The government even started a \"Speak Good English\" movement in 2000. Others, however, argue that Singlish is a precious symbol of local identity. \"Standard English connects us to the world,\" says Professor Tan, \"but Singlish connects us to each other.\"\n\nInterestingly, research shows that most young Singaporeans can switch between the two: they use standard English in class and Singlish at the dinner table. Perhaps the real skill of a modern language user is not speaking one perfect English, but knowing which English to use, and when.",
                "qs": [
                    {
                        "q": "What is Singlish?",
                        "opts": [
                            "A test of standard English.",
                            "An ancient language of Malay.",
                            "A government movement.",
                            "A mix of several languages."
                        ],
                        "ans": 3,
                        "skill": "细节题：破折号后是解释",
                        "rat": "首段破折号后直接解释：\"a lively mix of English, Chinese and Malay\"。破折号、括号、that is 后面常常是概念解释，出题率极高。"
                    },
                    {
                        "q": "Why do some experts worry about Singlish?",
                        "opts": [
                            "It is too hard to learn.",
                            "It connects people to the world.",
                            "It was banned by the government.",
                            "It may weaken students' standard English."
                        ],
                        "ans": 3,
                        "skill": "细节题：观点对立各找各的",
                        "rat": "担忧派的理由：\"may harm students' standard English\"，D 是同义改写（weaken = harm）。B 是 Professor Tan 说标准英语的；文中没有\"禁止\"，C 过度引申。"
                    },
                    {
                        "q": "What does Professor Tan think of Singlish?",
                        "opts": [
                            "It should be given up soon.",
                            "It is bad for business.",
                            "It is better than standard English.",
                            "It holds people together locally."
                        ],
                        "ans": 3,
                        "skill": "观点题：引语即态度",
                        "rat": "\"Singlish connects us to each other\" → D（维系本地人之间的情感）。C 走极端——他没有比较优劣，而是说两者作用不同。"
                    },
                    {
                        "q": "What is the author's conclusion about language use?",
                        "opts": [
                            "Knowing when to use which English matters most.",
                            "Everyone should speak perfect English.",
                            "Switching languages confuses young people.",
                            "Singlish will replace standard English."
                        ],
                        "ans": 0,
                        "skill": "主旨题：末段 Perhaps 后是作者立场",
                        "rat": "末句 \"the real skill... is knowing which English to use, and when\" 就是作者结论，A 是同义改写。留意 Perhaps/In fact 等词后面常藏着作者真实观点。"
                    }
                ]
            },
            "B2-1": {
                "title": "The Temple That Moved",
                "genre": "说明文 · 文化遗产",
                "text": "In the 1960s, Egypt planned to build a huge dam on the Nile River. The dam would bring water and electricity to millions of people — but it would also drown Abu Simbel, a group of stone temples built more than 3,000 years ago.\n\nGiving up the dam was impossible, but so was losing the temples. In 1964, fifty countries joined an unusual rescue led by the United Nations. Engineers cut the temples into over 1,000 huge blocks, each weighing up to 30 tons. Piece by piece, the blocks were lifted 65 metres up the cliff and put back together, exactly as before. The project took four years and cost about 40 million dollars.\n\nToday, visitors standing before the temples can hardly tell they were ever moved. More importantly, the rescue gave birth to a new idea: some treasures belong not to one country, but to the whole world.",
                "qs": [
                    {
                        "q": "Why were the temples in danger?",
                        "opts": [
                            "A new dam would put them under water.",
                            "They were over 3,000 years old.",
                            "Too many visitors damaged them.",
                            "The United Nations wanted to move them."
                        ],
                        "ans": 0,
                        "skill": "细节题：原因在 but 后",
                        "rat": "第一段末句 \"it would also drown Abu Simbel\"——大坝会淹没神庙。B 只是年龄事实不是危险原因；C 无中生有；D 因果颠倒（搬迁是拯救不是威胁）。"
                    },
                    {
                        "q": "How was Abu Simbel saved?",
                        "opts": [
                            "The dam plan was given up.",
                            "A wall was built around it.",
                            "It was cut apart and rebuilt higher up.",
                            "It was moved to another country."
                        ],
                        "ans": 2,
                        "skill": "细节题：措施在第二段",
                        "rat": "第二段：\"cut the temples into over 1,000 huge blocks... lifted 65 metres up the cliff and put back together\"。A 与 \"Giving up the dam was impossible\" 矛盾；B、D 无原文依据。"
                    },
                    {
                        "q": "Which number is correctly matched with its fact?",
                        "opts": [
                            "1,000 — years of the temples' history.",
                            "65 — the cost in million dollars.",
                            "40 — metres the blocks were lifted.",
                            "50 — countries that joined the rescue."
                        ],
                        "ans": 3,
                        "skill": "数字题：防张冠李戴",
                        "rat": "\"fifty countries joined\" → D 正确。神庙历史是 3,000 年（不是1,000，那是石块数）；65 是提升的米数；40 是花费的百万美元数。数字题必须一一对应回原文。"
                    },
                    {
                        "q": "What new idea came from the rescue?",
                        "opts": [
                            "Dams should never be built near temples.",
                            "Old buildings must stay where they are.",
                            "Some treasures belong to all mankind.",
                            "Egypt owns the world's best temples."
                        ],
                        "ans": 2,
                        "skill": "主旨题：末句升华",
                        "rat": "末句 \"some treasures belong not to one country, but to the whole world\" 的同义改写是 C。A、B 走极端；D 原文未提。"
                    }
                ]
            },
            "B2-2": {
                "title": "Good News for the Giant Panda",
                "genre": "新闻 · 野生动物保护",
                "text": "For many years, the giant panda sat sadly on the world's endangered species list. Now there is good news: its status has been improved from \"endangered\" to \"vulnerable\", which means the risk of dying out is lower than before.\n\nThe change did not happen by luck. Since the 1980s, China has set up 67 panda reserves and connected forests so that pandas can travel safely to find food and partners. Farmers around the reserves were paid to protect bamboo instead of cutting it. Thanks to these measures, the number of wild pandas rose from about 1,100 in the 1980s to more than 1,800 today.\n\nStill, scientists warn against relaxing. Climate change may destroy large areas of bamboo in the coming decades. \"The panda's future depends on its habitat,\" says researcher Li Sheng. \"Protecting it is a race that never really ends.\"",
                "qs": [
                    {
                        "q": "What does the word \"vulnerable\" in Paragraph 1 suggest?",
                        "opts": [
                            "Pandas are completely safe now.",
                            "Pandas are still at risk, but less than before.",
                            "Pandas have disappeared from the wild.",
                            "Pandas are more endangered than ever."
                        ],
                        "ans": 1,
                        "skill": "猜词题：看破折号/which后的解释",
                        "rat": "which 从句直接解释：\"the risk of dying out is lower than before\"——仍有风险但降低了。A 走极端（completely safe 原文没说）；C、D 与原文相反。"
                    },
                    {
                        "q": "How did China help wild pandas find food and partners?",
                        "opts": [
                            "By feeding them in zoos.",
                            "By linking forests together.",
                            "By paying farmers to plant trees.",
                            "By moving pandas to new countries."
                        ],
                        "ans": 1,
                        "skill": "细节题：措施逐条核对",
                        "rat": "原文 \"connected forests so that pandas can travel safely to find food and partners\"，B 是同义改写（link = connect）。C 偷换细节：付钱给农民是为了保护竹子，不是种树。"
                    },
                    {
                        "q": "What does the underlined word \"it\" in the last paragraph refer to?",
                        "opts": [
                            "The panda.",
                            "The bamboo.",
                            "Climate change.",
                            "The panda's habitat."
                        ],
                        "ans": 3,
                        "skill": "指代题：代入检验找指代对象",
                        "rat": "\"The panda's future depends on its habitat. Protecting it...\"——往前找单复数一致、意思上讲得通的名词 habitat，代入验证：\"保护栖息地是一场没有终点的赛跑\"，通顺，所以 it 指 habitat。指代题要靠代入检验，不能只挑最近的名词——有时更近的名词是干扰项。"
                    },
                    {
                        "q": "What is the scientists' attitude towards the panda's future?",
                        "opts": [
                            "Fully relaxed.",
                            "Totally hopeless.",
                            "Completely uninterested.",
                            "Carefully hopeful."
                        ],
                        "ans": 3,
                        "skill": "态度题：转折后是真态度",
                        "rat": "好消息之后有转折 \"Still, scientists warn against relaxing\"——有成绩但不能放松，即\"谨慎乐观\"。A 与 warn 矛盾；B 与前文好消息矛盾。"
                    }
                ]
            },
            "B2-3": {
                "title": "Should Phones Be Banned at School?",
                "genre": "议论文 · 互联网生活",
                "text": "Last month, a high school in Hangzhou asked students to hand in their phones every morning. The rule quickly started a hot discussion online.\n\nSupporters say the ban helps students focus. One teacher reported that students slept earlier and talked with each other more during breaks. Research also shows that even a silent phone on the desk can pull attention away from study.\n\nHowever, others disagree. Some parents worry that they cannot reach their children in an emergency. A student representative pointed out that phones are also learning tools: \"We use them to look up words and watch teaching videos. The problem is not the phone itself, but how we use it.\"\n\nInterestingly, both sides agree on one thing: schools should teach students to manage screen time, because sooner or later, everyone has to learn to live with technology wisely.",
                "qs": [
                    {
                        "q": "What happened after the school made the new rule?",
                        "opts": [
                            "It caused a heated debate.",
                            "Students refused to obey it.",
                            "Parents all supported it.",
                            "Phones were banned across the city."
                        ],
                        "ans": 0,
                        "skill": "细节题：同义改写",
                        "rat": "\"started a hot discussion online\" = caused a heated debate（同义改写：hot = heated, discussion = debate）。B、C、D 都超出原文范围。"
                    },
                    {
                        "q": "Which is NOT mentioned as a benefit of the ban?",
                        "opts": [
                            "Students focus better.",
                            "Students sleep earlier.",
                            "Students get higher test scores.",
                            "Students communicate more face to face."
                        ],
                        "ans": 2,
                        "skill": "NOT题：三对一错",
                        "rat": "逐项回原文核对：A（helps students focus）✓、B（slept earlier）✓、D（talked with each other more）✓。只有 C\"成绩提高\"原文没提——听起来合理但无依据，正是 NOT 题的答案。"
                    },
                    {
                        "q": "What does the student representative think?",
                        "opts": [
                            "How phones are used matters most.",
                            "Phones should be banned forever.",
                            "Teaching videos waste time.",
                            "Emergencies never happen at school."
                        ],
                        "ans": 0,
                        "skill": "观点题：引语即态度",
                        "rat": "她的原话：\"The problem is not the phone itself, but how we use it.\" → A。观点对立的文章，问谁的观点就只看谁的话，别混淆。"
                    },
                    {
                        "q": "What do both sides agree on?",
                        "opts": [
                            "Phones must be handed in every morning.",
                            "Technology should be avoided.",
                            "Parents should check students' phones.",
                            "Schools should teach screen-time management."
                        ],
                        "ans": 3,
                        "skill": "细节题：agree 定位共识",
                        "rat": "末段 \"both sides agree on one thing: schools should teach students to manage screen time\" → D。末段的共识句也是全文落点。"
                    }
                ]
            },
            "B2-4": {
                "title": "The Nail-Free Palace",
                "genre": "说明文 · 历史建筑",
                "text": "The Forbidden City in Beijing has stood for 600 years, surviving about 200 earthquakes — yet its wooden halls were built almost without nails. What is the secret?\n\nThe answer lies in dougong, a traditional system of wooden brackets. Carpenters cut pieces of wood so precisely that they lock into each other like a puzzle. When an earthquake shakes the ground, the joints move slightly and take in the energy, then return to their original position. In 2017, engineers built a small copy of an ancient hall and tested it on a shaking table. Even at the strongest level, the model bent but refused to fall.\n\nBegun in 1406, the palace took about one million workers fourteen years to complete. Today, this generous gift from ancient carpenters still protects the palace — proof that the wisdom of the past can be curiously modern.",
                "qs": [
                    {
                        "q": "What is special about the halls of the Forbidden City?",
                        "opts": [
                            "They were built with steel.",
                            "They used almost no nails.",
                            "They have never been shaken.",
                            "They were finished in one year."
                        ],
                        "ans": 1,
                        "skill": "细节题：首段抓核心",
                        "rat": "首段 \"built almost without nails\" → B。C 与\"经历约200次地震\"矛盾；D 与末段\"十四年建成\"矛盾。"
                    },
                    {
                        "q": "The underlined word \"dougong\" refers to ______.",
                        "opts": [
                            "a kind of earthquake",
                            "a group of carpenters",
                            "a system of wooden brackets",
                            "a palace in Beijing"
                        ],
                        "ans": 2,
                        "skill": "猜词题：同位语就是定义",
                        "rat": "\"dougong, a traditional system of wooden brackets\"——逗号后的同位语直接给出定义。专有名词后面跟的解释成分是猜词题的送分点。"
                    },
                    {
                        "q": "How do the wooden joints protect the halls during an earthquake?",
                        "opts": [
                            "They become harder than stone.",
                            "They separate and fall off safely.",
                            "They move a little and absorb the energy.",
                            "They are replaced after each earthquake."
                        ],
                        "ans": 2,
                        "skill": "细节题：过程句定位",
                        "rat": "\"the joints move slightly and take in the energy\" → C（absorb = take in，同义改写）。B 说\"散开脱落\"与\"return to their original position\"相反。"
                    },
                    {
                        "q": "When was the Forbidden City started?",
                        "opts": [
                            "In 2017.",
                            "600 years after the earthquakes.",
                            "In 1406.",
                            "Fourteen years ago."
                        ],
                        "ans": 2,
                        "skill": "时间轴题：数字对应事件",
                        "rat": "\"Begun in 1406\" → C。2017 是工程师做实验的年份；600 年是屹立的时长；14 年是建造耗时。把每个时间词旁的事件标出来，就不会张冠李戴。"
                    }
                ]
            },
            "B2-5": {
                "title": "The Landfill Orchestra",
                "genre": "记叙文 · 音乐励志",
                "text": "Cateura, a small town in Paraguay, was built on a landfill. Many families there make a living by selling things they find in the rubbish. Musical instruments were a distant dream — a violin costs more than a house in Cateura.\n\nThen Favio Chávez, a local worker who loved music, had a bold idea. With the help of a clever carpenter, he began turning rubbish into instruments: violins from oil cans, guitars from old boxes, flutes from water pipes. In 2012, the \"Recycled Orchestra\" was born.\n\nAt first, some people laughed at the children and their strange instruments. But when the orchestra played its first concert abroad, the laughter turned into tears and applause. The children have now performed in over thirty countries.\n\n\"The world sends us rubbish,\" Chávez likes to say, \"and we send back music.\" For the children of Cateura, that sentence is more than a slogan — it is their future.",
                "qs": [
                    {
                        "q": "Why were instruments a \"distant dream\" in Cateura?",
                        "opts": [
                            "People could not afford them.",
                            "Music was not allowed there.",
                            "No one wanted to learn music.",
                            "The town had no teachers."
                        ],
                        "ans": 0,
                        "skill": "推断题：紧跟的解释句",
                        "rat": "破折号后解释：\"a violin costs more than a house\"——买不起。A 是这句话的合理推断。B、C、D 都无原文依据。"
                    },
                    {
                        "q": "What were the violins made from?",
                        "opts": [
                            "Oil cans.",
                            "Water pipes.",
                            "Old boxes.",
                            "House doors."
                        ],
                        "ans": 0,
                        "skill": "细节题：一一对应",
                        "rat": "\"violins from oil cans, guitars from old boxes, flutes from water pipes\"——小提琴对油桶。选项把三组搭配打乱考验定位，逐一对应即可。"
                    },
                    {
                        "q": "How did people's attitude towards the orchestra change?",
                        "opts": [
                            "From crying to laughing.",
                            "From loving to hating.",
                            "From laughing to being moved.",
                            "It never changed."
                        ],
                        "ans": 2,
                        "skill": "心理变化题：转折前后各一半",
                        "rat": "转折词 But 前是 \"laughed at\"，后是 \"the laughter turned into tears and applause\"——从嘲笑到感动。心理变化题就找转折点两侧的情绪词。"
                    },
                    {
                        "q": "What does Chávez's saying mainly express?",
                        "opts": [
                            "Rubbish is worth a lot of money.",
                            "The town needs more rubbish.",
                            "Music is easier to make than money.",
                            "They turn what they are given into something beautiful."
                        ],
                        "ans": 3,
                        "skill": "句意理解题：结合全文主题",
                        "rat": "\"世界送来垃圾，我们送回音乐\"——把被给予的废弃之物变成美好，正是全文故事的浓缩。A、C 按字面理解；B 荒谬。"
                    }
                ]
            },
            "B3-1": {
                "title": "Why We Light Lanterns",
                "genre": "说明文 · 传统节日",
                "text": "On the fifteenth day of the first lunar month, the Chinese New Year celebration reaches its final and brightest night: the Lantern Festival.\n\nThe custom of lighting lanterns dates back about 2,000 years to the Han Dynasty, when an emperor ordered lamps to be lit to honour Buddha. Over time, the religious practice grew into a folk celebration for everyone. Lanterns were hung at gates, floated on rivers, and carried by children through the streets.\n\nBut the festival is more than lights. Families gather to eat yuanxiao, round rice balls whose shape stands for reunion and completeness. The evening also offers a game: riddles are written on the lanterns, and whoever solves one wins a small prize. In ancient times, the festival was even a rare night when young women could go out freely — which is why some call it China's original Valentine's Day.",
                "qs": [
                    {
                        "q": "When did the custom of lighting lanterns begin?",
                        "opts": [
                            "In the Han Dynasty.",
                            "About 200 years ago.",
                            "On the first day of the lunar year.",
                            "After the invention of riddles."
                        ],
                        "ans": 0,
                        "skill": "细节题：dates back 后是起源",
                        "rat": "\"dates back about 2,000 years to the Han Dynasty\" → A。B 篡改数字（2,000 → 200）；C 是节日日期不是起源时间。"
                    },
                    {
                        "q": "What does the shape of yuanxiao stand for?",
                        "opts": [
                            "Wealth and luck.",
                            "Reunion and completeness.",
                            "Long life.",
                            "The full moon's light."
                        ],
                        "ans": 1,
                        "skill": "细节题：whose 从句藏考点",
                        "rat": "\"round rice balls whose shape stands for reunion and completeness\" → B。文化说明文里\"某物象征什么\"是常考角度，定位食物名即可。"
                    },
                    {
                        "q": "What can people do with the lanterns besides lighting them?",
                        "opts": [
                            "Eat them after the festival.",
                            "Send them to the emperor.",
                            "Sell them for prizes.",
                            "Solve riddles written on them."
                        ],
                        "ans": 3,
                        "skill": "细节题：also/even 后有新信息",
                        "rat": "\"riddles are written on the lanterns, and whoever solves one wins a small prize\" → D。also、even、besides 这些词后面常接补充考点。"
                    },
                    {
                        "q": "Why do some people call it \"China's original Valentine's Day\"?",
                        "opts": [
                            "Couples exchange gifts that night.",
                            "The festival honours a love story.",
                            "Young women could go out freely then.",
                            "Rice balls are shaped like hearts."
                        ],
                        "ans": 2,
                        "skill": "细节题：which is why 找原因",
                        "rat": "\"a rare night when young women could go out freely — which is why...\"——原因就在破折号前。C 是原文复述；A、B、D 都是想当然。"
                    }
                ]
            },
            "B3-2": {
                "title": "The Banker of the Poor",
                "genre": "人物传记 · 公益",
                "text": "In 1974, economics professor Muhammad Yunus met a young mother in a Bangladesh village. She wove beautiful bamboo stools but earned only two cents a day, because she had to borrow money from a trader who then bought her stools at his own price.\n\nYunus discovered that 42 villagers together owed less than 27 dollars. He paid it from his own pocket — and could not forget how such a small sum controlled so many lives.\n\nBanks refused to lend to the poor, saying they had nothing to promise in return. So in 1983, Yunus founded Grameen Bank, which gave tiny loans to poor families, mostly women, based on trust alone. Critics predicted the money would never come back. They were wrong: over 95 percent of the loans were repaid, a better record than many normal banks.\n\nBy the time Yunus won the Nobel Peace Prize in 2006, his idea had spread to more than 100 countries. \"Poverty,\" he says, \"is not created by the poor, but by the system around them.\"",
                "qs": [
                    {
                        "q": "Why did the young mother earn so little?",
                        "opts": [
                            "The money lender controlled her sales.",
                            "Her stools were poorly made.",
                            "She worked only two hours a day.",
                            "She refused to borrow money."
                        ],
                        "ans": 0,
                        "skill": "细节题：because 后找原因",
                        "rat": "\"because she had to borrow money from a trader who then bought her stools at his own price\"——被放贷者用低价控制。B 与 beautiful 矛盾；C、D 无依据。"
                    },
                    {
                        "q": "Why does the author mention the \"27 dollars\"?",
                        "opts": [
                            "To show how small a debt trapped many people.",
                            "To show how rich Yunus was.",
                            "To prove banks were generous.",
                            "To explain the price of bamboo stools."
                        ],
                        "ans": 0,
                        "skill": "例子作用题：往上找观点",
                        "rat": "例子服务于它前后的观点：\"how such a small sum controlled so many lives\"——42 人的债务总共不到 27 美元，凸显\"小钱困住许多人\"。例子作用题基本都在问\"它证明了什么\"。"
                    },
                    {
                        "q": "What was special about Grameen Bank's loans?",
                        "opts": [
                            "They were given only to traders.",
                            "They required high interest.",
                            "They were based on trust, not promises of property.",
                            "They were never repaid."
                        ],
                        "ans": 2,
                        "skill": "细节题：同义改写",
                        "rat": "\"gave tiny loans... based on trust alone\"，且前文说银行拒贷是因为穷人\"nothing to promise in return\"（无抵押）。D 与\"95% 还款率\"相反。"
                    },
                    {
                        "q": "What does Yunus believe about poverty?",
                        "opts": [
                            "The poor are lazy by nature.",
                            "It can never be reduced.",
                            "Only banks can end it.",
                            "It results from the system, not the poor themselves."
                        ],
                        "ans": 3,
                        "skill": "观点题：末段引语",
                        "rat": "末句原话 \"not created by the poor, but by the system around them\" → D。人物传记的核心观点常放在结尾引语里。"
                    }
                ]
            },
            "B3-3": {
                "title": "One City, A Hundred Kitchens",
                "genre": "说明文 · 多元文化",
                "text": "Walk down Gerrard Street in Toronto and your nose will travel faster than your feet: Indian spices from one door, Chinese roast duck from the next, and Italian coffee across the road.\n\nToronto is one of the most diverse cities on Earth — more than half of its residents were born outside Canada. Food is where this mixture shows first. \"My grandmother's recipes are my homeland,\" says Amira, who runs a small Syrian restaurant. \"When customers enjoy them, I feel my culture is respected.\"\n\nFor local student Jake, the food streets are a classroom. \"I learned more about India from eating with my neighbours than from any textbook,\" he laughs.\n\nOf course, living together is not always easy. Cultures sometimes misunderstand each other. But as city officer Maria Santos puts it, \"Nobody argues at a shared dinner table. Food is the shortest bridge between strangers.\"",
                "qs": [
                    {
                        "q": "What shows Toronto's diversity first, according to the text?",
                        "opts": [
                            "Its schools.",
                            "Its food.",
                            "Its weather.",
                            "Its buildings."
                        ],
                        "ans": 1,
                        "skill": "细节题：核心句定位",
                        "rat": "\"Food is where this mixture shows first\" → B。首段的气味描写也在铺垫\"食物\"这个主线。"
                    },
                    {
                        "q": "How does Amira feel when customers enjoy her dishes?",
                        "opts": [
                            "Her culture is being respected.",
                            "Her cooking needs improvement.",
                            "She misses her grandmother less.",
                            "She wants to return to Syria."
                        ],
                        "ans": 0,
                        "skill": "观点题：According to X 只看 X",
                        "rat": "Amira 的原话：\"I feel my culture is respected\"。多人观点的文章，问谁就定位谁的引语，绝不混用别人的话。"
                    },
                    {
                        "q": "What does Jake mean by calling the food streets \"a classroom\"?",
                        "opts": [
                            "He attends cooking classes there.",
                            "His school is on Gerrard Street.",
                            "Textbooks are sold in restaurants.",
                            "Eating with neighbours taught him about other cultures."
                        ],
                        "ans": 3,
                        "skill": "句意理解题：比喻看下文",
                        "rat": "他接着解释：\"I learned more about India from eating with my neighbours than from any textbook\"——街道像课堂是因为能学到文化。A、B 按字面理解比喻，典型错误。"
                    },
                    {
                        "q": "What is Maria Santos's point about food?",
                        "opts": [
                            "It ends all arguments in the city.",
                            "It connects people from different cultures.",
                            "It is cheaper than building bridges.",
                            "It causes misunderstandings."
                        ],
                        "ans": 1,
                        "skill": "句意理解题：比喻→本义",
                        "rat": "\"Food is the shortest bridge between strangers\"——桥=连接，即食物拉近陌生人/不同文化。A 走极端（end all）；C 按字面理解 bridge。"
                    }
                ]
            },
            "B3-4": {
                "title": "Rice That Touched the Stars",
                "genre": "科普 · 太空探索",
                "text": "In 2022, Chinese astronauts aboard the Tiangong space station completed something no one had done before: they grew rice from seed to seed entirely in space.\n\nThe experiment lasted 120 days. In microgravity — the near-weightless condition of orbit — water does not flow downwards and roots do not know which way to grow. Yet the rice managed to flower and produce new seeds. Scientists then brought the space seeds back to Earth and planted them, and the seeds grew normally.\n\nWhy does this matter? Future astronauts travelling to Mars will be away from Earth for years. Carrying all their food would take up too much room, so they will need to grow crops on the way. \"Every long journey in history began with solving the food problem,\" one researcher explained. \"Sailing ships carried salted meat; spaceships may carry rice fields.\"",
                "qs": [
                    {
                        "q": "What did the astronauts achieve in 2022?",
                        "opts": [
                            "They grew rice from seed to seed in space.",
                            "They planted rice on Mars.",
                            "They stayed in space for years.",
                            "They invented a new kind of seed."
                        ],
                        "ans": 0,
                        "skill": "细节题：首段抓成就",
                        "rat": "首段 \"grew rice from seed to seed entirely in space\" → A。B 偷换地点（是空间站不是火星）；C 篡改时长（120天）。"
                    },
                    {
                        "q": "The underlined word \"microgravity\" means a condition where ______.",
                        "opts": [
                            "water flows faster",
                            "things hardly have weight",
                            "plants grow better",
                            "the air is thinner"
                        ],
                        "ans": 1,
                        "skill": "猜词题：破折号后是定义",
                        "rat": "\"in microgravity — the near-weightless condition of orbit\"，破折号后直接定义：近乎失重。A 与\"水不往下流\"矛盾。"
                    },
                    {
                        "q": "How did scientists check the space seeds?",
                        "opts": [
                            "By eating them.",
                            "By comparing them with Mars soil.",
                            "By planting them back on Earth.",
                            "By keeping them in the station."
                        ],
                        "ans": 2,
                        "skill": "细节题：实验步骤定位",
                        "rat": "\"brought the space seeds back to Earth and planted them, and the seeds grew normally\" → C。科普文的实验步骤（做了什么→结果如何）是细节题高发区。"
                    },
                    {
                        "q": "Why is growing rice in space important for Mars travel?",
                        "opts": [
                            "Rice grows faster in space.",
                            "Mars has large rice fields.",
                            "Salted meat is unhealthy.",
                            "Astronauts cannot carry enough food for years."
                        ],
                        "ans": 3,
                        "skill": "推断题：Why does this matter 段",
                        "rat": "\"Carrying all their food would take up too much room, so they will need to grow crops on the way\" → D。C 是类比里的细节，不是原因。"
                    }
                ]
            },
            "B3-5": {
                "title": "The Lost Wallet Experiment",
                "genre": "说明文 · 金钱与诚信",
                "text": "If you found a wallet full of cash, would you return it? Scientists once tested this question for real. In a huge experiment, researchers \"lost\" more than 17,000 wallets in 40 countries, handing each one to a stranger at a bank, museum or post office and saying, \"Someone must have dropped this.\"\n\nBefore the test, most economists made a simple prediction: the more money a wallet held, the less likely people would give it back. The results shocked them. In almost every country, wallets with more money were returned more often, not less. When researchers raised the amount to nearly 100 dollars, the return rate rose even higher.\n\nWhy? Follow-up surveys pointed to two reasons. Keeping a little money may feel like nothing, but keeping a lot forces people to see themselves as thieves — and most people badly want to feel honest. Besides, many said they simply imagined the owner's worry.\n\nMoney, it turns out, tests our character less than it reveals it.",
                "qs": [
                    {
                        "q": "How did researchers carry out the experiment?",
                        "opts": [
                            "They handed in \"lost\" wallets to strangers.",
                            "They asked people questions online.",
                            "They watched bank workers secretly.",
                            "They dropped wallets on busy streets."
                        ],
                        "ans": 0,
                        "skill": "细节题：方法句定位",
                        "rat": "\"handing each one to a stranger at a bank, museum or post office\"——是当面交给他人，不是丢在街上。D 偷换了方式，看清细节。"
                    },
                    {
                        "q": "What did most economists predict before the test?",
                        "opts": [
                            "All wallets would come back.",
                            "Rich countries would keep the wallets.",
                            "The results would shock the world.",
                            "More money would mean fewer returns."
                        ],
                        "ans": 3,
                        "skill": "细节题：预测vs结果对比",
                        "rat": "\"the more money a wallet held, the less likely people would give it back\" → D。这类文章常考\"预测是什么/结果是什么\"两问，别把两者弄反。"
                    },
                    {
                        "q": "Why were wallets with more money returned more often?",
                        "opts": [
                            "People feared being caught by police.",
                            "The money inside was fake.",
                            "Banks offered rewards for returning them.",
                            "Keeping a lot would make people feel like thieves."
                        ],
                        "ans": 3,
                        "skill": "推断题：答案有原文依据",
                        "rat": "\"keeping a lot forces people to see themselves as thieves — and most people badly want to feel honest\" → D。A 听起来合理但原文没提，推理题只认原文。"
                    },
                    {
                        "q": "What does the last sentence suggest about money?",
                        "opts": [
                            "Money shows what kind of person you already are.",
                            "Money makes everyone dishonest.",
                            "Money is the best test in science.",
                            "Money worries every wallet owner."
                        ],
                        "ans": 0,
                        "skill": "主旨题：末句双关理解",
                        "rat": "\"tests our character less than it reveals it\"——金钱与其说考验人品，不如说暴露人品：人本来是什么样，面对钱就表现什么样。A 是同义转述。"
                    }
                ]
            },
            "S1-1": {
                "title": "The Girl Who Waited in the Forest",
                "genre": "人物传记 · 杰出人物",
                "text": "In 1960, a 26-year-old English woman walked into a forest in Tanzania with little more than a notebook and a pair of binoculars. Her name was Jane Goodall, and she had no university degree at the time — only patience that seemed to have no limit.\n\nFor months, the wild chimpanzees ran away whenever she appeared. Goodall simply sat at a distance, day after day, until the animals accepted her presence. What she then observed changed science forever: a chimpanzee stripping leaves off a stick to fish termites out of a nest. Animals, she proved, could make and use tools — an ability scientists had believed belonged to humans alone.\n\nSome experts attacked her methods; she had given the chimps names instead of numbers, which was considered unscientific. Goodall stood firm, arguing that animals have personalities and emotions.\n\nNow in her nineties, she still travels the world, telling young people: \"What you do makes a difference, and you have to decide what kind of difference you want to make.\"",
                "qs": [
                    {
                        "q": "What helped Goodall succeed in the forest most?",
                        "opts": [
                            "Her endless patience.",
                            "Her university training.",
                            "Her modern equipment.",
                            "Her large research team."
                        ],
                        "ans": 0,
                        "skill": "细节题：抓评价性语句",
                        "rat": "首段点明她当时没有学位，\"only patience that seemed to have no limit\"；第二段\"day after day\"再次呼应。B 与原文相反；C、D 无依据。"
                    },
                    {
                        "q": "Why was her discovery about the stick important?",
                        "opts": [
                            "It showed tool use was not just a human ability.",
                            "It proved chimps eat only termites.",
                            "It invented a new fishing method.",
                            "It made sticks valuable to science."
                        ],
                        "ans": 0,
                        "skill": "细节题：破折号后是意义",
                        "rat": "\"an ability scientists had believed belonged to humans alone\"——过去以为只有人类会用工具，她的观察推翻了这一点。长难句先找主干再看破折号补充。"
                    },
                    {
                        "q": "Why did some experts criticize Goodall?",
                        "opts": [
                            "She stayed in the forest too long.",
                            "She had no notebook.",
                            "She refused to publish her findings.",
                            "She gave the chimps names."
                        ],
                        "ans": 3,
                        "skill": "细节题：分号后接原因",
                        "rat": "\"she had given the chimps names instead of numbers, which was considered unscientific\" → D。A、B、C 均无原文依据。"
                    },
                    {
                        "q": "What quality does Goodall's story best show?",
                        "opts": [
                            "Humour and luck.",
                            "Wealth and power.",
                            "Patience and independent thinking.",
                            "Speed and strength."
                        ],
                        "ans": 2,
                        "skill": "品质推断题：用事例反推",
                        "rat": "几个月的等待=patience；面对批评 stood firm、坚持己见=独立思考。品质题必须有原文事例支撑，逐项验证。"
                    }
                ]
            },
            "S1-2": {
                "title": "Will We Live Under the Sea?",
                "genre": "科普 · 未来展望",
                "text": "Two thirds of our planet is covered by water, yet humans have built almost nothing beneath it. That may be changing.\n\nOff the coast of Japan, engineers have designed \"Ocean Spiral\", a floating underwater city for 5,000 people. Shaped like a giant ball connected to the seabed by a long tube, the city would get its energy from the temperature difference between deep and shallow water. Food would come from fish farms around the sphere.\n\nSupporters argue that ocean cities could answer two problems at once: rising sea levels and crowded coastal cities. However, the challenges are equally deep. Sunlight disappears quickly underwater, and long stays in closed spaces can harm mental health. The project would also cost an estimated 26 billion dollars — money that critics say could improve life on land for far more people.\n\nWill anyone actually move in? The designers admit their city will not be ready before 2035. Until then, the underwater dream remains exactly that: a dream, but one worth watching.",
                "qs": [
                    {
                        "q": "Where would Ocean Spiral get its energy?",
                        "opts": [
                            "From the temperature difference in seawater.",
                            "From burning fish waste.",
                            "From underwater volcanoes.",
                            "From cables connected to Japan."
                        ],
                        "ans": 0,
                        "skill": "细节题：定位能源句",
                        "rat": "\"get its energy from the temperature difference between deep and shallow water\" → A。其余选项均无原文依据。"
                    },
                    {
                        "q": "What two problems could ocean cities help solve?",
                        "opts": [
                            "Cold weather and food shortage.",
                            "Air pollution and unemployment.",
                            "Rising seas and crowded coastal cities.",
                            "Earthquakes and storms."
                        ],
                        "ans": 2,
                        "skill": "细节题：冒号后列举",
                        "rat": "\"answer two problems at once: rising sea levels and crowded coastal cities\"——冒号后就是列举的两个问题，直接对应 C。"
                    },
                    {
                        "q": "Which is mentioned as a challenge for underwater living?",
                        "opts": [
                            "Harm to mental health in closed spaces.",
                            "Fish attacking the city.",
                            "Too much sunlight.",
                            "Cheap building costs."
                        ],
                        "ans": 0,
                        "skill": "细节题：However 后找困难",
                        "rat": "\"long stays in closed spaces can harm mental health\" → A。C 与\"阳光很快消失\"相反；D 与 260 亿美元造价相反。困难都藏在 However 之后。"
                    },
                    {
                        "q": "What is the author's attitude towards Ocean Spiral?",
                        "opts": [
                            "Blindly enthusiastic.",
                            "Completely against it.",
                            "Totally uninterested.",
                            "Interested but cautious."
                        ],
                        "ans": 3,
                        "skill": "态度题：结尾定调",
                        "rat": "末句 \"a dream, but one worth watching\"——既指出它还只是梦想（谨慎），又认为值得关注（兴趣）。文中同时呈现支持与质疑，也是中立偏谨慎的信号。"
                    }
                ]
            },
            "S1-3": {
                "title": "The Wolves That Changed a River",
                "genre": "说明文 · 国家公园生态",
                "text": "When wolves were brought back to Yellowstone National Park in 1995, after being absent for seventy years, no one expected them to redesign the landscape itself.\n\nHere is what happened. For decades, huge numbers of deer had eaten young trees down to the ground, leaving riverbanks bare. The returning wolves hunted some deer, but more importantly, they changed the deer's behaviour: the deer began avoiding open valleys where they could be easily caught.\n\nFreed from hungry mouths, trees along the rivers grew back quickly. Birds returned to the new branches. Beavers came back to eat the trees and built dams, which created ponds for fish, ducks and other animals. Even the rivers changed: stronger tree roots held the soil together, so the banks stopped falling apart and the water flowed in cleaner, more stable paths.\n\nScientists call this a \"trophic cascade\" — a chain reaction that starts at the top of the food chain and flows all the way down. Remove one animal, and you may quietly remove a whole world.",
                "qs": [
                    {
                        "q": "What is Paragraph 2 mainly about?",
                        "opts": [
                            "How deer learned to hunt.",
                            "Why wolves left Yellowstone.",
                            "Why valleys are dangerous for wolves.",
                            "How wolves changed the deer's behaviour."
                        ],
                        "ans": 3,
                        "skill": "段落大意题：首句+核心",
                        "rat": "该段核心：\"they changed the deer's behaviour: the deer began avoiding open valleys\"。段落大意题选能覆盖全段的，不选某个细节。"
                    },
                    {
                        "q": "How did beavers help other animals?",
                        "opts": [
                            "By hunting the deer.",
                            "By planting new trees.",
                            "By building dams that created ponds.",
                            "By cleaning the river water."
                        ],
                        "ans": 2,
                        "skill": "细节题：因果链定位",
                        "rat": "\"built dams, which created ponds for fish, ducks and other animals\" → C。生态类文章是一条因果链，标出每一环，题目按环定位。"
                    },
                    {
                        "q": "Why did the riverbanks become more stable?",
                        "opts": [
                            "Wolves guarded the banks.",
                            "Beavers repaired them with mud.",
                            "Tree roots held the soil together.",
                            "The deer stopped drinking there."
                        ],
                        "ans": 2,
                        "skill": "细节题：so 前找原因",
                        "rat": "\"stronger tree roots held the soil together, so the banks stopped falling apart\"——so 前面就是原因。C 是原文复述。"
                    },
                    {
                        "q": "What does \"trophic cascade\" mean in the text?",
                        "opts": [
                            "A waterfall inside the park.",
                            "A disease spreading among deer.",
                            "A chain reaction through the food chain.",
                            "A way of counting wolves."
                        ],
                        "ans": 2,
                        "skill": "猜词题：破折号后是定义",
                        "rat": "\"— a chain reaction that starts at the top of the food chain and flows all the way down\"，破折号后直接给定义。A 按字面把 cascade 理解成瀑布，典型陷阱。"
                    }
                ]
            },
            "S1-4": {
                "title": "The Handshake Around the World",
                "genre": "说明文 · 肢体语言",
                "text": "A handshake seems like the simplest gesture on Earth, yet crossing a border can change its meaning completely.\n\nIn the United States, a firm, brief handshake signals confidence. In France, people prefer a lighter, quicker touch, and shaking hands twice a day with the same colleague is perfectly normal. In Japan, a handshake is often replaced by a bow — and if a handshake does happen, a gentle one shows respect, not weakness. In some Middle Eastern countries, a soft, longer handshake is polite, but offering the left hand is considered rude. In Thailand, people traditionally skip the handshake altogether: they press their palms together in front of the chest, a graceful greeting called the wai.\n\nTravellers who ignore these differences may send messages they never intend. A grip that means \"I am reliable\" at home can say \"I am aggressive\" abroad; a gentle touch meant as respect may be read as coldness.\n\nThe safest rule, experts suggest, is simple: watch first, then follow the locals.",
                "qs": [
                    {
                        "q": "What does a firm handshake usually mean in the United States?",
                        "opts": [
                            "Aggression.",
                            "Confidence.",
                            "Coldness.",
                            "Weakness."
                        ],
                        "ans": 1,
                        "skill": "细节题：国家对号入座",
                        "rat": "\"In the United States, a firm, brief handshake signals confidence\" → B。多国对比的文章，先给每个国家标记，再按国家定位。"
                    },
                    {
                        "q": "Which of the following is NOT true according to the text?",
                        "opts": [
                            "French people may shake hands twice a day.",
                            "A gentle handshake shows respect in Japan.",
                            "The left hand is preferred in the Middle East.",
                            "Thai people traditionally greet with the wai."
                        ],
                        "ans": 2,
                        "skill": "NOT题：三对一错",
                        "rat": "逐项核对：A ✓、B ✓、D ✓；C 与原文相反——\"offering the left hand is considered rude\"（左手是失礼的）。与原文矛盾的就是 NOT 题答案。"
                    },
                    {
                        "q": "What problem may travellers meet if they ignore these differences?",
                        "opts": [
                            "They may be charged extra money.",
                            "They may forget their own customs.",
                            "They may refuse all handshakes.",
                            "They may send unintended messages."
                        ],
                        "ans": 3,
                        "skill": "细节题：同义改写",
                        "rat": "\"may send messages they never intend\" = 传递并非本意的信号（unintended = never intend）。后文的两个例子（可靠→咄咄逼人）是具体说明。"
                    },
                    {
                        "q": "What do experts advise travellers to do?",
                        "opts": [
                            "Always use a firm handshake.",
                            "Observe local people first, then follow them.",
                            "Avoid greeting strangers.",
                            "Learn the wai before travelling."
                        ],
                        "ans": 1,
                        "skill": "建议题：suggest 后定位",
                        "rat": "末句 \"watch first, then follow the locals\" → B。建议/做法题找 suggest/advise/should 这类标记词。"
                    }
                ]
            },
            "S1-5": {
                "title": "Farms That Grow Upwards",
                "genre": "说明文 · 农业科技",
                "text": "By 2050, the world will need to feed nearly ten billion people, yet farmland is shrinking. One bold answer does not spread outwards — it climbs upwards.\n\nIn a vertical farm, vegetables grow indoors on shelves stacked ten or more layers high. LED lights replace the sun, and computer systems deliver exactly the right amount of water and nutrition to each plant's roots — no soil needed at all. Because the environment is fully controlled, crops grow all year round, untouched by storms, insects or drought.\n\nThe numbers are striking. A vertical farm can produce up to 350 times more food per square metre than a traditional field, while using about 95 percent less water. Salad grown in a city warehouse may reach a nearby supermarket within hours instead of days.\n\nThere is, however, one heavy cost: electricity. Running thousands of lights around the clock is expensive, and critics argue the technology only makes sense where land is scarce and power is clean. Even so, from Singapore to Dubai, the shelves keep rising.",
                "qs": [
                    {
                        "q": "How do plants get light in a vertical farm?",
                        "opts": [
                            "Through glass roofs.",
                            "From burning fuel.",
                            "From LED lights.",
                            "Through underground mirrors."
                        ],
                        "ans": 2,
                        "skill": "细节题：替代关系定位",
                        "rat": "\"LED lights replace the sun\" → C。replace 表明\"用什么代替什么\"，是细节题的常考关系词。"
                    },
                    {
                        "q": "Why can crops in vertical farms grow all year round?",
                        "opts": [
                            "The plants are genetically changed.",
                            "Workers guard them day and night.",
                            "The environment is fully controlled.",
                            "The shelves turn towards the sun."
                        ],
                        "ans": 2,
                        "skill": "细节题：Because 句",
                        "rat": "\"Because the environment is fully controlled, crops grow all year round\" → C。原因直接写在 Because 引导的句子里。"
                    },
                    {
                        "q": "What is the main problem with vertical farms?",
                        "opts": [
                            "They waste too much water.",
                            "They produce less food than fields.",
                            "They are far from supermarkets.",
                            "They use a lot of electricity."
                        ],
                        "ans": 3,
                        "skill": "细节题：however 后找问题",
                        "rat": "\"There is, however, one heavy cost: electricity\" → D。A、B 与\"省水95%、产量350倍\"相反；C 与\"数小时内到超市\"相反。"
                    },
                    {
                        "q": "Which is the best title for the text?",
                        "opts": [
                            "LED Lights: A Brief History",
                            "Why Farmland Is Shrinking",
                            "Vertical Farms: Growing Food Skywards",
                            "How to Save Electricity"
                        ],
                        "ans": 2,
                        "skill": "标题题：不宽不窄",
                        "rat": "全文围绕\"垂直农场\"的原理、优势与代价展开，C 恰好覆盖。A、D 只是局部细节（太窄），B 只是引入背景。"
                    }
                ]
            },
            "S2-1": {
                "title": "The Untidy Dish That Saved Millions",
                "genre": "科学史 · 科学家",
                "text": "Great discoveries are supposed to come from careful plans. One of the greatest came from an untidy laboratory.\n\nIn September 1928, Alexander Fleming returned from holiday to his messy London lab and began cleaning old culture dishes of bacteria. On one dish, something odd caught his eye: a spot of blue-green mould was growing, and around it lay a clear ring where the bacteria had been destroyed. Something in the mould was killing them.\n\nFleming named the substance penicillin. He published his finding in 1929, but few paid attention, and producing the medicine in large amounts proved too hard for his small team. The breakthrough waited more than a decade, until scientists at Oxford University developed methods of mass production during World War II. By 1944, penicillin was saving the lives of thousands of wounded soldiers.\n\n\"One sometimes finds what one is not looking for,\" Fleming later said of that famous morning. Chance, as scientists like to add, favours the prepared mind: thousands might have washed that dish; Fleming read it.",
                "qs": [
                    {
                        "q": "What did Fleming notice on the dish?",
                        "opts": [
                            "The bacteria had doubled.",
                            "The dish had been stolen.",
                            "Blue-green bacteria were growing.",
                            "A clear ring surrounded the mould."
                        ],
                        "ans": 3,
                        "skill": "细节题：观察句定位",
                        "rat": "\"around it lay a clear ring where the bacteria had been destroyed\" → D。C 偷换概念：蓝绿色的是霉菌（mould），不是细菌。"
                    },
                    {
                        "q": "Why did penicillin's success wait more than ten years?",
                        "opts": [
                            "Mass production was too difficult at first.",
                            "Fleming kept it secret.",
                            "Doctors refused to use it.",
                            "The war stopped all research."
                        ],
                        "ans": 0,
                        "skill": "细节题：but 后找障碍",
                        "rat": "\"producing the medicine in large amounts proved too hard for his small team\" → A。D 因果颠倒：恰恰是战争推动了牛津团队的量产研究。"
                    },
                    {
                        "q": "Which of the following is a FACT, not an opinion?",
                        "opts": [
                            "Great discoveries should come from careful plans.",
                            "Fleming was the luckiest scientist in history.",
                            "By 1944, penicillin was saving thousands of soldiers.",
                            "Untidy labs are better for science."
                        ],
                        "ans": 2,
                        "skill": "事实vs观点题",
                        "rat": "事实=可验证的陈述：C 有明确时间和可查证内容。A、B、D 都含主观判断词（should/luckiest/better），是观点。"
                    },
                    {
                        "q": "What does \"Chance favours the prepared mind\" mean in the text?",
                        "opts": [
                            "Lucky people never need to study.",
                            "Only tidy scientists make discoveries.",
                            "Washing dishes brings good luck.",
                            "Preparation lets you see what others miss."
                        ],
                        "ans": 3,
                        "skill": "句意理解题：结合末句",
                        "rat": "紧接的解释：\"thousands might have washed that dish; Fleming read it\"——机会人人可能遇到，有准备的头脑才能读懂它。D 是这层意思的概括。"
                    }
                ]
            },
            "S2-2": {
                "title": "A Table for Two Cultures",
                "genre": "记叙文 · 跨文化交流",
                "text": "When 17-year-old Lin Yue arrived in Chile as an exchange student, she carried a suitcase of gifts and a head full of worries. Her host family greeted her with warm hugs — the first surprise for a girl used to polite handshakes.\n\nThe early weeks were a bumpy road. At dinner, the family chatted loudly, interrupted each other and laughed until the plates shook, while Lin ate in careful silence. Her host mother worried the girl was unhappy; Lin worried she was being rude by saying too little. The misunderstanding might have grown, but one evening, Lin decided to cook. She made dumplings, and as the family folded the little parcels together — most of them bursting open in the pot — the kitchen filled with laughter that needed no translation.\n\nFood opened the door that language could not. By the end of the year, Lin was interrupting cheerfully like a local, and her host mother had learned to make a proper dumpling fold.\n\n\"I went to teach them about China,\" Lin wrote home, \"and ended up learning how many ways there are to be a family.\"",
                "qs": [
                    {
                        "q": "What surprised Lin Yue when she first arrived?",
                        "opts": [
                            "The heavy suitcase.",
                            "The warm hugs.",
                            "The loud music.",
                            "The cold weather."
                        ],
                        "ans": 1,
                        "skill": "细节题：the first surprise 定位",
                        "rat": "\"greeted her with warm hugs — the first surprise\" → B。破折号后直接点明这是第一个意外。"
                    },
                    {
                        "q": "Why did the host mother worry about Lin at first?",
                        "opts": [
                            "Lin ate too much at dinner.",
                            "Lin refused to cook dumplings.",
                            "Lin seemed unhappy because she was so quiet.",
                            "Lin criticized the family's manners."
                        ],
                        "ans": 2,
                        "skill": "细节题：双向误会各找各的",
                        "rat": "\"Her host mother worried the girl was unhappy\"——因为 Lin 安静地吃饭。两边的担心不同（妈妈怕她不开心/Lin 怕自己失礼），别弄混主体。"
                    },
                    {
                        "q": "The underlined phrase \"a bumpy road\" suggests the early weeks were ______.",
                        "opts": [
                            "full of car trips",
                            "difficult and uncomfortable",
                            "smooth and happy",
                            "busy with schoolwork"
                        ],
                        "ans": 1,
                        "skill": "猜词题：看下文举例",
                        "rat": "下文全是尴尬场景（一家人大笑、Lin 沉默、互相担心）——\"颠簸的路\"比喻开头的不顺利。A 按字面理解，典型错误。"
                    },
                    {
                        "q": "What did Lin learn from her year in Chile?",
                        "opts": [
                            "Chilean food is better than Chinese food.",
                            "Language is the only bridge between cultures.",
                            "Family life can take many different forms.",
                            "Teaching is easier than learning."
                        ],
                        "ans": 2,
                        "skill": "主旨题：末段引语",
                        "rat": "结尾她的信：\"learning how many ways there are to be a family\" → C。B 与\"Food opened the door that language could not\"相反。"
                    }
                ]
            },
            "S2-3": {
                "title": "Why Do We Eat With Chopsticks?",
                "genre": "说明文 · 饮食文化",
                "text": "Every day, more than 1.5 billion people pick up two thin sticks to eat — yet few stop to ask where chopsticks came from.\n\nThe oldest known pair, made of bronze, was found in a Chinese tomb dating back over 3,000 years. But early chopsticks were probably kitchen tools rather than eating tools: cooks used them to reach into boiling pots. Scholars believe they moved to the dinner table around 2,000 years ago, partly thanks to the philosopher Confucius. He taught that knives, which reminded people of killing, had no place at a peaceful meal. Food began to be cut small in the kitchen, and chopsticks fitted the new style perfectly.\n\nThe slim tools then travelled with Chinese culture to Korea, Japan and Vietnam, each country adjusting them slightly — metal in Korea, shorter and pointed in Japan.\n\nMore than a way of eating, chopsticks carry a philosophy: harmony at the table, and a meal designed for sharing rather than cutting apart.",
                "qs": [
                    {
                        "q": "What were early chopsticks probably used for?",
                        "opts": [
                            "Fighting at war.",
                            "Cooking in the kitchen.",
                            "Writing on bamboo.",
                            "Measuring food."
                        ],
                        "ans": 1,
                        "skill": "细节题：rather than 辨主次",
                        "rat": "\"early chopsticks were probably kitchen tools rather than eating tools: cooks used them to reach into boiling pots\" → B。rather than 后面是被否定的一项，别选反。"
                    },
                    {
                        "q": "How did Confucius influence the use of chopsticks?",
                        "opts": [
                            "He invented the first bronze pair.",
                            "He brought chopsticks to Japan.",
                            "He asked cooks to serve bigger pieces.",
                            "His teaching helped remove knives from the table."
                        ],
                        "ans": 3,
                        "skill": "细节题：人物贡献定位",
                        "rat": "\"He taught that knives... had no place at a peaceful meal\"——孔子的思想让刀退出餐桌，食物切小、筷子登场。C 与\"cut small\"相反。"
                    },
                    {
                        "q": "What is different about Japanese chopsticks?",
                        "opts": [
                            "They are shorter and pointed.",
                            "They are made of metal.",
                            "They are longer than Chinese ones.",
                            "They are used only in kitchens."
                        ],
                        "ans": 0,
                        "skill": "细节题：国别对应",
                        "rat": "\"metal in Korea, shorter and pointed in Japan\"——金属的是韩国，短而尖的是日本。两国特征交叉设错，对应要准。"
                    },
                    {
                        "q": "What does the last paragraph mainly tell us?",
                        "opts": [
                            "Chopsticks carry cultural meaning beyond eating.",
                            "Chopsticks are hard to make.",
                            "Sharing food is unhealthy.",
                            "Knives are better for big meals."
                        ],
                        "ans": 0,
                        "skill": "段落大意题：首句",
                        "rat": "末段首句 \"More than a way of eating, chopsticks carry a philosophy\" → A。more than 结构表明\"不止于此\"，后文的和谐、分享是具体内容。"
                    }
                ]
            },
            "S2-4": {
                "title": "Seven Days on the Longest Railway",
                "genre": "游记 · 广袤土地",
                "text": "The Trans-Siberian Railway is less a train ride than a moving home. Stretching 9,289 kilometres from Moscow to Vladivostok, it is the longest railway line in the world. A non-stop journey takes about seven days and crosses eight time zones — passengers joke that they never know whether it is time for breakfast or dinner.\n\nTravel writer Anna Petrova spent last summer on the train and recorded the changing world outside her window: birch forests that ran on for hours, the endless grasslands of Siberia, and Lake Baikal, the deepest lake on Earth, holding about one fifth of the planet's unfrozen fresh water.\n\nLife on board has its own rhythm. Strangers share tea from the samovar, a hot-water boiler at the end of every carriage, and conversations bloom between people who do not share a language. \"By day three, the train feels like a village,\" Petrova writes. \"By day seven, saying goodbye feels like leaving one.\"",
                "qs": [
                    {
                        "q": "How long is the Trans-Siberian Railway?",
                        "opts": [
                            "8,000 kilometres.",
                            "9,289 kilometres.",
                            "7,289 kilometres.",
                            "1,500 kilometres."
                        ],
                        "ans": 1,
                        "skill": "数字题：30秒直取",
                        "rat": "\"Stretching 9,289 kilometres\" → B。数字题直接定位原文数字，前后读一句确认单位和对象即可，不要恋战。"
                    },
                    {
                        "q": "What is special about Lake Baikal?",
                        "opts": [
                            "It is the largest lake on Earth.",
                            "It freezes all year round.",
                            "It holds about a fifth of the planet's unfrozen fresh water.",
                            "It lies at the end of the railway."
                        ],
                        "ans": 2,
                        "skill": "细节题：同位语藏考点",
                        "rat": "\"the deepest lake on Earth, holding about one fifth of the planet's unfrozen fresh water\" → C。A 偷换形容词：是最深（deepest）不是最大（largest）。"
                    },
                    {
                        "q": "What is a samovar according to the text?",
                        "opts": [
                            "A hot-water boiler on the train.",
                            "A Russian dish.",
                            "A sleeping carriage.",
                            "A railway station."
                        ],
                        "ans": 0,
                        "skill": "猜词题：同位语定义",
                        "rat": "\"the samovar, a hot-water boiler at the end of every carriage\"——逗号后的同位语就是定义。生词不可怕，解释就在旁边。"
                    },
                    {
                        "q": "What does Petrova mean by \"the train feels like a village\"?",
                        "opts": [
                            "The train moves as slowly as a village.",
                            "Passengers grow close like neighbours.",
                            "The carriages are old and crowded.",
                            "The train stops at every village."
                        ],
                        "ans": 1,
                        "skill": "句意理解题：比喻→本义",
                        "rat": "上文\"陌生人分享茶水、跨语言交谈\"，村庄比喻的是人与人熟络如邻里；\"离开像告别村庄\"也呼应不舍。A、D 按字面理解。"
                    }
                ]
            },
            "S2-5": {
                "title": "When Someone Faints",
                "genre": "说明文 · 急救",
                "text": "Fainting looks frightening, but in most cases it is the brain's brief protest against a shortage of blood — and quick, correct help can make all the difference.\n\nIf someone near you faints, act in order. First, catch the person if you can and help them lie flat on their back; a fall often hurts more than the faint itself. Next, raise their legs about 30 centimetres, which helps blood flow back to the brain. Then loosen tight clothing around the neck and make sure fresh air can reach them — ask onlookers to step back. Most people wake within one minute.\n\nAfter the person wakes, do not let them jump to their feet; keep them lying quietly for ten more minutes and offer small sips of water.\n\nSome situations, however, are true emergencies. Call 120 immediately if the person does not wake within one minute, is pregnant, has chest pain, or fainted during exercise. When in doubt, always make the call — a wasted trip to hospital is better than a missed one.",
                "qs": [
                    {
                        "q": "What should you do FIRST when someone faints?",
                        "opts": [
                            "Give them water at once.",
                            "Raise their arms high.",
                            "Call their family.",
                            "Help them lie flat on their back."
                        ],
                        "ans": 3,
                        "skill": "步骤顺序题：找序列词",
                        "rat": "\"First, catch the person... help them lie flat on their back\" → D。步骤题按 First/Next/Then/After 定位，喝水是醒来之后的步骤。"
                    },
                    {
                        "q": "Why should the legs be raised?",
                        "opts": [
                            "To keep the person warm.",
                            "To prevent another fall.",
                            "To make breathing slower.",
                            "To help blood return to the brain."
                        ],
                        "ans": 3,
                        "skill": "细节题：which 从句给原因",
                        "rat": "\"raise their legs... which helps blood flow back to the brain\" → D。which 从句常常补充\"这样做的作用\"，正是出题点。"
                    },
                    {
                        "q": "What should you do after the person wakes up?",
                        "opts": [
                            "Keep them lying for about ten more minutes.",
                            "Help them stand up quickly.",
                            "Give them a big meal.",
                            "Leave them alone to rest."
                        ],
                        "ans": 0,
                        "skill": "细节题：After 段定位",
                        "rat": "\"do not let them jump to their feet; keep them lying quietly for ten more minutes\" → A。B 与原文的 do not 直接相反。"
                    },
                    {
                        "q": "In which situation should you call 120 at once?",
                        "opts": [
                            "The person wakes within a minute.",
                            "The person fainted during exercise.",
                            "The person feels a little thirsty.",
                            "The person wants to go home."
                        ],
                        "ans": 1,
                        "skill": "细节题：紧急清单核对",
                        "rat": "紧急情况列表：\"does not wake within one minute, is pregnant, has chest pain, or fainted during exercise\" → B。A 恰好是\"正常\"情形。"
                    }
                ]
            },
            "S3-1": {
                "title": "The Painting Under the Painting",
                "genre": "说明文 · 艺术",
                "text": "In 2008, scientists pointed a special X-ray beam at Vincent van Gogh's Patch of Grass — and found a woman's face staring back from beneath the paint.\n\nThe discovery confirmed what art historians had long suspected. Van Gogh, poor for most of his life, could rarely afford new canvases, so he often painted over his earlier works. Researchers estimate that about one third of his early paintings hide another picture underneath.\n\nTo art lovers, such hidden layers are more than curiosities. They record the artist's changing mind: what he abandoned, what he kept, and how a dark peasant portrait could give way to a field of sunlit grass. \"We are not just seeing a lost painting,\" said one researcher. \"We are watching him decide.\"\n\nThe technique, which does no harm to the artwork, has since been used on paintings by Picasso and Rembrandt, revealing goats, portraits and whole scenes that their creators chose to bury. Museums now face a curious question: when one canvas holds two works of art, which one is the masterpiece?",
                "qs": [
                    {
                        "q": "Why did van Gogh paint over his earlier works?",
                        "opts": [
                            "He could rarely afford new canvases.",
                            "He was ashamed of them.",
                            "His teacher told him to.",
                            "He wanted to hide them from thieves."
                        ],
                        "ans": 0,
                        "skill": "细节题：so 前找原因",
                        "rat": "\"poor for most of his life, could rarely afford new canvases, so he often painted over his earlier works\"——原因在 so 之前：买不起新画布。"
                    },
                    {
                        "q": "How many of van Gogh's early paintings may hide another picture?",
                        "opts": [
                            "Almost all of them.",
                            "About one third.",
                            "About half.",
                            "Only Patch of Grass."
                        ],
                        "ans": 1,
                        "skill": "数字题：估算词也要对应",
                        "rat": "\"about one third of his early paintings hide another picture\" → B。注意 estimate/about 这类估算词，选项换成 half/all 就错了。"
                    },
                    {
                        "q": "What does the researcher mean by \"We are watching him decide\"?",
                        "opts": [
                            "The X-ray shows van Gogh's face.",
                            "The hidden layers reveal the artist's changing choices.",
                            "Scientists decide which painting is better.",
                            "Van Gogh is still alive in films."
                        ],
                        "ans": 1,
                        "skill": "句意理解题：往上找解释",
                        "rat": "上文：\"They record the artist's changing mind: what he abandoned, what he kept\"——隐藏图层让人看到画家的取舍过程。B 是同义转述。"
                    },
                    {
                        "q": "What is the author's attitude towards the X-ray technique?",
                        "opts": [
                            "Worried about its damage.",
                            "Doubtful about its results.",
                            "Appreciative of its value.",
                            "Bored by its popularity."
                        ],
                        "ans": 2,
                        "skill": "态度题：形容词是信号",
                        "rat": "文中评价均为正面：\"does no harm\"、\"more than curiosities\"、revealing 新发现，且结尾以有趣的问题收束——是欣赏与肯定。A 与 does no harm 相反。"
                    }
                ]
            },
            "S3-2": {
                "title": "The 20-Minute Medicine",
                "genre": "说明文 · 健康生活",
                "text": "What if a single free medicine could lift your mood, sharpen your memory and protect your heart — with no side effects? Doctors say it exists. It is called a walk.\n\nResearchers at Stanford University found that walking, especially outdoors, boosts creative thinking by an average of 60 percent compared with sitting. Another large study followed adults for eleven years and reported that just 20 minutes of brisk walking a day cut the risk of early death by as much as 30 percent.\n\nWhy does something so simple work so well? Walking increases blood flow to the brain, releases chemicals that calm anxiety, and — unlike harder sports — almost never injures anyone. It also breaks the sitting habit, which scientists now compare to smoking in its long-term harm.\n\nExperts offer three tips for turning steps into medicine. Walk briskly enough to breathe faster but still talk. Choose green places when possible, since trees appear to double the calming effect. Above all, make it daily: a walk you actually take beats a workout you keep planning.",
                "qs": [
                    {
                        "q": "What did the Stanford researchers find about walking?",
                        "opts": [
                            "It cures heart disease.",
                            "It works only indoors.",
                            "It replaces all medicine.",
                            "It boosts creative thinking."
                        ],
                        "ans": 3,
                        "skill": "细节题：研究对应结论",
                        "rat": "\"walking... boosts creative thinking by an average of 60 percent\" → D。两个研究结论不同（创造力/早逝风险），问哪个研究就对应哪个结论。"
                    },
                    {
                        "q": "What does the text compare long-term sitting to?",
                        "opts": [
                            "Walking slowly.",
                            "Smoking.",
                            "Hard sports.",
                            "Sleeping too much."
                        ],
                        "ans": 1,
                        "skill": "细节题：compare to 定位",
                        "rat": "\"the sitting habit, which scientists now compare to smoking in its long-term harm\" → B。比较关系（A 被比作 B）是细节题常客。"
                    },
                    {
                        "q": "Which walk best follows the experts' advice?",
                        "opts": [
                            "A daily brisk walk in the park.",
                            "A monthly five-hour hike in the gym.",
                            "A slow midnight walk while eating.",
                            "A fast run that leaves you unable to talk."
                        ],
                        "ans": 0,
                        "skill": "建议应用题：逐条匹配",
                        "rat": "三条建议：快走但能说话、选绿色环境、每天坚持。A 全部满足。B 违反 daily；D 违反\"仍能说话\"的强度标准。"
                    },
                    {
                        "q": "What is the main purpose of the text?",
                        "opts": [
                            "To sell walking shoes.",
                            "To introduce the benefits of walking and how to walk well.",
                            "To criticize people who sit.",
                            "To report a new hospital treatment."
                        ],
                        "ans": 1,
                        "skill": "写作目的题：看文体结构",
                        "rat": "文章先讲益处（两项研究）再给做法（三条建议），是典型的\"介绍+建议\"说明文 → to inform/introduce。A、D 无中生有；C 语气不符。"
                    }
                ]
            },
            "S3-3": {
                "title": "A Wall of Trees Across Africa",
                "genre": "说明文 · 环境保护",
                "text": "The Sahara, the world's largest hot desert, is growing. Each year it pushes southwards, swallowing farmland and forcing families to leave villages their ancestors farmed for centuries.\n\nAfrica's answer is breathtaking in scale: the Great Green Wall, a belt of trees and restored land planned to stretch 8,000 kilometres across the continent, from Senegal in the west to Djibouti in the east. Launched in 2007 by the African Union, the project aims to restore 100 million hectares of dry land by 2030.\n\nProgress has been real, if uneven. Ethiopia reports billions of seedlings planted; in Senegal, restored land now produces vegetables where nothing grew a decade ago. Yet by 2023, only about 18 percent of the target had been reached, held back by shortage of money and by conflicts in several regions.\n\nSupporters insist the wall is about far more than trees. Restored land means jobs for young people, food for families, and reasons to stay rather than migrate. As one project leader puts it, \"We are not just planting trees. We are planting futures.\"",
                "qs": [
                    {
                        "q": "What problem does the Great Green Wall aim to solve?",
                        "opts": [
                            "Floods along the coast.",
                            "The spreading of the Sahara.",
                            "Too many trees in the west.",
                            "Cold weather in Africa."
                        ],
                        "ans": 1,
                        "skill": "细节题：首段是问题段",
                        "rat": "首段：\"The Sahara... is growing. Each year it pushes southwards\"——绿墙就是对沙漠扩张的回应。问题-措施结构的文章，问题在开头。"
                    },
                    {
                        "q": "How long is the Great Green Wall planned to be?",
                        "opts": [
                            "800 kilometres.",
                            "100 million kilometres.",
                            "18 kilometres.",
                            "8,000 kilometres."
                        ],
                        "ans": 3,
                        "skill": "数字题：单位与对象核对",
                        "rat": "\"planned to stretch 8,000 kilometres\" → D。1 亿是公顷数（restore 100 million hectares），18% 是完成度，数字各有归属。"
                    },
                    {
                        "q": "Why does the author mention Senegal's vegetables?",
                        "opts": [
                            "To prove vegetables grow best in deserts.",
                            "To show the project has made real progress.",
                            "To criticize Ethiopia's seedlings.",
                            "To explain why families migrate."
                        ],
                        "ans": 1,
                        "skill": "例子作用题：往上找观点",
                        "rat": "例子前的观点句：\"Progress has been real, if uneven\"——塞内加尔的菜地是\"进展真实\"的证据。例子作用题答它支撑的观点，不答例子本身。"
                    },
                    {
                        "q": "What does \"We are planting futures\" mean?",
                        "opts": [
                            "Trees grow faster in the future.",
                            "Future generations must plant more.",
                            "Seeds are stored for the future.",
                            "The project brings jobs, food and hope beyond trees."
                        ],
                        "ans": 3,
                        "skill": "句意理解题：往上找解释",
                        "rat": "上文列举：\"jobs for young people, food for families, and reasons to stay\"——种下的不只是树，更是生计与希望。D 概括到位。"
                    }
                ]
            },
            "S3-4": {
                "title": "The Boy Who Caught the Wind",
                "genre": "记叙文 · 逆境与勇气",
                "text": "In 2001, a terrible drought struck Malawi. Fourteen-year-old William Kamkwamba watched his family's maize field die, and with it, the money for his school fees. He was forced to drop out.\n\nBut William refused to drop out of learning. In a small library nearby, he found a physics book with a picture that seized his imagination: a windmill. Wind, the book said, could be turned into electricity. His village had no electricity — but it had plenty of wind.\n\nUsing a broken bicycle, plastic pipes, and parts collected from a junkyard, William began to build. Neighbours laughed and called him crazy; his mother worried he had lost his mind. Weeks later, a strange tower of rubbish stood beside his house. William climbed up, connected a small bulb — and light flickered on. The laughter died into amazed silence.\n\nThe windmill soon charged mobile phones and pumped water for the whole village. News spread, scholarships followed, and the boy who could not pay school fees eventually studied at an American university. \"I tried, and I made it,\" he told a cheering audience years later. \"Whatever happens, don't give up.\"",
                "qs": [
                    {
                        "q": "Why did William leave school?",
                        "opts": [
                            "His family could not pay the fees after the drought.",
                            "He disliked physics.",
                            "The school was destroyed.",
                            "He wanted to build windmills."
                        ],
                        "ans": 0,
                        "skill": "细节题：因果链开头",
                        "rat": "旱灾→玉米死→没钱交学费→辍学。\"the money for his school fees. He was forced to drop out\" → A。D 时间顺序颠倒。"
                    },
                    {
                        "q": "How did the neighbours first react to William's project?",
                        "opts": [
                            "They offered him tools.",
                            "They reported him to the police.",
                            "They asked him to teach them.",
                            "They laughed and thought him crazy."
                        ],
                        "ans": 3,
                        "skill": "心理变化题：转折前的状态",
                        "rat": "\"Neighbours laughed and called him crazy\" → D。后文灯亮后\"laughter died into amazed silence\"——先嘲笑后惊叹，转折点是灯亮那一刻。"
                    },
                    {
                        "q": "What happened right after William connected the bulb?",
                        "opts": [
                            "The tower fell down.",
                            "The village lost power.",
                            "The light came on.",
                            "His mother stopped him."
                        ],
                        "ans": 2,
                        "skill": "细节题：破折号后是结果",
                        "rat": "\"connected a small bulb — and light flickered on\" → C。记叙文高潮常用破折号引出关键结果。"
                    },
                    {
                        "q": "What does William's story mainly show?",
                        "opts": [
                            "Perseverance and learning can turn adversity around.",
                            "Libraries should be bigger.",
                            "Droughts can be prevented by windmills.",
                            "Junkyards are full of treasure."
                        ],
                        "ans": 0,
                        "skill": "主旨题：末段引语升华",
                        "rat": "辍学仍坚持自学、被嘲笑仍坚持建造，结尾点题 \"don't give up\" → A。B、D 是细节；C 因果错误（风车不能防旱灾）。"
                    }
                ]
            },
            "S3-5": {
                "title": "Seventeen Syllables of Silence",
                "genre": "说明文 · 诗歌",
                "text": "An old pond—\na frog jumps in:\nthe sound of water.\n\nThis tiny poem by Matsuo Basho is perhaps the most famous haiku ever written. Born in Japan in the 17th century, haiku is among the shortest poetic forms on Earth: traditionally just seventeen syllables, arranged in three lines of five, seven and five.\n\nYet smallness is exactly its power. A haiku does not explain feelings; it presents one sharp image — a frog, a pond, a splash — and trusts the reader to feel the rest. Classic haiku also contains a season word: cherry blossoms suggest spring, snow points to winter. In Basho's poem, the frog itself signals spring, when frogs return to the water.\n\nNotice what surrounds the splash: silence. The old pond is quiet before the jump and quiet after it. That single drop of sound makes the stillness deeper — a trick poets call \"hearing the silence\".\n\nToday, haiku has jumped its own pond. Poets from Brazil to Finland write haiku in their languages, proving that seventeen syllables need no passport.",
                "qs": [
                    {
                        "q": "What is the traditional form of a haiku?",
                        "opts": [
                            "Seventeen lines of five words.",
                            "Three lines of 5, 7 and 5 syllables.",
                            "Seven lines of three syllables.",
                            "One line of seventeen words."
                        ],
                        "ans": 1,
                        "skill": "数字题：结构对应",
                        "rat": "\"seventeen syllables, arranged in three lines of five, seven and five\" → B。数字打乱重组是干扰项惯用手法，对应回原文。"
                    },
                    {
                        "q": "How does a haiku express feelings?",
                        "opts": [
                            "By presenting one sharp image.",
                            "By explaining them in detail.",
                            "By asking the reader questions.",
                            "By repeating the same word."
                        ],
                        "ans": 0,
                        "skill": "细节题：not...but 结构",
                        "rat": "\"does not explain feelings; it presents one sharp image... and trusts the reader to feel the rest\" → A。B 恰是被否定的一半。"
                    },
                    {
                        "q": "What does the frog tell readers in Basho's poem?",
                        "opts": [
                            "The pond is dangerous.",
                            "The season is spring.",
                            "The water is deep.",
                            "The poet is lonely."
                        ],
                        "ans": 1,
                        "skill": "细节题：例证回指",
                        "rat": "\"the frog itself signals spring, when frogs return to the water\" → B。季语（season word）是俳句的规则，青蛙=春天。"
                    },
                    {
                        "q": "What does \"hearing the silence\" mean in the poem?",
                        "opts": [
                            "Frogs make no sound in water.",
                            "The splash makes the quiet feel deeper.",
                            "Readers should read the poem silently.",
                            "Old ponds are always noisy."
                        ],
                        "ans": 1,
                        "skill": "修辞理解题：上文找解释",
                        "rat": "\"That single drop of sound makes the stillness deeper\"——一声水响反而衬托出更深的寂静，这就是\"听见寂静\"。以声衬静，中文诗也有同款（蝉噪林逾静）。"
                    }
                ]
            },
            "S4-1": {
                "title": "The Ticket in the Old Coat",
                "genre": "记叙文 · 回望往事",
                "text": "Cleaning out my father's closet last winter, I found a train ticket in the pocket of his oldest coat. The date printed on it was March 3rd, 1985 — the day, I suddenly realized, that he had first left his village for the city.\n\nHe had told me the story only once. He was nineteen, carrying a borrowed suitcase and exactly forty yuan. His mother had walked him to the station in the rain but refused to watch the train leave. For the first three years, he unloaded bricks by day and studied bookkeeping by night, mailing home half of everything he earned.\n\nI had always known my father as a careful, quiet accountant who never wasted a coin. Holding that thirty-year-old ticket, I finally understood the young man behind the quietness: how far he had travelled, and how much of the journey he had kept to himself.\n\nI put the ticket back where I found it. Some things belong in their pockets — but I button the coat now, whenever I pass it, the way you might steady an old soldier's shoulder.",
                "qs": [
                    {
                        "q": "What did the writer find in the coat?",
                        "opts": [
                            "Forty yuan.",
                            "A bookkeeping textbook.",
                            "An old train ticket.",
                            "A letter from grandmother."
                        ],
                        "ans": 2,
                        "skill": "细节题：首段定位",
                        "rat": "\"I found a train ticket in the pocket of his oldest coat\" → C。四十元是父亲当年携带的钱，属于回忆内容，不是找到的东西。"
                    },
                    {
                        "q": "What did the father do during his first three years in the city?",
                        "opts": [
                            "He drove trains at night.",
                            "He opened a small shop.",
                            "He returned home every month.",
                            "He unloaded bricks and studied at night."
                        ],
                        "ans": 3,
                        "skill": "细节题：时间范围定位",
                        "rat": "\"For the first three years, he unloaded bricks by day and studied bookkeeping by night\" → D。定位时间短语 the first three years。"
                    },
                    {
                        "q": "Why did the grandmother refuse to watch the train leave?",
                        "opts": [
                            "She probably could not bear the sadness.",
                            "She was angry with her son.",
                            "The rain was too heavy.",
                            "She had to work that day."
                        ],
                        "ans": 0,
                        "skill": "推断题：情感合理延伸",
                        "rat": "雨中送到车站却不看火车开走——不是不爱，而是不忍。A 是最合理的情感推断；B 与\"walked him to the station\"矛盾；C、D 无依据。"
                    },
                    {
                        "q": "Why does the writer button the coat now?",
                        "opts": [
                            "To keep the ticket from falling out.",
                            "To prepare the coat for selling.",
                            "To show quiet respect for the father's journey.",
                            "To hide it from the family."
                        ],
                        "ans": 2,
                        "skill": "句意理解题：比喻看喻体",
                        "rat": "\"the way you might steady an old soldier's shoulder\"——像扶正老兵的肩膀：这是致敬的动作。理解了比喻，就理解了扣扣子的含义。"
                    }
                ]
            },
            "S4-2": {
                "title": "The Lady With the Lamp",
                "genre": "人物传记 · 标志性人物",
                "text": "When Florence Nightingale told her wealthy English family in the 1840s that she wanted to be a nurse, they were horrified. Nursing then was considered low, dirty work — no job for an educated lady.\n\nShe went anyway. In 1854, during the Crimean War, Nightingale arrived at a military hospital with thirty-eight nurses and found soldiers dying less from wounds than from the hospital itself: dirty water, crowded rooms, rats everywhere. She organized cleaning, fresh food and clean bandages. Within months, the death rate fell from about 42 percent to 2 percent.\n\nAt night, she walked the long dark wards carrying a small lamp, checking on every soldier. The men began calling her \"the Lady with the Lamp\".\n\nYet her greatest weapon was mathematics. Back home, she turned her records into striking charts that even busy politicians could understand at a glance, proving that cleanliness saved lives. Her reports reshaped hospital design across the world.\n\nModern nursing schools, hospital hygiene rules, and the very idea that data can save lives — all trace back to a woman her family once ordered to stay home.",
                "qs": [
                    {
                        "q": "How did Nightingale's family react to her career choice?",
                        "opts": [
                            "They proudly supported her.",
                            "They were shocked and against it.",
                            "They asked her to study maths first.",
                            "They sent her to the war."
                        ],
                        "ans": 1,
                        "skill": "细节题：首段态度词",
                        "rat": "\"they were horrified\"，且末段说家人 \"ordered to stay home\" → B。horrified/ordered 都是态度信号词。"
                    },
                    {
                        "q": "What mainly killed the soldiers before her arrival?",
                        "opts": [
                            "Enemy attacks inside wards.",
                            "Shortage of nurses' lamps.",
                            "The terrible conditions of the hospital.",
                            "The long journey home."
                        ],
                        "ans": 2,
                        "skill": "细节题：less from...than from",
                        "rat": "\"dying less from wounds than from the hospital itself\"——比起伤口，医院本身（脏水、拥挤、老鼠）才是主要死因。这个比较结构是长难句考点。"
                    },
                    {
                        "q": "Why were her charts so powerful?",
                        "opts": [
                            "They were painted in bright colours.",
                            "They showed pictures of the lamp.",
                            "They let busy politicians understand the facts at a glance.",
                            "They were written in many languages."
                        ],
                        "ans": 2,
                        "skill": "细节题：that 从句给原因",
                        "rat": "\"charts that even busy politicians could understand at a glance, proving that cleanliness saved lives\" → C。她用数据说服决策者，这正是\"数学是最大武器\"的含义。"
                    },
                    {
                        "q": "Which words best describe Nightingale?",
                        "opts": [
                            "Determined and scientific.",
                            "Obedient and quiet.",
                            "Wealthy and relaxed.",
                            "Famous but careless."
                        ],
                        "ans": 0,
                        "skill": "品质推断题：事例反推",
                        "rat": "不顾家人反对坚持从医=determined；用数据和图表证明结论=scientific。B 与\"她还是去了\"矛盾。品质词逐一找事例支撑。"
                    }
                ]
            },
            "S4-3": {
                "title": "The Night the Guns Fell Silent",
                "genre": "历史记叙 · 战争与和平",
                "text": "On Christmas Eve of 1914, the first winter of World War I, something happened along the Western Front that no general had ordered and no textbook had predicted.\n\nBritish soldiers, shivering in their muddy trenches, heard singing float across the darkness. The Germans, only a hundred metres away, were singing Silent Night. The British answered with a carol of their own. When morning came, soldiers on both sides slowly climbed out — unarmed — into the strip of land between the trenches.\n\nEnemies who had been shooting at each other the day before now shook hands, swapped cigarettes and buttons, and showed one another photographs of families back home. In several places, they even played football with empty cans and borrowed balls. Letters written by soldiers that week describe laughter, shared meals, and joint burials for the fallen of both sides.\n\nThe generals were furious. Orders soon came down forbidding any repeat, and the war ground on for four more bloody years.\n\nThe truce changed nothing on the map — and yet it is remembered more than many battles, perhaps because it proved something quietly extraordinary: peace broke out on its own, the moment men were allowed to see each other as men.",
                "qs": [
                    {
                        "q": "How did the truce begin?",
                        "opts": [
                            "Generals from both sides signed it.",
                            "A football match was arranged.",
                            "Both armies ran out of weapons.",
                            "It started with Christmas songs across the front."
                        ],
                        "ans": 3,
                        "skill": "细节题：事件起点定位",
                        "rat": "德军唱《平安夜》，英军以颂歌回应——歌声是起点。A 与\"no general had ordered\"直接矛盾；B 是后来发生的事。"
                    },
                    {
                        "q": "What did soldiers NOT do during the truce?",
                        "opts": [
                            "Exchange cigarettes and buttons.",
                            "Exchange their weapons.",
                            "Show family photographs.",
                            "Play football."
                        ],
                        "ans": 1,
                        "skill": "NOT题：三对一错",
                        "rat": "交换香烟纽扣 ✓、看家人照片 ✓、踢球 ✓，都在原文；交换武器没有——他们是 unarmed（不带武器）爬出战壕的。"
                    },
                    {
                        "q": "How did the generals react to the truce?",
                        "opts": [
                            "They joined the football game.",
                            "They ended the war early.",
                            "They gave the soldiers medals.",
                            "They were angry and forbade any repeat."
                        ],
                        "ans": 3,
                        "skill": "细节题：态度词定位",
                        "rat": "\"The generals were furious. Orders soon came down forbidding any repeat\" → D。B 与\"war ground on for four more years\"相反。"
                    },
                    {
                        "q": "Why is the truce remembered, according to the author?",
                        "opts": [
                            "It changed the map of Europe.",
                            "It showed peace can appear when enemies see each other as human.",
                            "It was the biggest battle of 1914.",
                            "It invented modern football."
                        ],
                        "ans": 1,
                        "skill": "写作目的/主旨题：末句",
                        "rat": "末句：\"peace broke out on its own, the moment men were allowed to see each other as men\" → B。A 与\"changed nothing on the map\"相反。作者写此文正是为了这层反思。"
                    }
                ]
            },
            "S4-4": {
                "title": "A Library at the End of the World",
                "genre": "说明文 · 共享世界",
                "text": "Halfway between Norway and the North Pole, buried 120 metres inside a frozen mountain, lies a library that holds no books. Its shelves store seeds.\n\nThe Svalbard Global Seed Vault opened in 2008 with a simple mission: keep a backup copy of the world's crops, so that no war, disaster or accident could ever wipe out the plants humanity depends on. Today it protects more than 1.2 million seed samples — rice from Asia, beans from South America, wheat from the Middle East — donated by nearly every country on Earth.\n\nThe location was chosen with care. The Arctic cold keeps the vault naturally frozen even if the power fails, and the mountain stands high enough to stay dry even if all the ice on the planet melted.\n\nThe vault made history in 2015. After war damaged a seed bank in Syria, scientists withdrew their stored samples from Svalbard, regrew the crops elsewhere, and later returned fresh seeds to the vault — proof that the system works.\n\nCountries that disagree about almost everything all keep seeds side by side in the same cold room. As one scientist joked, \"It may be the most peaceful place on Earth.\"",
                "qs": [
                    {
                        "q": "What is the mission of the Seed Vault?",
                        "opts": [
                            "To grow crops in the Arctic.",
                            "To keep a backup of the world's crops.",
                            "To sell rare seeds to farmers.",
                            "To study the frozen mountain."
                        ],
                        "ans": 1,
                        "skill": "细节题：mission 冒号后",
                        "rat": "\"a simple mission: keep a backup copy of the world's crops\" → B。冒号后面就是使命的内容。"
                    },
                    {
                        "q": "Why was the Arctic location chosen?",
                        "opts": [
                            "It is close to every country.",
                            "It has the best soil for seeds.",
                            "It is easy for tourists to visit.",
                            "It stays cold and dry even in the worst cases."
                        ],
                        "ans": 3,
                        "skill": "细节题：段落主旨句",
                        "rat": "\"The Arctic cold keeps the vault naturally frozen even if the power fails, and... stay dry even if all the ice melted\" → D。两个 even if 给出双保险。"
                    },
                    {
                        "q": "What happened in 2015?",
                        "opts": [
                            "The vault was damaged by war.",
                            "Syria donated its first seeds.",
                            "Stored seeds were withdrawn, regrown and returned.",
                            "The vault was moved to Syria."
                        ],
                        "ans": 2,
                        "skill": "细节题：时间定位+过程排序",
                        "rat": "取出→异地重种→送回新种子，三步齐全的是 C。A 偷换对象：被战争损坏的是叙利亚的种子库，不是斯瓦尔巴金库。"
                    },
                    {
                        "q": "What does the scientist's joke suggest about the vault?",
                        "opts": [
                            "It is too cold for arguments.",
                            "Cooperation there rises above political differences.",
                            "No one is allowed to speak inside.",
                            "Peaceful countries own more seeds."
                        ],
                        "ans": 1,
                        "skill": "句意理解题：上文是谜底",
                        "rat": "上句：\"Countries that disagree about almost everything all keep seeds side by side\"——连彼此对立的国家都在这里并肩存种，合作超越了分歧，所以说它\"最和平\"。"
                    }
                ]
            },
            "S4-5": {
                "title": "Your Brain on Virtual Reality",
                "genre": "科普 · 虚拟世界",
                "text": "Put on a virtual reality headset, step onto a wooden plank between two skyscrapers, and your legs will shake — even though your feet never leave the living-room carpet. Why does the body believe what the mind knows is false?\n\nNeuroscientists explain that the brain builds its sense of \"reality\" mainly from vision and motion. When a VR scene moves exactly as your head turns, ancient alarm systems in the brain accept the scene as real and act accordingly: heart rate climbs, palms sweat.\n\nMedicine has turned this \"believing brain\" into a tool. Patients afraid of flying practise take-offs in virtual cabins; burn victims report far less pain when their minds \"walk\" through a snowy virtual world during treatment. Medical students now rehearse operations in VR, where a mistake costs nothing but pride.\n\nStill, researchers urge caution. If the brain treats virtual experience as real, then violent or frightening content may leave real marks, especially on children, whose sense of reality is still under construction.\n\nThe technology itself is neither medicine nor poison. As one scientist puts it, \"VR is the most powerful storyteller we have ever built. The question is what stories we choose to tell.\"",
                "qs": [
                    {
                        "q": "Why do people's legs shake on the virtual plank?",
                        "opts": [
                            "The headset is too heavy.",
                            "The floor actually shakes.",
                            "They remember a real accident.",
                            "The brain accepts the moving scene as real."
                        ],
                        "ans": 3,
                        "skill": "细节题：机制句定位",
                        "rat": "\"ancient alarm systems in the brain accept the scene as real and act accordingly\" → D。科普文\"为什么\"的答案在机制解释段。"
                    },
                    {
                        "q": "How does VR help burn victims?",
                        "opts": [
                            "It heals their skin faster.",
                            "It lets them sleep during treatment.",
                            "It reduces the pain they feel.",
                            "It teaches them to ski."
                        ],
                        "ans": 2,
                        "skill": "细节题：应用一一对应",
                        "rat": "\"burn victims report far less pain when their minds walk through a snowy virtual world\" → C。三个医疗应用（恐飞/烧伤/手术练习）各对应各的，别串。"
                    },
                    {
                        "q": "Why do researchers worry about children using VR?",
                        "opts": [
                            "Children break headsets easily.",
                            "Children's sense of reality is still developing.",
                            "VR games are too expensive.",
                            "Children refuse to exercise."
                        ],
                        "ans": 1,
                        "skill": "细节题：especially 后是重点",
                        "rat": "\"especially on children, whose sense of reality is still under construction\" → B。especially 引出的对象和 whose 从句给出的原因，都是高频出题点。"
                    },
                    {
                        "q": "What does the scientist mean by the final remark?",
                        "opts": [
                            "VR's effect depends on how people use it.",
                            "VR tells better stories than books.",
                            "Storytellers should build VR machines.",
                            "VR should be banned like poison."
                        ],
                        "ans": 0,
                        "skill": "主旨题：末句定全文态度",
                        "rat": "\"neither medicine nor poison\"+\"what stories we choose to tell\"——技术本身中性，关键在使用者的选择。A 是同义转述；B、C 按字面理解；D 走极端。"
                    }
                ]
            }
        };

        // ==========================================
        // 3.47 完形填空整篇训练（35 单元 × 15 空 × 4 选项，高考同款：记叙文+情感线）
        //      解析不引用选项字母（便于程序均衡答案分布）
        // ==========================================
        const CLOZE_DB = {
            "B1-1": {
                "title": "The Speech That Changed Me",
                "text": "When I entered senior high school, my biggest {1} was speaking in front of the class. In junior school I had once forgotten my words during a report, and everyone {2}. From then on, I always {3} any chance to speak publicly.\n\nThen our English teacher announced a speech contest, and everyone had to {4}. My heart sank. That evening I {5} my speech again and again in front of the mirror. My sister listened and gave me a piece of {6}: \"Speak to one friendly face, not to the whole room.\"\n\nOn the day of the contest, my legs were {7} as I walked onto the platform. I took a deep {8} and searched for my desk-mate, who was smiling and nodding at me. Slowly my voice grew {9}. I even made the class laugh — this time, {10} me, not at me.\n\nI didn't win the first prize, but I won something more {11}: confidence. Now I {12} that courage is not the absence of fear; it means moving forward {13} you are afraid. The stage that once frightened me has become a place I {14} standing on. Next term I will even {15} to host the school radio show.",
                "qs": [
                    {
                        "opts": [
                            "dream",
                            "task",
                            "fear",
                            "hobby"
                        ],
                        "ans": 2,
                        "rat": "下文\"忘词被笑、从此逃避\"说明当众讲话是他最大的恐惧。"
                    },
                    {
                        "opts": [
                            "left",
                            "laughed",
                            "cried",
                            "clapped"
                        ],
                        "ans": 1,
                        "rat": "呼应下文\"这次是 with me, not at me\"——当年大家是嘲笑。"
                    },
                    {
                        "opts": [
                            "avoided",
                            "took",
                            "enjoyed",
                            "created"
                        ],
                        "ans": 0,
                        "rat": "被笑之后自然是\"回避\"一切公开发言的机会。"
                    },
                    {
                        "opts": [
                            "win",
                            "take part",
                            "watch",
                            "vote"
                        ],
                        "ans": 1,
                        "rat": "正因\"人人必须参加\"，我才心里一沉。"
                    },
                    {
                        "opts": [
                            "wrote",
                            "read",
                            "copied",
                            "practised"
                        ],
                        "ans": 3,
                        "rat": "对着镜子一遍遍地\"练习\"演讲。"
                    },
                    {
                        "opts": [
                            "advice",
                            "paper",
                            "news",
                            "work"
                        ],
                        "ans": 0,
                        "rat": "引号里是姐姐给的具体建议；a piece of advice 固定搭配。"
                    },
                    {
                        "opts": [
                            "shaking",
                            "strong",
                            "still",
                            "warm"
                        ],
                        "ans": 0,
                        "rat": "走上台紧张得腿在发抖，呼应前文的恐惧。"
                    },
                    {
                        "opts": [
                            "sleep",
                            "drink",
                            "look",
                            "breath"
                        ],
                        "ans": 3,
                        "rat": "take a deep breath 深呼吸平复紧张，固定搭配。"
                    },
                    {
                        "opts": [
                            "weak",
                            "steady",
                            "loud",
                            "strange"
                        ],
                        "ans": 1,
                        "rat": "看到朋友微笑点头后，声音渐渐\"稳定\"下来。"
                    },
                    {
                        "opts": [
                            "against",
                            "behind",
                            "with",
                            "without"
                        ],
                        "ans": 2,
                        "rat": "laugh with me（同乐）与 laugh at me（嘲笑）对比。"
                    },
                    {
                        "opts": [
                            "expensive",
                            "common",
                            "valuable",
                            "difficult"
                        ],
                        "ans": 2,
                        "rat": "冒号后点明：比奖项更\"宝贵\"的是自信。"
                    },
                    {
                        "opts": [
                            "understand",
                            "forget",
                            "doubt",
                            "refuse"
                        ],
                        "ans": 0,
                        "rat": "经历之后\"明白\"了勇气的真义。"
                    },
                    {
                        "opts": [
                            "because",
                            "unless",
                            "until",
                            "although"
                        ],
                        "ans": 3,
                        "rat": "勇气=尽管害怕仍前行，让步逻辑。"
                    },
                    {
                        "opts": [
                            "enjoy",
                            "hate",
                            "mind",
                            "stop"
                        ],
                        "ans": 0,
                        "rat": "与\"曾经害怕\"对比：如今享受站在台上。"
                    },
                    {
                        "opts": [
                            "refuse",
                            "forget",
                            "volunteer",
                            "fail"
                        ],
                        "ans": 2,
                        "rat": "升华结尾：主动\"自愿\"去主持电台，成长完成。"
                    }
                ]
            },
            "B1-2": {
                "title": "Lost in a Foreign City",
                "text": "Last summer, my family travelled to Thailand. On the third day, I decided to {1} the old town alone while my parents rested at the hotel. With a map in hand, I felt totally {2}.\n\nTwo hours later, the confidence was gone. The streets all looked {3}, and the signs were written in a language I couldn't read. Worse still, my phone had no {4}. I stood at a corner, trying hard not to {5}.\n\nAn old lady selling fruit noticed me. She spoke no English, but her {6} was warm. She pointed at my map, then at herself, meaning she wanted to {7}. I showed her the hotel's name card, which I luckily kept in my {8}. She studied it, took my hand, and {9} me through three narrow streets to a bus stop. She even talked to the {10} for me before waving goodbye.\n\nOn the bus, I suddenly realized I hadn't even asked her {11}. All I could do was wave through the window until her figure grew {12}.\n\nThat evening I told my parents about my {13}. \"You were lucky,\" Dad said. \"No,\" Mum smiled, \"kindness is never about {14}. It is everywhere, waiting for a traveller in trouble.\" I nodded, and secretly decided to be someone else's {15} old lady one day.",
                "qs": [
                    {
                        "opts": [
                            "draw",
                            "explore",
                            "clean",
                            "leave"
                        ],
                        "ans": 1,
                        "rat": "独自\"探索\"老城区，切合旅行语境。"
                    },
                    {
                        "opts": [
                            "tired",
                            "nervous",
                            "confident",
                            "bored"
                        ],
                        "ans": 2,
                        "rat": "与下文\"两小时后 confidence was gone\"呼应，先是自信满满。"
                    },
                    {
                        "opts": [
                            "new",
                            "wide",
                            "the same",
                            "clean"
                        ],
                        "ans": 2,
                        "rat": "迷路的经典描写：街道看起来\"都一样\"。"
                    },
                    {
                        "opts": [
                            "signal",
                            "camera",
                            "music",
                            "game"
                        ],
                        "ans": 0,
                        "rat": "雪上加霜：手机没\"信号\"，求助无门。"
                    },
                    {
                        "opts": [
                            "panic",
                            "smile",
                            "shout",
                            "sing"
                        ],
                        "ans": 0,
                        "rat": "努力克制不让自己\"慌乱\"。"
                    },
                    {
                        "opts": [
                            "dress",
                            "voice",
                            "smile",
                            "fruit"
                        ],
                        "ans": 2,
                        "rat": "语言不通但\"微笑\"传递善意；下文 pointed 是动作补充。"
                    },
                    {
                        "opts": [
                            "pay",
                            "help",
                            "sell",
                            "rest"
                        ],
                        "ans": 1,
                        "rat": "指地图又指自己：表示她想\"帮忙\"。"
                    },
                    {
                        "opts": [
                            "room",
                            "pocket",
                            "suitcase",
                            "memory"
                        ],
                        "ans": 1,
                        "rat": "幸好名片留在\"口袋\"里，随身可取。"
                    },
                    {
                        "opts": [
                            "led",
                            "pushed",
                            "followed",
                            "sent"
                        ],
                        "ans": 0,
                        "rat": "拉起手\"带领\"我穿过三条小巷。"
                    },
                    {
                        "opts": [
                            "police",
                            "guide",
                            "driver",
                            "seller"
                        ],
                        "ans": 2,
                        "rat": "在公交站，她自然是向\"司机\"交代情况。"
                    },
                    {
                        "opts": [
                            "her name",
                            "the time",
                            "the price",
                            "her age"
                        ],
                        "ans": 0,
                        "rat": "车开了才想起连\"她的名字\"都没问，遗憾更显真情。"
                    },
                    {
                        "opts": [
                            "tall",
                            "clear",
                            "bright",
                            "small"
                        ],
                        "ans": 3,
                        "rat": "车越走越远，身影越来越\"小\"。"
                    },
                    {
                        "opts": [
                            "plan",
                            "mistake",
                            "adventure",
                            "dream"
                        ],
                        "ans": 2,
                        "rat": "把这段迷路经历称作一次\"冒险\"，向父母讲述。"
                    },
                    {
                        "opts": [
                            "money",
                            "language",
                            "luck",
                            "weather"
                        ],
                        "ans": 2,
                        "rat": "回应爸爸那句 You were lucky：善意从不是\"运气\"。"
                    },
                    {
                        "opts": [
                            "strange",
                            "kind",
                            "rich",
                            "lucky"
                        ],
                        "ans": 1,
                        "rat": "决心成为别人生命里那位\"善良的\"老奶奶，首尾呼应。"
                    }
                ]
            },
            "B1-3": {
                "title": "The Last One to Finish",
                "text": "I have never been good at sports. In last year's fitness test, the 800-metre run was my biggest {1}. The moment the teacher blew the whistle, my classmates rushed ahead like arrows, while I fell behind almost {2}.\n\nHalfway through, my legs felt as heavy as stones and my throat was {3}. \"Why not just give up?\" a voice inside me whispered. I was about to stop when I {4} my PE teacher running beside me. \"Don't look at the others,\" he said. \"Just {5} your own pace. One step, then another.\"\n\nI fixed my eyes on the track and kept {6}. Students who had finished began to {7} for me from the side: \"Come on! You're almost there!\" Their voices gave me new {8}. When I finally crossed the line — the last one — the class burst into the loudest {9} of the whole afternoon.\n\nMy time was terrible, but my teacher wrote in my report: \"Sports is not about beating {10}; it is about not quitting.\" From that day on, I ran every {11}. Month by month, my legs grew {12} and my time improved.\n\nThis year, I passed the test {13}. Standing at the finish line, breathing hard but smiling, I finally understood: the real prize is not the score, {14} the person you become while {15} for it.",
                "qs": [
                    {
                        "opts": [
                            "joy",
                            "game",
                            "worry",
                            "chance"
                        ],
                        "ans": 2,
                        "rat": "不擅长运动的我，800 米自然是最大的\"担忧\"。"
                    },
                    {
                        "opts": [
                            "happily",
                            "quietly",
                            "finally",
                            "immediately"
                        ],
                        "ans": 3,
                        "rat": "哨声一响别人如箭冲出，我\"立刻\"就掉队了。"
                    },
                    {
                        "opts": [
                            "sweet",
                            "full",
                            "burning",
                            "closed"
                        ],
                        "ans": 2,
                        "rat": "跑到中途嗓子\"火辣辣\"，体力透支的典型描写。"
                    },
                    {
                        "opts": [
                            "heard",
                            "missed",
                            "noticed",
                            "called"
                        ],
                        "ans": 2,
                        "rat": "正要停下时\"注意到\"体育老师在身旁陪跑。"
                    },
                    {
                        "opts": [
                            "change",
                            "keep",
                            "forget",
                            "count"
                        ],
                        "ans": 1,
                        "rat": "老师的建议：别看别人，\"保持\"自己的节奏。"
                    },
                    {
                        "opts": [
                            "talking",
                            "crying",
                            "waiting",
                            "moving"
                        ],
                        "ans": 3,
                        "rat": "盯着跑道继续\"移动\"，一步接一步。"
                    },
                    {
                        "opts": [
                            "wait",
                            "laugh",
                            "cheer",
                            "search"
                        ],
                        "ans": 2,
                        "rat": "跑完的同学在边上为我\"加油\"，下文有他们的呐喊。"
                    },
                    {
                        "opts": [
                            "problems",
                            "ideas",
                            "fear",
                            "strength"
                        ],
                        "ans": 3,
                        "rat": "呐喊声给了我新的\"力量\"。"
                    },
                    {
                        "opts": [
                            "tears",
                            "questions",
                            "silence",
                            "cheers"
                        ],
                        "ans": 3,
                        "rat": "最后一名冲线却收获全场最响的\"欢呼\"。"
                    },
                    {
                        "opts": [
                            "others",
                            "yourself",
                            "time",
                            "records"
                        ],
                        "ans": 0,
                        "rat": "与 not quitting 对照：体育不是为了打败\"别人\"。"
                    },
                    {
                        "opts": [
                            "exam",
                            "lesson",
                            "morning",
                            "winter"
                        ],
                        "ans": 2,
                        "rat": "从那天起每天\"早晨\"坚持跑步。"
                    },
                    {
                        "opts": [
                            "stronger",
                            "heavier",
                            "longer",
                            "thinner"
                        ],
                        "ans": 0,
                        "rat": "月复一月，双腿变\"强壮\"，成绩随之提高。"
                    },
                    {
                        "opts": [
                            "secretly",
                            "nervously",
                            "easily",
                            "sadly"
                        ],
                        "ans": 2,
                        "rat": "坚持训练后，今年\"轻松\"通过测试。"
                    },
                    {
                        "opts": [
                            "but",
                            "and",
                            "or",
                            "so"
                        ],
                        "ans": 0,
                        "rat": "not...but... 结构：不是分数，\"而是\"成为的那个人。"
                    },
                    {
                        "opts": [
                            "looking",
                            "paying",
                            "fighting",
                            "asking"
                        ],
                        "ans": 2,
                        "rat": "fight for it 为之拼搏；奖赏是拼搏路上成长的自己。"
                    }
                ]
            },
            "B1-4": {
                "title": "Drill or Real?",
                "text": "It was an ordinary Tuesday afternoon when the ground suddenly began to {1}. At first we thought it was a heavy truck passing by, but the shaking grew {2}, and books started falling off the shelves. \"Earthquake! Get under your desks!\" our teacher shouted, her voice firm but {3}.\n\nWe had practised the safety {4} a hundred times, yet my mind went blank. It was Li Mei, my desk-mate, who {5} me down and covered my head with her arm. Between the desks, I could hear my own heart {6}.\n\nWhen the shaking paused, the teacher ordered us to {7} the building in two lines, reminding everyone not to push or {8}. On the playground, class monitors quickly {9} the students of each class. Then someone noticed that Wang Tao was {10} — he had gone to the library!\n\nBefore panic could spread, our teacher was already running back. Minutes later, the two figures appeared at the door, and the whole school burst into cheers. Wang Tao's leg was slightly {11} by a fallen shelf, and two teachers made a \"chair\" with their arms to {12} him.\n\nIt turned out to be only a moderate earthquake, and nobody was badly hurt. But that afternoon taught me more than any {13}. Disaster never makes an appointment with you; the calm and the training are what turn {14} into safety. That night, I checked our family's emergency bag — something I had always thought {15}.",
                "qs": [
                    {
                        "opts": [
                            "open",
                            "sink",
                            "shake",
                            "freeze"
                        ],
                        "ans": 2,
                        "rat": "地震的第一信号：地面开始\"摇晃\"。"
                    },
                    {
                        "opts": [
                            "stronger",
                            "weaker",
                            "slower",
                            "softer"
                        ],
                        "ans": 0,
                        "rat": "书从架上掉落，说明晃动越来越\"强\"。"
                    },
                    {
                        "opts": [
                            "calm",
                            "angry",
                            "sweet",
                            "proud"
                        ],
                        "ans": 0,
                        "rat": "老师的声音坚定而\"镇定\"，与下文她的沉着处置一致。"
                    },
                    {
                        "opts": [
                            "song",
                            "game",
                            "report",
                            "drill"
                        ],
                        "ans": 3,
                        "rat": "练过一百次的安全\"演习\"（drill），点题。"
                    },
                    {
                        "opts": [
                            "calmed",
                            "wrote",
                            "pulled",
                            "let"
                        ],
                        "ans": 2,
                        "rat": "脑子空白时是同桌把我\"拉\"到桌下。"
                    },
                    {
                        "opts": [
                            "singing",
                            "stopping",
                            "pounding",
                            "breaking"
                        ],
                        "ans": 2,
                        "rat": "躲在桌间听见心脏\"狂跳\"。"
                    },
                    {
                        "opts": [
                            "enter",
                            "leave",
                            "clean",
                            "check"
                        ],
                        "ans": 1,
                        "rat": "晃动暂停后按两列\"撤离\"教学楼。"
                    },
                    {
                        "opts": [
                            "run",
                            "talk",
                            "cry",
                            "jump"
                        ],
                        "ans": 0,
                        "rat": "疏散纪律：不推挤不\"奔跑\"。"
                    },
                    {
                        "opts": [
                            "taught",
                            "praised",
                            "counted",
                            "followed"
                        ],
                        "ans": 2,
                        "rat": "到操场后班长立即\"清点\"人数，为下文发现少人铺垫。"
                    },
                    {
                        "opts": [
                            "missing",
                            "sleeping",
                            "crying",
                            "reading"
                        ],
                        "ans": 0,
                        "rat": "清点后发现王涛\"不见了\"——他去了图书馆。"
                    },
                    {
                        "opts": [
                            "saved",
                            "touched",
                            "injured",
                            "protected"
                        ],
                        "ans": 2,
                        "rat": "被倒下的书架\"砸伤\"了腿，所以下文老师用手搭椅抬他。"
                    },
                    {
                        "opts": [
                            "push",
                            "teach",
                            "carry",
                            "call"
                        ],
                        "ans": 2,
                        "rat": "两位老师用手臂搭\"椅子\"来\"抬\"他。"
                    },
                    {
                        "opts": [
                            "textbook",
                            "game",
                            "exam",
                            "holiday"
                        ],
                        "ans": 0,
                        "rat": "那个下午教给我的比任何\"课本\"都多。"
                    },
                    {
                        "opts": [
                            "danger",
                            "training",
                            "noise",
                            "time"
                        ],
                        "ans": 0,
                        "rat": "镇定与训练把\"危险\"变为安全。"
                    },
                    {
                        "opts": [
                            "useful",
                            "expensive",
                            "interesting",
                            "unnecessary"
                        ],
                        "ans": 3,
                        "rat": "转变结尾：曾以为应急包\"没必要\"，现在亲手检查。"
                    }
                ]
            },
            "B1-5": {
                "title": "More Than Words",
                "text": "When Emma, an exchange student from Canada, became my desk-mate, I was both excited and {1}. My spoken English was poor, and I was afraid of making {2} in front of her.\n\nAt first, our conversations were short and awkward. I often {3} in the middle of a sentence, searching for the right word while my face turned red. Emma never laughed. Instead, she would {4} patiently, then gently offer the word I needed. \"Your English is much better than my Chinese,\" she always said to {5} me.\n\nOne day, she pointed at my lunch and asked what it was called. I taught her the word, and she taught me its English {6}. That small exchange soon grew into a daily {7}: I helped her with Chinese characters, and she helped me practise {8}. We made a rule — she could only speak Chinese to me, and I could only {9} in English to her.\n\nMy progress surprised everyone. In the end-of-term exam, my English scores {10} by twenty points. But the real change was {11}: I no longer treated English as a subject. It had become a {12} connecting me to a friend.\n\nEmma flew home last month. At the airport, she hugged me and said in perfect Chinese, \"Thank you, my teacher.\" I replied in English, without thinking, without {13}. We both laughed. Language learning, I now believe, is not about being {14}; it is about being brave enough to open your {15}.",
                "qs": [
                    {
                        "opts": [
                            "nervous",
                            "proud",
                            "tired",
                            "angry"
                        ],
                        "ans": 0,
                        "rat": "口语差怕出错，兴奋之余更\"紧张\"。"
                    },
                    {
                        "opts": [
                            "friends",
                            "mistakes",
                            "money",
                            "plans"
                        ],
                        "ans": 1,
                        "rat": "be afraid of making mistakes：怕在她面前\"犯错\"。"
                    },
                    {
                        "opts": [
                            "stopped",
                            "sang",
                            "laughed",
                            "shouted"
                        ],
                        "ans": 0,
                        "rat": "说到一半\"停住\"找词，脸涨红。"
                    },
                    {
                        "opts": [
                            "leave",
                            "wait",
                            "interrupt",
                            "answer"
                        ],
                        "ans": 1,
                        "rat": "与 patiently 搭配：她耐心\"等待\"，再轻轻提示。"
                    },
                    {
                        "opts": [
                            "warn",
                            "test",
                            "encourage",
                            "thank"
                        ],
                        "ans": 2,
                        "rat": "\"你的英语比我的中文好多了\"是在\"鼓励\"我。"
                    },
                    {
                        "opts": [
                            "story",
                            "name",
                            "price",
                            "taste"
                        ],
                        "ans": 1,
                        "rat": "我教她中文说法，她教我英文\"名称\"。"
                    },
                    {
                        "opts": [
                            "fight",
                            "problem",
                            "habit",
                            "dream"
                        ],
                        "ans": 2,
                        "rat": "小小交换成长为每天的\"习惯\"。"
                    },
                    {
                        "opts": [
                            "writing",
                            "reading",
                            "speaking",
                            "spelling"
                        ],
                        "ans": 2,
                        "rat": "呼应开头\"口语差\"：她帮我练\"口语\"。"
                    },
                    {
                        "opts": [
                            "think",
                            "write",
                            "read",
                            "reply"
                        ],
                        "ans": 3,
                        "rat": "规则对仗：她只说中文，我只用英文\"回答\"。"
                    },
                    {
                        "opts": [
                            "fell",
                            "stayed",
                            "rose",
                            "moved"
                        ],
                        "ans": 2,
                        "rat": "进步惊人：期末成绩\"上升\"了二十分。"
                    },
                    {
                        "opts": [
                            "smaller",
                            "deeper",
                            "slower",
                            "shorter"
                        ],
                        "ans": 1,
                        "rat": "真正的变化更\"深\"：不再把英语当科目。"
                    },
                    {
                        "opts": [
                            "wall",
                            "test",
                            "rule",
                            "bridge"
                        ],
                        "ans": 3,
                        "rat": "英语成了连接朋友的\"桥梁\"。"
                    },
                    {
                        "opts": [
                            "smiling",
                            "crying",
                            "waving",
                            "hesitating"
                        ],
                        "ans": 3,
                        "rat": "脱口而出，不假思索、不再\"犹豫\"——照应曾经的卡壳。"
                    },
                    {
                        "opts": [
                            "quick",
                            "perfect",
                            "young",
                            "rich"
                        ],
                        "ans": 1,
                        "rat": "学语言不是追求\"完美\"，呼应她也说过我不必怕错。"
                    },
                    {
                        "opts": [
                            "mouth",
                            "eyes",
                            "book",
                            "heart"
                        ],
                        "ans": 0,
                        "rat": "勇敢\"开口\"才是关键，点明主旨。"
                    }
                ]
            },
            "B2-1": {
                "title": "Grandpa's Paper World",
                "text": "My grandpa is a master of paper-cutting, a folk art with a history of over 1,500 years. When I was little, I loved watching red paper {1} into birds and flowers in his hands. But as I grew up, video games seemed far more {2}, and the scissors lay forgotten in his drawer.\n\nLast Spring Festival, Grandpa fell ill. Sitting by his bed, I noticed how {3} his hands had become — the same hands that once danced with paper. \"Nobody wants to learn it now,\" he said quietly, staring at the ceiling. \"When I'm gone, it goes {4} me.\" His words hit me like a stone.\n\nThe next morning, I asked him to {5} me. His eyes lit up at once. Learning was much {6} than watching: my first \"bird\" looked like a potato, and I nearly gave up. But Grandpa was endlessly {7}. \"Slow is fast,\" he repeated. \"Every line must be cut with {8}.\"\n\nDay by day, my clumsy hands began to find the {9}. Before school reopened, I could finally cut a phoenix — not a great one, but alive with its own {10}. I posted a video of Grandpa and me cutting together online. To our surprise, it {11} 50,000 views in a week. Dozens of strangers left messages asking for {12}.\n\nNow every weekend, Grandpa teaches an online class, and I am his young {13}. His drawer is never closed now. I used to think heritage was something in {14}; now I know it lives in warm hands, passed from one {15} to the next.",
                "qs": [
                    {
                        "opts": [
                            "fall",
                            "break",
                            "turn",
                            "grow"
                        ],
                        "ans": 2,
                        "rat": "红纸在手中\"变成\"鸟和花：turn into。"
                    },
                    {
                        "opts": [
                            "attractive",
                            "boring",
                            "difficult",
                            "expensive"
                        ],
                        "ans": 0,
                        "rat": "长大后觉得游戏更\"有吸引力\"，剪刀被遗忘。"
                    },
                    {
                        "opts": [
                            "thin",
                            "strong",
                            "warm",
                            "dirty"
                        ],
                        "ans": 0,
                        "rat": "病床边发现那双手变得多么\"消瘦\"，与当年起舞的手对比。"
                    },
                    {
                        "opts": [
                            "for",
                            "with",
                            "against",
                            "before"
                        ],
                        "ans": 1,
                        "rat": "\"我走了它也随我而去\"——goes with me。"
                    },
                    {
                        "opts": [
                            "forgive",
                            "leave",
                            "teach",
                            "believe"
                        ],
                        "ans": 2,
                        "rat": "转折点：请爷爷\"教\"我，他眼睛立刻亮了。"
                    },
                    {
                        "opts": [
                            "easier",
                            "cheaper",
                            "safer",
                            "harder"
                        ],
                        "ans": 3,
                        "rat": "学比看\"难\"得多：第一只鸟像土豆。"
                    },
                    {
                        "opts": [
                            "patient",
                            "busy",
                            "strict",
                            "famous"
                        ],
                        "ans": 0,
                        "rat": "我差点放弃，爷爷却无比\"耐心\"。"
                    },
                    {
                        "opts": [
                            "speed",
                            "care",
                            "luck",
                            "strength"
                        ],
                        "ans": 1,
                        "rat": "每一刀都要用\"心\"剪：with care。"
                    },
                    {
                        "opts": [
                            "scissors",
                            "paper",
                            "money",
                            "rhythm"
                        ],
                        "ans": 3,
                        "rat": "笨拙的手渐渐找到\"节奏\"。"
                    },
                    {
                        "opts": [
                            "colour",
                            "price",
                            "shadow",
                            "spirit"
                        ],
                        "ans": 3,
                        "rat": "凤凰虽不完美，却有自己的\"神韵\"。"
                    },
                    {
                        "opts": [
                            "gained",
                            "lost",
                            "missed",
                            "paid"
                        ],
                        "ans": 0,
                        "rat": "视频一周\"收获\"五万播放量。"
                    },
                    {
                        "opts": [
                            "photos",
                            "papers",
                            "gifts",
                            "lessons"
                        ],
                        "ans": 3,
                        "rat": "陌生人留言想要\"课程\"，为下文网课铺垫。"
                    },
                    {
                        "opts": [
                            "doctor",
                            "student",
                            "assistant",
                            "fan"
                        ],
                        "ans": 2,
                        "rat": "爷爷开网课，我是他的小\"助手\"。"
                    },
                    {
                        "opts": [
                            "hands",
                            "museums",
                            "stories",
                            "dreams"
                        ],
                        "ans": 1,
                        "rat": "曾以为遗产躺在\"博物馆\"里，与下文 warm hands 对比。"
                    },
                    {
                        "opts": [
                            "generation",
                            "place",
                            "year",
                            "family"
                        ],
                        "ans": 0,
                        "rat": "遗产在代际之间传递：one generation to the next。"
                    }
                ]
            },
            "B2-2": {
                "title": "The Bird on My Balcony",
                "text": "One rainy morning, I found a small bird lying on my balcony, one wing bent at a strange {1}. It must have hit the glass wall of our building. My first thought was to {2} it inside, but Mum stopped me. \"Wild animals aren't toys,\" she said. \"Let's do it {3}.\"\n\nWe called the city wildlife centre, and a volunteer taught us how to make a {4} box with soft cloth and air holes. \"Don't feed it milk or bread,\" she warned. \"Human food can {5} wild birds. And keep the box {6} — stress hurts them more than hunger.\"\n\nFor two days, the bird stayed in our quiet study. Through a small gap I sometimes {7} it standing calmly in the dark. On the third day, the volunteer came to {8} its wing. \"Good news,\" she smiled. \"It's a young grass finch, and the wing is only bruised. You did everything {9}.\"\n\nA week later came the moment of {10}. We carried the box to the park and opened it. The little bird hopped out, tested its wings, then shot into the sky like an {11}. I felt a strange mixture of loss and {12}.\n\n\"Will it remember us?\" I asked. \"Probably not,\" Mum laughed, \"but that was never the {13}.\" She was right. We didn't help it to be {14}; we helped because a life, however small, deserves a second {15}. On my desk now sits a bird-shaped paper clip — a quiet reminder of that rainy morning.",
                "qs": [
                    {
                        "opts": [
                            "speed",
                            "colour",
                            "angle",
                            "time"
                        ],
                        "ans": 2,
                        "rat": "翅膀弯成奇怪的\"角度\"，暗示受伤。"
                    },
                    {
                        "opts": [
                            "throw",
                            "push",
                            "drive",
                            "bring"
                        ],
                        "ans": 3,
                        "rat": "第一反应是把它\"带\"进屋，被妈妈拦下。"
                    },
                    {
                        "opts": [
                            "quickly",
                            "secretly",
                            "happily",
                            "properly"
                        ],
                        "ans": 3,
                        "rat": "野生动物不是玩具，要\"正确地\"做——引出打电话求助。"
                    },
                    {
                        "opts": [
                            "music",
                            "recovery",
                            "lunch",
                            "toy"
                        ],
                        "ans": 1,
                        "rat": "软布+气孔：做一个\"康复\"箱。"
                    },
                    {
                        "opts": [
                            "feed",
                            "attract",
                            "save",
                            "harm"
                        ],
                        "ans": 3,
                        "rat": "警告：人类食物会\"伤害\"野鸟。"
                    },
                    {
                        "opts": [
                            "open",
                            "quiet",
                            "bright",
                            "warm"
                        ],
                        "ans": 1,
                        "rat": "与下文 stress 呼应：保持箱子\"安静\"。"
                    },
                    {
                        "opts": [
                            "heard",
                            "caught",
                            "drew",
                            "saw"
                        ],
                        "ans": 3,
                        "rat": "从缝隙里\"看见\"它安静地站着。"
                    },
                    {
                        "opts": [
                            "check",
                            "cut",
                            "clean",
                            "paint"
                        ],
                        "ans": 0,
                        "rat": "志愿者第三天来\"检查\"翅膀。"
                    },
                    {
                        "opts": [
                            "fast",
                            "right",
                            "alone",
                            "again"
                        ],
                        "ans": 1,
                        "rat": "好消息+夸奖：你们做得都\"对\"。"
                    },
                    {
                        "opts": [
                            "goodbye",
                            "danger",
                            "silence",
                            "truth"
                        ],
                        "ans": 0,
                        "rat": "一周后到了\"告别\"的时刻——去公园放飞。"
                    },
                    {
                        "opts": [
                            "egg",
                            "apple",
                            "arrow",
                            "hour"
                        ],
                        "ans": 2,
                        "rat": "试翅后\"像箭一样\"射向天空。"
                    },
                    {
                        "opts": [
                            "anger",
                            "fear",
                            "joy",
                            "regret"
                        ],
                        "ans": 2,
                        "rat": "失落与\"喜悦\"交织的复杂心情。"
                    },
                    {
                        "opts": [
                            "problem",
                            "plan",
                            "point",
                            "end"
                        ],
                        "ans": 2,
                        "rat": "它记不记得我们从来不是\"重点\"。"
                    },
                    {
                        "opts": [
                            "thanked",
                            "praised",
                            "remembered",
                            "seen"
                        ],
                        "ans": 2,
                        "rat": "帮它不是为了被\"记住\"。"
                    },
                    {
                        "opts": [
                            "home",
                            "meal",
                            "chance",
                            "name"
                        ],
                        "ans": 2,
                        "rat": "再小的生命也值得第二次\"机会\"，点题。"
                    }
                ]
            },
            "B2-3": {
                "title": "Logging Off to Wake Up",
                "text": "Last term, my grades began to slide, and I knew exactly why. Every night I told myself \"just five more minutes\" on my phone, and every night those minutes {1} into hours. Short videos were like sweets: one was never {2}.\n\nThe wake-up call came at the mid-term exam. Staring at the maths paper, I found my mind kept {3} to the videos I had watched. I got the worst score in three years. That night, I didn't touch my phone. I just sat there, feeling both angry and {4}.\n\nInstead of taking my phone away, Dad shared a piece of {5}. \"Don't fight the phone,\" he said. \"Fight the {6}. Give your brain something better to do.\" Together we worked out a plan: my phone would \"sleep\" outside my bedroom after 9:30 p.m., and I would {7} its place with things I had once loved — drawing, reading, even simply {8} out of the window.\n\nThe first week was pure {9}. My hand kept reaching for a phone that wasn't there. But slowly, the {10} faded. I finished a whole novel for the first time in two years. My sleep grew {11}, and classes felt clearer.\n\nTwo months later, my scores climbed back, but the deeper reward was the sense of {12}: I, not the screen, decided my evenings. I still enjoy my phone — it is a wonderful {13} — but it no longer plays the {14} in my life. As Dad puts it, technology makes a good servant but a {15} master.",
                "qs": [
                    {
                        "opts": [
                            "broke",
                            "looked",
                            "stretched",
                            "fell"
                        ],
                        "ans": 2,
                        "rat": "\"五分钟\"总是\"拉长\"成几小时。"
                    },
                    {
                        "opts": [
                            "enough",
                            "sweet",
                            "free",
                            "short"
                        ],
                        "ans": 0,
                        "rat": "短视频像糖：一个永远不够（never enough）。"
                    },
                    {
                        "opts": [
                            "pointing",
                            "moving",
                            "drifting",
                            "growing"
                        ],
                        "ans": 2,
                        "rat": "考场上思绪不断\"飘回\"视频。"
                    },
                    {
                        "opts": [
                            "excited",
                            "relaxed",
                            "hungry",
                            "ashamed"
                        ],
                        "ans": 3,
                        "rat": "考砸之后又气又\"羞愧\"。"
                    },
                    {
                        "opts": [
                            "cake",
                            "advice",
                            "paper",
                            "news"
                        ],
                        "ans": 1,
                        "rat": "爸爸没收手机，而是给了一条\"建议\"。"
                    },
                    {
                        "opts": [
                            "teacher",
                            "boredom",
                            "time",
                            "game"
                        ],
                        "ans": 1,
                        "rat": "别跟手机斗，要跟\"无聊\"斗——给大脑更好的事做。"
                    },
                    {
                        "opts": [
                            "fill",
                            "take",
                            "change",
                            "find"
                        ],
                        "ans": 0,
                        "rat": "fill its place：用曾热爱的事\"填补\"手机的位置。"
                    },
                    {
                        "opts": [
                            "staring",
                            "jumping",
                            "shouting",
                            "climbing"
                        ],
                        "ans": 0,
                        "rat": "甚至只是\"望\"向窗外发呆。"
                    },
                    {
                        "opts": [
                            "torture",
                            "fun",
                            "luck",
                            "peace"
                        ],
                        "ans": 0,
                        "rat": "第一周手总伸向不存在的手机——纯粹的\"煎熬\"。"
                    },
                    {
                        "opts": [
                            "light",
                            "noise",
                            "itch",
                            "fear"
                        ],
                        "ans": 2,
                        "rat": "那种\"手痒\"的冲动慢慢消退。"
                    },
                    {
                        "opts": [
                            "shorter",
                            "lighter",
                            "deeper",
                            "louder"
                        ],
                        "ans": 2,
                        "rat": "睡眠变\"深\"，听课更清楚。"
                    },
                    {
                        "opts": [
                            "control",
                            "loss",
                            "humour",
                            "speed"
                        ],
                        "ans": 0,
                        "rat": "更深的奖励是\"掌控感\"：我决定我的夜晚。"
                    },
                    {
                        "opts": [
                            "enemy",
                            "prize",
                            "secret",
                            "tool"
                        ],
                        "ans": 3,
                        "rat": "手机仍是很棒的\"工具\"。"
                    },
                    {
                        "opts": [
                            "music",
                            "game",
                            "trick",
                            "lead"
                        ],
                        "ans": 3,
                        "rat": "play the lead 唱主角：它不再主宰我的生活。"
                    },
                    {
                        "opts": [
                            "good",
                            "strange",
                            "bad",
                            "clever"
                        ],
                        "ans": 2,
                        "rat": "谚语收尾：科技是好仆人、\"坏\"主人。"
                    }
                ]
            },
            "B2-4": {
                "title": "The Bowl That Told a Story",
                "text": "Our history teacher once gave us an unusual {1}: spend one afternoon in the city museum, choose one object, and find out its story. I dragged my feet — museums, I believed, were just rooms full of old, {2} things.\n\nWandering among bronze swords and silk paintings, I stopped, quite by {3}, in front of a small blue-and-white porcelain bowl. It was not even {4}; a long crack ran down its side, repaired with lines of gold. Why would anyone fix a broken bowl with something so {5}?\n\nThe answer changed my afternoon. A museum guide explained that the golden repair reflected an old {6}: instead of hiding damage, craftsmen honoured it. \"The crack is part of the bowl's {7},\" she said. \"It survived a fire that destroyed the whole workshop. The gold says: I am not ruined; I have {8}.\"\n\nI stood there for a long time. I thought of my own \"cracks\" — the exam I failed, the friendship I once {9}. I had always tried to hide them, treating them as pure {10}.\n\nOn my way out, I bought a postcard of the bowl and wrote on the back: \"Broken, {11} beautiful.\" My report won the highest mark in class, but that hardly {12}. What I truly carried home was a new way of {13} at things: history is not about dusty objects; it is about the human {14} inside them. And scars, whether on porcelain or on people, can be worn with {15}.",
                "qs": [
                    {
                        "opts": [
                            "gift",
                            "warning",
                            "excuse",
                            "assignment"
                        ],
                        "ans": 3,
                        "rat": "老师布置的特别\"作业\"：去博物馆找一件文物的故事。"
                    },
                    {
                        "opts": [
                            "golden",
                            "living",
                            "priceless",
                            "lifeless"
                        ],
                        "ans": 3,
                        "rat": "我原以为博物馆只是一屋子陈旧\"没有生气\"的东西。"
                    },
                    {
                        "opts": [
                            "design",
                            "mistake",
                            "accident",
                            "request"
                        ],
                        "ans": 2,
                        "rat": "quite by accident 纯属偶然地停在瓷碗前。"
                    },
                    {
                        "opts": [
                            "old",
                            "whole",
                            "blue",
                            "small"
                        ],
                        "ans": 1,
                        "rat": "下文\"一道长裂缝\"：它甚至不\"完整\"。"
                    },
                    {
                        "opts": [
                            "precious",
                            "cheap",
                            "soft",
                            "common"
                        ],
                        "ans": 0,
                        "rat": "用如此\"贵重\"的金子修一只破碗，制造悬念。"
                    },
                    {
                        "opts": [
                            "belief",
                            "law",
                            "joke",
                            "habit"
                        ],
                        "ans": 0,
                        "rat": "金缮背后是一种古老的\"理念\"：尊重伤痕而非掩饰。"
                    },
                    {
                        "opts": [
                            "history",
                            "price",
                            "shape",
                            "weight"
                        ],
                        "ans": 0,
                        "rat": "裂缝是这只碗\"历史\"的一部分——它经历过大火。"
                    },
                    {
                        "opts": [
                            "finished",
                            "survived",
                            "escaped",
                            "changed"
                        ],
                        "ans": 1,
                        "rat": "金子在说：我没有被毁，我\"幸存\"了下来。"
                    },
                    {
                        "opts": [
                            "won",
                            "made",
                            "valued",
                            "lost"
                        ],
                        "ans": 3,
                        "rat": "联想到自己的裂缝：考砸的试、\"失去\"的友谊。"
                    },
                    {
                        "opts": [
                            "luck",
                            "art",
                            "fun",
                            "shame"
                        ],
                        "ans": 3,
                        "rat": "过去总把伤疤藏起来，当作纯粹的\"耻辱\"。"
                    },
                    {
                        "opts": [
                            "yet",
                            "so",
                            "once",
                            "never"
                        ],
                        "ans": 0,
                        "rat": "Broken, yet beautiful：破碎\"却\"美丽。"
                    },
                    {
                        "opts": [
                            "helped",
                            "mattered",
                            "counted",
                            "worked"
                        ],
                        "ans": 1,
                        "rat": "得了最高分但那不\"重要\"（hardly mattered）。"
                    },
                    {
                        "opts": [
                            "laughing",
                            "pointing",
                            "arriving",
                            "looking"
                        ],
                        "ans": 3,
                        "rat": "a new way of looking at things 看待事物的新方式。"
                    },
                    {
                        "opts": [
                            "stories",
                            "bodies",
                            "prices",
                            "names"
                        ],
                        "ans": 0,
                        "rat": "历史是文物里的人类\"故事\"。"
                    },
                    {
                        "opts": [
                            "pain",
                            "pride",
                            "gold",
                            "care"
                        ],
                        "ans": 1,
                        "rat": "伤痕可以带着\"骄傲\"示人，点题金缮精神。"
                    }
                ]
            },
            "B2-5": {
                "title": "The Empty Seat in the Band",
                "text": "Our school band had practised for months for the city youth concert. As the lead violinist, Lin Xiao was the {1} of our performance — until she broke her arm two weeks before the big day.\n\nThe news left the whole band in {2}. Nobody said it aloud, but we all thought the same thing: without her, we should probably {3}. Then Mr Chen, our conductor, tapped his stand. \"The concert will go on,\" he said. \"Music is not about one player. It is about what we build {4}.\"\n\nWe rearranged every piece. The flutes took over the main {5}; the drums softened to support them. I moved from the second row to the first, my hands {6} at the thought of it. Lin Xiao, arm in plaster, came to every practice and coached us with her {7} — \"lighter here\", \"slower there\" — like a general who could no longer hold a sword but still knew the whole {8}.\n\nOn the night of the concert, the hall was {9}. Before we began, Mr Chen turned to the audience: \"Tonight's first chair belongs to a player who cannot play. This performance is {10} to her.\" A single spotlight fell on the empty seat, where her violin lay {11}.\n\nWe played as one breath, one heartbeat. When the last note faded, the audience rose to their {12}. Lin Xiao was crying and laughing at the same time. That night we didn't win the first prize; we won something {13} — the knowledge that a team is strongest not when everyone {14}, but when everyone gives what they can, even from an {15} seat.",
                "qs": [
                    {
                        "opts": [
                            "problem",
                            "prize",
                            "heart",
                            "guest"
                        ],
                        "ans": 2,
                        "rat": "首席小提琴是整场演出的\"核心\"。"
                    },
                    {
                        "opts": [
                            "laughter",
                            "action",
                            "silence",
                            "order"
                        ],
                        "ans": 2,
                        "rat": "噩耗让全队陷入\"沉默\"。"
                    },
                    {
                        "opts": [
                            "win",
                            "quit",
                            "start",
                            "sing"
                        ],
                        "ans": 1,
                        "rat": "没人说出口的共同念头：也许该\"退出\"。"
                    },
                    {
                        "opts": [
                            "alone",
                            "together",
                            "quickly",
                            "first"
                        ],
                        "ans": 1,
                        "rat": "音乐不是一个人的事，而是大家\"一起\"构建的。"
                    },
                    {
                        "opts": [
                            "seat",
                            "cost",
                            "melody",
                            "rule"
                        ],
                        "ans": 2,
                        "rat": "长笛接过主\"旋律\"，鼓声放轻来衬托。"
                    },
                    {
                        "opts": [
                            "clapping",
                            "waving",
                            "resting",
                            "trembling"
                        ],
                        "ans": 3,
                        "rat": "想到要坐第一排，双手\"发抖\"。"
                    },
                    {
                        "opts": [
                            "voice",
                            "arm",
                            "violin",
                            "smile"
                        ],
                        "ans": 0,
                        "rat": "手臂打了石膏，只能用\"声音\"指导大家。"
                    },
                    {
                        "opts": [
                            "hall",
                            "battle",
                            "song",
                            "team"
                        ],
                        "ans": 1,
                        "rat": "比喻：握不了剑却仍通晓整场\"战役\"的将军。"
                    },
                    {
                        "opts": [
                            "empty",
                            "dark",
                            "cold",
                            "full"
                        ],
                        "ans": 3,
                        "rat": "音乐会当晚座无虚席（full）。"
                    },
                    {
                        "opts": [
                            "compared",
                            "sold",
                            "dedicated",
                            "moved"
                        ],
                        "ans": 2,
                        "rat": "be dedicated to her：这场演出\"献给\"她。"
                    },
                    {
                        "opts": [
                            "broken",
                            "hidden",
                            "silent",
                            "shining"
                        ],
                        "ans": 2,
                        "rat": "聚光灯下空椅上小提琴\"静静\"躺着，画面感。"
                    },
                    {
                        "opts": [
                            "knees",
                            "seats",
                            "feet",
                            "hands"
                        ],
                        "ans": 2,
                        "rat": "rise to their feet 起立致敬。"
                    },
                    {
                        "opts": [
                            "smaller",
                            "greater",
                            "cheaper",
                            "newer"
                        ],
                        "ans": 1,
                        "rat": "没拿一等奖，却赢得\"更大\"的东西。"
                    },
                    {
                        "opts": [
                            "agrees",
                            "pays",
                            "shines",
                            "rests"
                        ],
                        "ans": 2,
                        "rat": "团队最强不在人人\"闪耀\"时。"
                    },
                    {
                        "opts": [
                            "expensive",
                            "open",
                            "extra",
                            "empty"
                        ],
                        "ans": 3,
                        "rat": "哪怕坐在\"空\"椅上也能贡献力量，呼应标题。"
                    }
                ]
            },
            "B3-1": {
                "title": "Two Bowls of Dumplings",
                "text": "For years, Spring Festival meant one thing to me: red envelopes. This year, however, Grandma decided I was old enough to {1} the family tradition — making dumplings from midnight flour.\n\n\"Why can't we just {2} some?\" I complained, eyeing the frozen bags in the fridge. Grandma didn't argue. She simply placed a lump of dough in my {3} and said, \"First, feel it.\"\n\nMy first dumplings were a {4}: some too fat, some leaking, one shaped strangely like a shoe. Grandma laughed until tears came, then showed me again, her fingers folding the thin skin with surprising {5}. \"Your great-grandmother taught me this fold,\" she said. \"Every pinch is a year of our {6}.\"\n\nAs the water boiled, she told stories I had never {7}: how the family once shared a single bowl of dumplings during hard times, how each generation added its own {8} to the recipe. The kitchen was warm with steam and {9}.\n\nAt midnight, we ate. Honestly, my ugly dumplings tasted {10} the same as hers. But Grandma picked out the shoe-shaped one, ate it slowly, and announced it was the most {11} dumpling of her life. Everyone laughed; my eyes suddenly felt {12}.\n\nI used to think festivals were about what we {13}. Now I understand they are about what we pass on. Next year, I will stand at that table again — not because I have to, but because some tables, some folds, and some stories are worth {14}. That is what makes a festival more than a {15} on the calendar.",
                "qs": [
                    {
                        "opts": [
                            "break",
                            "join",
                            "watch",
                            "skip"
                        ],
                        "ans": 1,
                        "rat": "奶奶认为我到了\"加入\"家族传统的年纪。"
                    },
                    {
                        "opts": [
                            "buy",
                            "cook",
                            "make",
                            "order"
                        ],
                        "ans": 0,
                        "rat": "看着冰箱里的速冻饺子抱怨：为什么不直接\"买\"。"
                    },
                    {
                        "opts": [
                            "bowl",
                            "pocket",
                            "plate",
                            "hands"
                        ],
                        "ans": 3,
                        "rat": "把面团放进我\"手\"里：First, feel it。"
                    },
                    {
                        "opts": [
                            "success",
                            "surprise",
                            "disaster",
                            "secret"
                        ],
                        "ans": 2,
                        "rat": "有的太胖有的漏馅还有鞋形的——一场\"灾难\"。"
                    },
                    {
                        "opts": [
                            "pain",
                            "noise",
                            "effort",
                            "speed"
                        ],
                        "ans": 3,
                        "rat": "手指翻飞，快得惊人（surprising speed）。"
                    },
                    {
                        "opts": [
                            "story",
                            "money",
                            "work",
                            "food"
                        ],
                        "ans": 0,
                        "rat": "每个褶都是家族\"故事\"的一年，呼应下文讲故事。"
                    },
                    {
                        "opts": [
                            "told",
                            "written",
                            "heard",
                            "believed"
                        ],
                        "ans": 2,
                        "rat": "她讲起我从未\"听过\"的往事。"
                    },
                    {
                        "opts": [
                            "salt",
                            "touch",
                            "time",
                            "price"
                        ],
                        "ans": 1,
                        "rat": "每代人都给配方加了自己的\"一笔\"（own touch）。"
                    },
                    {
                        "opts": [
                            "laughter",
                            "smoke",
                            "tears",
                            "silence"
                        ],
                        "ans": 0,
                        "rat": "厨房里蒸汽与\"笑声\"交织，温馨氛围。"
                    },
                    {
                        "opts": [
                            "hardly",
                            "never",
                            "twice",
                            "almost"
                        ],
                        "ans": 3,
                        "rat": "实话实说：丑饺子味道\"几乎\"一样。"
                    },
                    {
                        "opts": [
                            "expensive",
                            "delicious",
                            "famous",
                            "beautiful"
                        ],
                        "ans": 1,
                        "rat": "奶奶宣布鞋形饺子是她此生最\"好吃\"的。"
                    },
                    {
                        "opts": [
                            "hot",
                            "dry",
                            "sharp",
                            "bright"
                        ],
                        "ans": 0,
                        "rat": "眼眶突然发\"热\"，感动的含蓄表达。"
                    },
                    {
                        "opts": [
                            "give",
                            "receive",
                            "eat",
                            "wear"
                        ],
                        "ans": 1,
                        "rat": "曾以为节日是关于\"收到\"什么（红包），与 pass on 对比。"
                    },
                    {
                        "opts": [
                            "keeping",
                            "forgetting",
                            "selling",
                            "changing"
                        ],
                        "ans": 0,
                        "rat": "有些餐桌、褶子和故事值得\"守住\"。"
                    },
                    {
                        "opts": [
                            "gift",
                            "party",
                            "game",
                            "date"
                        ],
                        "ans": 3,
                        "rat": "节日不只是日历上的一个\"日期\"，点题。"
                    }
                ]
            },
            "B3-2": {
                "title": "The Repair Grandpa",
                "text": "Every Saturday morning, a white-haired man sets up a small table at the gate of our community, with a sign reading \"Free Repairs\". We call him Repair Grandpa. Broken fans, dead toys, silent radios — under his screwdriver, almost everything comes back to {1}.\n\nFor my school's social practice report, I decided to {2} him. \"Why free?\" was my first question. He laughed. \"I'm a {3} engineer. My pension is enough. But skills, like machines, get rusty when {4}.\"\n\nAs we talked, an old lady brought a walking stick with a loose handle. He fixed it in three minutes, then quietly added a rubber pad to the bottom — \"so it won't {5} on wet floors,\" he explained. That detail, done without being asked, {6} me deeply.\n\nNot everyone understood him. Some said he was {7} shop owners' business; others whispered that he must want something in {8}. Repair Grandpa never argued. \"Let the work {9},\" he told me. Slowly, the community changed: a young electrician began joining him each month, and middle-school students formed a volunteer group under his {10}.\n\n\"One candle {11} nothing by lighting another,\" he said when I finished my interview. On my way home, I found myself walking more {12} — the world had not changed, but I had seen how much {13} a single, steady kindness could hold.\n\nMy report earned an A. Yet the real lesson was never on {14}: making a difference doesn't require a big stage; it starts at a small table, with a sign, every {15} morning.",
                "qs": [
                    {
                        "opts": [
                            "home",
                            "life",
                            "earth",
                            "market"
                        ],
                        "ans": 1,
                        "rat": "come back to life 起死回生：坏电器全被修活。"
                    },
                    {
                        "opts": [
                            "interview",
                            "follow",
                            "thank",
                            "help"
                        ],
                        "ans": 0,
                        "rat": "为社会实践报告去\"采访\"他，下文全是问答。"
                    },
                    {
                        "opts": [
                            "young",
                            "retired",
                            "poor",
                            "strict"
                        ],
                        "ans": 1,
                        "rat": "有退休金——\"退休\"工程师。"
                    },
                    {
                        "opts": [
                            "cheap",
                            "unused",
                            "old",
                            "broken"
                        ],
                        "ans": 1,
                        "rat": "技能如机器，\"不用\"就生锈。"
                    },
                    {
                        "opts": [
                            "stand",
                            "bend",
                            "stay",
                            "slip"
                        ],
                        "ans": 3,
                        "rat": "加橡胶垫防止在湿地上\"打滑\"。"
                    },
                    {
                        "opts": [
                            "touched",
                            "confused",
                            "worried",
                            "amused"
                        ],
                        "ans": 0,
                        "rat": "不被要求而做的细节深深\"打动\"了我。"
                    },
                    {
                        "opts": [
                            "helping",
                            "saving",
                            "copying",
                            "stealing"
                        ],
                        "ans": 3,
                        "rat": "有人说他在\"抢\"店主的生意。"
                    },
                    {
                        "opts": [
                            "return",
                            "cash",
                            "secret",
                            "trouble"
                        ],
                        "ans": 0,
                        "rat": "want something in return 图回报。"
                    },
                    {
                        "opts": [
                            "stop",
                            "wait",
                            "change",
                            "speak"
                        ],
                        "ans": 3,
                        "rat": "Let the work speak：让行动自己\"说话\"。"
                    },
                    {
                        "opts": [
                            "pressure",
                            "guidance",
                            "control",
                            "name"
                        ],
                        "ans": 1,
                        "rat": "学生志愿队在他的\"指导\"下成立。"
                    },
                    {
                        "opts": [
                            "gains",
                            "loses",
                            "means",
                            "lights"
                        ],
                        "ans": 1,
                        "rat": "蜡烛点亮别人自己毫无\"损失\"。"
                    },
                    {
                        "opts": [
                            "slowly",
                            "lightly",
                            "nervously",
                            "quietly"
                        ],
                        "ans": 1,
                        "rat": "心被点亮，脚步都变\"轻快\"。"
                    },
                    {
                        "opts": [
                            "money",
                            "time",
                            "warmth",
                            "space"
                        ],
                        "ans": 2,
                        "rat": "一份持续的善意能容纳多少\"温暖\"。"
                    },
                    {
                        "opts": [
                            "time",
                            "purpose",
                            "display",
                            "paper"
                        ],
                        "ans": 3,
                        "rat": "真正的收获从不在\"纸\"上（报告只是A）。"
                    },
                    {
                        "opts": [
                            "Sunday",
                            "summer",
                            "school",
                            "Saturday"
                        ],
                        "ans": 3,
                        "rat": "首尾呼应：每个\"周六\"早晨的小桌子。"
                    }
                ]
            },
            "B3-3": {
                "title": "The New Girl From the Mountains",
                "text": "When Ayi first walked into our classroom, whispers followed her. She came from a small mountain village, wore clothes that were clean but {1}, and spoke Mandarin with a heavy accent. At lunch, she always sat {2}.\n\nOur teacher paired her with me for the geography project, and I secretly {3}. But my attitude began to change the day we studied maps of mountain areas. Ayi's finger flew across the page: \"This line means a cliff. My father and I {4} one like this every autumn to collect herbs.\" She spoke of mountains the way I spoke of subway {5} — as everyday life.\n\nOur project was about mountain rescue routes. While I searched online, Ayi drew from {6}: which slopes held loose rocks, why streams matter more than paths, how to read weather from clouds. Our teacher's eyes {7} as she presented. We got the highest grade, and classmates began asking her {8} at lunch.\n\nAyi changed too. She joined the recital contest, standing straight despite her {9}. \"Laugh if you want,\" she said calmly beforehand, \"my accent carries my hometown, and I'm not {10} of it.\" Nobody laughed. When she finished, the applause lasted longer than for {11} else.\n\nLooking back, I feel {12} of those first whispers. We had treated \"different\" as \"less\", when actually different simply means carrying a {13} we haven't read. Now Ayi teaches us mountain songs on the bus to school, and our class map on the wall has a new red dot — her {14}, which we all hope to {15} together next summer.",
                "qs": [
                    {
                        "opts": [
                            "modern",
                            "bright",
                            "expensive",
                            "faded"
                        ],
                        "ans": 3,
                        "rat": "干净但\"洗得发白\"，山村孩子的形象。"
                    },
                    {
                        "opts": [
                            "alone",
                            "first",
                            "nearby",
                            "upright"
                        ],
                        "ans": 0,
                        "rat": "午餐总是\"独自\"坐，融入前的孤立。"
                    },
                    {
                        "opts": [
                            "agreed",
                            "cheered",
                            "promised",
                            "complained"
                        ],
                        "ans": 3,
                        "rat": "被分到一组，我私下\"抱怨\"，为后文态度转变作铺垫。"
                    },
                    {
                        "opts": [
                            "avoid",
                            "draw",
                            "watch",
                            "climb"
                        ],
                        "ans": 3,
                        "rat": "每年秋天和父亲\"爬\"这样的悬崖采药。"
                    },
                    {
                        "opts": [
                            "maps",
                            "tickets",
                            "lines",
                            "doors"
                        ],
                        "ans": 2,
                        "rat": "她说山如我说地铁\"线路\"——都是日常。"
                    },
                    {
                        "opts": [
                            "books",
                            "internet",
                            "class",
                            "memory"
                        ],
                        "ans": 3,
                        "rat": "我查网络，她凭\"记忆\"画图，对比结构。"
                    },
                    {
                        "opts": [
                            "closed",
                            "watered",
                            "widened",
                            "rolled"
                        ],
                        "ans": 2,
                        "rat": "老师听她展示时眼睛\"睁大\"，惊叹。"
                    },
                    {
                        "opts": [
                            "questions",
                            "favours",
                            "money",
                            "notes"
                        ],
                        "ans": 0,
                        "rat": "同学们午餐时开始\"提问\"围着她，孤立结束。"
                    },
                    {
                        "opts": [
                            "height",
                            "accent",
                            "clothes",
                            "fear"
                        ],
                        "ans": 1,
                        "rat": "尽管有\"口音\"仍挺直站上朗诵台，呼应开头。"
                    },
                    {
                        "opts": [
                            "proud",
                            "ashamed",
                            "aware",
                            "tired"
                        ],
                        "ans": 1,
                        "rat": "口音承载家乡，我不\"羞愧\"。"
                    },
                    {
                        "opts": [
                            "anyone",
                            "nobody",
                            "someone",
                            "everyone"
                        ],
                        "ans": 0,
                        "rat": "掌声比给\"任何\"人的都长：longer than for anyone else。"
                    },
                    {
                        "opts": [
                            "proud",
                            "afraid",
                            "ashamed",
                            "sure"
                        ],
                        "ans": 2,
                        "rat": "回望最初的窃窃私语，我感到\"羞愧\"。"
                    },
                    {
                        "opts": [
                            "bag",
                            "story",
                            "map",
                            "song"
                        ],
                        "ans": 1,
                        "rat": "\"不同\"只是带着一个我们没读过的\"故事\"。"
                    },
                    {
                        "opts": [
                            "school",
                            "name",
                            "village",
                            "mountain"
                        ],
                        "ans": 2,
                        "rat": "墙上地图新增红点——她的\"村庄\"。"
                    },
                    {
                        "opts": [
                            "leave",
                            "mark",
                            "visit",
                            "remember"
                        ],
                        "ans": 2,
                        "rat": "相约明年夏天一起去\"探访\"，温暖收尾。"
                    }
                ]
            },
            "B3-4": {
                "title": "A Telescope and a Promise",
                "text": "For my fourteenth birthday, Uncle Ming gave me a second-hand telescope. \"The universe is the cheapest {1} in the world,\" he said. \"Admission: one clear night.\"\n\nThat evening we drove out of the city, away from its {2}. When Uncle Ming finally adjusted the lens and stepped aside, I looked in — and forgot to {3}. Saturn hung there, tiny but complete, wearing its rings like a gentleman's {4}.\n\n\"Light from some stars,\" Uncle Ming said quietly, \"travels for thousands of years to reach your eye. When you look up, you are actually looking {5}.\" The thought made my homework troubles feel suddenly {6}.\n\nFrom then on, stargazing became our monthly {7}. I learned to find planets, to tell satellites from {8} stars, and to check weather forecasts like a farmer. Mum joked that I finally had a reason to {9} early.\n\nLast month, Uncle Ming was sent abroad to work for two years. At the airport, he handed me a small box: his star maps, with notes in the margins. \"Keep the {10} running,\" he said. \"When we both look at the Moon, we are not really {11}.\"\n\nNow, every full moon, I set up the telescope on the balcony and send him one {12}: tonight's sky. He replies from the other side of the world with his own. The distance between us is eight thousand kilometres, but through two lenses and one sky, it {13} to nothing.\n\nSome gifts wear out. Others, like a telescope and a {14}, only grow more precious — because what Uncle Ming really gave me was not a tool, but a lifelong habit of looking {15}.",
                "qs": [
                    {
                        "opts": [
                            "school",
                            "game",
                            "trip",
                            "theatre"
                        ],
                        "ans": 3,
                        "rat": "宇宙是最便宜的\"剧场\"：门票只需一个晴夜。"
                    },
                    {
                        "opts": [
                            "crowds",
                            "lights",
                            "prices",
                            "walls"
                        ],
                        "ans": 1,
                        "rat": "观星要驶离城市的\"灯光\"。"
                    },
                    {
                        "opts": [
                            "breathe",
                            "smile",
                            "stand",
                            "ask"
                        ],
                        "ans": 0,
                        "rat": "看见土星美到\"忘了呼吸\"。"
                    },
                    {
                        "opts": [
                            "watch",
                            "coat",
                            "ring",
                            "hat"
                        ],
                        "ans": 3,
                        "rat": "土星戴着环，像绅士的\"帽子\"，比喻。"
                    },
                    {
                        "opts": [
                            "around",
                            "ahead",
                            "back in time",
                            "for answers"
                        ],
                        "ans": 2,
                        "rat": "星光走了几千年：抬头即是\"回望过去\"。"
                    },
                    {
                        "opts": [
                            "small",
                            "heavy",
                            "real",
                            "close"
                        ],
                        "ans": 0,
                        "rat": "宇宙尺度下，作业烦恼显得\"渺小\"。"
                    },
                    {
                        "opts": [
                            "test",
                            "date",
                            "fight",
                            "job"
                        ],
                        "ans": 1,
                        "rat": "观星成了每月的\"约定\"（monthly date）。"
                    },
                    {
                        "opts": [
                            "falling",
                            "bright",
                            "far",
                            "fixed"
                        ],
                        "ans": 0,
                        "rat": "分辨卫星与\"流\"星（falling stars）。"
                    },
                    {
                        "opts": [
                            "sleep",
                            "eat",
                            "rise",
                            "study"
                        ],
                        "ans": 2,
                        "rat": "妈妈打趣：终于有理由\"早起\"（看凌晨的行星）。"
                    },
                    {
                        "opts": [
                            "sky-watch",
                            "engine",
                            "water",
                            "clock"
                        ],
                        "ans": 0,
                        "rat": "把\"观星\"这件事继续下去：keep the sky-watch running。"
                    },
                    {
                        "opts": [
                            "together",
                            "family",
                            "friends",
                            "apart"
                        ],
                        "ans": 3,
                        "rat": "同望一轮月，我们就不算真正\"分离\"。"
                    },
                    {
                        "opts": [
                            "letter",
                            "photo",
                            "gift",
                            "wish"
                        ],
                        "ans": 1,
                        "rat": "每逢满月给他发一张\"照片\"：今晚的天空。"
                    },
                    {
                        "opts": [
                            "grows",
                            "shrinks",
                            "returns",
                            "adds"
                        ],
                        "ans": 1,
                        "rat": "八千公里经由两片镜片\"缩\"为零。"
                    },
                    {
                        "opts": [
                            "promise",
                            "map",
                            "box",
                            "plane"
                        ],
                        "ans": 0,
                        "rat": "望远镜和一个\"约定\"，呼应标题。"
                    },
                    {
                        "opts": [
                            "up",
                            "down",
                            "away",
                            "back"
                        ],
                        "ans": 0,
                        "rat": "舅舅给我的是一生\"仰望\"的习惯，点题。"
                    }
                ]
            },
            "B3-5": {
                "title": "The Price of a Shortcut",
                "text": "The maths competition was one week away, and I was {1}. Everyone said I would win; my desk was buried under practice papers. Then, in the school library, I found a folder someone had left in the printer — next week's mock paper, with {2}.\n\nMy heart raced. Nobody had seen me. I could simply {3} it, study the questions, and walk into the exam like a king. I slipped the folder into my bag, telling myself I was just \"{4}\".\n\nThat night, the folder lay on my desk like a small {5}. I opened it, closed it, opened it again. If I used it, my prize would be a {6}; if I returned it, someone else with the same luck might not. \"Everyone would do the same,\" I whispered. But another voice asked: \"Then why are you {7} it from your parents?\"\n\nAt breakfast, Dad noticed my dark eye circles and asked what was {8}. I told him everything. He didn't scold me. He only said, \"Win or lose, the exam ends in two hours. The person you decide to be lasts {9}.\"\n\nI handed the folder to my teacher before class, my face {10} with embarrassment. She looked at me for a long moment, then smiled: \"Thank you. We'll change the paper. And — I'm glad it was you who found it.\"\n\nI came second in the competition. Standing on the stage, I felt no {11}; the medal was one hundred percent {12}. Years from now I may forget the questions, the score, even the prize, but I will remember that night when honesty won its quiet {13}. A shortcut, I learned, often charges the highest {14}: it costs you the right to fully {15} your own success.",
                "qs": [
                    {
                        "opts": [
                            "lazy",
                            "sick",
                            "nervous",
                            "bored"
                        ],
                        "ans": 2,
                        "rat": "大赛在即、众望所归——压力山大很\"紧张\"。"
                    },
                    {
                        "opts": [
                            "questions",
                            "names",
                            "answers",
                            "scores"
                        ],
                        "ans": 2,
                        "rat": "模拟卷还带着\"答案\"，诱惑加倍。"
                    },
                    {
                        "opts": [
                            "return",
                            "burn",
                            "copy",
                            "keep"
                        ],
                        "ans": 3,
                        "rat": "没人看见，我大可\"留下\"它。"
                    },
                    {
                        "opts": [
                            "stealing",
                            "checking",
                            "winning",
                            "borrowing"
                        ],
                        "ans": 3,
                        "rat": "自我安慰式措辞：只是\"借用\"，引号点出自欺。"
                    },
                    {
                        "opts": [
                            "gift",
                            "bomb",
                            "lamp",
                            "prize"
                        ],
                        "ans": 1,
                        "rat": "文件夹像一颗小\"炸弹\"躺在桌上，煎熬具象化。"
                    },
                    {
                        "opts": [
                            "dream",
                            "lie",
                            "secret",
                            "joke"
                        ],
                        "ans": 1,
                        "rat": "用了它，奖杯就是一个\"谎言\"。"
                    },
                    {
                        "opts": [
                            "taking",
                            "showing",
                            "hiding",
                            "protecting"
                        ],
                        "ans": 2,
                        "rat": "内心反问：为何要\"瞒着\"父母？"
                    },
                    {
                        "opts": [
                            "funny",
                            "new",
                            "next",
                            "wrong"
                        ],
                        "ans": 3,
                        "rat": "爸爸注意到黑眼圈，问\"怎么了\"。"
                    },
                    {
                        "opts": [
                            "shorter",
                            "twice",
                            "today",
                            "longer"
                        ],
                        "ans": 3,
                        "rat": "考试两小时就结束，你决定成为的人伴随\"更久\"。"
                    },
                    {
                        "opts": [
                            "burning",
                            "pale",
                            "wet",
                            "calm"
                        ],
                        "ans": 0,
                        "rat": "交出卷子时脸\"发烫\"，羞愧的生理描写。"
                    },
                    {
                        "opts": [
                            "pride",
                            "joy",
                            "regret",
                            "hope"
                        ],
                        "ans": 2,
                        "rat": "只得第二却毫无\"遗憾\"。"
                    },
                    {
                        "opts": [
                            "gold",
                            "lucky",
                            "heavy",
                            "mine"
                        ],
                        "ans": 3,
                        "rat": "奖牌百分之百是\"我自己的\"。"
                    },
                    {
                        "opts": [
                            "prize",
                            "song",
                            "battle",
                            "place"
                        ],
                        "ans": 2,
                        "rat": "诚实赢下了它安静的\"一仗\"。"
                    },
                    {
                        "opts": [
                            "speed",
                            "price",
                            "interest",
                            "score"
                        ],
                        "ans": 1,
                        "rat": "捷径收取最高的\"代价\"，点题。"
                    },
                    {
                        "opts": [
                            "forget",
                            "share",
                            "doubt",
                            "own"
                        ],
                        "ans": 3,
                        "rat": "它让你失去完全\"拥有\"自己成功的权利。"
                    }
                ]
            },
            "S1-1": {
                "title": "One Hundred and Ninety Failures",
                "text": "In our chemistry class hung a poster: \"Experiment No. 191\". For a whole term, nobody knew what it {1}. On the last day before the winter holiday, Ms Zhou finally told us the story behind it.\n\n\"In the 1960s,\" she began, \"malaria was killing thousands, and a team of Chinese scientists was asked to find a {2}. Their leader was a quiet woman named Tu Youyou.\" The team tested herb after herb, method after method. One hundred and ninety experiments {3}, one after another.\n\n\"Imagine failing every day for years,\" Ms Zhou said. \"What would keep you {4}?\" The classroom was silent. She continued: Tu turned to ancient medical books, and in a text written 1,600 years ago, a single {5} caught her eye — the herb should be soaked cold, not boiled. Heat, she realized, might be {6} the active substance all along.\n\nExperiment No. 191 {7}. The extract killed the malaria parasite completely. To make sure the medicine was {8} for patients, Tu and her colleagues tested it on themselves first. Years later, this discovery would save millions of lives and win China its first Nobel Prize in {9}.\n\n\"Now you know why the poster says 191, not 190,\" Ms Zhou smiled. \"Because the difference between a failure and a discovery is often just {10} more try.\"\n\nI copied the number into my notebook. Whenever a maths problem {11} me now, I look at it. Failure, I have come to understand, is not the {12} of success; it is the raw material success is {13} from. The scientists we admire were not people who never {14}; they were people who organized their failures, learned from each one, and kept walking until the wall became a {15}.",
                "qs": [
                    {
                        "opts": [
                            "cost",
                            "showed",
                            "hid",
                            "meant"
                        ],
                        "ans": 3,
                        "rat": "整整一学期没人知道 191 \"意味着\"什么，悬念开场。"
                    },
                    {
                        "opts": [
                            "reason",
                            "cure",
                            "plant",
                            "way"
                        ],
                        "ans": 1,
                        "rat": "疟疾夺命，任务是找到\"治疗方法\"。"
                    },
                    {
                        "opts": [
                            "succeeded",
                            "failed",
                            "continued",
                            "improved"
                        ],
                        "ans": 1,
                        "rat": "190 次实验接连\"失败\"，呼应标题。"
                    },
                    {
                        "opts": [
                            "waiting",
                            "thinking",
                            "changing",
                            "going"
                        ],
                        "ans": 3,
                        "rat": "keep you going：什么支撑你\"继续\"。"
                    },
                    {
                        "opts": [
                            "picture",
                            "sentence",
                            "page",
                            "word"
                        ],
                        "ans": 1,
                        "rat": "古籍中一\"句\"话引起注意：冷浸而非煮沸。"
                    },
                    {
                        "opts": [
                            "creating",
                            "destroying",
                            "hiding",
                            "testing"
                        ],
                        "ans": 1,
                        "rat": "高温一直在\"破坏\"有效成分——转机的科学解释。"
                    },
                    {
                        "opts": [
                            "worked",
                            "began",
                            "stopped",
                            "ended"
                        ],
                        "ans": 0,
                        "rat": "第 191 号实验\"成功了\"，一词千钧。"
                    },
                    {
                        "opts": [
                            "cheap",
                            "safe",
                            "ready",
                            "easy"
                        ],
                        "ans": 1,
                        "rat": "为确保对病人\"安全\"，先在自己身上试药。"
                    },
                    {
                        "opts": [
                            "medicine",
                            "peace",
                            "physics",
                            "literature"
                        ],
                        "ans": 0,
                        "rat": "屠呦呦获中国首个诺贝尔\"生理学或医学\"奖。"
                    },
                    {
                        "opts": [
                            "no",
                            "the",
                            "one",
                            "any"
                        ],
                        "ans": 2,
                        "rat": "失败与发现之间常常只差\"一\"次再试。"
                    },
                    {
                        "opts": [
                            "helps",
                            "bores",
                            "beats",
                            "reminds"
                        ],
                        "ans": 2,
                        "rat": "每当数学题\"难住\"我，就看看那个数字。"
                    },
                    {
                        "opts": [
                            "mother",
                            "result",
                            "opposite",
                            "price"
                        ],
                        "ans": 2,
                        "rat": "失败不是成功的\"对立面\"。"
                    },
                    {
                        "opts": [
                            "kept",
                            "far",
                            "free",
                            "built"
                        ],
                        "ans": 3,
                        "rat": "失败是成功得以\"建成\"的原材料。"
                    },
                    {
                        "opts": [
                            "failed",
                            "worked",
                            "slept",
                            "asked"
                        ],
                        "ans": 0,
                        "rat": "伟大科学家不是从不\"失败\"的人。"
                    },
                    {
                        "opts": [
                            "wall",
                            "door",
                            "prize",
                            "road"
                        ],
                        "ans": 1,
                        "rat": "坚持走下去，墙终会变成\"门\"。"
                    }
                ]
            },
            "S1-2": {
                "title": "Teaching Grandma the Future",
                "text": "When Grandma moved in with us, she brought a radio, three photo albums, and a deep {1} of anything with a screen. \"Machines that watch you back,\" she called our phones.\n\nThe problem was, the world had moved {2}. At the hospital, registration was by app; at the market, young sellers looked confused by {3}; even her beloved opera now lived inside a video platform. Twice she walked home in the rain because she couldn't {4} a taxi the new way.\n\nI decided to become her {5}. Our first lesson — making a video call — lasted two hours. Grandma held the phone like a piece of {6} that might explode, and wrote every step in a little notebook: \"Press the green circle. Do not be {7}.\"\n\nProgress was slow, and I often had to fight my {8}. When I sighed at her fifth mistake, she said quietly, \"I taught you to hold chopsticks. You dropped them for a whole {9}.\" I never sighed again — just as she had never given up on {10}.\n\nVictory came on a Tuesday. My phone rang: it was a video call {11} Grandma. Her face filled the screen at a strange angle, mostly ceiling, but her smile was enormous: \"I did it! By {12}!\"\n\nNow she pays, books and video-chats like a pro, and even follows three opera channels. Last week I found a new note in her notebook, and my nose suddenly stung. It read: \"Technology is not for young people. It is for people who are not afraid to be a {13} again.\"\n\nWe worry that the future may leave the old behind. But the future is not a train that {14} for no one; it is a hand that the young can choose to {15} — one green circle at a time.",
                "qs": [
                    {
                        "opts": [
                            "distrust",
                            "love",
                            "knowledge",
                            "memory"
                        ],
                        "ans": 0,
                        "rat": "\"会反过来盯着你的机器\"——对屏幕的深深\"不信任\"。"
                    },
                    {
                        "opts": [
                            "back",
                            "slowly",
                            "on",
                            "nowhere"
                        ],
                        "ans": 2,
                        "rat": "问题在于世界已经\"向前\"走了。"
                    },
                    {
                        "opts": [
                            "cards",
                            "cash",
                            "apps",
                            "coins"
                        ],
                        "ans": 1,
                        "rat": "年轻摊主看到\"现金\"反而困惑，时代反差。"
                    },
                    {
                        "opts": [
                            "drive",
                            "catch",
                            "call",
                            "pay"
                        ],
                        "ans": 2,
                        "rat": "不会用新方式\"叫\"车，冒雨走回家。"
                    },
                    {
                        "opts": [
                            "teacher",
                            "doctor",
                            "driver",
                            "reader"
                        ],
                        "ans": 0,
                        "rat": "我决定当她的\"老师\"，翻转身份。"
                    },
                    {
                        "opts": [
                            "glass",
                            "cake",
                            "gold",
                            "ice"
                        ],
                        "ans": 0,
                        "rat": "像捧着会爆炸的\"玻璃\"，紧张具象化。"
                    },
                    {
                        "opts": [
                            "slow",
                            "afraid",
                            "late",
                            "loud"
                        ],
                        "ans": 1,
                        "rat": "笔记本上写给自己：\"不要\"害怕\"\"。"
                    },
                    {
                        "opts": [
                            "impatience",
                            "hunger",
                            "fear",
                            "laughter"
                        ],
                        "ans": 0,
                        "rat": "进度慢，我常要压住\"不耐烦\"。"
                    },
                    {
                        "opts": [
                            "month",
                            "day",
                            "meal",
                            "year"
                        ],
                        "ans": 0,
                        "rat": "\"你学筷子掉了一整个\"月\"\"——温柔的反将一军。"
                    },
                    {
                        "opts": [
                            "me",
                            "us",
                            "them",
                            "it"
                        ],
                        "ans": 0,
                        "rat": "正如当年她从未放弃\"我\"。"
                    },
                    {
                        "opts": [
                            "for",
                            "with",
                            "about",
                            "from"
                        ],
                        "ans": 3,
                        "rat": "a call from Grandma：来\"自\"奶奶的视频电话。"
                    },
                    {
                        "opts": [
                            "myself",
                            "hand",
                            "heart",
                            "chance"
                        ],
                        "ans": 0,
                        "rat": "\"我自己\"做到的！（By myself）"
                    },
                    {
                        "opts": [
                            "child",
                            "winner",
                            "beginner",
                            "student"
                        ],
                        "ans": 2,
                        "rat": "科技属于不怕重新当\"新手\"的人，点题句。"
                    },
                    {
                        "opts": [
                            "stops",
                            "waits",
                            "runs",
                            "whistles"
                        ],
                        "ans": 1,
                        "rat": "未来不是一列不\"等\"人的火车。"
                    },
                    {
                        "opts": [
                            "wave",
                            "shake",
                            "hold out",
                            "pull back"
                        ],
                        "ans": 2,
                        "rat": "而是年轻人可以选择\"伸出\"的一只手。"
                    }
                ]
            },
            "S1-3": {
                "title": "A Day as a Park Guide",
                "text": "\"Welcome to Wetland Park. Please don't feed the birds!\" I repeated the line to the mirror five times before leaving home. It was my first day as a {1} guide, a role I had won through a school programme.\n\nMy first group was a family with two boys who seemed far more interested in their {2} than in nature. \"Birds are boring,\" the younger one announced. I felt my confidence {3}.\n\nThen I remembered our training: don't lecture — {4}. I knelt down and whispered, \"Want to see a bird that can walk on water?\" Their eyes {5}. I led them along the boardwalk to where jacanas stepped across floating leaves. The boys gasped. For the next hour, they were the ones dragging {6} forward.\n\nTrouble came at noon. A visitor was about to throw bread to the ducks. My heart pounded — correcting an {7} felt scary. But I walked over with a smile: \"Sir, human food actually hurts their stomachs. If you'd like, the centre sells proper feed, and the ducks will love you even {8}.\" To my relief, he laughed and thanked me. My supervisor, watching from a distance, gave me a thumbs-{9}.\n\nBy late afternoon my legs ached and my voice was almost {10}, yet something unexpected had happened: in explaining the wetland a dozen times, I had come to truly {11} it myself — every reed, every ripple.\n\nOn the bus home, the younger boy's words replayed in my mind. At the gate he had tugged my sleeve: \"When I grow up, I want your {12}.\" I used to think protecting nature meant doing something {13}. Now I know it can start with one sentence, said {14}, to one visitor — because no one protects what they do not {15}.",
                "qs": [
                    {
                        "opts": [
                            "tour",
                            "museum",
                            "shopping",
                            "volunteer"
                        ],
                        "ans": 3,
                        "rat": "通过学校项目赢得的\"志愿\"讲解员身份。"
                    },
                    {
                        "opts": [
                            "books",
                            "phones",
                            "shoes",
                            "snacks"
                        ],
                        "ans": 1,
                        "rat": "两个男孩只顾盯着\"手机\"，对自然没兴趣。"
                    },
                    {
                        "opts": [
                            "grow",
                            "sink",
                            "return",
                            "burst"
                        ],
                        "ans": 1,
                        "rat": "被一句\"鸟很无聊\"打击，自信\"下沉\"。"
                    },
                    {
                        "opts": [
                            "shout",
                            "wait",
                            "leave",
                            "show"
                        ],
                        "ans": 3,
                        "rat": "培训要点：别说教，要\"展示\"。"
                    },
                    {
                        "opts": [
                            "closed",
                            "lit up",
                            "rolled",
                            "watered"
                        ],
                        "ans": 1,
                        "rat": "\"想看会水上漂的鸟吗\"——眼睛\"亮了\"。"
                    },
                    {
                        "opts": [
                            "him",
                            "birds",
                            "me",
                            "bags"
                        ],
                        "ans": 2,
                        "rat": "角色反转：这回是孩子拖着\"我\"往前走。"
                    },
                    {
                        "opts": [
                            "animal",
                            "error",
                            "order",
                            "adult"
                        ],
                        "ans": 3,
                        "rat": "纠正一位\"成年人\"让我紧张。"
                    },
                    {
                        "opts": [
                            "more",
                            "less",
                            "once",
                            "so"
                        ],
                        "ans": 0,
                        "rat": "委婉劝阻的话术：鸭子会\"更\"爱你。"
                    },
                    {
                        "opts": [
                            "down",
                            "war",
                            "up",
                            "nail"
                        ],
                        "ans": 2,
                        "rat": "thumbs-up 点赞，主管远远竖起大拇指。"
                    },
                    {
                        "opts": [
                            "loud",
                            "sweet",
                            "gone",
                            "back"
                        ],
                        "ans": 2,
                        "rat": "讲了一天，嗓子几乎\"哑了\"。"
                    },
                    {
                        "opts": [
                            "forget",
                            "love",
                            "own",
                            "see"
                        ],
                        "ans": 1,
                        "rat": "讲解十几遍后，自己真正\"爱上\"了湿地。"
                    },
                    {
                        "opts": [
                            "job",
                            "phone",
                            "badge",
                            "voice"
                        ],
                        "ans": 0,
                        "rat": "男孩拽袖子说：长大想做你的\"工作\"。"
                    },
                    {
                        "opts": [
                            "easy",
                            "new",
                            "big",
                            "green"
                        ],
                        "ans": 2,
                        "rat": "曾以为保护自然必须做\"大\"事。"
                    },
                    {
                        "opts": [
                            "loudly",
                            "kindly",
                            "quickly",
                            "twice"
                        ],
                        "ans": 1,
                        "rat": "呼应劝阻场景：一句\"善意地\"说出的话。"
                    },
                    {
                        "opts": [
                            "fear",
                            "visit",
                            "need",
                            "love"
                        ],
                        "ans": 3,
                        "rat": "名言式收尾：无人会保护自己不\"爱\"的东西。"
                    }
                ]
            },
            "S1-4": {
                "title": "The Thumbs-Up That Went Wrong",
                "text": "Before my exchange term in the Middle East, I thought I was well prepared: I had memorized greetings, downloaded maps, and packed gifts. What I hadn't packed was knowledge of {1}.\n\nThe first week went smoothly until the school football match. When our host team scored, I jumped up and gave the players an enthusiastic thumbs-up — and the cheering around me suddenly {2}. My classmate Karim pulled me down. \"Here that gesture is very {3},\" he whispered. My face burned. I had insulted the whole team with one {4}.\n\nAt dinner, I apologized to everyone through Karim. To my surprise, the boys burst out laughing and the captain patted my shoulder: \"Now you are truly one of us — everyone makes this {5} once!\" The tension melted, but the lesson {6}.\n\nFrom that day, I became a student of the {7} language. I noticed how my host father placed his hand on his heart to show {8} instead of shaking hands with women; how standing too far from someone could seem {9}, while back home standing too close would. Karim taught me that here, showing the bottom of your shoes is rude, so I stopped {10} my legs on the sofa.\n\nSlowly, my body learned to \"speak\" {11}. When I said goodbye at the airport three months later, I placed my hand on my heart, and my host mother's eyes turned {12}.\n\nPeople often say language is the key to another culture. Now I would add: words are only {13} of the conversation. The rest is written in hands, eyes and distance — a silent dialect that no {14} teaches, but every traveller must learn, preferably {15} the first football match.",
                "qs": [
                    {
                        "opts": [
                            "history",
                            "weather",
                            "gestures",
                            "food"
                        ],
                        "ans": 2,
                        "rat": "行李里没装的是关于\"手势\"的知识，点题。"
                    },
                    {
                        "opts": [
                            "died",
                            "grew",
                            "continued",
                            "started"
                        ],
                        "ans": 0,
                        "rat": "欢呼声突然\"消失\"，气氛骤变。"
                    },
                    {
                        "opts": [
                            "common",
                            "funny",
                            "offensive",
                            "friendly"
                        ],
                        "ans": 2,
                        "rat": "在当地这个手势非常\"冒犯\"。"
                    },
                    {
                        "opts": [
                            "word",
                            "look",
                            "gesture",
                            "song"
                        ],
                        "ans": 2,
                        "rat": "一个\"手势\"得罪了全队。"
                    },
                    {
                        "opts": [
                            "friend",
                            "mistake",
                            "wish",
                            "goal"
                        ],
                        "ans": 1,
                        "rat": "队长解围：每个人都会犯一次这个\"错误\"。"
                    },
                    {
                        "opts": [
                            "faded",
                            "changed",
                            "stayed",
                            "failed"
                        ],
                        "ans": 2,
                        "rat": "尴尬化解了，但教训\"留下了\"。"
                    },
                    {
                        "opts": [
                            "written",
                            "foreign",
                            "silent",
                            "ancient"
                        ],
                        "ans": 2,
                        "rat": "从此研究\"无声的\"语言——肢体语言。"
                    },
                    {
                        "opts": [
                            "anger",
                            "respect",
                            "power",
                            "doubt"
                        ],
                        "ans": 1,
                        "rat": "手放胸口以示\"尊重\"。"
                    },
                    {
                        "opts": [
                            "polite",
                            "brave",
                            "normal",
                            "cold"
                        ],
                        "ans": 3,
                        "rat": "站得太远显得\"冷淡\"，与家乡相反，对比文化差异。"
                    },
                    {
                        "opts": [
                            "moving",
                            "stretching",
                            "crossing",
                            "shaking"
                        ],
                        "ans": 2,
                        "rat": "鞋底示人失礼，所以不再\"跷\"二郎腿。"
                    },
                    {
                        "opts": [
                            "loudly",
                            "quickly",
                            "freely",
                            "politely"
                        ],
                        "ans": 3,
                        "rat": "身体学会了\"得体地\"表达。"
                    },
                    {
                        "opts": [
                            "cold",
                            "sharp",
                            "wet",
                            "dark"
                        ],
                        "ans": 2,
                        "rat": "寄宿妈妈眼眶\"湿润\"，无声的感动。"
                    },
                    {
                        "opts": [
                            "all",
                            "half",
                            "none",
                            "most"
                        ],
                        "ans": 1,
                        "rat": "语词只是交流的\"一半\"。"
                    },
                    {
                        "opts": [
                            "school",
                            "book",
                            "parent",
                            "passport"
                        ],
                        "ans": 1,
                        "rat": "这门无声方言没有\"课本\"教。"
                    },
                    {
                        "opts": [
                            "before",
                            "after",
                            "during",
                            "without"
                        ],
                        "ans": 0,
                        "rat": "幽默呼应开头：最好在第一场球赛\"之前\"学会。"
                    }
                ]
            },
            "S1-5": {
                "title": "The Rice in My Bowl",
                "text": "\"Finish your rice — every grain costs a drop of sweat.\" Grandpa's old saying used to go in one ear and out the other, until our class spent a week at a(n) {1} education base last autumn.\n\nDay one destroyed my romantic picture of farm life. We were to plant rice seedlings in a paddy field. The moment my bare feet sank into the cold {2}, I screamed. Two hours later, my back felt {3}, my legs were shaking, and my crooked row of seedlings looked drunk beside the farmer's ruler-straight {4}.\n\nUncle Zhang, our instructor, worked twice as fast while chatting {5}. \"Tired?\" he laughed. \"Machines do much of the work now, but someone still has to know the land. Science feeds the country, and the {6} feeds science.\" I didn't fully understand him — until the visit to the research station.\n\nThere, young agronomists showed us rice bred to survive salty soil and {7} weather. One researcher, hardly ten years older than us, had spent three years crossing thousands of plants to gain a two percent rise in {8}. \"Two percent sounds small,\" she said, \"but multiply it by a billion bowls, and you feed a {9}.\"\n\nOn the last evening, we cooked rice we had harvested ourselves. I have never tasted anything so {10}. Nobody left a single grain; Grandpa's saying suddenly had {11}.\n\nBack home, I noticed changes in myself. I stopped {12} food. I began reading news about seeds and soil. Labour, I had discovered, is not the opposite of {13}; it is where knowledge grows its roots. My hands blistered for only a week, yet they taught my head what no {14} ever could: respect is easiest to learn {15} the mud.",
                "qs": [
                    {
                        "opts": [
                            "physical",
                            "labour",
                            "art",
                            "science"
                        ],
                        "ans": 1,
                        "rat": "去的是\"劳动\"教育基地，全文主线。"
                    },
                    {
                        "opts": [
                            "mud",
                            "water",
                            "grass",
                            "sand"
                        ],
                        "ans": 0,
                        "rat": "赤脚陷进冰凉的\"泥\"里，尖叫。"
                    },
                    {
                        "opts": [
                            "warm",
                            "light",
                            "strong",
                            "broken"
                        ],
                        "ans": 3,
                        "rat": "两小时后腰像\"断了\"，累的夸张表达。"
                    },
                    {
                        "opts": [
                            "lines",
                            "ones",
                            "fields",
                            "hands"
                        ],
                        "ans": 0,
                        "rat": "我的歪歪扭扭对比农民尺子般直的\"行列\"。"
                    },
                    {
                        "opts": [
                            "angrily",
                            "nervously",
                            "secretly",
                            "easily"
                        ],
                        "ans": 3,
                        "rat": "张叔速度快一倍还能\"轻松地\"聊天。"
                    },
                    {
                        "opts": [
                            "land",
                            "machine",
                            "city",
                            "sky"
                        ],
                        "ans": 0,
                        "rat": "科学喂养国家，\"土地\"喂养科学。"
                    },
                    {
                        "opts": [
                            "sunny",
                            "mild",
                            "extreme",
                            "windy"
                        ],
                        "ans": 2,
                        "rat": "耐盐碱、抗\"极端\"天气的水稻。"
                    },
                    {
                        "opts": [
                            "price",
                            "yield",
                            "colour",
                            "taste"
                        ],
                        "ans": 1,
                        "rat": "三年杂交换来百分之二的\"产量\"提升。"
                    },
                    {
                        "opts": [
                            "family",
                            "nation",
                            "village",
                            "child"
                        ],
                        "ans": 1,
                        "rat": "乘以十亿碗，就能喂饱一个\"国家\"。"
                    },
                    {
                        "opts": [
                            "strange",
                            "soft",
                            "sweet",
                            "plain"
                        ],
                        "ans": 2,
                        "rat": "自己种的米饭从未如此\"香甜\"。"
                    },
                    {
                        "opts": [
                            "rhyme",
                            "humour",
                            "doubt",
                            "weight"
                        ],
                        "ans": 3,
                        "rat": "爷爷的老话突然有了\"分量\"。"
                    },
                    {
                        "opts": [
                            "sharing",
                            "cooking",
                            "wasting",
                            "buying"
                        ],
                        "ans": 2,
                        "rat": "回家后的改变：不再\"浪费\"食物。"
                    },
                    {
                        "opts": [
                            "rest",
                            "fun",
                            "study",
                            "pain"
                        ],
                        "ans": 2,
                        "rat": "劳动不是\"学习\"的对立面，而是知识扎根处。"
                    },
                    {
                        "opts": [
                            "textbook",
                            "farmer",
                            "exam",
                            "holiday"
                        ],
                        "ans": 0,
                        "rat": "双手教会头脑的，任何\"课本\"都给不了。"
                    },
                    {
                        "opts": [
                            "above",
                            "in",
                            "without",
                            "beyond"
                        ],
                        "ans": 1,
                        "rat": "尊重最容易\"在\"泥土里学会，点题。"
                    }
                ]
            },
            "S2-1": {
                "title": "The Doctor Who Asked Why",
                "text": "The fever hit me on a Thursday night — 39.5 degrees, and my whole body {1}. At the hospital the next morning, the young doctor spent two minutes on me and reached for her pen. Antibiotics, rest, next {2}.\n\nBut an older doctor at the next desk looked up. \"One moment,\" he said, and turned to me. \"Where exactly does it {3}? When did it start? What did you eat this week? Any pets at home?\" His questions kept {4}, and he listened to every answer with his eyes closed, as if hearing music. Then he checked the rash on my wrist that even I had barely {5}.\n\n\"Not a common flu,\" he said finally. \"This looks like an allergy plus an infection. The standard medicine would have {6} things worse.\" He changed the treatment completely. Three days later, I was back on my {7}.\n\nBefore leaving the hospital, I couldn't help asking him why he had bothered to ask so {8}. He smiled. \"Machines can measure your temperature, but only questions can find your {9}. Medicine begins with curiosity, not with a {10}.\"\n\nI learned later that he had spent thirty years {11} difficult cases that other doctors had given up on. His students summarized his method in three words: observe, ask, {12}.\n\nThat visit changed how I study science. Now, before accepting any answer, I ask myself what the older doctor would ask: What are the {13}? What doesn't fit? What else could it {14}? A good scientist, like a good doctor, is simply someone who refuses to stop at the {15} answer.",
                "qs": [
                    {
                        "opts": [
                            "froze",
                            "ached",
                            "relaxed",
                            "itched"
                        ],
                        "ans": 1,
                        "rat": "39.5 度高烧，浑身\"酸痛\"。"
                    },
                    {
                        "opts": [
                            "week",
                            "patient",
                            "question",
                            "time"
                        ],
                        "ans": 1,
                        "rat": "两分钟打发：开药、休息、下一位\"病人\"。"
                    },
                    {
                        "opts": [
                            "live",
                            "hurt",
                            "work",
                            "happen"
                        ],
                        "ans": 1,
                        "rat": "追问细节：具体哪里\"疼\"。"
                    },
                    {
                        "opts": [
                            "changing",
                            "stopping",
                            "repeating",
                            "coming"
                        ],
                        "ans": 3,
                        "rat": "问题一个接一个\"涌来\"。"
                    },
                    {
                        "opts": [
                            "noticed",
                            "touched",
                            "covered",
                            "scratched"
                        ],
                        "ans": 0,
                        "rat": "连我自己都几乎没\"注意到\"的手腕疹子。"
                    },
                    {
                        "opts": [
                            "kept",
                            "found",
                            "left",
                            "made"
                        ],
                        "ans": 3,
                        "rat": "常规用药会\"使\"病情更糟：make things worse。"
                    },
                    {
                        "opts": [
                            "feet",
                            "bed",
                            "desk",
                            "way"
                        ],
                        "ans": 0,
                        "rat": "back on my feet 康复站起来。"
                    },
                    {
                        "opts": [
                            "loudly",
                            "early",
                            "much",
                            "kindly"
                        ],
                        "ans": 2,
                        "rat": "为何费心问这么\"多\"。"
                    },
                    {
                        "opts": [
                            "name",
                            "story",
                            "fever",
                            "age"
                        ],
                        "ans": 1,
                        "rat": "机器量体温，唯有提问能找到你的\"故事\"（病因全貌）。"
                    },
                    {
                        "opts": [
                            "smile",
                            "book",
                            "pen",
                            "machine"
                        ],
                        "ans": 2,
                        "rat": "医学始于好奇，而不是那支急着开药的\"笔\"，呼应开头。"
                    },
                    {
                        "opts": [
                            "causing",
                            "hiding",
                            "recording",
                            "solving"
                        ],
                        "ans": 3,
                        "rat": "三十年\"攻克\"别人放弃的疑难病例。"
                    },
                    {
                        "opts": [
                            "pay",
                            "sleep",
                            "write",
                            "think"
                        ],
                        "ans": 3,
                        "rat": "方法三词：观察、提问、\"思考\"。"
                    },
                    {
                        "opts": [
                            "costs",
                            "rules",
                            "names",
                            "facts"
                        ],
                        "ans": 3,
                        "rat": "科学式追问：已知\"事实\"有哪些。"
                    },
                    {
                        "opts": [
                            "do",
                            "say",
                            "take",
                            "be"
                        ],
                        "ans": 3,
                        "rat": "What else could it be：还可能\"是\"什么。"
                    },
                    {
                        "opts": [
                            "right",
                            "final",
                            "simple",
                            "first"
                        ],
                        "ans": 3,
                        "rat": "好科学家拒绝止步于\"第一个\"答案，点题。"
                    }
                ]
            },
            "S2-2": {
                "title": "The Roommate I Almost Hated",
                "text": "When I arrived at the international summer school in Singapore, I prayed for a quiet roommate. I got Diego from Mexico — a boy who talked to everyone, hugged strangers, and played the guitar at {1}.\n\nOur first week was a silent {2}. He found me cold because I knocked before entering our own room and ate lunch {3} a book. I found him rude because he borrowed my kettle without {4} and turned our room into a concert hall. One night I finally exploded: \"Can you respect my {5}?\" He looked genuinely shocked: \"But we are friends! In my home, friends share {6}!\"\n\nThe next day, our teacher happened to give a lecture on cultural differences. She drew two circles: in some cultures, she explained, friendship means opening your space wide and fast; in others, trust is built {7}, layer by layer, like tea slowly getting {8}. \"Neither is wrong,\" she said. \"They are two different {9} of showing warmth.\"\n\nDiego and I exchanged an awkward {10}. That evening, he knocked — for the first time — and asked, \"Tea time? Your way: quiet, one hour, no {11}.\" I laughed and let him in. We talked, properly, until midnight.\n\nThe rest of the summer, we met each other {12}. He learned that my closed door was not a closed {13}; I learned that his loudness was simply love with the volume turned up. At the airport, this time it was I who {14} first — a real, long hug.\n\nBack home, my mother asked what I had learned in Singapore. \"Grammar,\" I said, \"and something bigger: don't measure others' hearts with your own {15}.\"",
                "qs": [
                    {
                        "opts": [
                            "dawn",
                            "midnight",
                            "lunch",
                            "will"
                        ],
                        "ans": 1,
                        "rat": "在\"半夜\"弹吉他——室友矛盾的起点。"
                    },
                    {
                        "opts": [
                            "peace",
                            "game",
                            "film",
                            "war"
                        ],
                        "ans": 3,
                        "rat": "第一周是一场无声的\"战争\"。"
                    },
                    {
                        "opts": [
                            "without",
                            "on",
                            "about",
                            "behind"
                        ],
                        "ans": 3,
                        "rat": "躲在书\"后面\"吃午饭，他眼中的冷淡。"
                    },
                    {
                        "opts": [
                            "asking",
                            "paying",
                            "looking",
                            "thinking"
                        ],
                        "ans": 0,
                        "rat": "不\"问\"就借我的水壶，我眼中的无礼。"
                    },
                    {
                        "opts": [
                            "privacy",
                            "study",
                            "sleep",
                            "music"
                        ],
                        "ans": 0,
                        "rat": "爆发点：请尊重我的\"隐私\"。"
                    },
                    {
                        "opts": [
                            "nothing",
                            "money",
                            "rooms",
                            "everything"
                        ],
                        "ans": 3,
                        "rat": "他真心震惊：朋友之间分享\"一切\"！"
                    },
                    {
                        "opts": [
                            "quickly",
                            "blindly",
                            "loudly",
                            "slowly"
                        ],
                        "ans": 3,
                        "rat": "另一些文化里信任\"慢慢\"建立。"
                    },
                    {
                        "opts": [
                            "cold",
                            "strong",
                            "sweet",
                            "expensive"
                        ],
                        "ans": 1,
                        "rat": "像茶慢慢变\"浓\"，比喻信任加深。"
                    },
                    {
                        "opts": [
                            "costs",
                            "signs",
                            "ways",
                            "tests"
                        ],
                        "ans": 2,
                        "rat": "两种不同的表达温暖的\"方式\"，都不算错。"
                    },
                    {
                        "opts": [
                            "glance",
                            "gift",
                            "letter",
                            "seat"
                        ],
                        "ans": 0,
                        "rat": "课上俩人交换了一个尴尬的\"眼神\"。"
                    },
                    {
                        "opts": [
                            "tea",
                            "guitar",
                            "talk",
                            "book"
                        ],
                        "ans": 1,
                        "rat": "按你的方式：安静、一小时、不弹\"吉他\"。"
                    },
                    {
                        "opts": [
                            "rarely",
                            "again",
                            "halfway",
                            "online"
                        ],
                        "ans": 2,
                        "rat": "meet each other halfway 各退一步/相向而行。"
                    },
                    {
                        "opts": [
                            "door",
                            "mind",
                            "window",
                            "heart"
                        ],
                        "ans": 3,
                        "rat": "关上的门不等于关上的\"心\"。"
                    },
                    {
                        "opts": [
                            "hugged",
                            "cried",
                            "left",
                            "spoke"
                        ],
                        "ans": 0,
                        "rat": "机场告别，这次是我先\"拥抱\"——成长的闭环。"
                    },
                    {
                        "opts": [
                            "ruler",
                            "eyes",
                            "hand",
                            "words"
                        ],
                        "ans": 0,
                        "rat": "别用自己的\"尺子\"丈量别人的心，点题。"
                    }
                ]
            },
            "S2-3": {
                "title": "Grandma's Secret Ingredient",
                "text": "Everyone in our family agrees on one thing: nobody can copy Grandma's braised pork. My aunt followed the recipe {1}; my father even videotaped the whole process. Their dishes were good — but never {2}.\n\nThis winter, I decided to solve the mystery. I moved into Grandma's kitchen for the holiday, notebook in hand, determined to record every {3}.\n\nDay one taught me humility. \"How much soy sauce?\" I asked, pen ready. \"Enough,\" she said. \"How long do we cook it?\" \"Until it's {4}.\" My scientific notebook was filling up with useless {5}.\n\nSo I put down the pen and simply {6}. And slowly, I began to see the invisible: she pressed the meat with one finger to test its softness; she listened to the bubbling sound and turned down the fire at a certain {7}; she tasted the sauce with her eyes half-closed, adding a pinch of sugar not by rule but by {8}. Thirty years of cooking lived in her fingertips, not in any {9}.\n\nOn New Year's Eve, under her watch, I cooked the dish myself. When the family took the first bite, the table went quiet — then everyone {10} at once. \"Ninety percent Grandma!\" my uncle announced. Grandma shook her head, smiling: \"One hundred percent {11}. She added something I never had — patience learned young.\"\n\nLater, washing dishes together, I asked for her secret ingredient one last time. She wiped her hands and pointed at the empty chairs around the table. \"Cooking for people you {12},\" she said, \"makes your hands careful. That is the whole {13}.\"\n\nI wrote it — the only line in my notebook that {14}. Some knowledge passes through books; the best of it passes through {15}, one winter kitchen at a time.",
                "qs": [
                    {
                        "opts": [
                            "exactly",
                            "quickly",
                            "proudly",
                            "partly"
                        ],
                        "ans": 0,
                        "rat": "姑姑\"一丝不苟\"照着菜谱做，仍复刻不出。"
                    },
                    {
                        "opts": [
                            "ready",
                            "cheap",
                            "hers",
                            "hot"
                        ],
                        "ans": 2,
                        "rat": "都不错，但从来不是\"她的味道\"。"
                    },
                    {
                        "opts": [
                            "word",
                            "price",
                            "step",
                            "dish"
                        ],
                        "ans": 2,
                        "rat": "带着笔记本决心记下每个\"步骤\"。"
                    },
                    {
                        "opts": [
                            "right",
                            "dark",
                            "soft",
                            "sweet"
                        ],
                        "ans": 0,
                        "rat": "\"炖到什么时候？\"\"到\"对了\"为止\"——只可意会。"
                    },
                    {
                        "opts": [
                            "numbers",
                            "pictures",
                            "recipes",
                            "answers"
                        ],
                        "ans": 3,
                        "rat": "笔记本写满无用的\"答案\"（全是 enough/until right）。"
                    },
                    {
                        "opts": [
                            "waited",
                            "watched",
                            "cooked",
                            "asked"
                        ],
                        "ans": 1,
                        "rat": "放下笔，改为纯粹地\"观察\"，转折点。"
                    },
                    {
                        "opts": [
                            "time",
                            "point",
                            "smell",
                            "pitch"
                        ],
                        "ans": 3,
                        "rat": "听气泡声在某个\"声调\"变化时调小火——用耳朵做菜。"
                    },
                    {
                        "opts": [
                            "memory",
                            "weight",
                            "chance",
                            "clock"
                        ],
                        "ans": 0,
                        "rat": "加糖不靠规则靠\"记忆/手感\"。"
                    },
                    {
                        "opts": [
                            "video",
                            "kitchen",
                            "family",
                            "finger"
                        ],
                        "ans": 0,
                        "rat": "三十年功夫在指尖，不在任何\"录像\"里，呼应爸爸录像的失败。"
                    },
                    {
                        "opts": [
                            "left",
                            "talked",
                            "stopped",
                            "stood"
                        ],
                        "ans": 1,
                        "rat": "先安静后全桌同时\"说起话来\"，好评如潮。"
                    },
                    {
                        "opts": [
                            "wrong",
                            "lucky",
                            "herself",
                            "mine"
                        ],
                        "ans": 2,
                        "rat": "奶奶纠正：百分之百是\"她自己\"——孙女加入了自己的东西。"
                    },
                    {
                        "opts": [
                            "love",
                            "know",
                            "miss",
                            "feed"
                        ],
                        "ans": 0,
                        "rat": "为你\"爱\"的人做饭，手自然仔细。"
                    },
                    {
                        "opts": [
                            "secret",
                            "recipe",
                            "story",
                            "trick"
                        ],
                        "ans": 0,
                        "rat": "这就是全部的\"秘方\"，回应标题。"
                    },
                    {
                        "opts": [
                            "mattered",
                            "rhymed",
                            "failed",
                            "changed"
                        ],
                        "ans": 0,
                        "rat": "笔记本里唯一\"重要\"的一行。"
                    },
                    {
                        "opts": [
                            "schools",
                            "hands",
                            "books",
                            "years"
                        ],
                        "ans": 1,
                        "rat": "最好的知识经由\"双手\"相传，点题。"
                    }
                ]
            },
            "S2-4": {
                "title": "Thirty Hours on a Green Train",
                "text": "For our trip to Grandpa's hometown in the northwest, Dad rejected the three-hour flight and booked a thirty-hour {1} on an old green train. \"The land you fly over,\" he said, \"you never really {2}.\"\n\nI boarded with a full power bank and low expectations. The first surprise came at dawn: I opened the curtain and the plains had turned into {3} — wave after wave of golden sand, with a line of camels walking along the {4} like a moving painting.\n\nWith no Wi-Fi, the carriage slowly became a small {5}. The uncle opposite shared roasted seeds and stories from his twenty years of driving trucks on the border. A grandmother taught me to {6} wool while waiting at a station. Two soldiers heading home helped every passenger lift their {7} onto the racks. By the second evening, half the carriage knew my name and my exam {8}.\n\nAt each stop, the world outside changed a little: accents grew {9}, noodles got wider, mountains rose from nowhere and dressed themselves in {10}. Geography, which had been a subject in my schoolbag, was now rolling past my window at eighty kilometres an {11}.\n\nWhen we finally arrived, my phone battery was still half {12} — I had barely touched it. Grandpa met us at the gate, and I heard myself describing the whole journey like an excited tour {13}.\n\nDad asked if I regretted the lost twenty-seven hours. I shook my head honestly. A flight saves time, but this train had given time back to me — time to watch, to talk, to {14}. Some distances, I now believe, should not be crossed too {15}; otherwise you arrive, but you never truly travel.",
                "qs": [
                    {
                        "opts": [
                            "ride",
                            "wait",
                            "walk",
                            "class"
                        ],
                        "ans": 0,
                        "rat": "订了三十小时的绿皮火车\"车程\"。"
                    },
                    {
                        "opts": [
                            "leave",
                            "see",
                            "own",
                            "love"
                        ],
                        "ans": 1,
                        "rat": "飞越的土地你从未真正\"看见\"，父亲的理由。"
                    },
                    {
                        "opts": [
                            "forest",
                            "city",
                            "ocean",
                            "desert"
                        ],
                        "ans": 3,
                        "rat": "金色沙浪+骆驼：平原变成了\"沙漠\"。"
                    },
                    {
                        "opts": [
                            "horizon",
                            "railway",
                            "river",
                            "window"
                        ],
                        "ans": 0,
                        "rat": "驼队沿\"地平线\"行走如画。"
                    },
                    {
                        "opts": [
                            "school",
                            "market",
                            "village",
                            "stage"
                        ],
                        "ans": 2,
                        "rat": "没有网络，车厢渐成小\"村庄\"——人情涌现。"
                    },
                    {
                        "opts": [
                            "sell",
                            "spin",
                            "wash",
                            "buy"
                        ],
                        "ans": 1,
                        "rat": "老奶奶教我\"捻\"毛线打发候车时间。"
                    },
                    {
                        "opts": [
                            "luggage",
                            "spirits",
                            "children",
                            "hopes"
                        ],
                        "ans": 0,
                        "rat": "士兵帮乘客把\"行李\"举上架。"
                    },
                    {
                        "opts": [
                            "scores",
                            "dates",
                            "papers",
                            "fears"
                        ],
                        "ans": 0,
                        "rat": "半个车厢都知道了我的名字和考试\"分数\"，熟络到位。"
                    },
                    {
                        "opts": [
                            "softer",
                            "fewer",
                            "louder",
                            "stranger"
                        ],
                        "ans": 3,
                        "rat": "每停一站口音更\"陌生\"，地域渐变。"
                    },
                    {
                        "opts": [
                            "snow",
                            "gold",
                            "cloud",
                            "green"
                        ],
                        "ans": 0,
                        "rat": "群山拔地而起，披上\"白雪\"。"
                    },
                    {
                        "opts": [
                            "day",
                            "minute",
                            "week",
                            "hour"
                        ],
                        "ans": 3,
                        "rat": "八十公里每\"小时\"，地理课在窗外滚动。"
                    },
                    {
                        "opts": [
                            "empty",
                            "broken",
                            "full",
                            "lost"
                        ],
                        "ans": 2,
                        "rat": "到站时电量还剩一半\"满\"——几乎没碰手机。"
                    },
                    {
                        "opts": [
                            "leader",
                            "driver",
                            "ticket",
                            "guide"
                        ],
                        "ans": 3,
                        "rat": "像兴奋的导\"游\"一样向爷爷描述旅程。"
                    },
                    {
                        "opts": [
                            "sleep",
                            "forget",
                            "hurry",
                            "wonder"
                        ],
                        "ans": 3,
                        "rat": "火车把时间还给我：观看、交谈、\"好奇/遐想\"。"
                    },
                    {
                        "opts": [
                            "often",
                            "far",
                            "fast",
                            "late"
                        ],
                        "ans": 2,
                        "rat": "有些距离不该跨得太\"快\"，点题。"
                    }
                ]
            },
            "S2-5": {
                "title": "Ninety Seconds",
                "text": "It happened during the morning PE class. We were doing warm-up runs when Chen Rui, two rows ahead of me, suddenly {1} without a sound.\n\nFor a second, everyone {2}. Someone laughed, thinking it was a joke; someone screamed. I felt my mind go white — then, strangely, last month's first-aid {3} started playing in my head like a film.\n\n\"Don't crowd around!\" I heard myself shout, kneeling beside him. Check response: I called his name and tapped his {4} — nothing. Check breathing: his chest was still. My hands were trembling, but the training pushed them into {5}: palms centred on his chest, arms straight, press hard, press {6}. \"One-and-two-and...\" Wang Li was already dialling 120 on my instruction, and Liu Yang ran to the medical room for the {7}.\n\nThirty presses, and my arms were burning. \"Switch!\" Our PE teacher arrived and took over, his rhythm steadier than {8}. Time stretched — those minutes felt like {9}. Then Chen Rui coughed, weakly, and the whole playground seemed to breathe {10} with him.\n\nThe ambulance doctor later told our class: \"For a stopped heart, every minute without help cuts the chance of survival by ten percent. Those first ninety {11} were everything.\" Chen Rui, it turned out, had a hidden heart condition; he returned to school a month later, {12} but healthy.\n\nOur school has now made first-aid training a required {13} for every grade. On the notice board hangs a new slogan, written by our headmaster: \"Knowledge in your head may earn you marks; knowledge in your {14} can save a life.\" I used to think heroes were born {15}. Now I know they are trained, one drill at a time.",
                "qs": [
                    {
                        "opts": [
                            "stopped",
                            "turned",
                            "collapsed",
                            "jumped"
                        ],
                        "ans": 2,
                        "rat": "毫无声息地\"倒下\"，事件起点。"
                    },
                    {
                        "opts": [
                            "ran",
                            "nodded",
                            "froze",
                            "left"
                        ],
                        "ans": 2,
                        "rat": "那一秒所有人都\"僵住了\"。"
                    },
                    {
                        "opts": [
                            "exam",
                            "game",
                            "video",
                            "training"
                        ],
                        "ans": 3,
                        "rat": "上个月的急救\"培训\"像电影一样在脑中回放。"
                    },
                    {
                        "opts": [
                            "head",
                            "shoulder",
                            "hand",
                            "back"
                        ],
                        "ans": 1,
                        "rat": "判断意识：呼唤+拍\"肩\"。"
                    },
                    {
                        "opts": [
                            "pockets",
                            "action",
                            "shape",
                            "pieces"
                        ],
                        "ans": 1,
                        "rat": "训练推着颤抖的手进入\"行动\"。"
                    },
                    {
                        "opts": [
                            "fast",
                            "slow",
                            "soft",
                            "once"
                        ],
                        "ans": 0,
                        "rat": "胸外按压要领：用力压、\"快速\"压。"
                    },
                    {
                        "opts": [
                            "towel",
                            "AED",
                            "water",
                            "phone"
                        ],
                        "ans": 1,
                        "rat": "跑去医务室取\"AED\"（除颤仪），急救标配。"
                    },
                    {
                        "opts": [
                            "music",
                            "mine",
                            "usual",
                            "ever"
                        ],
                        "ans": 1,
                        "rat": "老师接手，节奏比\"我的\"更稳。"
                    },
                    {
                        "opts": [
                            "seconds",
                            "dreams",
                            "hours",
                            "games"
                        ],
                        "ans": 2,
                        "rat": "度秒如年：几分钟漫长如\"几小时\"。"
                    },
                    {
                        "opts": [
                            "hard",
                            "first",
                            "again",
                            "deeply"
                        ],
                        "ans": 2,
                        "rat": "他咳嗽了，操场仿佛跟他一起\"重新\"呼吸。"
                    },
                    {
                        "opts": [
                            "friends",
                            "presses",
                            "words",
                            "seconds"
                        ],
                        "ans": 3,
                        "rat": "呼应标题：最初的九十\"秒\"决定一切。"
                    },
                    {
                        "opts": [
                            "taller",
                            "thinner",
                            "paler",
                            "quieter"
                        ],
                        "ans": 2,
                        "rat": "一个月后返校，\"脸色苍白\"但健康。"
                    },
                    {
                        "opts": [
                            "sport",
                            "exam",
                            "course",
                            "club"
                        ],
                        "ans": 2,
                        "rat": "学校把急救培训设为各年级必修\"课程\"。"
                    },
                    {
                        "opts": [
                            "hands",
                            "heart",
                            "eyes",
                            "notes"
                        ],
                        "ans": 0,
                        "rat": "\"头脑里的知识得分，\"双手\"上的知识救命。\""
                    },
                    {
                        "opts": [
                            "lucky",
                            "strong",
                            "ready",
                            "brave"
                        ],
                        "ans": 3,
                        "rat": "曾以为英雄天生\"勇敢\"，实则由训练造就。"
                    }
                ]
            },
            "S3-1": {
                "title": "Learning to See",
                "text": "I signed up for the art elective expecting an easy grade. Our teacher, Ms Bai, gave us a strange first {1}: draw the old pine tree outside the window — without looking at the paper even {2}.\n\nMy line went everywhere. The class {3} at our monster trees, but Ms Bai pinned them all on the wall. \"Today you drew badly but looked {4},\" she said. \"Most people spend their lives doing the opposite.\"\n\nWeek by week, she trained not our hands but our {5}. We drew the same cup ten times under different light; we {6} colours in a leaf that I had always called simply \"green\" — grey-green, gold-green, almost-purple green. Once she made us stare at Van Gogh's Starry Night for a full twenty minutes in {7}. Around the twelfth minute, the sky in the painting seemed to start {8}, and a girl behind me quietly began to cry.\n\nMy sketchbook improved slowly, but something else changed {9}. Waiting for the bus, I studied how evening light climbed a wall. My essays grew richer with small, true {10} — my Chinese teacher even asked what had happened to me. Beauty, I discovered, had always been there; I had simply walked past it, eyes open but not {11}.\n\nAt the term exhibition, my drawing of Grandpa's hands won a small prize. \"Technique?\" Ms Bai said to the visitors. \"Average. But look — she has learned the first {12} of art: attention.\" I {13} at the word. It sounded modest, yet no other course had given me anything so {14}.\n\nArt, I finally understand, is not mainly about making beautiful things. It is about becoming someone who notices — and a life that is noticed becomes twice as {15}.",
                "qs": [
                    {
                        "opts": [
                            "prize",
                            "assignment",
                            "rule",
                            "warning"
                        ],
                        "ans": 1,
                        "rat": "第一份奇怪的\"作业\"：不看纸画松树。"
                    },
                    {
                        "opts": [
                            "twice",
                            "once",
                            "first",
                            "now"
                        ],
                        "ans": 1,
                        "rat": "连\"一眼\"都不许看纸（not even once）。"
                    },
                    {
                        "opts": [
                            "pointed",
                            "stared",
                            "roared",
                            "cried"
                        ],
                        "ans": 2,
                        "rat": "面对怪物树，全班\"哄堂大笑\"。"
                    },
                    {
                        "opts": [
                            "quickly",
                            "sadly",
                            "twice",
                            "honestly"
                        ],
                        "ans": 3,
                        "rat": "\"画得糟但看得\"诚实\"\"——多数人一生相反。"
                    },
                    {
                        "opts": [
                            "hands",
                            "minds",
                            "hearts",
                            "eyes"
                        ],
                        "ans": 3,
                        "rat": "她训练的不是手而是\"眼睛\"，全文主旨。"
                    },
                    {
                        "opts": [
                            "painted",
                            "mixed",
                            "ignored",
                            "counted"
                        ],
                        "ans": 3,
                        "rat": "在一片叶子里\"数\"出多种绿色。"
                    },
                    {
                        "opts": [
                            "pairs",
                            "silence",
                            "turn",
                            "class"
                        ],
                        "ans": 1,
                        "rat": "在\"寂静\"中盯着《星月夜》二十分钟。"
                    },
                    {
                        "opts": [
                            "falling",
                            "fading",
                            "moving",
                            "burning"
                        ],
                        "ans": 2,
                        "rat": "第十二分钟，画中的天空仿佛开始\"流动\"。"
                    },
                    {
                        "opts": [
                            "outside",
                            "faster",
                            "worse",
                            "first"
                        ],
                        "ans": 0,
                        "rat": "画技慢慢进步，而课堂\"之外\"的变化更大。"
                    },
                    {
                        "opts": [
                            "words",
                            "jokes",
                            "quotes",
                            "details"
                        ],
                        "ans": 3,
                        "rat": "作文因真实的小\"细节\"而丰富。"
                    },
                    {
                        "opts": [
                            "open",
                            "closed",
                            "dry",
                            "seeing"
                        ],
                        "ans": 3,
                        "rat": "睁着眼却未曾\"看见\"，eyes open but not seeing。"
                    },
                    {
                        "opts": [
                            "prize",
                            "step",
                            "rule",
                            "lesson"
                        ],
                        "ans": 3,
                        "rat": "她学会了艺术的第一\"课\"：专注（attention）。"
                    },
                    {
                        "opts": [
                            "laughed",
                            "jumped",
                            "pointed",
                            "blushed"
                        ],
                        "ans": 3,
                        "rat": "被当众夸奖，不好意思地\"脸红\"。"
                    },
                    {
                        "opts": [
                            "easy",
                            "lasting",
                            "cheap",
                            "strange"
                        ],
                        "ans": 1,
                        "rat": "没有哪门课给过我如此\"持久\"的东西。"
                    },
                    {
                        "opts": [
                            "rich",
                            "long",
                            "fast",
                            "loud"
                        ],
                        "ans": 0,
                        "rat": "被认真注视的生活加倍\"丰盈\"，点题。"
                    }
                ]
            },
            "S3-2": {
                "title": "The 11 P.M. Contract",
                "text": "By last October, my nights had a fixed pattern: homework till ten, then \"just one episode\" till one in the morning. I wore my dark circles like a badge of {1} — didn't everyone say staying up late meant working hard?\n\nThe bill arrived in November. I dozed off during a maths test, caught three colds in one {2}, and snapped at my best friend over nothing. The school doctor measured my blood pressure, looked at me, and asked one {3} question: \"When did you last wake up feeling actually {4}?\" I couldn't remember.\n\nShe didn't lecture me. Instead, she handed me a sheet titled \"Sleep {5}\" and asked me to record, for one week, when I slept, what I did before bed, and how I felt the next day. The data didn't lie: every crossed midnight was followed by a {6} day.\n\nThen came our deal — she called it a {7}, signed by both of us. Phone out of the bedroom at 10:30; lights off by 11:00; no {8} within two hours of sleep; if I broke a rule, I had to jog three laps at dawn. \"Don't rely on willpower,\" she said. \"Rely on {9}. Make the good choice the easy one.\"\n\nThe first week, I lay in the dark feeling the world was having fun {10} me. But by week three, mornings stopped hurting. My headaches faded; the maths formulas seemed to enter my brain and actually {11}. Even my temper improved — my friend said I was \"back\".\n\nLast month, our biology class learned why: sleep is when the brain {12} the day's memories and clears its waste. Staying up late to study, our teacher joked, is like pouring water into a bottle without a {13}.\n\nI still love the quiet of night. But now I love mornings {14}. Health, I've learned, is not the opposite of hard work — it is what makes hard work {15}.",
                "qs": [
                    {
                        "opts": [
                            "honour",
                            "shame",
                            "luck",
                            "youth"
                        ],
                        "ans": 0,
                        "rat": "把黑眼圈当\"荣誉\"徽章——熬夜=努力的错觉。"
                    },
                    {
                        "opts": [
                            "month",
                            "night",
                            "class",
                            "year"
                        ],
                        "ans": 0,
                        "rat": "一个\"月\"感冒三次，代价清单之一。"
                    },
                    {
                        "opts": [
                            "funny",
                            "simple",
                            "hard",
                            "rude"
                        ],
                        "ans": 1,
                        "rat": "校医只问了一个\"简单\"的问题，却直击要害。"
                    },
                    {
                        "opts": [
                            "hungry",
                            "rested",
                            "late",
                            "busy"
                        ],
                        "ans": 1,
                        "rat": "上一次醒来感觉真正\"精力充沛\"是什么时候？"
                    },
                    {
                        "opts": [
                            "Rules",
                            "Test",
                            "Diary",
                            "Party"
                        ],
                        "ans": 2,
                        "rat": "记录一周睡眠的表格：睡眠\"日记\"。"
                    },
                    {
                        "opts": [
                            "lucky",
                            "free",
                            "grey",
                            "new"
                        ],
                        "ans": 2,
                        "rat": "数据不说谎：每个过午夜都跟着一个\"灰暗\"的白天。"
                    },
                    {
                        "opts": [
                            "secret",
                            "contract",
                            "joke",
                            "lesson"
                        ],
                        "ans": 1,
                        "rat": "双方签字的约定——\"契约\"，呼应标题。"
                    },
                    {
                        "opts": [
                            "water",
                            "talking",
                            "walking",
                            "screens"
                        ],
                        "ans": 3,
                        "rat": "睡前两小时不碰\"屏幕\"，睡眠卫生要点。"
                    },
                    {
                        "opts": [
                            "luck",
                            "parents",
                            "coffee",
                            "system"
                        ],
                        "ans": 3,
                        "rat": "别靠意志力，靠\"机制\"：让好选择变容易。"
                    },
                    {
                        "opts": [
                            "for",
                            "without",
                            "like",
                            "beside"
                        ],
                        "ans": 1,
                        "rat": "躺在黑暗里觉得全世界\"撇下我\"在狂欢。"
                    },
                    {
                        "opts": [
                            "leave",
                            "hide",
                            "fly",
                            "stay"
                        ],
                        "ans": 3,
                        "rat": "公式进了脑子并且真的\"留住了\"。"
                    },
                    {
                        "opts": [
                            "files",
                            "deletes",
                            "burns",
                            "sells"
                        ],
                        "ans": 0,
                        "rat": "睡眠时大脑\"归档\"记忆、清理废物。"
                    },
                    {
                        "opts": [
                            "label",
                            "bottom",
                            "cap",
                            "handle"
                        ],
                        "ans": 1,
                        "rat": "熬夜学习=往没有\"底\"的瓶子里倒水。"
                    },
                    {
                        "opts": [
                            "too",
                            "less",
                            "once",
                            "only"
                        ],
                        "ans": 0,
                        "rat": "依然爱夜的安静，但现在\"也\"爱早晨。"
                    },
                    {
                        "opts": [
                            "famous",
                            "painful",
                            "endless",
                            "possible"
                        ],
                        "ans": 3,
                        "rat": "健康是让努力成为\"可能\"的东西，点题。"
                    }
                ]
            },
            "S3-3": {
                "title": "The Bins That Divided Us",
                "text": "When our community announced compulsory waste-sorting last spring, the notice board became a {1}. \"Too much trouble!\" some wrote. \"Four bins? I can't even tell them {2}!\"\n\nMy own family was no exception. Dad kept throwing fish bones into the \"dry\" bin; Mum secretly bagged everything together at {3}. As the community's student volunteer, I stood by the bins every evening wearing a red vest, feeling like the most {4} person in the neighbourhood.\n\nChange began with an unlikely {5}: old Mrs Wu from Building 3. She sorted her waste perfectly from day one. When I asked her why, she said, \"I grew up by the river. I watched it turn black in the 1990s, and I watched people spend twenty years making it {6} again. Never again.\" I recorded her story and, with her permission, posted it in the community group {7}.\n\nSomething shifted. People began asking her questions instead of {8} the policy. The property office, encouraged, set up a \"green account\": correct sorting earned points, and points became {9} — soap, buses cards, even potted plants. Kids competed to sort for their {10}; grandparents followed the kids.\n\nBy autumn, our community's accuracy rate rose from 30% to 85%, and the city chose us as a {11} site for others to visit. Reporters asked me for the secret. I pointed at Mrs Wu, at the kids, at the points board: \"No secret. People don't change for {12}; they change for stories, for games, and for each other.\"\n\nThe river Mrs Wu loves is clear today. Our bins are just four boxes of plastic, but what they really {13} is a habit of thinking about tomorrow. Environmental protection, I've come to believe, doesn't start with a giant {14}; it starts when ordinary people stop saying \"someone should\" and start saying \"{15} will\".",
                "qs": [
                    {
                        "opts": [
                            "garden",
                            "battlefield",
                            "gallery",
                            "market"
                        ],
                        "ans": 1,
                        "rat": "公告栏变成了\"战场\"，反对声一片。"
                    },
                    {
                        "opts": [
                            "apart",
                            "away",
                            "off",
                            "out"
                        ],
                        "ans": 0,
                        "rat": "tell them apart 分不清四个桶。"
                    },
                    {
                        "opts": [
                            "noon",
                            "dawn",
                            "night",
                            "once"
                        ],
                        "ans": 2,
                        "rat": "妈妈\"半夜\"偷偷混装垃圾，偷懒的细节。"
                    },
                    {
                        "opts": [
                            "important",
                            "famous",
                            "careful",
                            "unwelcome"
                        ],
                        "ans": 3,
                        "rat": "穿红马甲站桶边，觉得自己是小区最\"不受欢迎\"的人。"
                    },
                    {
                        "opts": [
                            "hero",
                            "enemy",
                            "plan",
                            "law"
                        ],
                        "ans": 0,
                        "rat": "改变始于一位意想不到的\"英雄\"——吴奶奶。"
                    },
                    {
                        "opts": [
                            "clean",
                            "black",
                            "wide",
                            "deep"
                        ],
                        "ans": 0,
                        "rat": "看着人们花二十年让河重新\"干净\"。"
                    },
                    {
                        "opts": [
                            "chat",
                            "meeting",
                            "party",
                            "library"
                        ],
                        "ans": 0,
                        "rat": "征得同意后发到社区\"群聊\"里。"
                    },
                    {
                        "opts": [
                            "reading",
                            "writing",
                            "praising",
                            "fighting"
                        ],
                        "ans": 3,
                        "rat": "人们开始提问而不是\"对抗\"政策。"
                    },
                    {
                        "opts": [
                            "money",
                            "rewards",
                            "papers",
                            "trees"
                        ],
                        "ans": 1,
                        "rat": "积分变\"奖励\"：肥皂、公交卡、盆栽。"
                    },
                    {
                        "opts": [
                            "schools",
                            "points",
                            "families",
                            "fun"
                        ],
                        "ans": 2,
                        "rat": "孩子们争着替\"全家\"分类，带动祖辈。"
                    },
                    {
                        "opts": [
                            "test",
                            "model",
                            "tourist",
                            "secret"
                        ],
                        "ans": 1,
                        "rat": "准确率85%，被选为\"示范\"点。"
                    },
                    {
                        "opts": [
                            "stories",
                            "games",
                            "lectures",
                            "gifts"
                        ],
                        "ans": 2,
                        "rat": "人不为\"说教\"改变——与后文故事/游戏/彼此对照。"
                    },
                    {
                        "opts": [
                            "train",
                            "cost",
                            "hold",
                            "hide"
                        ],
                        "ans": 0,
                        "rat": "四个塑料桶真正\"训练\"的是为明天着想的习惯。"
                    },
                    {
                        "opts": [
                            "gesture",
                            "step",
                            "factory",
                            "river"
                        ],
                        "ans": 0,
                        "rat": "环保不始于宏大\"姿态\"。"
                    },
                    {
                        "opts": [
                            "You",
                            "I",
                            "They",
                            "We all"
                        ],
                        "ans": 1,
                        "rat": "从\"总得有人做\"到\"\"我\"来做\"，点题金句。"
                    }
                ]
            },
            "S3-4": {
                "title": "The Storm on Mount Hua",
                "text": "The weather app promised sunshine, and the first three hours of our hike were exactly that. Then, near the halfway pavilion, the sky {1} its mind. Clouds rolled in like spilled ink, and within minutes rain was falling {2}.\n\nOur group of six {3} under a rock overhang. That was when we heard it — a thin cry from the slope below. \"Someone's {4}!\" Uncle Lei, our most experienced member, was already unpacking the rope.\n\nA young hiker had slipped off the wet trail and slid into a ditch, his ankle twisted at an ugly angle, his phone {5} somewhere in the mud. He had been shouting for an hour, he sobbed, and we were the first to {6}.\n\n\"Nobody plays hero alone,\" Uncle Lei ordered. \"We work as one {7} or not at all.\" He fixed the rope around a pine; Teacher Gao and I pulled; the strongest two went down. Rain kept {8} our shouts, so we invented signals — one tug for stop, two for {9}. My arms screamed, the rope tore my palms, but each tug from below felt like a {10} beating in my hands.\n\nForty minutes later, the hiker lay safely under the overhang, wrapped in our spare {11} and drinking hot tea from Uncle Lei's flask. When the rescue team arrived at dusk, the rain had softened into {12}.\n\nOn the way down, I asked Uncle Lei if he had ever been afraid. \"Every single time,\" he said. \"Fear is a good {13} — it keeps you careful. Courage isn't the absence of fear; it's fear that has learned to tie a {14}.\"\n\nI framed no photo from that trip; none was taken. But something hangs in my memory instead: six headlamps in the grey rain, moving as one — the brightest {15} I have ever seen on a mountain.",
                "qs": [
                    {
                        "opts": [
                            "made up",
                            "lost",
                            "changed",
                            "spoke"
                        ],
                        "ans": 2,
                        "rat": "天空\"改变\"了主意，天气骤变拟人化。"
                    },
                    {
                        "opts": [
                            "gently",
                            "behind",
                            "in sheets",
                            "at last"
                        ],
                        "ans": 2,
                        "rat": "几分钟内大雨\"倾盆\"（in sheets）。"
                    },
                    {
                        "opts": [
                            "met",
                            "slept",
                            "sang",
                            "sheltered"
                        ],
                        "ans": 3,
                        "rat": "一行六人在岩石下\"避雨\"。"
                    },
                    {
                        "opts": [
                            "in trouble",
                            "joking",
                            "singing",
                            "ahead"
                        ],
                        "ans": 0,
                        "rat": "坡下传来微弱呼救——有人\"遇险\"了。"
                    },
                    {
                        "opts": [
                            "lost",
                            "ringing",
                            "charged",
                            "new"
                        ],
                        "ans": 0,
                        "rat": "脚踝扭伤，手机\"丢\"进泥里，孤立无援。"
                    },
                    {
                        "opts": [
                            "fall",
                            "answer",
                            "leave",
                            "climb"
                        ],
                        "ans": 1,
                        "rat": "他喊了一小时，我们是第一批\"回应\"的人。"
                    },
                    {
                        "opts": [
                            "team",
                            "man",
                            "rope",
                            "line"
                        ],
                        "ans": 0,
                        "rat": "\"没人独自逞英雄\"——要么作为一个\"团队\"行动。"
                    },
                    {
                        "opts": [
                            "carrying",
                            "repeating",
                            "swallowing",
                            "guiding"
                        ],
                        "ans": 2,
                        "rat": "雨声不断\"吞没\"喊声，才发明拉绳信号。"
                    },
                    {
                        "opts": [
                            "stop",
                            "help",
                            "rest",
                            "pull"
                        ],
                        "ans": 3,
                        "rat": "信号对仗：一下停，两下\"拉\"。"
                    },
                    {
                        "opts": [
                            "heart",
                            "drum",
                            "clock",
                            "bell"
                        ],
                        "ans": 0,
                        "rat": "绳上的每次拉动像一颗\"心脏\"在掌心跳动。"
                    },
                    {
                        "opts": [
                            "rope",
                            "clothes",
                            "map",
                            "tent"
                        ],
                        "ans": 1,
                        "rat": "裹上备用\"衣物\"、喝上热茶。"
                    },
                    {
                        "opts": [
                            "a storm",
                            "thunder",
                            "ice",
                            "a mist"
                        ],
                        "ans": 3,
                        "rat": "救援队黄昏赶到时，大雨已化作\"薄雾\"。"
                    },
                    {
                        "opts": [
                            "enemy",
                            "friend",
                            "story",
                            "teacher"
                        ],
                        "ans": 3,
                        "rat": "恐惧是一位好\"老师\"——它让你谨慎。"
                    },
                    {
                        "opts": [
                            "knot",
                            "shoe",
                            "record",
                            "score"
                        ],
                        "ans": 0,
                        "rat": "勇气是学会了打\"绳结\"的恐惧，点题金句。"
                    },
                    {
                        "opts": [
                            "star",
                            "light",
                            "fire",
                            "hope"
                        ],
                        "ans": 1,
                        "rat": "灰雨中六盏头灯如一体移动——山上最亮的\"光\"。"
                    }
                ]
            },
            "S3-5": {
                "title": "The Poem in My Pocket",
                "text": "I used to think poetry was a museum piece — beautiful, {1}, and completely useless. Then came the poetry-recital week, when every student had to {2} one poem and read it to the class.\n\nI chose the shortest one I could find, a four-line poem about a snowy evening, purely to {3} effort. But short did not mean easy. To read it well, I had to understand it; to understand it, I had to slow {4}. Why \"the woods are lovely, dark and deep\"? Why does the traveller stop, and why must he {5} on?\n\nThe night before the recital, something odd happened. Reading the poem for perhaps the fortieth time, I suddenly saw not words but a {6}: falling snow, a tired man, a quiet wish to rest, and the pull of promises still {7}. My chest felt tight in a way no textbook had ever managed. So this, I thought, is what poetry {8} — the largest feelings folded into the smallest space.\n\nMy recital went well, but that was no longer the {9}. I began copying poems into the back of my notebook: two lines for tired days, four lines for {10} ones. Before the maths final, I read Frost's \"miles to go before I sleep\" and, strangely, my {11} steadied.\n\nMs Lin says poetry is language {12} — everything unnecessary boiled away, only the essence left. I would put it more simply: a poem is a {13} you can carry in your pocket. Life will be long, with many snowy {14}. I plan to walk them the poet's way: stopping to look, then moving on — but never {15} to look.",
                "qs": [
                    {
                        "opts": [
                            "cheap",
                            "modern",
                            "simple",
                            "distant"
                        ],
                        "ans": 3,
                        "rat": "博物馆展品式的看法：美丽、\"遥远\"、无用。"
                    },
                    {
                        "opts": [
                            "memorize",
                            "write",
                            "copy",
                            "buy"
                        ],
                        "ans": 0,
                        "rat": "朗诵周任务：每人\"背诵\"一首诗。"
                    },
                    {
                        "opts": [
                            "make",
                            "save",
                            "show",
                            "praise"
                        ],
                        "ans": 1,
                        "rat": "选最短的纯粹为了\"省\"事。"
                    },
                    {
                        "opts": [
                            "up",
                            "down",
                            "off",
                            "away"
                        ],
                        "ans": 1,
                        "rat": "要读懂就必须\"慢\"下来（slow down）。"
                    },
                    {
                        "opts": [
                            "sleep",
                            "move",
                            "hold",
                            "look"
                        ],
                        "ans": 1,
                        "rat": "旅人为何驻足、又为何必须\"继续前行\"。"
                    },
                    {
                        "opts": [
                            "word",
                            "scene",
                            "test",
                            "snow"
                        ],
                        "ans": 1,
                        "rat": "第四十遍时看见的不是字而是一幅\"画面\"。"
                    },
                    {
                        "opts": [
                            "broken",
                            "unkept",
                            "sweet",
                            "small"
                        ],
                        "ans": 1,
                        "rat": "尚未兑现的承诺的牵引（promises to keep）。"
                    },
                    {
                        "opts": [
                            "costs",
                            "does",
                            "hides",
                            "says"
                        ],
                        "ans": 1,
                        "rat": "这就是诗的\"作用\"：最大的情感折进最小的空间。"
                    },
                    {
                        "opts": [
                            "task",
                            "prize",
                            "end",
                            "point"
                        ],
                        "ans": 3,
                        "rat": "朗诵顺利已不再是\"重点\"。"
                    },
                    {
                        "opts": [
                            "darker",
                            "shorter",
                            "lucky",
                            "snowy"
                        ],
                        "ans": 0,
                        "rat": "与 tired days 递进：更\"晦暗\"的日子读四行。"
                    },
                    {
                        "opts": [
                            "hands",
                            "breath",
                            "score",
                            "pen"
                        ],
                        "ans": 1,
                        "rat": "数学考前读弗罗斯特，\"呼吸\"竟平稳下来。"
                    },
                    {
                        "opts": [
                            "forgotten",
                            "concentrated",
                            "translated",
                            "decorated"
                        ],
                        "ans": 1,
                        "rat": "诗是\"浓缩\"的语言：煮去多余只剩精华。"
                    },
                    {
                        "opts": [
                            "song",
                            "coin",
                            "map",
                            "friend"
                        ],
                        "ans": 3,
                        "rat": "诗是可以装进口袋的一位\"朋友\"，呼应标题。"
                    },
                    {
                        "opts": [
                            "mornings",
                            "roads",
                            "exams",
                            "evenings"
                        ],
                        "ans": 3,
                        "rat": "呼应雪\"夜\"意象：人生many snowy evenings。"
                    },
                    {
                        "opts": [
                            "forgetting",
                            "stopping",
                            "starting",
                            "daring"
                        ],
                        "ans": 0,
                        "rat": "停下来看，再前行——但永不\"忘记\"看。"
                    }
                ]
            },
            "S4-1": {
                "title": "The Box Under the Bed",
                "text": "We were helping Mum clean the old apartment before moving, when I dragged a dusty wooden box from under the bed. \"Careful,\" Mum said softly. \"That was your grandfather's {1}.\"\n\nInside lay a pocket watch that no longer {2}, a stack of letters tied with string, and a black-and-white photo of a young man in a worker's uniform, grinning beside a huge machine. I had only known Grandpa as a silent old man in a wheelchair; this stranger's smile was so {3} that I laughed out loud.\n\nThe letters were from his years building a railway in the mountains, written to Grandma. His sentences were short and never romantic — reports about weather, food, and machines — yet each letter ended with the same five {4}: \"All is well. Don't {5}.\" Mum told me the truth those letters hid: the winters were brutal and food was often {6}. \"He didn't want Grandma to lose sleep,\" she said. \"That was how that generation said 'I love {7}'.\"\n\nAt the bottom of the box lay a small notebook — records of every yuan he had {8} home, month by month, for eleven years. Beside the numbers, in pencil, a single line: \"The kids must {9}.\" My mother, the first university student from her village, went quiet for a long {10}.\n\nWe didn't throw the box away, of course. It sits now on our new bookshelf, and sometimes I open it just to hold the cold {11}. Grandpa never told me he loved me; men of his time rarely {12} such things. But love does not always travel by words. Sometimes it travels by rail, by {13} money, by five repeated words in a hundred letters — quiet, heavy, and more lasting than any {14}.\n\nI wind the old watch every Sunday now. It still cannot tell the time, but it {15} something better: where I come from.",
                "qs": [
                    {
                        "opts": [
                            "tool",
                            "desk",
                            "treasure",
                            "work"
                        ],
                        "ans": 2,
                        "rat": "妈妈轻声提醒：那是外公的\"宝贝\"。"
                    },
                    {
                        "opts": [
                            "shone",
                            "opened",
                            "closed",
                            "ticked"
                        ],
                        "ans": 3,
                        "rat": "怀表不再\"走动\"（tick），与结尾上发条呼应。"
                    },
                    {
                        "opts": [
                            "bright",
                            "strange",
                            "shy",
                            "sad"
                        ],
                        "ans": 0,
                        "rat": "照片上陌生的笑容如此\"灿烂\"，与轮椅上沉默的老人反差。"
                    },
                    {
                        "opts": [
                            "words",
                            "lines",
                            "letters",
                            "names"
                        ],
                        "ans": 0,
                        "rat": "每封信都以相同的五个\"字\"结尾。"
                    },
                    {
                        "opts": [
                            "worry",
                            "reply",
                            "cry",
                            "wait"
                        ],
                        "ans": 0,
                        "rat": "\"一切都好，勿\"念\"\"——All is well. Don't worry。"
                    },
                    {
                        "opts": [
                            "free",
                            "cold",
                            "simple",
                            "scarce"
                        ],
                        "ans": 3,
                        "rat": "信件隐藏的真相：寒冬残酷、食物\"匮乏\"。"
                    },
                    {
                        "opts": [
                            "it",
                            "them",
                            "her",
                            "you"
                        ],
                        "ans": 3,
                        "rat": "那一代人说\"我爱\"你\"\"的方式。"
                    },
                    {
                        "opts": [
                            "borrowed",
                            "brought",
                            "sent",
                            "saved"
                        ],
                        "ans": 2,
                        "rat": "十一年逐月\"寄\"回家的每一块钱。"
                    },
                    {
                        "opts": [
                            "work",
                            "wait",
                            "return",
                            "study"
                        ],
                        "ans": 3,
                        "rat": "铅笔小字：\"孩子们必须\"读书\"\"——下文妈妈是村里第一个大学生。"
                    },
                    {
                        "opts": [
                            "night",
                            "day",
                            "year",
                            "while"
                        ],
                        "ans": 3,
                        "rat": "for a long while 沉默良久。"
                    },
                    {
                        "opts": [
                            "letters",
                            "notebook",
                            "watch",
                            "photo"
                        ],
                        "ans": 2,
                        "rat": "打开盒子只为握一握那块冰凉的\"怀表\"。"
                    },
                    {
                        "opts": [
                            "heard",
                            "spoke",
                            "hid",
                            "wrote"
                        ],
                        "ans": 1,
                        "rat": "那个年代的男人很少\"说出\"这类话。"
                    },
                    {
                        "opts": [
                            "paper",
                            "lucky",
                            "posted",
                            "pocket"
                        ],
                        "ans": 2,
                        "rat": "爱经由铁路、经由\"寄出\"的钱旅行。"
                    },
                    {
                        "opts": [
                            "clock",
                            "speech",
                            "gift",
                            "song"
                        ],
                        "ans": 1,
                        "rat": "比任何\"言语/告白\"更持久。"
                    },
                    {
                        "opts": [
                            "loses",
                            "costs",
                            "tells",
                            "takes"
                        ],
                        "ans": 2,
                        "rat": "表不能报时，却\"诉说\"更好的东西：我从哪里来。"
                    }
                ]
            },
            "S4-2": {
                "title": "A Letter to My Hero",
                "text": "Our English teacher's assignment sounded simple: write a letter to a person you {1}, alive or dead, and explain how they changed you. Most of my classmates chose singers or football stars. I chose a woman I had never seen smile in photos: Marie Curie.\n\nMy choice began with a {2} last year, when I nearly quit the science club. My experiment had failed for the fifth time, and I told my teacher I was simply not {3} for science. Instead of comforting me, he handed me a biography. \"Meet someone,\" he said, \"whose lab had a leaking roof.\"\n\nThat night I read how Curie processed tons of rock in a broken shed to obtain one-tenth of a gram of radium; how she {4} the Nobel Prize twice in two different sciences, a record still unmatched; how, during the war, she drove X-ray vans to the front line herself, helping doctors {5} bullets in wounded soldiers.\n\nBut what struck me most was none of these. It was a choice she made: she and her husband {6} to patent radium. \"It belongs to the world,\" she said, giving up a fortune so that treatment could stay {7}. Genius may inspire respect; that decision earned something rarer — {8}.\n\nIn my letter, I confessed my five failures to her. Writing them down, I suddenly saw how {9} they looked beside her four years in the shed. I returned to the club the next week. This spring, our small invention — a water-saving tap — won a city {10}.\n\n\"You changed my definition of talent,\" my letter ended. \"I used to think it was something you {11}. Now I believe it is something you refuse to {12}.\" My teacher read the letter aloud in class. When he finished, my classmate who loved football stars raised his hand: \"Sir, can I {13} my letter?\"\n\nHeroes, our teacher said afterwards, are not people who make us feel {14} — they are people who make us feel capable. A real hero is a door, not a {15}.",
                "qs": [
                    {
                        "opts": [
                            "admire",
                            "know",
                            "fear",
                            "meet"
                        ],
                        "ans": 0,
                        "rat": "给你\"敬佩\"的人写信，作业要求。"
                    },
                    {
                        "opts": [
                            "prize",
                            "failure",
                            "book",
                            "dream"
                        ],
                        "ans": 1,
                        "rat": "选择居里夫人始于去年一次\"失败\"——实验第五次搞砸。"
                    },
                    {
                        "opts": [
                            "old",
                            "ready",
                            "paid",
                            "born"
                        ],
                        "ans": 3,
                        "rat": "not born for science：觉得自己天生不是学科学的料。"
                    },
                    {
                        "opts": [
                            "won",
                            "refused",
                            "missed",
                            "shared"
                        ],
                        "ans": 0,
                        "rat": "两获诺奖且跨两个学科——\"赢得\"，至今无人打破。"
                    },
                    {
                        "opts": [
                            "fire",
                            "count",
                            "stop",
                            "locate"
                        ],
                        "ans": 3,
                        "rat": "X 光车帮医生\"定位\"伤员体内的子弹。"
                    },
                    {
                        "opts": [
                            "agreed",
                            "refused",
                            "decided",
                            "failed"
                        ],
                        "ans": 1,
                        "rat": "最震撼的选择：\"拒绝\"为镭申请专利。"
                    },
                    {
                        "opts": [
                            "secret",
                            "affordable",
                            "modern",
                            "foreign"
                        ],
                        "ans": 1,
                        "rat": "放弃财富让治疗保持\"可负担\"。"
                    },
                    {
                        "opts": [
                            "money",
                            "love",
                            "fame",
                            "prizes"
                        ],
                        "ans": 1,
                        "rat": "天才赢得敬意，那个决定赢得更稀有的——\"爱戴\"。"
                    },
                    {
                        "opts": [
                            "heavy",
                            "real",
                            "small",
                            "many"
                        ],
                        "ans": 2,
                        "rat": "写下来才发现，五次失败在她棚屋四年面前多么\"渺小\"。"
                    },
                    {
                        "opts": [
                            "ticket",
                            "award",
                            "record",
                            "medal"
                        ],
                        "ans": 1,
                        "rat": "节水龙头小发明赢得市级\"奖项\"。"
                    },
                    {
                        "opts": [
                            "buy",
                            "have",
                            "find",
                            "lose"
                        ],
                        "ans": 1,
                        "rat": "曾以为天赋是你\"拥有\"的东西。"
                    },
                    {
                        "opts": [
                            "show",
                            "use",
                            "doubt",
                            "waste"
                        ],
                        "ans": 3,
                        "rat": "现在相信天赋是你拒绝\"浪费\"的东西。"
                    },
                    {
                        "opts": [
                            "read",
                            "burn",
                            "send",
                            "rewrite"
                        ],
                        "ans": 3,
                        "rat": "足球迷同学举手：我能\"重写\"我的信吗——感染力的证明。"
                    },
                    {
                        "opts": [
                            "happy",
                            "safe",
                            "young",
                            "small"
                        ],
                        "ans": 3,
                        "rat": "英雄不是让我们自觉\"渺小\"的人，与 capable 对比。"
                    },
                    {
                        "opts": [
                            "wall",
                            "star",
                            "mirror",
                            "prize"
                        ],
                        "ans": 0,
                        "rat": "真英雄是一扇门，不是一堵\"墙\"，点题金句。"
                    }
                ]
            },
            "S4-3": {
                "title": "The Medal in the Drawer",
                "text": "For a history project on \"living memory\", I was assigned to interview a veteran. That was how, one Saturday, I found myself in the small, tidy apartment of ninety-two-year-old Grandpa Xu, my recorder {1} on the table between us.\n\nHe answered my prepared questions {2}: dates, places, army units. But when I asked, \"What was the war really like?\", he was silent for so long that I thought he hadn't {3}. Then he stood, opened a drawer, and laid an old medal on the table — followed by a faded photo of nine young men, arms around each other, laughing at the {4}.\n\n\"Everyone asks about the medal,\" he said. \"Nobody asks about {5}.\" His finger moved across the photo, name by name. \"Da-Zhuang, gone at the river crossing. Xiao-Shan, gone that same winter...\" Of the nine, only he had {6} to see the peace they fought for.\n\n\"Are you proud of the medal?\" I asked quietly. He thought about it. \"Proud, yes. But medals are for the {7}. The dead only need us to remember they were young once, and afraid, and still went {8}.\" He told me they had all been under twenty, and that the bravest of them used to cry for his mother in his {9} — then guard the bridge alone the next morning.\n\nBefore I left, Grandpa Xu showed me his most precious {10}: not the medal, but a modern photo of a night market — crowds, lights, children eating candied fruit. \"Sometimes I walk there and just {11},\" he said. \"Noise, lights, nobody afraid. This is what they {12} for. Tell your classmates: peace is not quiet. Peace is this beautiful {13}.\"\n\nMy report won no prize, but on the last page my teacher wrote: \"Some homework is really a {14}.\" She was right. History, I finally understood, is not a subject; it is a debt of memory — and remembering is how the living {15} it.",
                "qs": [
                    {
                        "opts": [
                            "hidden",
                            "broken",
                            "left",
                            "running"
                        ],
                        "ans": 3,
                        "rat": "采访开始：录音笔在桌上\"运行\"。"
                    },
                    {
                        "opts": [
                            "angrily",
                            "smoothly",
                            "proudly",
                            "slowly"
                        ],
                        "ans": 1,
                        "rat": "准备好的问题他答得\"流畅\"：日期、地点、部队。"
                    },
                    {
                        "opts": [
                            "slept",
                            "agreed",
                            "heard",
                            "finished"
                        ],
                        "ans": 2,
                        "rat": "沉默太久，我以为他没\"听见\"。"
                    },
                    {
                        "opts": [
                            "medal",
                            "camera",
                            "war",
                            "sky"
                        ],
                        "ans": 1,
                        "rat": "九个年轻人搂着肩对着\"镜头\"大笑。"
                    },
                    {
                        "opts": [
                            "us",
                            "me",
                            "them",
                            "it"
                        ],
                        "ans": 2,
                        "rat": "人人问奖章，没人问\"他们\"——照片上的战友。"
                    },
                    {
                        "opts": [
                            "lived",
                            "fought",
                            "wanted",
                            "happened"
                        ],
                        "ans": 0,
                        "rat": "九人中只有他\"活着\"看到了和平。"
                    },
                    {
                        "opts": [
                            "brave",
                            "living",
                            "young",
                            "strong"
                        ],
                        "ans": 1,
                        "rat": "奖章是给\"活人\"的，与下文 the dead 对照。"
                    },
                    {
                        "opts": [
                            "home",
                            "anyway",
                            "first",
                            "back"
                        ],
                        "ans": 1,
                        "rat": "他们也害怕，但\"依然\"上了战场（still went anyway）。"
                    },
                    {
                        "opts": [
                            "letters",
                            "sleep",
                            "twenties",
                            "songs"
                        ],
                        "ans": 1,
                        "rat": "最勇敢的那个会在\"梦里\"哭着喊妈妈——次日清晨独守桥头。"
                    },
                    {
                        "opts": [
                            "possession",
                            "memory",
                            "secret",
                            "weapon"
                        ],
                        "ans": 0,
                        "rat": "最珍贵的\"收藏\"不是奖章，是夜市照片。"
                    },
                    {
                        "opts": [
                            "cry",
                            "wait",
                            "listen",
                            "shop"
                        ],
                        "ans": 2,
                        "rat": "有时走到那里只是\"听一听\"：喧闹、灯光、无人恐惧。"
                    },
                    {
                        "opts": [
                            "died",
                            "paid",
                            "looked",
                            "asked"
                        ],
                        "ans": 0,
                        "rat": "这就是他们\"以生命换来\"的（what they died for）。"
                    },
                    {
                        "opts": [
                            "silence",
                            "light",
                            "dream",
                            "noise"
                        ],
                        "ans": 3,
                        "rat": "\"和平不是安静，和平是这美丽的\"喧嚣\"\"，点题金句。"
                    },
                    {
                        "opts": [
                            "burden",
                            "game",
                            "test",
                            "gift"
                        ],
                        "ans": 3,
                        "rat": "老师批语：有些作业其实是一份\"礼物\"。"
                    },
                    {
                        "opts": [
                            "forget",
                            "count",
                            "avoid",
                            "repay"
                        ],
                        "ans": 3,
                        "rat": "历史是记忆之债，铭记是生者\"偿还\"之道。"
                    }
                ]
            },
            "S4-4": {
                "title": "One Village, Many Flags",
                "text": "The international youth camp placed six of us in one cabin: a Kenyan, a Brazilian, a German, two Thais and me. Our first task sounded impossible — design and build a working water filter in five days, for the camp's \"Global Challenge\" {1}.\n\nDay one nearly ended us. Lucas wanted to start building {2}; Anna insisted on a complete plan first. Waan spoke little English and stayed {3}, while I, afraid of conflict, agreed with everyone in turn — which helped {4}. By evening we had two half-plans, zero filters and one big {5}.\n\nThe turnaround came from Kioko. He gathered us in a circle and set down a rule from his grandmother's village: one stick speaks. \"Whoever holds the stick talks; the rest {6}. The stick makes no one big, no one {7}.\" It sounded childish. It worked like {8}. Forced to listen, we discovered Waan wasn't shy at all — she was our only member who had actually {9} a sand filter, back home after the floods.\n\nWith Waan's experience, Anna's plan, Lucas's quick hands and Kioko's stick, the pieces finally {10}. I found my role too: translating not languages, but tempers — the bridge between \"do it now\" and \"think it {11}\".\n\nOur filter finished second. Standing under six flags at the closing ceremony, I realized the {12} had designed the task on purpose: no single nation's method could win it {13}.\n\nOn my last night, Kioko gave me the stick as a gift. It lies on my desk now, and I brought its rule to our class meetings, where it quietly {14} miracles every week. The world's problems — water, climate, peace — are all group projects. And the first step of every group project, I learned in that cabin, is the same: pass the stick, and truly {15}.",
                "qs": [
                    {
                        "opts": [
                            "prize",
                            "event",
                            "exam",
                            "story"
                        ],
                        "ans": 1,
                        "rat": "露营的\"全球挑战\"活动项目。"
                    },
                    {
                        "opts": [
                            "later",
                            "slowly",
                            "immediately",
                            "alone"
                        ],
                        "ans": 2,
                        "rat": "卢卡斯要\"立刻\"动手，与安娜的先规划冲突。"
                    },
                    {
                        "opts": [
                            "angry",
                            "busy",
                            "happy",
                            "silent"
                        ],
                        "ans": 3,
                        "rat": "英语不多的宛保持\"沉默\"，伏笔。"
                    },
                    {
                        "opts": [
                            "everyone",
                            "a little",
                            "a lot",
                            "nobody"
                        ],
                        "ans": 3,
                        "rat": "我轮流附和每个人——这\"谁也帮不了\"，反讽。"
                    },
                    {
                        "opts": [
                            "idea",
                            "dinner",
                            "plan",
                            "argument"
                        ],
                        "ans": 3,
                        "rat": "一天下来：两个半截方案、零个过滤器、一场大\"争吵\"。"
                    },
                    {
                        "opts": [
                            "leave",
                            "vote",
                            "listen",
                            "laugh"
                        ],
                        "ans": 2,
                        "rat": "持棍者说话，其余人\"倾听\"。"
                    },
                    {
                        "opts": [
                            "loud",
                            "small",
                            "wrong",
                            "last"
                        ],
                        "ans": 1,
                        "rat": "木棍让没人变大、也没人变\"小\"——平等发言。"
                    },
                    {
                        "opts": [
                            "magic",
                            "a toy",
                            "a game",
                            "a rule"
                        ],
                        "ans": 0,
                        "rat": "听起来幼稚，效果却如\"魔法\"。"
                    },
                    {
                        "opts": [
                            "built",
                            "drawn",
                            "seen",
                            "sold"
                        ],
                        "ans": 0,
                        "rat": "宛是唯一真正\"造过\"沙滤器的人——洪水后在家乡。"
                    },
                    {
                        "opts": [
                            "fitted",
                            "broke",
                            "fell",
                            "moved"
                        ],
                        "ans": 0,
                        "rat": "各人所长拼合，碎片终于\"咬合\"（fitted together）。"
                    },
                    {
                        "opts": [
                            "over",
                            "twice",
                            "through",
                            "out"
                        ],
                        "ans": 2,
                        "rat": "think it through 想透彻，与 do it now 对照。"
                    },
                    {
                        "opts": [
                            "teachers",
                            "parents",
                            "winners",
                            "organizers"
                        ],
                        "ans": 3,
                        "rat": "\"主办方\"有意如此设计任务。"
                    },
                    {
                        "opts": [
                            "fast",
                            "alone",
                            "again",
                            "fairly"
                        ],
                        "ans": 1,
                        "rat": "任何单一国家的方法都无法\"独自\"取胜，主旨句。"
                    },
                    {
                        "opts": [
                            "sells",
                            "needs",
                            "hides",
                            "works"
                        ],
                        "ans": 3,
                        "rat": "木棍规则每周在班会上\"创造\"奇迹（works miracles）。"
                    },
                    {
                        "opts": [
                            "win",
                            "listen",
                            "talk",
                            "build"
                        ],
                        "ans": 1,
                        "rat": "合作第一步：传出木棍，真正\"倾听\"，点题。"
                    }
                ]
            },
            "S4-5": {
                "title": "Sixty Seconds From Reality",
                "text": "The VR lab finally opened to students last month, and I booked the first {1}. As a game lover, I expected fun. I did not expect a {2}.\n\nThe program was called \"A Day in Her Shoes\". The headset went on, the world went dark, and when light returned I was — someone {3}. In the mirror stood a girl with a walking stick, one leg in a metal brace. My session: get to a third-floor classroom in ten {4}.\n\nIt sounded easy. It was not. The virtual staircase, which I would normally jump up two steps at a time, now felt like a {5}. Each step demanded planning; each landing, a rest. Classmates in the simulation rushed past; a few turned to {6}, which somehow hurt more than the climbing. When the elevator showed \"Out of {7}\", I stood before it with a helplessness I had never felt in any exam. I reached the classroom four minutes {8}, palms sweating inside gloves that weren't real.\n\nTaking off the headset, I sat quietly for a long time. The lab teacher nodded: \"Everyone's first minute back is {9}.\"\n\nThe next Monday, changes began — small ones. I noticed our school's only ramp was blocked by {10} bicycles, and got the student union to clear it. I stopped using the phrase \"walks like a penguin\" about a boy in Grade One. When my little cousin laughed at a man limping in the park, I didn't scold her; I simply said, \"Someday I'll show you a {11}.\"\n\nPeople argue about whether technology brings us closer or drives us {12}. I think it is a tool, and like all tools it {13} the hand that holds it. The same headset can waste your hours or lend you another person's {14} for sixty seconds. Choose the second. Some machines entertain us; the best ones {15} us.",
                "qs": [
                    {
                        "opts": [
                            "slot",
                            "seat",
                            "game",
                            "row"
                        ],
                        "ans": 0,
                        "rat": "预订了第一个\"时段\"（slot）。"
                    },
                    {
                        "opts": [
                            "prize",
                            "friend",
                            "story",
                            "lesson"
                        ],
                        "ans": 3,
                        "rat": "期待娱乐，没想到迎来一堂\"课\"。"
                    },
                    {
                        "opts": [
                            "famous",
                            "else",
                            "taller",
                            "new"
                        ],
                        "ans": 1,
                        "rat": "灯光亮起，我成了\"另一个人\"（someone else）。"
                    },
                    {
                        "opts": [
                            "minutes",
                            "steps",
                            "ways",
                            "hours"
                        ],
                        "ans": 0,
                        "rat": "任务：十\"分钟\"内到三楼教室。"
                    },
                    {
                        "opts": [
                            "river",
                            "game",
                            "dream",
                            "mountain"
                        ],
                        "ans": 3,
                        "rat": "平时一步两级的楼梯，如今像一座\"山\"。"
                    },
                    {
                        "opts": [
                            "help",
                            "wave",
                            "stare",
                            "smile"
                        ],
                        "ans": 2,
                        "rat": "有人回头\"盯着看\"——比爬楼更刺痛。"
                    },
                    {
                        "opts": [
                            "Service",
                            "Order",
                            "Time",
                            "Reach"
                        ],
                        "ans": 0,
                        "rat": "电梯显示\"停止\"服务\"\"（Out of Service）。"
                    },
                    {
                        "opts": [
                            "early",
                            "late",
                            "ago",
                            "ahead"
                        ],
                        "ans": 1,
                        "rat": "迟到四分钟才赶到教室。"
                    },
                    {
                        "opts": [
                            "happy",
                            "angry",
                            "quiet",
                            "busy"
                        ],
                        "ans": 2,
                        "rat": "摘下头显后每个人的第一分钟都是\"沉默的\"。"
                    },
                    {
                        "opts": [
                            "broken",
                            "new",
                            "parked",
                            "stolen"
                        ],
                        "ans": 2,
                        "rat": "唯一的坡道被乱\"停\"的自行车堵住。"
                    },
                    {
                        "opts": [
                            "photo",
                            "game",
                            "trick",
                            "machine"
                        ],
                        "ans": 3,
                        "rat": "不说教，只说：改天带你看一台\"机器\"——那台VR。"
                    },
                    {
                        "opts": [
                            "crazy",
                            "forward",
                            "apart",
                            "home"
                        ],
                        "ans": 2,
                        "rat": "科技拉近我们还是使我们\"疏远\"（drives us apart）。"
                    },
                    {
                        "opts": [
                            "follows",
                            "bites",
                            "serves",
                            "warms"
                        ],
                        "ans": 2,
                        "rat": "工具\"服务\"于持它的手——中性论。"
                    },
                    {
                        "opts": [
                            "eyes",
                            "voice",
                            "legs",
                            "name"
                        ],
                        "ans": 2,
                        "rat": "同一台头显可借你他人的\"双腿\"六十秒，呼应剧情。"
                    },
                    {
                        "opts": [
                            "entertain",
                            "watch",
                            "teach",
                            "free"
                        ],
                        "ans": 2,
                        "rat": "最好的机器\"教育\"我们，点题收尾。"
                    }
                ]
            }
        };

        // ==========================================
        // 3.48 七选五训练（35 单元 × 5 空 × 7 选项；ans=正确选项下标，rats 讲解定位钩子）
        // ==========================================
        const SEVEN_DB = {
            'B1-1': { title: 'Settling into Senior High', text: "Starting senior high school can feel like moving to a new city. {1} The good news is that a few simple habits will make the change much easier.\n\nFirst, get organized before you feel lost. {2} Checking it each evening takes two minutes and saves hours of panic.\n\nSecond, don't wait for friendship to find you. {3} A simple question about homework can open a conversation.\n\nThird, expect harder lessons and slower progress at the beginning. {4} Ask teachers early, before small holes become deep ones.\n\nFinally, protect your sleep and your mood. {5} After all, the goal of Grade One is not to win every race, but to become a runner who can finish all three years.", options: ["Write down every day's homework and test dates in one small notebook.", 'Everything is unfamiliar — the building, the pace, even your place among classmates.', 'Turn to the classmate beside you and introduce yourself first.', "This doesn't mean you are less clever; it means the game has changed.", 'A tired brain learns nothing, and a bad mood doubles every difficulty.', 'Senior high subjects are actually much easier than junior ones.', 'Making friends online is safer than talking to classmates.'], ans: [1, 0, 2, 3, 4], rats: ['话题词钩：上文比喻"搬进新城市"，"一切都陌生"承接比喻；下文 The good news 转折。', '话题词钩：本段讲 get organized，"记在小本上"是具体做法；下文 it 指代这个本子。', '逻辑钩：上句说"别等友谊来找你"，主动自我介绍是对应行动；下文"问作业"举例。', '代词钩：This 指代上句"进步慢"；安慰句后接"早问老师"的建议。', '逻辑钩：本段讲睡眠心情，该句给出"为什么要保护"的理由。'] },
            'B1-2': { title: 'Packing Smart for a Trip', text: "Experienced travellers all agree on one rule: pack light. {1} Here is how to do it without leaving anything important behind.\n\nStart with a list days before you leave. {2} Cross items off only when they are actually in the bag.\n\nNext, choose clothes that work together. {3} Three tops and two trousers can make six different outfits.\n\nRoll, don't fold. Rolled clothes take less space and wrinkle less. {4}\n\nFinally, leave some room empty. {5} Your shoulders — and the gifts you buy on the way — will thank you.", options: ['Put heavy things like shoes at the bottom, near the wheels.', 'A bag half full at departure is a bag exactly full on return.', 'Write it on your phone so you can add things whenever they come to mind.', 'Stick to two or three colours so everything matches everything.', 'A heavy suitcase can turn a dream holiday into a moving day.', 'Expensive suitcases always protect clothes better.', 'Never travel without at least four pairs of shoes.'], ans: [4, 2, 3, 0, 1], rats: ['逻辑钩：上句提出"轻装"规则，该句解释为什么——重箱子毁掉假期；下文 how to do it 承接。', '代词钩：下文 it 指代这份清单；"随时想到随时加"呼应 days before。', '话题词钩：本段讲衣服搭配，"限定两三种颜色"是方法；下文举例三上衣两裤子。', '话题词钩：本段讲装箱技巧，鞋子放底部承接"卷衣服"的空间话题。', '逻辑钩：本段讲"留空间"，该句幽默点明出发半空=返程正满，呼应下文买礼物。'] },
            'B1-3': { title: 'Making Exercise a Habit', text: "Everyone knows exercise is good for us, yet gyms are full in January and empty by March. {1}\n\nThe first secret is to start embarrassingly small. {2} Two minutes sounds useless, but it builds the habit loop that twenty ambitious minutes cannot.\n\nSecond, tie exercise to a fixed signal. {3} The signal does the remembering, so your willpower doesn't have to.\n\nThird, prepare the night before. Leaving your running shoes by the door {4}\n\nLast, track your chain of days on a calendar. {5} Protect the chain, and the chain will protect your health.", options: ['For example, always stretch right after brushing your teeth.', 'The problem is not knowledge; it is keeping going.', 'Promise yourself just two minutes of movement a day.', 'removes the biggest barrier of all: getting started.', 'Each cross you draw makes you less willing to break the line.', 'Expensive equipment is the key to a lasting habit.', 'Morning exercise burns more fat than evening exercise.'], ans: [1, 2, 0, 3, 4], rats: ['逻辑钩：一月满三月空的现象后需要点出问题——难在坚持，不在懂道理。', '话题词钩：本段 secret 是"从小得难为情开始"，"每天只承诺两分钟"是具体化；下文 Two minutes 直接呼应。', '关联词钩：下文 The signal 需要先出现一个信号的例子——"刷牙后拉伸"。', '语法钩：空前是主语 Leaving your shoes...，需要谓语补全句子——"移除最大障碍"。', '代词钩：上句说在日历上画链条，"每画一个叉"承接；下文 the chain 重复。'] },
            'B1-4': { title: 'When the Ground Shakes', text: "Earthquakes strike without warning, but preparation turns panic into action. {1}\n\nIf you are indoors, remember three words: drop, cover, hold. {2} Stay away from windows, whose glass is the most common cause of injury.\n\nOnce the shaking stops, leave by the stairs. {3} It may lose power at any moment and become a trap.\n\nIf you are outdoors, the rule reverses: stay in the open. {4}\n\nFinally, prepare before the next one. Keep a family bag with water, a torch and first-aid items. {5} Practising them twice a year makes the real thing feel familiar.", options: ['Never use the lift, however long the queue on the stairs is.', 'Get under a solid desk, protect your head, and hold on until the shaking stops.', 'Knowing what to do in the first ten seconds can save your life.', 'Move away from buildings, trees and power lines, which may fall.', 'Agree on a meeting point in case family members get separated.', 'Most earthquakes happen only in winter.', 'Running downstairs during the shaking is the fastest way out.'], ans: [2, 1, 0, 3, 4], rats: ['逻辑钩：开头总起后需要点明"为什么要准备"——头十秒的应对能救命。', '话题词钩：drop, cover, hold 三个词需要展开解释——钻桌下、护头、抓稳。', '话题词钩：本段讲走楼梯，对应禁忌是"绝不用电梯"；下文 It 指电梯。', '逻辑钩：户外规则"待在空旷处"的具体化——远离会倒的建筑、树、电线。', '话题词钩：本段讲提前准备，约定集合点与应急包并列；下文 them 指这些安排。'] },
            'B1-5': { title: 'Learning a Language Without Leaving Home', text: "People often say the only way to master a language is to live abroad. {1} With today's tools, your bedroom can be a small immersion camp.\n\nSurround yourself with the language first. {2} Your brain starts picking up rhythm and common words without effort.\n\nNext, speak from day one, even alone. {3} It feels silly for a week; it builds fluency for years.\n\nThen find a language partner online. {4} You teach them Chinese for half an hour; they teach you English for another.\n\nFinally, accept mistakes as bricks, not walls. {5} The learners who advance fastest are simply the ones who collect corrections happily.", options: ['Describe what you are doing while cooking, or retell today\'s events in the shower.', 'Change your phone language, and play English podcasts during breakfast.', 'Exchange is the fairest school: both sides are teacher and student.', 'That advice is discouraging — and, happily, no longer true.', 'Every error you make and fix is one you will probably never repeat.', 'Grammar books are useless and should be thrown away.', 'Only children can really learn a foreign language well.'], ans: [3, 1, 0, 2, 4], rats: ['转折钩：上句是"必须出国"的老说法，空后 With today\'s tools 唱反调——该句否定老建议。', '话题词钩：本段讲"让语言包围你"，改手机语言、听播客是具体做法。', '话题词钩：本段讲"从第一天就开口"，做饭时描述、洗澡时复述是"独自说"的例子；下文 It feels silly 呼应。', '代词钩：上句说找语言伙伴，"互为师生"解释交换机制；下文半小时中文半小时英文展开。', '话题词钩：本段讲"错误是砖不是墙"，该句解释为什么——改过的错不再犯。'] },
            'B2-1': { title: 'Why Old Buildings Matter', text: "In many growing cities, old streets disappear overnight, replaced by glass towers. Some people cheer the progress. {1}\n\nOld buildings are more than bricks. {2} Tear it down, and the story goes with it.\n\nThey also make cities different from one another. {3} Its old quarters are what make a city recognizable — and worth visiting.\n\nProtecting them, however, does not mean freezing them. {4} A hundred-year-old factory can live again as a bookshop or a gallery.\n\nThe choice is not between the past and the future. {5} A city wise enough to keep its memory is usually wise enough to plan its tomorrow.", options: ['The best protection is often careful new use.', 'Each carries the story of the people who lived, worked and dreamed inside it.', 'Others, however, feel that something precious is being lost.', 'Seen from a plane, modern business centres look almost the same everywhere.', 'It is between a city with a soul and a city without one.', 'Old houses are always colder and should be abandoned.', 'Glass towers never bring any benefit to a city.'], ans: [2, 1, 3, 0, 4], rats: ['转折钩：Some people cheer 后需要 Others 对照——典型的观点对立结构。', '逻辑钩：上句说老建筑不只是砖，该句说明"是什么"——承载故事；下文 the story 重复。', '逻辑钩：本段讲城市辨识度，该句给反例——现代商务区千城一面；下文 old quarters 对比。', '转折钩：上句说保护≠冻结，该句给出正解——善用；下文旧厂房变书店举例。', '代词钩：上句否定"过去 vs 未来"的二选一，该句给出真正的选择——有无灵魂。'] },
            'B2-2': { title: 'Helping City Wildlife', text: "You don't need a jungle to meet wild animals; balconies and parks are full of small neighbours. {1}\n\nStart with water, not food. {2} A shallow dish, refreshed daily, helps birds through hot days better than any bread.\n\nSpeaking of bread — please put it away. {3} If you want to feed birds, buy proper seed mixes instead.\n\nMake your windows visible. {4} A few stickers on the glass can save dozens of small lives a year.\n\nFinally, learn to leave \"orphans\" alone. {5} Watch from a distance first; its parents are usually nearby, waiting for you to leave.", options: ['Human food fills their stomachs but starves their bodies.', 'Feeding them wrongly, however, often harms the very animals we love.', 'Birds cannot see clean glass and fly into it at full speed.', 'A young bird on the ground is usually learning to fly, not abandoned.', 'Clean water is the gift city animals need most and receive least.', 'All wild animals in cities carry dangerous diseases.', 'Cats should be encouraged to hunt more birds.'], ans: [1, 4, 0, 2, 3], rats: ['转折钩：开头说处处有野生邻居，however 转折——好心喂错反而害了它们，引出全文主题。', '话题词钩：本段主题 water not food，该句解释水最缺；下文 shallow dish 具体化。', '话题词钩：本段劝收起面包，该句给理由——填肚子却饿身体（营养空洞）。', '逻辑钩：本段讲"让窗户可见"，该句解释为什么——鸟看不见玻璃会撞；下文贴纸是对策。', '逻辑钩：本段讲别捡"孤儿"，该句纠正误解——落地幼鸟在学飞；下文"父母在附近"呼应。'] },
            'B2-3': { title: 'Staying Safe Online', text: "The Internet gives teenagers a world of chances — and a world of traps. {1}\n\nGuard your personal information like your house key. {2} Once posted, a photo of your school badge or ticket can travel anywhere.\n\nUse strong and different passwords. {3} If one account leaks, the rest stay safe.\n\nThink before you believe. {4} Check the source, the date and whether other reliable sites say the same.\n\nFinally, remember that real friends knock on the front door. {5} Trust is built slowly offline — and it should be built even more slowly online.", options: ['A stranger who asks for secrets after three days of chatting is not a friend but a fisherman.', 'Shocking \"news\" spreads six times faster than true news.', 'Learning a few safety habits costs an afternoon; ignoring them can cost much more.', 'Your birthday, address and school name together are enough for a stranger to find you.', 'One key for every lock means one theft opens every door.', 'The Internet is too dangerous for students to use at all.', 'Posting more photos makes your account look more popular.'], ans: [2, 3, 4, 1, 0], rats: ['逻辑钩：机会与陷阱并提后，该句点明学安全习惯的性价比，总起全文。', '话题词钩：本段讲保护个人信息，该句列举生日地址校名的组合风险；下文校徽照片呼应。', '比喻钩：本段是密码=钥匙的比喻，"一把钥匙开所有锁"承接；下文"一个泄露其余安全"对照。', '话题词钩：本段讲"先思考再相信"，该句给数据——耸动假消息传播快六倍。', '比喻钩：上句"真朋友敲前门"，该句用"渔夫"比喻网上套近乎的陌生人。'] },
            'B2-4': { title: 'How to Really Visit a Museum', text: "Most people \"do\" a museum the way they do a supermarket: walk every aisle, glance at everything, remember nothing. {1}\n\nBefore you go, pick just one hall or three objects you want to meet. {2} Depth beats distance in a museum every time.\n\nStand still longer than feels natural. {3} Give one painting three quiet minutes and it starts talking back.\n\nRead the object, then the label. {4} Your own questions make the answers stick.\n\nOn the way out, buy nothing yet — sit for five minutes instead. {5} That short review turns a nice afternoon into a lasting memory.", options: ['Most visitors give each artwork less time than a traffic light gives cars.', 'Ask yourself what it is, who used it, why it survived — before the text tells you.', 'A museum rewards the slow visitor and punishes the hurried one.', 'Close your eyes and try to \"see\" the one thing that impressed you most.', 'Seeing less, strangely, means remembering more.', 'The gift shop is the most important hall of any museum.', 'Photographing every object is the best way to study them.'], ans: [2, 4, 0, 1, 3], rats: ['比喻钩：超市式逛法被否定后，该句点出博物馆的规律——奖励慢惩罚快，总起。', '逻辑钩：上句建议只挑一个厅/三件展品，该句给出悖论式理由——看得少记得多。', '话题词钩：本段讲"站得比自然更久"，该句用红绿灯类比多数人停留之短；下文"三分钟"呼应。', '话题词钩：本段讲先看展品再看标签，该句展开"先自问"的问题清单。', '逻辑钩：本段讲出馆前坐五分钟，该句给出这五分钟做什么——闭眼回放最深印象。'] },
            'B2-5': { title: 'What Music Does to Us', text: "Long before writing existed, every human tribe already had songs. {1} Modern science is now explaining what our ancestors simply felt.\n\nMusic moves the body without permission. {2} That is why gyms rarely train in silence.\n\nIt also carries feelings words cannot hold. {3} Three minutes of the right song can say what a whole letter fails to.\n\nMusic glues people together, too. Singing in a group releases trust chemicals in the brain. {4}\n\nBest of all, music is medicine with no side effects. {5} Next time stress rises, remember: the cheapest therapy in the world is already in your pocket.", options: ['A steady beat makes hearts sync and feet tap before we even notice.', 'Hospitals now use it to lower pain and calm patients before operations.', 'That may be why armies march to drums and fans sing as one crowd.', 'This is hardly an accident: music seems wired into human nature.', 'When words end, as one composer put it, music begins.', 'Only trained musicians can truly enjoy music.', 'Loud music is always harmful and should be banned.'], ans: [3, 0, 4, 2, 1], rats: ['逻辑钩：所有部落都有歌的事实后，该句下判断——音乐写进人性；下文"科学正在解释"承接。', '话题词钩：本段讲音乐驱动身体，该句具体化——心跳同步、脚打拍子；下文健身房呼应。', '引用钩：本段讲音乐承载言语外的情感，作曲家名言"言语尽处音乐始"点题。', '代词钩：上句说合唱释放信任激素，That 承接并举例——军队随鼓行军、球迷齐唱。', '话题词钩：本段讲音乐是无副作用的药，医院用它镇痛安神是证据；下文 therapy 呼应。'] },
            'B3-1': { title: 'Festivals: More Than a Day Off', text: "Ask students what festivals mean, and many will answer: no school. {1} Behind every lantern and every mooncake lies something a calendar cannot show.\n\nFestivals are clocks of the seasons. {2} Our ancestors read the year through them, planting and resting by their rhythm.\n\nThey are also glue for families. {3} The dinner table on those evenings holds more members than on any other night of the year.\n\nFestivals train memory, too. Each custom is a story in disguise. {4}\n\nSo this year, before enjoying the holiday, try one small thing. {5} You may find the festival suddenly means far more than a day off.", options: ['Spring Festival opens the year, and Mid-Autumn marks the harvest moon.', 'Ask the oldest person in your family what the custom was like in their childhood.', 'That answer is understandable — but it misses the best part.', 'No matter how far people work, they cross the country to sit together on these nights.', 'Eating zongzi quietly retells a poet\'s story from two thousand years ago.', 'Festivals should be replaced by longer summer holidays.', 'Shopping discounts are the real centre of modern festivals.'], ans: [2, 0, 3, 4, 1], rats: ['转折钩：学生答"放假"之后，该句先让步再转折——错过了最好的部分；下文"日历显示不了"承接。', '话题词钩：本段讲节日是季节之钟，春节开年、中秋标记收获月是展开；下文"祖先据此耕作"呼应。', '话题词钩：本段讲节日粘合家庭，"跨越千里回来同坐"具体化；下文餐桌人最多呼应。', '话题词钩：上句说习俗是伪装的故事，吃粽子讲诗人故事是例证。', '逻辑钩：结尾行动建议——问家中长辈儿时的习俗；下文"意义远超放假"收束。'] },
            'B3-2': { title: 'Your First Step into Volunteering', text: "Many teenagers want to volunteer but never start. The reason is rarely laziness. {1}\n\nBegin smaller than you think. {2} An hour a month at a book corner counts; so does reading to one child.\n\nChoose by interest, not by image. {3} A dog lover cleaning shelters will outlast a hero chasing praise.\n\nBe reliable before being brilliant. Organizations run on people who show up. {4}\n\nFinally, reflect on what you receive. Volunteering is never one-way. {5} That discovery, volunteers say, is the real payment.", options: ['Match the work to what you already love doing.', 'They simply believe helping requires huge time and special skills.', 'A small promise kept beats a grand one broken.', 'You give hours, and get back skills, friends and a clearer sense of who you are.', 'Kindness has no minimum size.', 'Volunteering is only for students with top grades.', 'Always pick the job that looks best on a report.'], ans: [1, 4, 0, 2, 3], rats: ['逻辑钩：不是懒惰，那是什么？该句给出真原因——误以为需要大量时间和特殊技能。', '话题词钩：本段讲"从小开始"，"善意没有最小尺寸"点题；下文每月一小时举例。', '话题词钩：本段讲按兴趣选择，该句是原则句；下文爱狗者对比逐名者。', '逻辑钩：上句说组织靠"出现的人"运转，该句用对句总结——守住小承诺胜过打破大承诺。', '代词钩：上句说志愿从不是单向的，该句展开你付出什么、收回什么；下文 That discovery 指代。'] },
            'B3-3': { title: 'Making Friends Across Cultures', text: "A new classmate from another country can feel like a puzzle. {1} A few habits turn that distance into discovery.\n\nStart with curiosity, not assumptions. {2} Questions asked with a smile are welcome almost everywhere.\n\nShare, don't just study. Friendship is not fieldwork. {3}\n\nExpect awkward moments — and laugh at them together. {4} Treated lightly, they become the funny stories you retell for years.\n\nGive the friendship time. Deep trust crosses cultures more slowly than jokes do. {5} One day you will notice the \"foreign\" friend has simply become — a friend.", options: ['Invite them into your world too: your snacks, your slang, your favourite corner of the city.', 'You will misread signals; they will misuse words.', 'Instead of guessing what their culture \"must\" be like, ask them about real life at home.', 'Keep showing up through festivals, exams and ordinary Tuesdays.', 'Different languages, different habits — where do you even begin?', 'Avoid asking foreign classmates any questions at all.', 'True friendship is only possible within one\'s own culture.'], ans: [4, 2, 0, 1, 3], rats: ['设问钩：puzzle 之后该句用疑问具体化困惑——语言习惯都不同，从哪开始？下文"几个习惯"作答。', '话题词钩：本段讲好奇而非预设，该句对照——别猜"必定如何"，直接问真实生活。', '逻辑钩：上句说友谊不是田野调查（只观察），该句给出对策——把对方请进你的世界。', '话题词钩：本段讲尴尬时刻，该句具体化——你会错读信号、他会用错词；下文"变成笑谈"呼应。', '话题词钩：本段讲给时间，"节日、考试、平常的周二都在场"是时间的具体化。'] },
            'B3-4': { title: 'A Beginner\'s Guide to Stargazing', text: "The night sky is the oldest free show on Earth, yet most of us have never really watched it. {1}\n\nFirst, escape the light. {2} Even a city park is twice as good as a bright street.\n\nSecond, give your eyes time. {3} Look at your phone once, and the clock restarts.\n\nStart naming what you see. Begin with the Moon, then the brightest \"stars\" that do not twinkle — planets. {4}\n\nFinally, make it a habit, not an event. {5} The sky changes all year; watching it slowly is like reading one great book a season.", options: ['They need about twenty minutes in darkness to reach full power.', 'A free star map app can turn confusing dots into old friends.', 'Getting started needs no telescope — only eyes, patience and a dark corner.', 'The farther you get from city lights, the deeper the sky becomes.', 'Fifteen minutes on every clear Friday beats one grand trip a year.', 'Stars can only be seen properly through expensive equipment.', 'The Moon is actually brighter than the Sun.'], ans: [2, 3, 0, 1, 4], rats: ['逻辑钩：总起句后点明门槛之低——不需要望远镜，只要眼睛耐心和黑暗角落。', '话题词钩：本段讲逃离灯光，"离灯越远天越深"点题；下文公园对比亮街呼应。', '代词钩：本段讲给眼睛时间，该句说明需要约二十分钟暗适应；下文"看一眼手机重新计时"呼应。', '话题词钩：本段讲命名所见，星图 App 把困惑的点变老朋友是工具支持。', '逻辑钩：本段讲习惯而非事件，"每个晴朗周五十五分钟胜过一年一次盛大出行"对照点题。'] },
            'B3-5': { title: 'Pocket Money That Teaches', text: "Pocket money is many students' first economy, and how you handle it now shapes habits for life. {1}\n\nGive every yuan a name. {2} Money without a plan tends to vanish without a trace.\n\nPay yourself first. {3} Saving what is left over usually means saving nothing.\n\nWait before you want. For anything beyond daily costs, apply the three-day rule. {4}\n\nKeep a simple record, even just three lines a week. {5} Numbers do not judge you; they simply show you who you are becoming.", options: ['The moment money arrives, move a fixed share into savings — then spend the rest freely.', 'If you still want it after seventy-two hours, it may be worth it; most wishes quietly die by then.', 'Decide on paper what portions go to spending, saving and sharing.', 'The good news: managing it well is a skill, not a talent.', 'Reviewing where money actually went surprises almost everyone the first time.', 'Borrowing from classmates is the best way to buy sooner.', 'Spending everything quickly proves you are generous.'], ans: [3, 2, 0, 1, 4], rats: ['逻辑钩：总起"塑造一生习惯"后，好消息转折——理财是技能不是天赋，人人可学。', '话题词钩：本段"给每一元命名"，纸上分配花/存/分享三份是具体化；下文"没计划的钱消失"对照。', '话题词钩：本段 Pay yourself first，到账先转固定比例进储蓄是定义；下文"剩下才存=存不下"对照。', '话题词钩：本段三天法则，"七十二小时后还想要"是规则展开；多数愿望悄悄死掉。', '逻辑钩：本段讲记账，该句说明作用——第一次复盘去向人人惊讶；下文"数字不评判"承接。'] },
            'S1-1': { title: 'Setting Goals That Actually Work', text: "Every January, notebooks fill with resolutions; every February, they close. {1}\n\nMake the goal specific enough to photograph. {2} A camera could capture the second; it could never capture the first.\n\nAttach a number and a date. \"Read more\" is a wish. {3}\n\nBreak it until it fits in a day. A yearly goal is steered weekly and won daily. {4}\n\nFinally, prepare for the broken day — it will come. {5} Champions, one coach said, are simply people whose restarts outnumber their breakdowns.", options: ['\"Read twelve books by December\" is a plan.', 'Ask what today\'s smallest possible step is, and do that first.', 'The difference between dreamers and achievers is usually not effort but design.', 'Missing once is an accident; missing twice is the start of a new habit — restart within a day.', '\"Get fit\" is a fog; \"jog fifteen minutes before breakfast\" is a picture.', 'Telling nobody about your goal guarantees success.', 'Goals about study matter more than goals about health.'], ans: [2, 4, 0, 1, 3], rats: ['逻辑钩：一月写二月合的现象后，该句诊断病因——差别在设计不在努力，总起全文。', '比喻钩：本段"具体到能拍照"，雾 vs 画面的对照句点题；下文 camera 直接呼应。', '对照钩：上句"read more 是愿望"，该句补对仗下联——十二本书+期限是计划。', '话题词钩：本段讲拆到一天以内，"今天最小的一步"是操作方法。', '话题词钩：本段讲准备破功日，"错一次是意外错两次是新习惯"给出重启规则；下文 restarts 呼应。'] },
            'S1-2': { title: 'Skills the Future Cannot Replace', text: "Machines now write, drive and diagnose. Students naturally ask: what should we learn that will still matter? {1}\n\nLearn to learn — fast. Knowledge expires, but the skill of gaining it never does. {2}\n\nStrengthen what machines lack. {3} These \"soft\" abilities are proving to be the hardest to automate.\n\nGo deep somewhere. A shallow knowledge of everything is exactly what machines already offer. {4}\n\nAbove all, stay a question-asker. {5} In a world where answers are cheap, the person holding the right question owns the compass.", options: ['Empathy, teamwork and the courage to make judgement calls remain stubbornly human.', 'The answer is less about subjects and more about abilities.', 'Your value begins where the search engine\'s summary ends.', 'Computers answer brilliantly, but they still wait to be asked.', 'The best learners today treat every new tool as a two-week challenge, not a threat.', 'Memorizing more facts is the safest strategy for the future.', 'Choosing the right university guarantees a lifelong career.'], ans: [1, 4, 0, 2, 3], rats: ['设问钩：学生的问题需要一个总答案——重点不是科目而是能力，统领全文。', '话题词钩：本段讲快速学习力，"把新工具当两周挑战"是 learner 的画像。', '话题词钩：本段讲机器缺什么，共情、协作、判断力正是"人类顽固保留"的清单。', '逻辑钩：上句说浅知识机器已提供，该句给出对策价值——你的价值从搜索摘要结束处开始。', '话题词钩：本段讲保持提问，"计算机答得好但等着被问"点明人机分工；下文 compass 呼应。'] },
            'S1-3': { title: 'Park Rules Worth Keeping', text: "National parks welcome millions of visitors, yet their beauty survives on a fragile agreement. {1}\n\nStay on the marked trail. {2} One shortcut becomes a scar that takes the hillside years to heal.\n\nTake nothing but photos. A flower picked lasts an hour. {3}\n\nFeed no animal, however cute the begging. {4} A fed bear, rangers say sadly, is soon a dead bear.\n\nPack out what you pack in. {5} If every visitor leaves one \"harmless\" wrapper, a million visitors bury the meadow.", options: ['A flower left blooms for every visitor after you.', 'Human snacks change wild stomachs — and wild behaviour.', 'The rules are few, and each exists because someone once broke it.', 'Your bag should leave the park exactly as heavy as it entered.', 'Boots wander a metre off the path, and rare plants pay the price.', 'Parks would be better without any visitors at all.', 'Loud music helps animals get used to humans.'], ans: [2, 4, 0, 1, 3], rats: ['逻辑钩：脆弱约定之后总起规则——规则很少，每条背后都有人破坏过的教训。', '话题词钩：本段讲不离步道，"偏离一米珍稀植物付出代价"解释后果；下文 shortcut 成疤呼应。', '对照钩：上句"摘下的花只活一小时"，该句对仗——留下的花为之后每位访客开放。', '话题词钩：本段讲不投喂，人类零食改变野生肠胃与行为是机制；下文"喂熟的熊很快是死熊"呼应。', '话题词钩：本段讲垃圾带走，"背包出园应与入园一样重"是形象化标准。'] },
            'S1-4': { title: 'Body Language on Stage', text: "A speech is judged before the first sentence: audiences read bodies faster than they process words. {1}\n\nPlant your feet before you speak. {2} Wandering legs whisper nervousness even when the voice sounds calm.\n\nLet your hands draw the meaning. {3} Hidden hands, pocketed or clasped behind, quietly signal that something is being withheld.\n\nSweep the room with your eyes in a slow \"W\". {4} Each person touched by your glance feels personally addressed.\n\nAnd before you begin — breathe out, then smile. {5} Nerves and warmth are both contagious; you get to choose which one to spread.", options: ['Stand with feet shoulder-width apart, weight even, like a tree taking root.', 'Open palms build trust; a raised finger counts points; a wide arc paints the big picture.', 'The good news is that stage presence is a set of habits, not a gift.', 'Do not lock eyes with only the teacher or the friendly corner.', 'The audience mirrors the speaker\'s state within seconds.', 'Reading directly from your notes shows respect for the audience.', 'Crossing your arms makes you look more powerful and open.'], ans: [2, 0, 1, 3, 4], rats: ['逻辑钩：观众先读身体的现象后，好消息转折——台风是习惯不是天赋，总起。', '话题词钩：本段讲"先站稳"，两脚与肩同宽如树扎根是具体姿势；下文"游走的腿"对照。', '话题词钩：本段讲手势达意，开掌/竖指/大弧线的功能清单展开；下文"藏起来的手"对照。', '话题词钩：本段讲目光 W 形扫场，"别只锁定老师或友好角落"是常见错误提醒。', '逻辑钩：呼气微笑之后，该句解释原理——观众几秒内镜像演讲者状态；下文"选择传播哪种"承接。'] },
            'S1-5': { title: 'A Farm on Your Balcony', text: "You do not need a field to grow food; a sunny balcony is farm enough. {1}\n\nStart with the easiest crops. {2} Success in the first month keeps a new farmer farming.\n\nUse deep pots and good soil. {3} Cheap dirt saves ten yuan and costs a harvest.\n\nWater by touch, not by timetable. {4} Roots need to drink and to breathe in turn.\n\nHarvest early and often. {5} The more you cut them, oddly, the more they give — a rule gardeners call the generous circle.", options: ['Push a finger two centimetres in: water only when it comes out dry.', 'Leafy greens forgive beginners; tomatoes and peppers test the patient.', 'Roots are like students — give them room and nutrition, and they surprise you.', 'Growing your own food changes how you see every meal.', 'Most balcony vegetables taste best young and tender.', 'Vegetables grown at home are always free of any insects.', 'Watering every morning at seven is the golden rule for all plants.'], ans: [3, 1, 2, 0, 4], rats: ['逻辑钩：总起句后需要"为什么值得做"——自种食物改变你看每餐的方式。', '话题词钩：本段讲从最容易的作物开始，"叶菜原谅新手"是清单；下文首月成功呼应。', '比喻钩：本段讲深盆好土，"根像学生，给空间和营养就有惊喜"点题；下文便宜土的代价对照。', '话题词钩：本段讲凭手感浇水，手指探两厘米干了才浇是操作方法；与"按时间表"对照。', '话题词钩：本段讲早收勤收，"嫩时最好吃"给理由；下文越剪越长呼应。'] },
            'S2-1': { title: 'Outsmarting the Flu Season', text: "Every winter, the flu sweeps through classrooms like a rumour. {1} A few evidence-based habits can cut your risk dramatically.\n\nWash your hands as if it were a skill. {2} Speed is the enemy; soap needs twenty seconds to do its chemistry.\n\nStop touching your face. {3} Each touch is a free taxi ride for the virus from doorknob to body.\n\nSleep is your first vaccine. {4} Skimping on rest during exam weeks is saving minutes to lose days.\n\nAnd if you do fall ill, be the chain-breaker. {5} A mask and a day at home protect thirty classmates better than any apology afterwards.", options: ['Studies find people touch their eyes, nose or mouth about twenty times an hour.', 'Most students, tests show, rub their palms for barely five seconds.', 'Yet catching it is not a matter of bad luck alone.', 'Bodies sleeping under seven hours catch colds nearly three times more often.', 'Staying away while infectious is a courtesy to the whole class.', 'Vitamin pills alone can fully replace all other habits.', 'Closing all windows keeps the classroom air healthiest.'], ans: [2, 1, 0, 3, 4], rats: ['转折钩：流感如谣言横扫后，Yet 转折——中招不只是运气，引出"习惯"主线。', '话题词钩：本段讲把洗手当技能，"多数人只搓五秒"是问题数据；下文"肥皂需要二十秒"呼应。', '话题词钩：本段讲别摸脸，"每小时约二十次"的研究数据支撑；下文"免费出租车"比喻承接。', '话题词钩：本段讲睡眠是第一疫苗，"睡不足七小时感冒率三倍"是证据；下文考试周熬夜对照。', '逻辑钩：本段讲生病后当"断链者"，居家+口罩护三十位同学是具体化。'] },
            'S2-2': { title: 'Before You Go Abroad', text: "A plane ticket moves your body across a border; preparation moves your mind. {1}\n\nLearn the unwritten rules first. {2} Knowing them in advance turns landmines into small talk.\n\nPack your own culture too. {3} You will be a curious object as often as a curious observer.\n\nRehearse being misunderstood. Your politest sentence may come out wrong. {4}\n\nFinally, promise yourself one \"yes\" a day. {5} Growth abroad hides inside the invitations you almost declined.", options: ['Accept the meal you cannot name, the game you cannot play, the seat beside a stranger.', 'When it happens, reach for curiosity before offence: ask, do not assume.', 'Every country has rules nobody prints: how loud to speak, when to arrive, what jokes travel.', 'Photos of your hometown and a handful of small gifts open more doors than perfect grammar.', 'Without it, you may spend a term abroad without ever truly arriving.', 'Living abroad means abandoning your own culture completely.', 'Booking hotels early is the only preparation that matters.'], ans: [4, 2, 3, 1, 0], rats: ['对照钩：机票移动身体 vs 准备移动头脑，该句补充后果——没有准备，人在国外心未抵达。', '话题词钩：本段讲"不成文的规则"，音量/守时/玩笑清单是展开；下文"提前知道"呼应。', '话题词钩：本段讲带上自己的文化，家乡照片和小礼物是具体行李；呼应"被好奇观察"。', '逻辑钩：本段讲预演被误解，该句给应对——先好奇后恼怒，问而不猜。', '话题词钩：本段讲每天一个 yes，接受叫不出名的菜、不会玩的游戏是展开；下文 invitations 呼应。'] },
            'S2-3': { title: 'Eating Well on a Student Schedule', text: "Between early classes and late homework, students often feed themselves as an afterthought. {1}\n\nNever negotiate with breakfast. {2} Skipping it borrows energy from the morning and repays with a foggy brain.\n\nColour your plate. {3} Each colour tends to carry a different family of nutrients.\n\nSnack by design, not by vending machine. {4} What sits in your drawer at four p.m. decides what you eat at four p.m.\n\nDrink water before you feel thirsty. {5} By the time the throat complains, focus has already dropped.\n\nFood is not a break from studying, students forget; it is part of the studying.", options: ['A simple rule: three colours at lunch, and greens twice a day.', 'Thirst is a late messenger.', 'Yet the brain doing all that studying is built from what you eat.', 'Keep fruit and nuts within reach, and let chips stay in the shop.', 'It is the meal your morning classes will spend, hour by hour.', 'Coffee can safely replace both breakfast and sleep.', 'Eating the same food every day is the healthiest choice.'], ans: [2, 4, 0, 3, 1], rats: ['转折钩：吃饭被当作"顺带之事"后，Yet 转折——大脑正是由吃的东西构成，总起。', '比喻钩：本段讲早餐不可谈判，"早晨的课要逐小时花掉这顿饭"点明其作用；下文"跳过=借能量"呼应。', '话题词钩：本段讲餐盘上色，"午餐三色、绿叶每日两次"是可操作规则。', '话题词钩：本段讲有设计的零食，"水果坚果放手边、薯片留在商店"是做法；下文抽屉句呼应。', '比喻钩：本段讲渴前喝水，"口渴是迟到的信使"点题；下文"喉咙抱怨时专注已掉"承接。'] },
            'S2-4': { title: 'Surviving a Long Train Ride', text: "A twenty-hour train ride sounds like a punishment to some and a holiday to others. The difference is preparation. {1}\n\nPack a small \"day bag\" separate from your suitcase. {2} Climbing to the luggage rack every hour annoys everyone, especially you.\n\nDress in layers. {3} A jacket you can add or shed beats the perfect outfit for either.\n\nPlan your entertainment in halves. {4} Long rides are one of the last places where boredom — the birthplace of ideas — still exists.\n\nAnd talk to your neighbours. {5} Twenty hours makes strangers into storytellers; some of the best travel scenery sits in the opposite seat.", options: ['Carriages swing between sauna afternoons and refrigerator nights.', 'Spend half with your screen, and leave half for the window and your thoughts.', 'Keep tickets, snacks, tissues and the charger where one hand can find them.', 'With a few smart moves, even the slowest journey becomes part of the trip, not the price of it.', 'A shared table and a long night lower walls that cities keep high.', 'Booking the most expensive seat solves every problem.', 'Sleeping through the entire journey is the wisest plan.'], ans: [3, 2, 0, 1, 4], rats: ['逻辑钩：惩罚 vs 假期的分野在准备，该句总起——几个聪明做法让旅程本身成为旅行的一部分。', '话题词钩：本段讲随身小包，票、零食、纸巾、充电器"一手可及"是内容清单；下文爬行李架对照。', '话题词钩：本段讲穿分层，"车厢在桑拿下午与冰箱夜晚之间摇摆"解释原因。', '话题词钩：本段讲娱乐对半分，"一半屏幕一半窗外与思绪"是分法；下文"无聊是点子的出生地"呼应。', '话题词钩：本段讲与邻座交谈，"共享桌子和长夜降低城市筑起的墙"解释为何可行。'] },
            'S2-5': { title: 'Building a Home First-Aid Kit', text: "Accidents rarely make appointments, and the first five minutes usually belong to whoever is nearby — not to a doctor. {1}\n\nStart with the container itself. {2} A biscuit tin under a pile of winter clothes helps nobody.\n\nStock for your family's real life. {3} A home with a baby, an athlete or a grandparent needs three different kits.\n\nCheck expiry dates twice a year. {4} Tie the habit to a fixed signal, like the start of each school term.\n\nFinally, remember that the kit's most important part weighs nothing. {5} A box of bandages in trained hands is a clinic; in untrained hands, it is only a box.", options: ['Choose something waterproof, clearly marked, and stored where every family member can reach it.', 'Expired medicine is at best weak and at worst risky.', 'That is why a well-stocked kit at home matters more than most furniture.', 'It is the knowledge in the head of whoever opens it.', 'List the small emergencies of the past two years, and stock against those first.', 'A first-aid kit should be locked away from children and adults alike.', 'Buying the largest kit available guarantees safety.'], ans: [2, 0, 4, 1, 3], rats: ['逻辑钩：头五分钟属于身边人，所以家中急救箱比大多数家具都重要——That is why 因果承接。', '话题词钩：本段讲容器本身，防水、标识清楚、全家够得着是标准；下文饼干盒反例对照。', '话题词钩：本段讲按真实生活配置，"列出过去两年的小事故优先配齐"是方法；下文三种家庭呼应。', '话题词钩：本段讲查有效期，"过期药轻则无效重则有险"给理由；下文"绑定开学信号"承接。', '代词钩：最重要的部分"没有重量"设置悬念，该句揭晓——是打开箱子那个人头脑里的知识。'] },
            'S3-1': { title: 'How to Look at a Painting', text: "Most museum visitors spend fifteen seconds before a painting that took fifteen months to make. {1}\n\nBegin with pure looking. {2} Name what you literally see — colours, light, faces — before deciding what it means.\n\nThen find the painter's choices. Every painting is a series of decisions. {3} Each choice quietly answers the question: what did the artist want you to feel?\n\nNext, step close, then far. {4} Brushstrokes tell one story at ten centimetres and another at three metres.\n\nLast, let one question follow you home. {5} A painting you keep thinking about has already become part of you.", options: ['Why is the girl looking away? What is outside the window?', 'Resist the urge to read the label first.', 'Fair enough — but those who stay a little longer walk away with far more.', 'Why this angle and not another? Why morning light? Why leave that corner dark?', 'Distance changes the painting more than any explanation.', 'Paintings older than one century are always better.', 'Understanding art requires memorizing all art history first.'], ans: [2, 1, 3, 4, 0], rats: ['让步钩：十五秒 vs 十五个月的对比后，先让步 Fair enough 再转折——多待一会儿收获更多。', '话题词钩：本段讲"纯看"，先忍住不读标签是配套动作；下文"先命名所见再判断含义"承接。', '话题词钩：上句说绘画是一连串决定，该句用三连问展开"选择"——角度/晨光/暗角。', '话题词钩：本段讲近看远看，"距离比任何讲解更能改变画"点题；下文笔触两种故事呼应。', '话题词钩：本段讲带一个问题回家，"她为何望向别处/窗外是什么"是问题示例。'] },
            'S3-2': { title: 'Winning Back Your Sleep', text: "Teenagers need about nine hours of sleep; most get six and call it normal. {1}\n\nGive your day a landing runway. {2} Bodies are not laptops; they cannot shut down in one click.\n\nMake the bedroom a single-purpose room. {3} When beds host homework and videos, brains forget what beds are for.\n\nPut the phone to bed first — outside your door. {4} Willpower at midnight is the weakest willpower of the day.\n\nProtect mornings to protect nights. {5} Sunlight before eight tells the body clock when \"day one\" begins, and the clock sets bedtime accordingly.", options: ['The costs hide in plain sight: weaker memory, wilder moods and slower reactions.', 'Spend the last thirty minutes with paper, water and dim light.', 'Sleep in it, and do everything else somewhere else.', 'An alarm across the room defeats the snooze button every time.', 'A screen within reach wins every argument against a tired brain.', 'Weekend lie-ins repair all weekday sleep debt completely.', 'Falling asleep in class proves a student works hard.'], ans: [0, 1, 2, 4, 3], rats: ['逻辑钩："六小时当正常"之后，该句揭示隐形代价——记忆、情绪、反应，总起问题。', '比喻钩：本段讲"着陆跑道"，最后三十分钟纸质+饮水+暗光是跑道内容；下文"身体不是笔记本"呼应。', '话题词钩：本段讲卧室单一用途，"只睡觉，其他都去别处"是规则本身。', '话题词钩：本段讲手机先睡门外，"够得着的屏幕赢下与疲惫大脑的每次争论"解释原因。', '话题词钩：本段讲保护早晨，"闹钟放房间对面击败贪睡键"是配套做法；下文晨光校准生物钟承接。'] },
            'S3-3': { title: 'Saving Energy Starts at Home', text: "When people hear \"climate action\", they picture governments and giant factories. {1}\n\nHunt the invisible \"vampires\". {2} Unplugging them, or using one switchable strip, quietly saves a surprising share of a family's bill.\n\nMake temperature a family agreement. {3} Each degree of restraint cuts cooling energy by roughly ten percent.\n\nRethink the shortest journeys. {4} The planet feels every engine that starts for less than two kilometres.\n\nNone of this feels heroic, and that is exactly the point. {5} When millions of households each turn one small dial, the sum is a power plant that never needs to be built.", options: ['Chargers, boxes and screens sip electricity all night while \"off\".', 'Climate care is less about grand gestures than about steady habits.', 'Yet a large slice of the world\'s energy is spent inside ordinary homes.', 'Set air conditioning one degree warmer in summer and one cooler in winter.', 'Walking and cycling fit exactly where cars perform worst.', 'One household\'s effort makes all national policies unnecessary.', 'Turning off lights actually shortens their working life.'], ans: [2, 0, 3, 4, 1], rats: ['转折钩：想到政府和工厂之后，Yet 转折——世界能源的一大块花在普通家庭里，总起。', '话题词钩：本段讲"吸血鬼"电器，充电器机顶盒待机整夜吸电是谜底；下文拔插头呼应。', '话题词钩：本段讲温度协议，"夏调高一度冬调低一度"是协议内容；下文每度省约10%承接。', '话题词钩：本段讲最短出行，"步行骑行恰好补上汽车表现最差的场景"点题；下文两公里呼应。', '逻辑钩：不觉得英雄恰是重点，该句升华——气候行动重在稳定习惯而非宏大姿态。'] },
            'S3-4': { title: 'Training Your Bounce-Back Muscle', text: "Some people crumble after a failed exam; others return stronger within a week. The difference has a name — resilience — {1}\n\nChange the question you ask first. {2} The first question freezes you in the past; the second points forward.\n\nShrink the disaster to its real size. {3} Write the fact down in one plain sentence, and the monster usually shrinks with it.\n\nBorrow strength on purpose. {4} Resilient people are not lonely rocks; they are well-connected bridges.\n\nAnd keep a \"survived it\" list. {5} Reading it during the next storm reminds you that storms, in your personal history, have a one hundred percent pass rate.", options: ['Instead of \"Why me?\", train yourself to ask \"What now?\"', 'and, like a muscle, it grows with the right training.', 'Talk to someone who has failed the same way and come through.', 'Every difficulty you have ever finished belongs on that page.', 'A bad grade feels like the end of the world mainly when it stays a feeling.', 'Truly strong people never feel discouraged at all.', 'Avoiding all challenges is the safest way to stay confident.'], ans: [1, 0, 4, 2, 3], rats: ['语法钩：破折号后需要补全句子——"它像肌肉，训练就会生长"，同时定下全文"训练"主线。', '话题词钩：本段讲换问题，"从 Why me 到 What now"正是那两个问题；下文"第一个冻结第二个向前"指代。', '话题词钩：本段讲把灾难缩到实际大小，"坏成绩停留为情绪时才像末日"解释机制；下文写成一句话呼应。', '话题词钩：本段讲有意借力，"找同样跌倒又走出来的人聊"是做法；下文"桥而非孤石"呼应。', '代词钩：上句说记"挺过来了"清单，该句定义清单内容——每一个你完成过的困难；下文 that page 指代。'] },
            'S3-5': { title: 'Reading a Poem Without Fear', text: "Many students open a poem the way they open a maths problem: hunting for the single hidden answer. {1}\n\nRead it aloud first. {2} Rhythm and sound carry half a poem's meaning, and the ear catches what the eye skips.\n\nLet images arrive before ideas. {3} See them first; theories can wait.\n\nCircle the turn. Nearly every poem changes direction somewhere — a \"but\", a shift of scene. {4}\n\nFinally, connect it to one moment of your own life. {5} The day a line follows you home from school, the poem has done its work.", options: ['A poem about falling snow needs you to watch the snow, not decode it.', 'Poems are not locks; they are rooms you are invited to walk around in.', 'Find that hinge, and the poem\'s heart is usually hiding right beside it.', 'Poetry printed silent on the page was almost always born as sound.', 'Great poems are less about the poet\'s life than about yours.', 'Every word in a poem has exactly one correct interpretation.', 'Memorizing rhyme schemes matters more than feeling anything.'], ans: [1, 3, 0, 2, 4], rats: ['比喻钩：像解数学题找唯一答案的读法之后，该句纠正——诗不是锁，是请你漫步的房间。', '话题词钩：本段讲先朗读，"纸上无声的诗几乎都生为声音"给理由；下文韵律承半义呼应。', '话题词钩：本段讲先意象后观点，"写落雪的诗要你看雪而非破译雪"是例证。', '话题词钩：本段讲圈出转折，"找到那个铰链，诗心就藏在旁边"承接 but/换景。', '话题词钩：本段讲连接自己的生活，"好诗与其说关于诗人不如说关于你"点题；下文"诗句跟你回家"呼应。'] },
            'S4-1': { title: 'Why Keep a Diary', text: "In an age of photos and posts, writing a private diary can seem old-fashioned. {1}\n\nA diary slows a racing day. {2} Ten quiet lines at night give shape to hours that would otherwise blur together.\n\nIt is also the most honest mirror you will ever own. {3} On paper meant for no audience, you meet your unedited self.\n\nA diary stores versions of you that memory quietly deletes. {4} Reading last year's worries teaches more about growth than any report card.\n\nStart small tonight: date, weather, one true sentence. {5} The habit, not the length, is what turns blank pages into a life\'s record.", options: ['Posts are written for likes; diaries are written for truth.', 'Yet the paper notebook offers something no app can: a conversation with yourself.', 'Keep it beside your pillow so the ritual survives busy weeks.', 'Memory keeps the plot but loses the person you were at the time.', 'Events rush past us faster than understanding can follow.', 'Diaries must be written in perfect, formal language.', 'A diary is useful only if someone else eventually reads it.'], ans: [1, 4, 0, 3, 2], rats: ['转折钩：看似过时之后，Yet 转折——纸质日记提供 App 给不了的东西：与自己的对话。', '话题词钩：本段讲日记让一天慢下来，"事件冲过的速度快过理解"解释为何需要；下文十行字呼应。', '对照钩：本段讲最诚实的镜子，"发帖为点赞、日记为真实"的对仗支撑；下文"无观众的纸"承接。', '话题词钩：本段讲日记保存被删除的你，"记忆留情节丢掉当时的人"解释机制；下文读去年的烦恼呼应。', '话题词钩：结尾讲开始行动，"放在枕边让仪式熬过忙碌的周"是配套习惯设计。'] },
            'S4-2': { title: 'Learning From Heroes the Right Way', text: "Every generation hangs posters of its heroes, yet admiration by itself changes nothing. {1}\n\nStudy the early chapters, not the trophy photos. {2} The beginnings, full of rejection and doubt, are where the usable lessons live.\n\nCopy the method, not the life. {3} What transfers is her discipline, not her schedule.\n\nLet heroes argue with each other. Keep two or three whose strengths differ. {4}\n\nAnd leave room to outgrow them. A good hero is a ladder, not a ceiling. {5}", options: ['You cannot become Marie Curie by sleeping in a laboratory.', 'The point of climbing is to reach a place where you can see further than the poster on your wall.', 'The gap between a fan and a student of greatness is what you do after the admiration.', 'Fame shows the ending and hides the road.', 'One teaches you daring, another patience; between them you triangulate your own path.', 'True heroes never experienced failure or fear.', 'Choosing one perfect hero and copying everything is wisest.'], ans: [2, 3, 0, 4, 1], rats: ['逻辑钩：仅有崇拜改变不了什么，该句点出分野——粉丝与"伟大的学生"差在崇拜之后做什么。', '话题词钩：本段讲读"前几章"而非领奖照，"名声展示结局而隐藏道路"解释原因。', '话题词钩：本段讲学方法不学生活，"睡在实验室成不了居里夫人"是幽默例证；下文纪律 vs 作息表呼应。', '话题词钩：本段讲让英雄互相争论，"一个教你敢、一个教你耐心，三角定位自己的路"展开多英雄策略。', '比喻钩：梯子不是天花板之后，该句收束——攀爬的意义是看得比墙上海报更远。'] },
            'S4-3': { title: 'Why Peace Museums Matter', text: "Cities build war memorials to remember victory; a quieter kind of museum remembers something harder. {1}\n\nPeace museums begin where glory ends. {2} A child's burnt schoolbag speaks louder than any statistics of armies.\n\nThey guard voices that history books compress. {3} One recorded sentence from a survivor outweighs a page of dates.\n\nThey also refuse easy hatred. The best exhibitions show suffering on all sides. {4}\n\nVisit one, and the effect is strangely personal. {5} That discomfort is the museum working — because peace, unlike war, has to be rebuilt in every single generation.", options: ['Their halls display not medals but consequences.', 'Visitors leave asking not \"Who should I hate?\" but \"What must I protect?\"', 'The price of war, and the daily work of preventing it.', 'You walk in a tourist and walk out strangely quiet, counting the ordinary things you own.', 'Textbooks give the numbers; these rooms give the names, the letters, the voices.', 'Peace museums prove that wars never happen again.', 'Such museums are built mainly to display captured weapons.'], ans: [2, 0, 4, 1, 3], rats: ['逻辑钩：胜利纪念馆 vs "更难记住的东西"，该句揭晓——战争的代价与防止它的日常工作。', '对照钩：本段讲从荣耀结束处开始，"陈列的不是奖章而是后果"对仗点题；下文烧焦书包呼应。', '话题词钩：本段讲守护被压缩的声音，"课本给数字，这些展厅给名字、信件、声音"展开。', '话题词钩：本段讲拒绝廉价仇恨，"离馆时问的不是恨谁而是守护什么"是效果句。', '话题词钩：本段讲个人化的后效，"游客进来、安静出去、清点自己拥有的平凡"具体化；下文 discomfort 指代。'] },
            'S4-4': { title: 'The Craft of Working in a Team', text: "Group projects have a bad name: one person works, three watch, everyone shares the grade. {1}\n\nAgree on the goal before dividing the work. {2} Ten minutes of alignment saves ten days of rework.\n\nSplit tasks by strength, but rotate the boring ones. {3} Fairness in small things keeps energy alive for big ones.\n\nDisagree with ideas, never with people. {4} Teams that argue well outperform teams that never argue at all.\n\nClose every meeting with one sentence per person: what I will finish, and by when. {5} Clear promises, publicly made, quietly replace the need for anyone to chase anyone.", options: ['\"That plan has a gap\" opens a discussion; \"you always mess up\" closes one.', 'Teams fail less from laziness than from members quietly imagining different destinations.', 'Yet the skill of working together decides more careers than any single subject on your report card.', 'Nobody should own the fun parts forever, and nobody should live in the footnotes.', 'The sentence takes ten seconds and removes a week of confusion.', 'The best teams are those where nobody ever disagrees.', 'Grades should always go to the fastest member alone.'], ans: [2, 1, 3, 0, 4], rats: ['转折钩：小组作业名声不好之后，Yet 转折——协作技能决定的职业生涯比任何一科都多。', '话题词钩：本段讲先对齐目标，"团队失败多因成员默想不同目的地"解释原因；下文十分钟对齐呼应。', '话题词钩：本段讲按强项分工+轮换无聊活，"没人永远占有趣的、没人常住脚注"是公平句。', '话题词钩：本段讲对事不对人，"计划有漏洞开启讨论、你总搞砸关闭讨论"是正反例。', '代词钩：上句要求每人一句承诺，该句评价——十秒钟消除一周混乱；下文"公开的承诺"承接。'] },
            'S4-5': { title: 'A Weekly Digital Sunset', text: "We check phones about a hundred times a day, mostly without deciding to. {1}\n\nThe practice is simple: pick the same three hours each week and switch everything off. {2} What fills the space is the interesting part.\n\nExpect the first thirty minutes to itch. {3} Boredom, given a little patience, ferments into attention.\n\nTell people in advance. {4} Most \"urgent\" messages, you will discover, ripen perfectly well for three hours.\n\nThen notice what returns. {5} None of them left; they were only waiting for the noise to pause.", options: ['A short message — \"offline till nine\" — turns absence into information instead of worry.', 'Phantom buzzes, restless hands, the reflex reach — let them pass like weather.', 'The cure is not throwing the phone away; it is scheduling silence.', 'Long thoughts, full pages, conversations that finish themselves.', 'Same evening, same hours, so the ritual defends itself against excuses.', 'Digital sunsets work best when kept secret from family.', 'The goal is to prove phones are evil and delete everything.'], ans: [2, 4, 1, 0, 3], rats: ['逻辑钩：一天百次的无意识刷机之后，该句给出解法定调——不是扔掉手机，是给安静排班。', '话题词钩：本段讲每周固定三小时，"固定晚上固定钟点，让仪式自我防御借口"承接 same three hours。', '话题词钩：本段讲头三十分钟的痒，"幻震、不安的手、条件反射——像天气一样让它过去"展开。', '话题词钩：本段讲提前告知，"offline till nine 把缺席变成信息而非担忧"是做法；下文"紧急消息熟三小时"呼应。', '话题词钩：本段讲注意回归了什么，"长思考、整页书、能聊完的对话"是清单；下文"它们没离开"指代。'] },
        };

        const EXAM_TIPS_DB = {
            "B1-1": {
                "examTips": [
                    {
                        "t": "形容词还是副词？看它修饰谁",
                        "r": "修饰名词→形容词；修饰动词/形容词/整句→副词。考法：be动词后修饰主语→形容词；实义动词后修饰动作→副词。",
                        "eg": "She is a ___(care) girl who drives ___(care). → careful（修饰girl）/ carefully（修饰drive）"
                    },
                    {
                        "t": "-ed vs -ing：一秒判断",
                        "r": "先判断要表达“感到…”还是“令人…”：-ed 表示感受者的状态（He is bored 他觉得无聊）；-ing 表示引发感受的性质（The speech is boring 演讲令人无聊）。注意人也可以“令人…”，如 an interesting teacher（有趣的老师），所以不能只按“人/物”套。",
                        "eg": "He felt ___(bore) because the speech was ___. → bored（他感到无聊）/ boring（演讲令人无聊）"
                    },
                    {
                        "t": "介词后只能接名词或doing",
                        "r": "look forward to / a solution to / be used to doing 里的 to 是介词，后接名词或 doing。但要分清三种：be used to doing（习惯于）／ be used to do（被用来做，use 的被动）／ used to do（过去常常）——先判断意思，再定形式。",
                        "eg": "I look forward to ___(hear) from you. → hearing（to是介词）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "建议/成长类记叙文：主旨怎么找",
                        "r": "问\"main idea / best title\"时，先概括每段在讲什么，再看首尾段——首段常给背景、末段常给结论，但它们只是线索，最终要选能覆盖全文核心的选项。文中人物说的话不一定代表作者立场。"
                    },
                    {
                        "t": "细节题：圈关键词回原文定位",
                        "r": "把题干里的人名/数字/特定名词圈出来→回文章找到同一个词→读它前后2-3句，选意思最接近的（注意同义改写）。这招适合细节题；主旨题、推断题仍要先读懂全文。"
                    }
                ]
            },
            "B1-2": {
                "examTips": [
                    {
                        "t": "时态信号词一览",
                        "r": "tomorrow/next week/soon→将来；already/just/since/for+时段/yet→完成；now/look!/listen!→进行；yesterday/ago/last…→过去。括号给动词时，先找信号词。",
                        "eg": "Look! The train ___(leave). → is leaving（信号Look→进行时）"
                    },
                    {
                        "t": "进行时表将来：位移动词+确定时间",
                        "r": "go/come/leave/arrive/start/fly + 已确定的时间（明天/下周）→ am/is/are doing 表\"按计划即将发生\"，不用will（will是临时决定）。",
                        "eg": "We ___(fly) to Beijing next Monday. → are flying（已订票）"
                    },
                    {
                        "t": "apply 的介词陷阱",
                        "r": "apply for + 某物（申请签证/奖学金）；apply to + 机构（向某大学申请）；apply to + 人/情况（适用于）。完形看后面接的是物还是机构。",
                        "eg": "She decided to apply ___ a top university. → to（机构）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "旅游/应用文：数字时间题30秒答完",
                        "r": "题干含价格、时间、年份、百分比→直接在原文找那个数字，读懂它所在的那句和前后一句通常就够了，不必通读整段。这是最该抢分的题。"
                    },
                    {
                        "t": "细节题顺序原则",
                        "r": "细节题的顺序大致跟文章段落顺序一致，所以做完第1题可以先往后找第2题的答案，省时间。但这只是大致规律：主旨题、推断题、写作目的题往往要回看全文，该往回翻就翻，别为了守规律漏掉依据。"
                    }
                ]
            },
            "B1-3": {
                "examTips": [
                    {
                        "t": "情态动词后永远接原形",
                        "r": "can/could/will/should/must/may + 空格→动词原形（不加to、不加-ing、不加-s）。括号给动词直接还原成原形。",
                        "eg": "You must ___(complete) it by Friday. → complete（原形）"
                    },
                    {
                        "t": "情态动词的被动：情态+be+过去分词",
                        "r": "主语是\"被做\"的对象时→情态 + be + 过去分词。判断：先看主语是施动者还是受动者，受动者就加被动。",
                        "eg": "The report must ___(submit) on time. → be submitted（报告被提交）"
                    },
                    {
                        "t": "What 引导主语从句",
                        "r": "\"What + 不完整句子\"作主语，what在从句里充当主语或宾语（=the thing that），谓语通常用单数。区别that：that引导完整句。",
                        "eg": "___ he said is true.（缺宾语）→ What"
                    }
                ],
                "readingTips": [
                    {
                        "t": "人物励志类：抓\"困难→努力→成功\"",
                        "r": "体育人物文章按这条线展开。在挫折、坚持、突破处各做标记，问\"成功原因/品质\"时直接定位到\"努力/坚持\"那一句。"
                    },
                    {
                        "t": "人物品质题：用事例反推形容词",
                        "r": "问\"What kind of person…\"：找人物做的具体事→反推品质词（坚持→determined，乐于助人→helpful，勇敢→brave）。答案一定有原文事例支撑。"
                    }
                ]
            },
            "B1-4": {
                "examTips": [
                    {
                        "t": "定语从句 who/which/that 二分法",
                        "r": "先行词是人→who/that；是物→which/that。逗号后只用who/which（不用that）；介词后只用which/whom。",
                        "eg": "The girl ___ saved the boy is brave. → who/that（人作主语）"
                    },
                    {
                        "t": "从句谓语单复数跟先行词",
                        "r": "从句谓语的数由先行词决定，不由关系词决定。先行词单数→is/was/has；复数→are/were/have。括号给动词先往左找先行词。",
                        "eg": "The books that ___(be) here are mine. → are（先行词books复数）"
                    },
                    {
                        "t": "rescue vs save 的差别",
                        "r": "rescue=（从危险中）营救，强调专业救援行动（rescue sb from…）；save=救/挽救/省，含义更广。灾难语境的\"营救被困者\"用rescue。",
                        "eg": "Firefighters ___ the trapped child. → rescued（专业营救）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "灾难新闻报道：抓五要素",
                        "r": "新闻开头通常一句话给全：何时(when)、何地(where)、何人(who)、何事(what)、结果(result)。先在导语圈出这五点，细节题按要素定位。"
                    },
                    {
                        "t": "数字/伤亡细节题",
                        "r": "题干问死伤人数、受灾范围、发生时间→直接找原文数字，前后一句读懂即可。注意区分\"超过/接近/将近\"等范围词，别被扩大化的选项骗。"
                    }
                ]
            },
            "B1-5": {
                "examTips": [
                    {
                        "t": "介词+which：介词由动词搭配决定",
                        "r": "找从句谓语动词→它习惯搭配哪个介词→把介词放在which/whom前。live in→in which；dream of→of which；look forward to→to which。",
                        "eg": "the school ___ I studied. → in which（study in）"
                    },
                    {
                        "t": "形式宾语 it 不能省",
                        "r": "appreciate/find/think/consider/make + it + adj/n + to do/that从句。it是形式宾语，真正宾语在后面。遇到这类结构空→填it。",
                        "eg": "I would appreciate ___ if you could help. → it（形式宾语必填）"
                    },
                    {
                        "t": "refer to 等无被动/固定搭配",
                        "r": "belong to、consist of 这类状态动词无被动，只用主动。注意 refer to 不属于这一类：refer to 表“提到/查阅”时用主动，但 be referred to as（被称为）是常见被动搭配。完形里\"指代\"语境用refer to，后面接名词。",
                        "eg": "This sign ___ to danger. → refers（主动，无被动）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "语言文化说明文：主题句常在段首",
                        "r": "说明文每段第一句常常是主题句，问段落大意可以先看首句，但要再扫一眼全段确认（有的段落主题句在中间或末尾）。全文主旨要看各段讲了什么再综合，首尾段只是重要线索，不是答案本身。"
                    },
                    {
                        "t": "态度/观点题：找情感词和评价词",
                        "r": "问作者态度：正面→beneficial/remarkable；负面→concerning/critical；中立→只陈述事实无评价词。别被话题骗——写坏事也可能是客观中立。"
                    }
                ]
            },
            "B2-1": {
                "examTips": [
                    {
                        "t": "be worth + doing（主动表被动）",
                        "r": "死规定：be worth doing，用主动形式表被动含义。错误：worth to do / worth being done。空在worth后→填-ing。",
                        "eg": "These temples are worth ___(visit). → visiting"
                    },
                    {
                        "t": "prevent/stop/keep/ban + sb + from + doing",
                        "r": "\"阻止类\"动词统一接from + doing，被动时from不能省（be prevented from doing）。完形看到\"阻止/妨碍\"语境，后面找from。",
                        "eg": "The storm prevented us from ___(leave). → leaving"
                    },
                    {
                        "t": "定语从句万金油 that 的使用边界",
                        "r": "that既可指人又可指物，作主语/宾语都行；但逗号后、介词后绝对不能用that。先行词被序数词/最高级/all/the only修饰时优先用that。",
                        "eg": "This is the only thing ___ matters. → that（the only用that）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "遗产保护说明文：标\"原因-现状-措施\"",
                        "r": "这类文章结构固定：被破坏的原因→现状→保护措施→展望。做题前给三部分各标记，细节题按标记秒定位。"
                    },
                    {
                        "t": "主旨大意题：别选太窄或太宽",
                        "r": "主旨要\"不偏不漏\"。只覆盖某一段的选项太窄；超出文章范围的选项太宽。选能概括全文、又不夸大的那个。"
                    }
                ]
            },
            "B2-2": {
                "examTips": [
                    {
                        "t": "现在进行时的被动：is/are being done",
                        "r": "时间信号(now/look/at the moment) + 主语是被做的对象→is/are being + 过去分词。先判断主语主动还是被动。",
                        "eg": "The bridge ___(build) right now. → is being built（正在被建）"
                    },
                    {
                        "t": "It is high time that + 过去式",
                        "r": "\"是时候做某事了\"：It is high time that + 主语 + 动词过去式 / should + 原形。从句绝不用现在时/将来时。",
                        "eg": "It is high time that we ___(take) action. → took / should take"
                    },
                    {
                        "t": "反义词前缀规律",
                        "r": "un-/in-/im-/ir-/il-/dis-/non- 都表否定：unfair, impossible, irregular, illegal, dislike。完形/语法填空要\"反义\"时，常见规律：词根以 l 开头多用 il-（illegal），r 开头多用 ir-（irregular），m/p 开头多用 im-（impossible）。但有例外，如 unlimited、unreal 也是 l/r 开头却用 un-，所以拿不准时以词典为准。",
                        "eg": "Hunting them is not legal→ ___legal. → illegal（l前用il-）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "动物保护说明文：问题-原因-措施",
                        "r": "结构：物种现状（濒危）→原因（栖息地破坏/偷猎）→保护措施。给三部分标签，问\"为什么濒危\"去原因段，问\"怎么保护\"去措施段。"
                    },
                    {
                        "t": "指代题：看逻辑，不是看最近",
                        "r": "往前找单复数一致、且在意思上讲得通的名词，代入原句验证。注意：答案不一定是最近的那个名词——出题人常故意在更近的位置放一个干扰名词，所以要看句子逻辑（谁在做这个动作、谁被指代），不能只凭读起来顺。"
                    }
                ]
            },
            "B2-3": {
                "examTips": [
                    {
                        "t": "现在完成时的被动：have/has been done",
                        "r": "有since/for/already/yet/recently + 主语是被做的对象→have/has been + 过去分词。先查时间信号，再看主被动。",
                        "eg": "Great progress ___(make) since 2010. → has been made"
                    },
                    {
                        "t": "access to 后面只接名词（to是介词）",
                        "r": "have/get access to + 名词/-ing（获得使用权）。to是介词，括号给动词→变名词(-ion/-ment)或-ing。",
                        "eg": "Students have access to ___(inform) online. → information"
                    },
                    {
                        "t": "\"很方便做某事\"别说It is convenient to sb",
                        "r": "中式英语陷阱：表\"某人方便\"用It is convenient for sb to do，或sth is convenient。convenient的主语只能是物，不能是人（×I am convenient）。",
                        "eg": "It is convenient ___ us to shop online. → for"
                    }
                ],
                "readingTips": [
                    {
                        "t": "互联网议论文：利弊对比要分清",
                        "r": "这类文章常列优点和缺点。在每个优点/缺点旁标\"+/-\"，问\"benefit/drawback\"时按符号定位，别把利当弊。"
                    },
                    {
                        "t": "\"NOT/EXCEPT\"题：三对一错",
                        "r": "三个选项与原文一致（是干扰），一个与原文矛盾（才是答案）。逐个回原文核对，找出那个\"对不上\"的。"
                    }
                ]
            },
            "B2-4": {
                "examTips": [
                    {
                        "t": "belong to / consist of 永远不被动",
                        "r": "belong to（属于）、consist of（由…组成）、contain、fit、lack 这类状态动词无被动。×be belonged to。括号给这类词只填主动形式。",
                        "eg": "These paintings ___(belong) to the museum. → belong（主动）"
                    },
                    {
                        "t": "过去分词(-ed)作定语/表语",
                        "r": "过去分词=\"被…的/已…的\"：放名词前(a broken window)或名词后(the report written by him)；作表语表状态(The door is closed)。与-ing区分：-ed被动，-ing主动。",
                        "eg": "The cars ___(make) in China are popular. → made（被制造，后置定语）"
                    },
                    {
                        "t": "what 引导表语从句",
                        "r": "主系表结构中，be动词后的从句若缺主语/宾语→用what引导（This is what I need）。从句完整→用that。",
                        "eg": "That is ___ we need most. → what（need缺宾语）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "历史传统说明文：建时间轴",
                        "r": "在时间词(in 1900 / during the Tang Dynasty / later)旁标对应事件，建立时间线。问\"某朝代/某时期做了什么\"沿时间轴定位。"
                    },
                    {
                        "t": "猜词题：看上下文不查字典",
                        "r": "①看词根前缀 ②看有无解释词(that is/or/means) ③判断正负语境 ④四个选项逐一代入选最通顺。考的是理解，不是词汇量。"
                    }
                ]
            },
            "B2-5": {
                "examTips": [
                    {
                        "t": "-ed 放句首作状语：主语是受动者",
                        "r": "句首过去分词作状语，主句主语就是\"被做\"的对象。判断：主语主动做→-ing；主语被做→-ed。",
                        "eg": "___(defeat) in the game, he trained harder. → Defeated（他被击败）"
                    },
                    {
                        "t": "It occurs to sb that…（突然想到）",
                        "r": "固定句型：It occurs to sb that 从句 / It occurred to me that…（我突然想到）。it是形式主语，that从句是真正主语。不能说I occurred that。",
                        "eg": "It suddenly ___ to me that I was wrong. → occurred"
                    },
                    {
                        "t": "to one's + 情感名词（令某人…的是）",
                        "r": "to one's surprise/delight/disappointment/relief，句首接逗号。完形看后文是好事还是坏事：好事→delight/relief；坏事→surprise/disappointment。",
                        "eg": "To our ___, the show was cancelled. → disappointment（坏事）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "音乐/人物记叙文：抓心理变化",
                        "r": "记叙文常写情绪起伏。在转折词(but/however)处标\"前→后\"心理（紧张→放松）。问\"心情变化\"题答转折前后两个状态。"
                    },
                    {
                        "t": "推断题：必须有原文依据",
                        "r": "\"infer/conclude\"的答案是原文某句的合理延伸，不是生活常识。找到对应句→问\"这句直接说明什么\"→选最贴近的。凭感觉猜的都是坑。"
                    }
                ]
            },
            "B3-1": {
                "examTips": [
                    {
                        "t": "That vs What：看从句完不完整",
                        "r": "去掉连词看从句：能独立成句(主谓宾齐全)→that；缺主语或宾语→what(=the thing that)。",
                        "eg": "___ he did surprised us.（缺主语）→ What / I know ___ he is kind.（完整）→ that"
                    },
                    {
                        "t": "同位语从句的 that 不可省不可换",
                        "r": "抽象名词(news/fact/idea/belief/hope/suggestion)后跟从句解释其内容→同位语从句，只用that且that无句子成分（可删）。区别定语从句：定从的关系词有成分。",
                        "eg": "The news ___ he won delighted us. → that（同位语，不能换which）"
                    },
                    {
                        "t": "介词 + which 的搭配",
                        "r": "从句谓语缺介词时，把介词提到which前：a city in which I live；the way in which… 找动词的固定介词搭配。",
                        "eg": "the festival ___ which we eat dumplings. → during/on which"
                    }
                ],
                "readingTips": [
                    {
                        "t": "节日说明文：文化细节题",
                        "r": "这类文章讲节日由来、习俗、食物。题目常问\"某节日做什么/吃什么/象征什么\"→直接定位到该节日那段的对应句。"
                    },
                    {
                        "t": "七选五：话题词连接法",
                        "r": "给空格前后段落圈核心名词→看7个选项里哪个含相同/同义的词→那就是候选。但话题词只是线索之一，还要回头检查空格前后和整段逻辑是否都对得上；有一处矛盾就不能选。"
                    }
                ]
            },
            "B3-2": {
                "examTips": [
                    {
                        "t": "主语从句：What/That/Whether引导",
                        "r": "从句作主语放句首：缺成分→What；不缺成分→That；表\"是否\"→Whether。谓语用单数(What matters is…)。",
                        "eg": "___ he will come is still unknown. → Whether（是否）"
                    },
                    {
                        "t": "It 作形式宾语",
                        "r": "find/think/consider/make + it + adj + to do/that从句，中间的it是形式宾语不能省。看到这类结构有形容词，后接to do→中间填it。",
                        "eg": "She found ___ hard to memorize words. → it（形式宾语）"
                    },
                    {
                        "t": "devote/be devoted to + doing（to是介词）",
                        "r": "devote oneself to / be devoted to / be committed to / contribute to + 名词/-ing。to是介词，括号给动词→变-ing。",
                        "eg": "She devotes herself to ___(help) others. → helping"
                    }
                ],
                "readingTips": [
                    {
                        "t": "人物传记/慈善文：抓\"贡献+品质\"",
                        "r": "问\"为什么受尊敬/做了什么贡献\"→找人物的具体行为(捐款/创办/坚持)。品质题用事例反推形容词(generous/devoted)。"
                    },
                    {
                        "t": "例子目的题：往上找论点",
                        "r": "\"The example is used to…\"→往上看，例子前那句或同段首句通常是要证明的论点。答：to illustrate/support the idea that…（填那个论点）。"
                    }
                ]
            },
            "B3-3": {
                "examTips": [
                    {
                        "t": "状语从句的省略：先还原",
                        "r": "when/while/if/unless/though + 分词，省了\"主语+be\"。还原：补回\"主语(=主句主语)+be\"，看是进行(-ing)还是被动(-ed)。",
                        "eg": "When ___(compare) with others, she is creative. → compared（还原When she is compared→被动）"
                    },
                    {
                        "t": "admit/avoid/enjoy 等只接-ing",
                        "r": "admit/avoid/consider/enjoy/finish/mind/practise/suggest/deny/delay + doing。这批动词后绝不接to do。完形里这些词后的to do选项直接排除。",
                        "eg": "He admitted ___(steal) the money. → stealing"
                    },
                    {
                        "t": "where 引导定语从句",
                        "r": "先行词是地点(place/city/school/situation/case)且关系词在从句中作地点状语→用where(=in/at which)。若作主/宾语则用which。",
                        "eg": "This is the village ___ I grew up. → where（在那里长大，作状语）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "多元文化说明文：分清\"谁的文化\"",
                        "r": "文章对比多种文化/群体时，在每种文化旁标关键词。问\"According to X culture…\"只在X那部分找，别混淆。"
                    },
                    {
                        "t": "观点态度题：找主观判断词",
                        "r": "问\"作者认为\"→先找 believe/argue/suggest/claim/consider/maintain 这类词，但要看清主语是谁：主语是作者(I/the author)才是作者观点，若是 Scientists/Some people 则是别人的观点。另外没有这些词的句子也可能带作者立场（靠评价性的形容词、副词，如 fortunately/disappointing），别一律当成客观事实。"
                    }
                ]
            },
            "B3-4": {
                "examTips": [
                    {
                        "t": "情态+have done：对过去的推测",
                        "r": "must have done=过去一定做了（确定）；should have done=本该做却没做（遗憾）；can't have done=过去不可能做了（否定）。有过去背景+推测语气用此结构。",
                        "eg": "He ___ have taken my umbrella—his is here. → must（一定拿了）"
                    },
                    {
                        "t": "attach importance to + 名词/-ing",
                        "r": "attach importance/attention to + 名词/-ing，to是介词。同类：pay attention to / devote time to。括号给动词→变-ing。",
                        "eg": "We attach importance to ___(protect) nature. → protecting"
                    },
                    {
                        "t": "be to do：计划/命令/注定",
                        "r": "be + to do 表按计划将发生、命令或注定(The rocket is to be launched tomorrow)。被动时be to be done。语法填空遇\"将要/应该\"语气可用。",
                        "eg": "The satellite is ___(launch) next week. → to be launched"
                    }
                ],
                "readingTips": [
                    {
                        "t": "太空科普文：抓\"是什么-怎么运作-意义\"",
                        "r": "科普文按定义→原理→应用/意义展开。给每段标签，问原理去原理段，问意义去末段。专业词不慌，看解释词。"
                    },
                    {
                        "t": "事实细节题：找数据和专有名词",
                        "r": "科普文常考具体数字、卫星名、年份。题干含这些→直接定位那个词，读懂它所在句即可，不必懂整段原理。"
                    }
                ]
            },
            "B3-5": {
                "examTips": [
                    {
                        "t": "含蓄虚拟语气：but for / without / otherwise",
                        "r": "没有if但暗含虚拟：\"But for/Without + 名词, 主句would have done\"（对过去）；otherwise前后时态分裂。看到这些词，主句用would/could (have) done。",
                        "eg": "Without your help, I ___(fail). → would have failed（对过去）"
                    },
                    {
                        "t": "apologize 的完整搭配",
                        "r": "apologize to sb for sth/doing（为某事向某人道歉）。两个介词都不能少。名词形式：make an apology to sb for sth。",
                        "eg": "He apologized ___ me ___ being late. → to / for"
                    },
                    {
                        "t": "judge by/from（根据…判断）",
                        "r": "judge sb/sth by/from + 依据；Don't judge a book by its cover。短语judging from/by（从…来看）作插入语。",
                        "eg": "Don't judge a person ___ appearance. → by/from"
                    }
                ],
                "readingTips": [
                    {
                        "t": "金钱/品德记叙议论文：抓中心道理",
                        "r": "这类文章常借故事讲道理。结尾或转折后通常点明寓意，问\"main idea / what we learn\"看末段的总结句。"
                    },
                    {
                        "t": "推理题：原文延伸，不是个人联想",
                        "r": "推断答案=原文某句的合理推论，靠原文不靠生活经验。找到依据句→选最近的推论。范围扩大(all/every)、无中生有的选项排除。"
                    }
                ]
            },
            "S1-1": {
                "examTips": [
                    {
                        "t": "非限制性定语从句：逗号后只用which/who",
                        "r": "有逗号→不能用that。指人who/whom，指物或指整件事用which。先行词是整个主句内容时一律which。",
                        "eg": "She passed, ___ made her parents proud. → which（指整件事）"
                    },
                    {
                        "t": "under no circumstances 等否定词句首→倒装",
                        "r": "under no circumstances/by no means/never/not until/seldom/hardly 在句首→主句倒装：助动词/情态提到主语前。",
                        "eg": "Under no circumstances ___ you give up. → should you（情态提前）"
                    },
                    {
                        "t": "be committed/devoted to + doing",
                        "r": "be committed to / be devoted to / be dedicated to + 名词/-ing（致力于）。to是介词，括号给动词→-ing。",
                        "eg": "He is committed to ___(improve) education. → improving"
                    }
                ],
                "readingTips": [
                    {
                        "t": "杰出人物传记：建时间轴",
                        "r": "传记按时间叙述。在时间词(at the age of / in / after / later)旁标关键事件，建立时间线。问\"某时期做了什么/成功转折\"沿轴定位。"
                    },
                    {
                        "t": "成就原因题：找\"努力/品质/机遇\"",
                        "r": "问\"为什么成功/取得成就\"→定位到描写人物努力、坚持、关键决定的句子。答案有原文事例支撑，不是泛泛的\"聪明\"。"
                    }
                ]
            },
            "S1-2": {
                "examTips": [
                    {
                        "t": "将来进行时 will be doing",
                        "r": "信号：at this time tomorrow / this time next week→将来某刻正在进行→will be doing。强调\"届时正在做\"。",
                        "eg": "At this time tomorrow, we ___(cross) the ocean. → will be crossing"
                    },
                    {
                        "t": "be likely to do（很可能）",
                        "r": "sb/sth is likely to do = It is likely that从句（很可能）。likely的主语可以是人或物。区别possible/probable：不能用“人”作主语说 ×He is possible to come，要说 It is possible that he will come（possible 也可用事物作主语，如 A cure is possible）。",
                        "eg": "AI is likely to ___(change) our life. → change（原形）"
                    },
                    {
                        "t": "with 复合结构：with+名词+分词/形容词",
                        "r": "with + 名词 + 现在分词(名词主动)/过去分词(名词被动)/形容词/副词。判断-ing还是-ed：名词做动作→-ing；被做→-ed。",
                        "eg": "She sat there with her arms ___(fold). → folded（手臂被交叉）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "科技预测说明文：抓\"现状-趋势-影响\"",
                        "r": "这类文章讲技术发展。标出现状、未来趋势、可能影响。问\"未来会怎样\"去趋势段，问\"影响\"去影响段。"
                    },
                    {
                        "t": "利弊/态度题：作者支持还是担忧",
                        "r": "科技文常含作者立场。找评价词：promising/beneficial(乐观)；concerning/risky(担忧)；on the one hand…on the other(中立)。转折(but/however)后往往是作者想强调的一面，可作重要参考，但仍要结合全文确认。"
                    }
                ]
            },
            "S1-3": {
                "examTips": [
                    {
                        "t": "-ing 作主语：谓语用单数",
                        "r": "\"Doing sth + is/takes/requires…\"，-ing短语作主语谓语用单数(它是一件事)。可与\"It is…to do\"互换。句首是动作且后面谓语单数→填Doing。",
                        "eg": "___(learn) a language takes time. → Learning（谓语takes单数）"
                    },
                    {
                        "t": "preserve/protect/conserve 辨析",
                        "r": "preserve=保存(使保持原样,文物/食物)；protect=保护(免受伤害,protect…from)；conserve=节约保护(资源/能源)。看宾语：文物用preserve，资源用conserve。",
                        "eg": "We must ___ water and energy. → conserve（资源）"
                    },
                    {
                        "t": "prohibit/ban + sb + from + doing",
                        "r": "禁止类：prohibit/ban/prevent/stop/keep + sb + from + doing。被动from不省。看到\"禁止\"语境后面找from + -ing。",
                        "eg": "The law prohibits people from ___(throw) rubbish. → throwing"
                    }
                ],
                "readingTips": [
                    {
                        "t": "公园/景观说明描写文：细节定位",
                        "r": "介绍公园特色、动植物、设施。题目多问具体细节(几点开放/有什么动物/门票)→圈关键词回原文定位对应句。"
                    },
                    {
                        "t": "段落大意题：首句原则",
                        "r": "问\"paragraph X mainly about\"→先看该段首句（常是主题句），再快速扫完全段确认它是否真的概括了这一段；主题句也可能在段中或段末。选能覆盖整段的选项，而不是跟首句字面最像的那个。"
                    }
                ]
            },
            "S1-4": {
                "examTips": [
                    {
                        "t": "只接-ing的顽固动词",
                        "r": "avoid/consider/enjoy/finish/mind/practise/suggest/admit/deny/delay/keep/imagine + doing。这批动词后括号→-ing，不管什么词。",
                        "eg": "I suggest ___(hold) a meeting. → holding"
                    },
                    {
                        "t": "-ing作表语 vs 现在进行时",
                        "r": "be + -ing 若表\"事物的特征\"→动名词作表语(My job is teaching)；若表\"此刻正在做\"→进行时(He is teaching now)。看主语是物/抽象还是人在动作。",
                        "eg": "Her hobby is ___(paint). → painting（特征,作表语）"
                    },
                    {
                        "t": "do/does/did 强调谓语",
                        "r": "谓语前加do/does/did(时态与句一致)表\"确实/真的\"，后面实义动词变回原形。过去→did；三单→does。",
                        "eg": "He ___ study hard, though you never see it. → does study（强调）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "肢体语言说明文：跨文化细节",
                        "r": "讲不同文化的手势/表情含义。题目常问\"某动作在某国表示什么\"→定位到该国那段，注意\"相反/不同\"的对比。"
                    },
                    {
                        "t": "\"NOT true\"排除题",
                        "r": "三个选项符合原文，一个矛盾。逐个回原文核对，找出对不上的那个。别被\"错的才是答案\"绕晕。"
                    }
                ]
            },
            "S1-5": {
                "examTips": [
                    {
                        "t": "It is essential that + (should) + 原形",
                        "r": "重要/必要/建议/命令类(essential/important/necessary/vital/advisable)主语从句用虚拟：that从句一律(should+)动词原形，不加-s/-ed。",
                        "eg": "It is essential that everyone ___(attend). → attend（虚拟,不加s）"
                    },
                    {
                        "t": "attain vs obtain vs achieve",
                        "r": "attain=（经努力）达到(目标/标准)；obtain=（设法）获得(具体物/许可)；achieve=取得(成就/成功)。目标/水平用attain，实物用obtain。",
                        "eg": "With effort, anyone can ___ their goals. → attain（达到目标）"
                    },
                    {
                        "t": "强调句强调状语",
                        "r": "It is/was + 被强调的状语(时间/地点/原因) + that + 其余。判断：去掉It is…that剩余仍完整→强调句。",
                        "eg": "It was in 1949 ___ New China was founded. → that（强调时间状语）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "农业科技人物文：抓因果链",
                        "r": "讲技术/人物如何解决问题。标出\"问题→方法→结果\"。问\"为什么/带来什么\"沿因果词(because/so/as a result/led to)定位。"
                    },
                    {
                        "t": "主旨标题题：覆盖全文不夸大",
                        "r": "标题要概括全文核心。排除只讲一段的(太窄)和超出文章的(太宽)。选既全面又贴切的。"
                    }
                ]
            },
            "S2-1": {
                "examTips": [
                    {
                        "t": "be to blame（主动表被动）",
                        "r": "\"该受责备\"用sb is to blame(主动形式被动含义)，不说is to be blamed。固定结构，高考考的就是这个意外。",
                        "eg": "Who is to ___ for the accident? → blame（固定,不是blamed）"
                    },
                    {
                        "t": "suspect/accuse sb of doing",
                        "r": "suspect sb of doing(怀疑)；accuse sb of doing(指控)；charge sb with doing(控告)。介词区别of/of/with，完形重点考。",
                        "eg": "The police accused him ___ stealing. → of"
                    },
                    {
                        "t": "be exposed to（被动考法）",
                        "r": "expose sb/sth to…（使暴露于）；被动be exposed to + 名词(暴露在…中/接触)。to是介词后接名词。",
                        "eg": "Children should not be exposed ___ violence. → to"
                    }
                ],
                "readingTips": [
                    {
                        "t": "科学家人物/科普文：事实vs观点",
                        "r": "区分事实句(数据/实验结果,无评价)和观点句(believe/argue/according to)。问\"which is a FACT\"→找无情感的陈述。"
                    },
                    {
                        "t": "猜词题：四步推测",
                        "r": "①词根前缀(bio-生命,micro-微) ②有无解释词(that is/or/means) ③正负语境 ④四选项代入选最顺。"
                    }
                ]
            },
            "S2-2": {
                "examTips": [
                    {
                        "t": "-ed作状语：主语被做",
                        "r": "句首/句中过去分词作状语，主句主语是\"被做\"的对象。口诀：被→-ed；主动做→-ing。",
                        "eg": "___(give) another chance, he would do better. → Given（他被给机会）"
                    },
                    {
                        "t": "adapt vs adopt（形近词）",
                        "r": "adapt=适应/改编(adapt to doing)；adopt=采纳/收养(adopt a plan/child)。\"适应环境\"用adapt，\"采用方法\"用adopt。看语境不看字形。",
                        "eg": "The company decided to ___ a new strategy. → adopt（采纳）"
                    },
                    {
                        "t": "participate in（参加）",
                        "r": "participate in = take part in（参加活动），in不能少。区别join(加入组织/团体)、attend(出席会议/课)。",
                        "eg": "All students participate ___ the activity. → in"
                    }
                ],
                "readingTips": [
                    {
                        "t": "跨文化记叙/议论文：观点态度",
                        "r": "讲文化交流的体验或看法。找作者立场的评价句；转折(but/however)后常是作者真正想强调的，但要结合全文判断，别只看一句。"
                    },
                    {
                        "t": "词义猜测+态度结合",
                        "r": "遇生词先看正负语境(出现在褒义还是贬义句)。判断作者态度也靠这些情感词：appreciate/admire(正)，concern/criticize(负)。"
                    }
                ]
            },
            "S2-3": {
                "examTips": [
                    {
                        "t": "consist of 的霸道属性",
                        "r": "consist of=be made up of=be composed of（由…组成）。consist of无被动(×is consisted of)；be made up of本身已是被动形式。",
                        "eg": "The team ___(consist) of 5 experts. → consists of"
                    },
                    {
                        "t": "be associated with（与…相关）",
                        "r": "be associated with / be linked to / be connected with + 名词。表\"联系/关联\"。associate A with B（把A与B联系）。",
                        "eg": "This dish is associated ___ festivals. → with"
                    },
                    {
                        "t": "a minimum of / at least",
                        "r": "a minimum of + 数字 = at least；a maximum of = at most。看到\"至少/最多\"语境用min/max，都接数字。",
                        "eg": "You need a minimum ___ 8 hours sleep. → of"
                    }
                ],
                "readingTips": [
                    {
                        "t": "饮食文化说明文：细节定位",
                        "r": "讲菜系、食材、做法。问\"某菜用什么/怎么做/来自哪\"→圈关键词回原文找对应句，读前后2-3句。"
                    },
                    {
                        "t": "同义改写：正确答案换个说法",
                        "r": "正确选项是原文某句的同义改写(词不同意同)。与原文用词一模一样的常是陷阱。做完对照原文句学会\"A=B\"。"
                    }
                ]
            },
            "S2-4": {
                "examTips": [
                    {
                        "t": "Located/Compared 作句首状语",
                        "r": "句首过去分词+逗号，主句主语就是被located/compared的对象。常见：Located in(位于)/Compared with(与…相比)/Surrounded by(被围绕)。",
                        "eg": "___(locate) in the mountains, the village is quiet. → Located"
                    },
                    {
                        "t": "measure 的被动陷阱",
                        "r": "measure作动词=测量(主动be measured被动)；作名词=措施(take measures)。take后→名词measures；做谓语→动词。",
                        "eg": "Effective ___ should be taken. → measures（名词）"
                    },
                    {
                        "t": "mixture 等词性变形",
                        "r": "mix(v.)→mixture(n.混合物)；记一批-ure名词：mixture/pressure/pleasure/failure。空在冠词/形容词后→填名词形式。",
                        "eg": "The culture is a ___(mix) of East and West. → mixture"
                    }
                ],
                "readingTips": [
                    {
                        "t": "地理/景观描写文：方位与图表",
                        "r": "讲地形、城市、路线。配地图/图表时直接看图核对，问方位/距离按图定位，不在文字里绕。"
                    },
                    {
                        "t": "图表数据题：找最高/最低/最大变化",
                        "r": "题问哪个最高/低、哪段增长最快、两者差异→直接看数据，30秒答完，给理解题留时间。"
                    }
                ]
            },
            "S2-5": {
                "examTips": [
                    {
                        "t": "状语从句省略的还原",
                        "r": "when/while/if/though + 分词，先补回\"主语+be\"还原成完整从句，看是进行(-ing)、被动(-ed)还是形容词。",
                        "eg": "If ___(treat) early, the disease is curable. → treated（还原If it is treated→被动）"
                    },
                    {
                        "t": "It is vital/important that + (should) + 原形",
                        "r": "紧迫/重要/必要类(vital/essential/urgent/important)主语从句用虚拟，that从句(should+)原形，不加-s。",
                        "eg": "It is vital that everyone ___(be) aware. → be（不是is）"
                    },
                    {
                        "t": "apply 的多重含义",
                        "r": "apply for(申请)；apply to(适用于/向…申请)；apply…to…(把…应用于)；apply pressure(施加,急救语境=按压)。看搭配定意思。",
                        "eg": "Apply pressure ___ the wound to stop bleeding. → to"
                    }
                ],
                "readingTips": [
                    {
                        "t": "急救说明/应用文：步骤顺序",
                        "r": "讲操作步骤。找序列词(first/then/next/after/finally)给步骤编号，问\"先做什么/第几步\"按号定位，绝不搞混。"
                    },
                    {
                        "t": "\"按顺序排列\"题",
                        "r": "题给打乱的步骤要排序→回原文找序列词，按first→then→finally的标记重排。注意\"before/after\"会颠倒先后。"
                    }
                ]
            },
            "S3-1": {
                "examTips": [
                    {
                        "t": "虚拟语气\"时间退步法\"",
                        "r": "对现在虚拟→if从句过去时(were/did)，主句would/could do；对过去虚拟→if从句过去完成(had done)，主句would have done。If I were you(be永远用were)。",
                        "eg": "If he ___(study) harder, he would pass. → studied（对现在）"
                    },
                    {
                        "t": "wish 从句：愿望越美时态越\"过去\"",
                        "r": "对现在愿望→wish + 过去时(I wish I knew)；对过去遗憾→wish + had done；对将来→wish + would do。be用were。",
                        "eg": "I wish I ___(be) taller. → were"
                    },
                    {
                        "t": "be worthy of + 名词/being done",
                        "r": "be worthy of + 名词/动名词(被动)；be worth + doing(主动表被动)；be worthwhile to do。三者区分别混。",
                        "eg": "The work is worthy of ___(praise). → praise / being praised"
                    }
                ],
                "readingTips": [
                    {
                        "t": "艺术说明/议论文：主观评价",
                        "r": "讲艺术作品、风格、流派。注意作者的评价是主观的，找评价词判断态度(masterpiece/remarkable=褒)。"
                    },
                    {
                        "t": "态度题：别被话题带偏",
                        "r": "问作者态度看情感词和语气，不看话题本身。写争议话题作者也可能中立(只陈述,无明显褒贬)。"
                    }
                ]
            },
            "S3-2": {
                "examTips": [
                    {
                        "t": "It is high time that + 过去式",
                        "r": "\"早该做某事了\"：It is high time that + 主语 + 过去式/should + 原形。从句绝不用现在时。区别It is time to do(无强调意味)。",
                        "eg": "It is high time that we ___(take) action. → took"
                    },
                    {
                        "t": "reward vs award",
                        "r": "reward=回报/酬谢(对行为的物质回报,reward sb for/with)；award=颁奖/授予(正式奖项,award sb sth)。颁奖典礼用award。",
                        "eg": "He was ___ the Nobel Prize. → awarded（正式颁奖）"
                    },
                    {
                        "t": "健康类高频搭配",
                        "r": "be addicted to(沉迷于,to是介词)；do harm to / be harmful to(有害)；keep fit / stay healthy。完形健康话题常考这几个。",
                        "eg": "He is addicted ___ playing games. → to"
                    }
                ],
                "readingTips": [
                    {
                        "t": "健康生活议论文：利弊+建议",
                        "r": "讲坏习惯危害和健康建议。标出\"危害\"和\"建议\"两部分。问\"如何保持健康\"去建议段，问\"危害\"去危害段。"
                    },
                    {
                        "t": "建议/做法细节题",
                        "r": "题问\"作者建议怎么做\"→找含should/suggest/advise/it is better to的句子，那是建议所在。"
                    }
                ]
            },
            "S3-3": {
                "examTips": [
                    {
                        "t": "一眼识别强调句 It is…that…",
                        "r": "去掉It is/was…that/who，剩余仍是完整句→强调句。强调人可用who。区别形式主语(去掉后不完整)。",
                        "eg": "It was in the lab ___ I met her. → that（去掉后I met her in the lab完整）"
                    },
                    {
                        "t": "find it adj to do",
                        "r": "find/think/consider/make + it + adj + to do，it是形式宾语不能省，真宾语是后面的to do。",
                        "eg": "We find ___ important to protect nature. → it"
                    },
                    {
                        "t": "result in vs result from",
                        "r": "result in=导致(原因result in结果)；result from=由…造成(结果results from原因)。in后接结果，from后接原因。",
                        "eg": "The flood ___ heavy rain. → resulted from（由暴雨造成）"
                    }
                ],
                "readingTips": [
                    {
                        "t": "环保议论文：论点-论据-结论",
                        "r": "议论文找中心论点(段首或转折后)→论据(数据/例子)→结论(末段)。问\"作者观点\"找论点，问\"why\"找论据。"
                    },
                    {
                        "t": "例子作用题",
                        "r": "\"the example shows/proves…\"→往上找它支持的论点。答to illustrate/support the idea that + 那个论点。"
                    }
                ]
            },
            "S3-4": {
                "examTips": [
                    {
                        "t": "省略to：感官+使役动词",
                        "r": "感官see/hear/feel/watch/notice + sb + do(省to)；使役make/let/have + sb + do(省to)。但被动时to还原(be made to do)。",
                        "eg": "I heard her ___(sing). → sing（hear sb do省to）"
                    },
                    {
                        "t": "manage to do vs try to do",
                        "r": "manage to do=最终做成了(结果正面)；try to do=努力尝试(不一定成功)。语境\"终于做到了\"用managed。",
                        "eg": "After hours, he finally ___ to fix it. → managed（成功了）"
                    },
                    {
                        "t": "turn out（结果是/原来是）",
                        "r": "turn out + to be/that从句（结果证明是）。It turned out that…/ The plan turned out to be a success。表事情最终的结果。",
                        "eg": "The rumor turned ___ to be false. → out"
                    }
                ],
                "readingTips": [
                    {
                        "t": "逆境励志人物文：抓转折",
                        "r": "讲人物如何战胜困难。在转折词(but/however/yet)处标\"低谷→反转\"。问\"成功品质\"找坚持/勇气的事例。"
                    },
                    {
                        "t": "心理变化/情感题",
                        "r": "问人物心情变化→定位转折前后的情绪词(despair→hope)。答案是两个状态,有原文事件支撑。"
                    }
                ]
            },
            "S3-5": {
                "examTips": [
                    {
                        "t": "同位语从句 vs 定语从句",
                        "r": "问that从句是\"解释名词内容\"还是\"限定哪一个\"。解释内容→同位语(that不能换which,可删)；限定→定语(关系词有成分)。抽象名词(fact/idea/belief)后多为同位语。",
                        "eg": "The fact that he lied(解释fact内容→同位语) vs The fact that I know(限定→定语)"
                    },
                    {
                        "t": "convey vs express",
                        "r": "convey=传达(信息/含义/情感给别人,convey a message)；express=表达(主观情感/观点,express feelings/views)。诗歌\"传递情感\"用convey。",
                        "eg": "His poem ___ a sense of loneliness. → conveys（传递）"
                    },
                    {
                        "t": "by no means + 倒装",
                        "r": "by no means/in no case/never/seldom/hardly + 助动词(do/did/will/can/should/have) + 主语 + 原形。否定词句首必倒装。",
                        "eg": "By no means ___ she give up. → will she give up"
                    }
                ],
                "readingTips": [
                    {
                        "t": "诗歌/文学赏析文：抓主旨情感",
                        "r": "讲诗歌主题、意象、情感。问\"诗表达什么/什么情感\"→看反复出现的意象和情感词，主旨常在首尾。"
                    },
                    {
                        "t": "词义/修辞理解题",
                        "r": "问某词/某句\"means/implies\"→结合上下文和整首诗的情感基调推断,不取字面义。比喻/象征要看它指代什么。"
                    }
                ]
            },
            "S4-1": {
                "examTips": [
                    {
                        "t": "过去完成时 had done",
                        "r": "两个过去动作,先发生的用had done,后发生用一般过去时。信号by the time/when/before/after。只有一个过去动作不用过去完成。",
                        "eg": "When I arrived, the meeting ___(already start). → had already started（先开始）"
                    },
                    {
                        "t": "It is/was the first time that…",
                        "r": "现在背景：It is the first time that + have/has done；过去背景：It was the first time that + had done。固定搭配,不用一般时。",
                        "eg": "It is the first time that she ___(visit) here. → has visited"
                    },
                    {
                        "t": "reflect on/upon（反思）",
                        "r": "reflect on/upon sth=思考/反思；reflect=反映(reflect the truth)。on后接反思的对象。",
                        "eg": "Take time to reflect ___ what you learned. → on/upon"
                    }
                ],
                "readingTips": [
                    {
                        "t": "回忆记叙文：时间轴+情感",
                        "r": "回忆类按时间叙述往事。建时间线标关键事件,同时注意情感基调(怀念/遗憾/感恩)。问\"作者感受\"看情感词。"
                    },
                    {
                        "t": "细节题+顺序原则",
                        "r": "题序≈文序。圈题干关键词回原文定位,做完一题下一题往后找,最后一题常是主旨/感悟。"
                    }
                ]
            },
            "S4-2": {
                "examTips": [
                    {
                        "t": "commit vs devote",
                        "r": "be committed to / commit oneself to doing(致力,to是介词)；devote oneself to / be devoted to doing(献身)。两者to都接-ing,别接原形。",
                        "eg": "She committed herself to ___(protect) wildlife. → protecting"
                    },
                    {
                        "t": "被动语态四时态",
                        "r": "一般be done；进行is being done；完成have been done；情态should be done。先判断时态再加被动结构。",
                        "eg": "The problem ___(discuss) at the next meeting. → will be discussed"
                    },
                    {
                        "t": "It is widely acknowledged that…",
                        "r": "It is widely acknowledged/believed/reported/said that + 从句（普遍认为/据报道）。it形式主语,that从句是真主语。写作高级句型。",
                        "eg": "It is widely ___(acknowledge) that he is a genius. → acknowledged"
                    }
                ],
                "readingTips": [
                    {
                        "t": "标志人物传记：抓成就+原因",
                        "r": "讲人物的突破和贡献。标出主要成就和成功原因(品质/努力/机遇)。问\"为什么伟大/有何贡献\"定位事例。"
                    },
                    {
                        "t": "推断人物品质题",
                        "r": "问\"what kind of person\"→从其言行反推形容词(persistent/devoted/humble),答案有原文事例,不选无依据的。"
                    }
                ]
            },
            "S4-3": {
                "examTips": [
                    {
                        "t": "非谓语作状语：主仆关系一致",
                        "r": "非谓语(-ing/-ed/to do)的逻辑主语=主句主语。主语主动做→-ing;被做→-ed。逻辑主语不同时用独立主格(名词+分词)。",
                        "eg": "___(walk) along the street, I saw a friend. → Walking（我主动走）"
                    },
                    {
                        "t": "declare vs announce",
                        "r": "declare=宣布/宣告(declare war/independence,正式郑重)；announce=宣布(announce the news,告知消息)。宣战/宣布独立用declare。",
                        "eg": "The country ___ war on the enemy. → declared"
                    },
                    {
                        "t": "at the cost/expense of（以…为代价）",
                        "r": "at the cost of + 名词(付出代价)；at the expense of(以损害…为代价)。固定搭配,of后接名词。",
                        "eg": "He succeeded at the ___ of his health. → cost/expense"
                    }
                ],
                "readingTips": [
                    {
                        "t": "战争与和平议论/记叙文：抓立场",
                        "r": "讲战争、和平、正义。找作者立场的评价句,注意反战/呼吁和平的倾向。转折后常是作者强调的重点，但要结合全文确认。"
                    },
                    {
                        "t": "态度/写作目的题",
                        "r": "问目的→看文体:议论to persuade/argue;记叙to share/reflect。问态度找情感词,谴责暴力(critical)、呼吁和平(hopeful)。"
                    }
                ]
            },
            "S4-4": {
                "examTips": [
                    {
                        "t": "Only + 状语句首→主句倒装",
                        "r": "Only + when/if/by/after/in this way + 从句,主句倒装(助动词+主语+原形)。Only后的从句本身不倒装,只主句倒装。",
                        "eg": "Only when he failed ___ he realize it. → did he realize"
                    },
                    {
                        "t": "Not until + 从句→主句倒装",
                        "r": "Not until + 时间/从句,主句倒装。时间从句本身不倒装。强调句It was not until…that…不倒装(另一种用法)。",
                        "eg": "Not until she left ___ I know the truth. → did I know"
                    },
                    {
                        "t": "where 引导抽象地点从句",
                        "r": "where不止指实际地点,也引导抽象\"情况/方面\"的定语从句(a situation where / a case where / the point where)。",
                        "eg": "This is a case ___ cooperation matters. → where"
                    }
                ],
                "readingTips": [
                    {
                        "t": "全球合作议论文：论点-论据-结论",
                        "r": "讲合作、共享、可持续。找中心论点和支撑论据(数据/例子)。问\"作者主张\"找论点,问\"如何实现\"找措施。"
                    },
                    {
                        "t": "主旨/标题题",
                        "r": "标题概括全文核心,排除太窄(只一段)和太宽(超范围)。合作类文章主旨常在首段提出、末段重申。"
                    }
                ]
            },
            "S4-5": {
                "examTips": [
                    {
                        "t": "间接引语：时态退一步",
                        "r": "直接→间接,时态退后:现在→过去;进行→过去进行;完成→过去完成;will→would;can→could。时间状语today→that day,tomorrow→the next day。",
                        "eg": "\"I am busy,\" he said. → He said he ___ busy. → was"
                    },
                    {
                        "t": "间接引语：疑问句改陈述语序",
                        "r": "疑问句变间接引语,语序改为\"主语+谓语\"(不倒装)。一般疑问句用whether/if,特殊疑问句用原疑问词引导。",
                        "eg": "\"Where does she live?\" → He asked where she ___(live). → lived（陈述语序）"
                    },
                    {
                        "t": "enable sb to do sth",
                        "r": "enable sb to do(使某人能够做)；allow/permit sb to do；require sb to do。这批动词接sb + to do,to不省。",
                        "eg": "Technology enables us ___(learn) anywhere. → to learn"
                    }
                ],
                "readingTips": [
                    {
                        "t": "虚拟世界科技议论文：利弊+预测",
                        "r": "讲AI/VR等技术。标出优点、风险、未来趋势。问\"好处/风险\"按标记定位；作者立场看评价词，转折后常是他强调的一面，但要结合全文确认。"
                    },
                    {
                        "t": "应用文写作：四步法",
                        "r": "①读清身份/对象/目的/要点 ②开头表明目的(I am writing to…) ③正文按要点展开每条2-3句 ④结尾固定句(I look forward to hearing from you)。别在开头浪费字数。"
                    }
                ]
            }
        };



        // ==========================================
        // 4. 扩充版识字卡生成器
        // ==========================================
        const generateCards = (dbData) => {
            const cards = [];
            dbData.words.forEach(w => {
                cards.push({ id: `w-${w.w}`, f: w.w, b: `${w.m}\n\n[拓展/搭配]: ${w.d}`, type: 'word' });
            });
            if (dbData.l2 && Array.isArray(dbData.l2)) {
                dbData.l2.forEach(w => {
                    cards.push({ id: `l2-${w.w}`, f: `[熟词生义/派生]\n${w.w}`, b: w.m, type: 'l2' });
                });
            }
            dbData.grammar.forEach(g => {
                cards.push({ id: `g-${g.t}`, f: `[核心语法]\n${g.t}`, b: `${g.r}\n\n[例句/避坑]: ${g.p}`, type: 'grammar' });
            });
            dbData.sentences.forEach((s, idx) => {
                cards.push({ id: `s-${idx}`, f: `[李华金句] 翻译：\n${s.z}`, b: s.e, type: 'sentence' });
            });
            return shuffle(cards);
        };

        const gaokaoTags = [
            '浙江卷风格模拟题', '高频考点模拟', '单元核心检测',
            '易错点强化模拟', '仿高考语境演练'
        ];
        const getRandomTag = () => gaokaoTags[Math.floor(Math.random() * gaokaoTags.length)];

        // ==========================================
        // 5. 重点练习 20题生成引擎 & 错题强化引擎
        // ==========================================
        
        // Fisher-Yates 均匀洗牌
        const shuffle = (arr) => {
            const a = [...arr];
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        };
        const unique = (arr) => [...new Set((arr || []).filter(Boolean))];
        const pickN = (arr, n) => shuffle(unique(arr)).slice(0, n);
        const cleanWord = (w) => (w || '').replace(/\(.*?\)/g, '').trim();

        const getWordPool = (unitData) => {
            const words = (unitData?.words || []).map(w => ({
                ...w,
                w: cleanWord(w.w),
                m: (w.m || '').trim(),
                d: (w.d || '').trim()
            })).filter(w => w.w);
            const l2 = (unitData?.l2 || []).map(w => ({
                ...w,
                w: cleanWord(w.w),
                m: (w.m || '').trim(),
                d: (w.d || '').trim()
            })).filter(w => w.w);
            return { words, l2, all: [...words, ...l2] };
        };

        const getGrammarPool = (unitData) => {
            return (unitData?.grammar || []).map(g => ({
                ...g,
                t: (g.t || '').trim(),
                r: (g.r || '').trim(),
                p: (g.p || '').trim()
            })).filter(g => g.t || g.r || g.p);
        };

        const getSentencePool = (unitData) => {
            return (unitData?.sentences || []).map((s, idx) => ({
                ...s,
                id: idx,
                z: (s.z || '').trim(),
                e: (s.e || '').trim()
            })).filter(s => s.z || s.e);
        };

        const makeOptions = (correct, pool, count = 4) => {
            const distractors = pickN((pool || []).filter(x => x && x !== correct), count - 1);
            const opts = shuffle([correct, ...distractors]);
            return { opts, ans: opts.indexOf(correct) };
        };

        const makeMeaningDistractors = (pool, correctMean) => {
            const candidates = (pool || []).map(x => x.m).filter(Boolean).filter(x => x !== correctMean);
            return makeOptions(correctMean, candidates, 4);
        };

        const makeWordDistractors = (pool, correctWord) => {
            const candidates = (pool || []).map(x => x.w).filter(Boolean).filter(x => x !== correctWord);
            return makeOptions(correctWord, candidates, 4);
        };

        const makeDerivativeDistractors = (pool, correctText) => {
            const candidates = unique([
                ...(pool || []).map(x => x.d).filter(Boolean),
                ...(pool || []).map(x => x.m).filter(Boolean),
                ...(pool || []).map(x => x.w).filter(Boolean)
            ]).filter(x => x !== correctText);
            return makeOptions(correctText, candidates, 4);
        };

        const makeGrammarDistractors = (pool, correctText) => {
            const candidates = unique([
                ...(pool || []).map(x => x.r).filter(Boolean),
                ...(pool || []).map(x => x.p).filter(Boolean),
                ...(pool || []).map(x => x.t).filter(Boolean),
                'Translate word by word directly.',
                'Use the -ing form in every sentence.',
                'Choose the longest option without analysis.',
                'Ignore tense, subject and context.'
            ]).filter(x => x !== correctText);
            return makeOptions(correctText, candidates, 4);
        };

        const THEME_SCENARIOS = {
            Teenage: [
                'When students enter senior high school, they often need to adjust to new schedules and challenges.',
                'A good beginning in senior high school requires confidence, responsibility and active participation.'
            ],
            Travel: [
                'During a school trip, students are expected to plan ahead and travel in an organized way.',
                'A meaningful journey often depends on preparation, safety and appreciation of culture.'
            ],
            Sports: [
                'Sports teach young people not only physical skills but also determination and teamwork.',
                'A healthy lifestyle calls for regular exercise, self-discipline and a balanced diet.'
            ],
            Disaster: [
                'After a natural disaster, quick response and calm thinking are of great importance.',
                'When danger strikes, people need courage, practical skills and timely help.'
            ],
            Language: [
                'Learning a language involves not only vocabulary building but also cultural understanding.',
                'A positive attitude and enough practice are essential to language learning.'
            ],
            Heritage: [
                'Protecting cultural heritage helps future generations understand history and identity.',
                'Digital tools can support preservation, but respect for tradition remains fundamental.'
            ],
            Wildlife: [
                'Wildlife protection requires joint efforts from governments, scientists and ordinary people.',
                'Only by taking effective measures can humans live in harmony with nature.'
            ],
            Internet: [
                'The Internet gives people easier access to information, but it also raises new concerns.',
                'Technology brings convenience to daily life while requiring responsible use.'
            ],
            History: [
                'Historic sites help people understand the connection between the present and the past.',
                'Traditions survive because people continue to value and pass them on.'
            ],
            Music: [
                'Music can connect people across cultures and bring comfort in difficult times.',
                'A powerful performance often leaves the audience deeply moved.'
            ],
            Festival: [
                'Festivals are an important way for people to celebrate tradition and strengthen social ties.',
                'Behind every festival lies history, belief and shared emotion.'
            ],
            Difference: [
                'People who make a difference often combine knowledge with kindness and action.',
                'Real contribution comes from devotion, courage and a sense of responsibility.'
            ],
            Culture: [
                'Living in a diverse world means learning to respect differences and seek common ground.',
                'Cross-cultural understanding grows when people are willing to communicate openly.'
            ],
            Space: [
                'Space exploration reflects human curiosity about the unknown and the future.',
                'Scientific progress often begins with bold questions and careful observation.'
            ],
            Money: [
                'Money matters in daily life, but character matters more in the long run.',
                'Good judgment is often shown in the way people treat others rather than in what they own.'
            ],
            Achievement: [
                'Great achievements usually come from long-term commitment and careful research.',
                'Remarkable people often remain modest despite their influence.'
            ],
            Future: [
                'Future technology may change the way we live, learn and communicate.',
                'New inventions should improve life while remaining relevant to real human needs.'
            ],
            Parks: [
                'National parks protect natural beauty and help people reconnect with the environment.',
                'Visitors should enjoy nature responsibly and follow park rules.'
            ],
            Body: [
                'Body language plays an important role in communication across cultures.',
                'Appropriate nonverbal behavior can reduce misunderstanding and build trust.'
            ],
            Land: [
                'Agricultural innovation helps address food shortages and improve people’s lives.',
                'Scientific farming depends on both practical wisdom and long-term dedication.'
            ],
            Science: [
                'Scientific discovery depends on evidence, logic and persistence.',
                'Researchers are expected to investigate problems carefully before drawing conclusions.'
            ],
            Bridging: [
                'Studying abroad can broaden one’s horizons while bringing real challenges.',
                'Cross-cultural experience often begins with discomfort but leads to growth.'
            ],
            Food: [
                'Food reflects culture, history and the values of a community.',
                'A good meal is remembered not only for taste but also for meaning.'
            ],
            Vast: [
                'A journey across a vast land often reveals striking contrasts in scenery and lifestyle.',
                'Travel writing becomes more vivid when detail and observation work together.'
            ],
            FirstAid: [
                'First aid can make a crucial difference before professional help arrives.',
                'In an emergency, calm thinking and correct action are both vital.'
            ],
            Art: [
                'Art helps people understand beauty, history and different perspectives on life.',
                'Artistic change often begins when creators break away from convention.'
            ],
            Healthy: [
                'A healthy lifestyle depends on habits formed through discipline and choice.',
                'The decision to change often starts when people recognize the cost of unhealthy behavior.'
            ],
            Environment: [
                'Environmental protection requires both public awareness and practical action.',
                'Climate issues are complex, but delaying action brings greater risk.'
            ],
            Adversity: [
                'Courage is often tested in moments of hardship and uncertainty.',
                'People grow stronger when they persevere through adversity.'
            ],
            Poems: [
                'Poetry uses limited words to convey rich feelings and ideas.',
                'A good poem often leaves room for imagination as well as understanding.'
            ],
            LookingBack: [
                'Looking back on past experiences often helps people understand who they have become.',
                'Memory is shaped not only by facts but also by reflection and emotion.'
            ],
            Iconic: [
                'Iconic persons influence the world through vision, commitment and action.',
                'People are remembered not only for success but also for the values they represent.'
            ],
            WarPeace: [
                'Remembering war is essential if people hope to value peace more deeply.',
                'Peace is rarely free; it is often won through sacrifice and moral choice.'
            ],
            Sharing: [
                'Global cooperation depends on equality, trust and sustainable development.',
                'A shared future can only be built through mutual respect and action.'
            ],
            Virtual: [
                'The virtual world is changing how people learn, interact and imagine reality.',
                'Technology creates opportunities, but ethical questions must also be considered.'
            ]
        };

        const getThemeText = (unitTitle = '') => {
            const title = (unitTitle || '').toLowerCase();
            if (title.includes('teenage')) return THEME_SCENARIOS.Teenage;
            if (title.includes('travel')) return THEME_SCENARIOS.Travel;
            if (title.includes('sport') || title.includes('fitness')) return THEME_SCENARIOS.Sports;
            if (title.includes('disaster')) return THEME_SCENARIOS.Disaster;
            if (title.includes('language')) return THEME_SCENARIOS.Language;
            if (title.includes('heritage')) return THEME_SCENARIOS.Heritage;
            if (title.includes('wildlife')) return THEME_SCENARIOS.Wildlife;
            if (title.includes('internet')) return THEME_SCENARIOS.Internet;
            if (title.includes('history') || title.includes('tradition')) return THEME_SCENARIOS.History;
            if (title.includes('music')) return THEME_SCENARIOS.Music;
            if (title.includes('festival')) return THEME_SCENARIOS.Festival;
            if (title.includes('difference')) return THEME_SCENARIOS.Difference;
            if (title.includes('culture')) return THEME_SCENARIOS.Culture;
            if (title.includes('space')) return THEME_SCENARIOS.Space;
            if (title.includes('money')) return THEME_SCENARIOS.Money;
            if (title.includes('achievement')) return THEME_SCENARIOS.Achievement;
            if (title.includes('future')) return THEME_SCENARIOS.Future;
            if (title.includes('park')) return THEME_SCENARIOS.Parks;
            if (title.includes('body')) return THEME_SCENARIOS.Body;
            if (title.includes('land')) return THEME_SCENARIOS.Land;
            if (title.includes('science')) return THEME_SCENARIOS.Science;
            if (title.includes('bridging')) return THEME_SCENARIOS.Bridging;
            if (title.includes('food')) return THEME_SCENARIOS.Food;
            if (title.includes('vast')) return THEME_SCENARIOS.Vast;
            if (title.includes('first aid')) return THEME_SCENARIOS.FirstAid;
            if (title.includes('art')) return THEME_SCENARIOS.Art;
            if (title.includes('healthy')) return THEME_SCENARIOS.Healthy;
            if (title.includes('environment')) return THEME_SCENARIOS.Environment;
            if (title.includes('adversity')) return THEME_SCENARIOS.Adversity;
            if (title.includes('poem')) return THEME_SCENARIOS.Poems;
            if (title.includes('looking back')) return THEME_SCENARIOS.LookingBack;
            if (title.includes('iconic')) return THEME_SCENARIOS.Iconic;
            if (title.includes('war')) return THEME_SCENARIOS.WarPeace;
            if (title.includes('sharing')) return THEME_SCENARIOS.Sharing;
            if (title.includes('virtual')) return THEME_SCENARIOS.Virtual;
            return [
                'This unit focuses on language use in meaningful contexts.',
                'Students are expected to understand vocabulary, grammar and ideas together.'
            ];
        };

        const makeContextParagraph = (unitData, word = null) => {
            const themes = getThemeText(unitData?.title || '');
            const base = themes[Math.floor(Math.random() * themes.length)];
            if (!word) return base;
            return `${base} In this context, the idea related to "${word.w}" becomes especially important.`;
        };

        const buildThemeMeaningQ = (unitData, word, pool) => {
            const themeText = makeContextParagraph(unitData, word);
            const correct = word.m || '正确释义';
            const { opts, ans } = makeMeaningDistractors(pool, correct);
            return {
                type: '重点练习 - 词义辨析',
                q: `[${getRandomTag()}] ${themeText}

In the unit context, what does "${word.w}" most probably mean?`,
                opts,
                ans,
                rat: `[解析] "${word.w}" 在本单元中的正确释义是：${word.m || '请结合主题语境理解'}。${word.d ? `
[搭配] ${word.d}` : ''}`,
                meta: { type: 'word', data: word }
            };
        };

        const buildContextWordQ = (unitData, word, pool) => {
            const context = makeContextParagraph(unitData, word);
            const correct = word.w;
            const { opts, ans } = makeWordDistractors(pool, correct);
            return {
                type: '重点练习 - 语境选词',
                q: `[${getRandomTag()}] ${context}

Which word best completes the sentence according to the unit topic?`,
                opts,
                ans,
                rat: `[解析] 应选 ${correct}。题干语境与单元主题“${unitData?.title || ''}”一致，所需词义对应“${word.m || '本单元核心含义'}”。${word.d ? `
[搭配] ${word.d}` : ''}`,
                meta: { type: 'word', data: word }
            };
        };

        const buildCollocationQ = (unitData, word, pool) => {
            const correct = word.d || word.w;
            const { opts, ans } = makeDerivativeDistractors(pool, correct);
            return {
                type: '重点练习 - 搭配运用',
                q: `[${getRandomTag()}] In a passage about "${unitData?.title || 'this unit'}", which expression best matches the target word "${word.w}"?`,
                opts,
                ans,
                rat: `[解析] 正确答案是 ${correct}。这类题重点考查固定搭配、词形变化或单元高频表达。`,
                meta: { type: 'word', data: word }
            };
        };

        const buildGrammarInContextQ = (unitData, g, pool) => {
            const themes = getThemeText(unitData?.title || '');
            const themeLine = themes[Math.floor(Math.random() * themes.length)];
            const correct = g.r || g.p || g.t;
            const { opts, ans } = makeGrammarDistractors(pool, correct);
            return {
                type: '重点练习 - 语法语境',
                q: `[${getRandomTag()}] ${themeLine}

When dealing with the grammar point "${g.t}", which option gives the best rule?`,
                opts,
                ans,
                rat: `[解析] ${g.t} 的核心规则是：${g.r || g.p || g.t}。${g.p ? `
[避坑] ${g.p}` : ''}`,
                meta: { type: 'grammar', data: g }
            };
        };

        const buildGrammarErrorQ = (unitData, g, pool) => {
            const themes = getThemeText(unitData?.title || '');
            const themeLine = themes[Math.floor(Math.random() * themes.length)];
            const correct = g.p || g.r || g.t;
            const { opts, ans } = makeGrammarDistractors(pool, correct);
            return {
                type: '重点练习 - 语法避坑',
                q: `[${getRandomTag()}] ${themeLine}

A student is likely to lose points on "${g.t}". What is the key pitfall?`,
                opts,
                ans,
                rat: `[解析] 易错点是：${g.p || g.r || g.t}。做题时先判断结构、语义和时间关系。`,
                meta: { type: 'grammar', data: g }
            };
        };

        const buildSentenceInferenceQ = (unitData, s) => {
            const others = (unitData?.sentences || []).map(x => x.e).filter(Boolean).filter(x => x !== s.e);
            const fallback = [
                'It only explains a grammar form without meaning.',
                'It focuses on an unrelated social issue.',
                'It conveys the opposite of the original sentence.',
                'It is too general to match the sentence exactly.'
            ];
            const { opts, ans } = makeOptions(s.e, [...others, ...fallback], 4);
            return {
                type: '重点练习 - 句意推断',
                q: `[${getRandomTag()}] Read the sentence in the unit context:
"${s.z}"

Which option best expresses its meaning?`,
                opts,
                ans,
                rat: `[解析] 正确理解是：${s.e}。这类题考查句意提炼、情感色彩和主题对应。`,
                meta: { type: 'sentence', data: s }
            };
        };

        const buildWritingStrategyQ = (unitData, word, grammar) => {
            const correct = `Keep the unit theme "${unitData?.title || ''}" in mind, use "${word.w}" accurately, and match it with the grammar point "${grammar?.t || 'of this unit'}".`;
            const opts = shuffle([
                correct,
                'Translate the Chinese meaning directly and ignore collocation.',
                'Use the target word in any tense because meaning matters more than grammar.',
                'Memorize the word alone without connecting it to sentence context.'
            ]);
            return {
                type: '重点练习 - 写作表达',
                q: `[${getRandomTag()}] To write a Zhejiang-style sentence for the topic "${unitData?.title || 'this unit'}", which strategy is the best?`,
                opts,
                ans: opts.indexOf(correct),
                rat: `[解析] 写作题最看重“主题贴合 + 词汇准确 + 语法匹配”。单词、搭配和结构必须同时对。`,
                meta: { type: 'writing', data: { word, grammar } }
            };
        };

        const generateZhejiangQuiz = (unitData, isGaokaoMode = false, unitKey = '') => {
            const { words, l2, all } = getWordPool(unitData);
            const grammar = getGrammarPool(unitData);
            const sentences = getSentencePool(unitData);
            const quiz = [];
            const minCount = isGaokaoMode ? 20 : 10;

            // 按“题型 + 考点”去重，避免同一套题里出现重复题目
            const seen = new Set();
            const pushQ = (q) => {
                const d = q.meta?.data || {};
                const key = `${q.type}|${d.w ?? d.t ?? d.id ?? d.word?.w ?? q.q}`;
                if (seen.has(key)) return;
                seen.add(key);
                quiz.push(q);
            };

            // 先放入该单元的 AI 精选题（已人工校验），保证一定出现并与动态题区分
            getUnitQuestions(unitKey).forEach(item => {
                pushQ({
                    type: '精选题（AI生成）',
                    q: item.q,
                    opts: item.opts,
                    ans: item.ans,
                    rat: item.rat,
                    source: item.source || 'AI生成',
                    needsReview: item['需复核'] === true,
                    meta: null
                });
            });
            const curatedCount = quiz.length;

            pickN(words, isGaokaoMode ? 5 : 3).forEach(w => {
                pushQ(buildThemeMeaningQ(unitData, w, all));
                pushQ(buildContextWordQ(unitData, w, all));
            });

            pickN(all, isGaokaoMode ? 4 : 2).forEach(w => {
                pushQ(buildCollocationQ(unitData, w, all));
            });

            pickN(grammar, isGaokaoMode ? 4 : 2).forEach(g => {
                pushQ(buildGrammarInContextQ(unitData, g, grammar));
                pushQ(buildGrammarErrorQ(unitData, g, grammar));
            });

            pickN(sentences, isGaokaoMode ? 4 : 2).forEach(s => {
                pushQ(buildSentenceInferenceQ(unitData, s));
            });

            if (isGaokaoMode && words.length) {
                pickN(words, 2).forEach((w, i) => {
                    pushQ(buildWritingStrategyQ(unitData, w, grammar[i % Math.max(grammar.length, 1)] || null));
                });
            }

            let guard = 0;
            while (quiz.length < minCount && guard < 100) {
                guard++;
                if (words.length) {
                    const w = words[guard % words.length];
                    pushQ(buildThemeMeaningQ(unitData, w, all));
                }
                if (quiz.length >= minCount) break;
                if (grammar.length) {
                    const g = grammar[guard % grammar.length];
                    pushQ(buildGrammarInContextQ(unitData, g, grammar));
                }
                if (quiz.length >= minCount) break;
                if (sentences.length) {
                    const s = sentences[guard % sentences.length];
                    pushQ(buildSentenceInferenceQ(unitData, s));
                }
            }

            // 精选题始终保留在前，其余动态题打乱后填充
            const head = shuffle(quiz.slice(0, Math.min(curatedCount, minCount)));
            const tail = shuffle(quiz.slice(curatedCount));
            return [...head, ...tail].slice(0, minCount);
        };

        const buildReinforcementQs = (mistakeMeta) => {
            const qs = [];
            if (!mistakeMeta) return qs;

            if (mistakeMeta.type === 'word') {
                const w = mistakeMeta.data;
                const correct1 = w.m || 'Correct meaning';
                const opts1 = shuffle([
                    correct1,
                    `The opposite meaning of ${w.w}`,
                    'A random grammar term',
                    'An unrelated topic'
                ]);
                qs.push({
                    type: '错题巩固 - 词义回练',
                    q: `In the same unit context, what is the most suitable meaning of "${w.w}"?`,
                    opts: opts1,
                    ans: opts1.indexOf(correct1),
                    rat: `[解析] ${w.w} 的核心释义是：${w.m || '请回到单元词义理解'}。`,
                    meta: { type: 'word', data: w }
                });

                const correct2 = w.d || w.w;
                const opts2 = shuffle([
                    correct2,
                    `${w.w} to do blindly`,
                    `be ${w.w} with random`,
                    `an incorrect form of ${w.w}`
                ]);
                qs.push({
                    type: '错题巩固 - 搭配回练',
                    q: `Which form or collocation is correctly related to "${w.w}"?`,
                    opts: opts2,
                    ans: opts2.indexOf(correct2),
                    rat: `[解析] 正确搭配/派生形式是：${correct2}。`,
                    meta: { type: 'word', data: w }
                });
            } else if (mistakeMeta.type === 'grammar') {
                const g = mistakeMeta.data;
                const correct1 = g.r || g.p || g.t;
                const opts1 = shuffle([
                    correct1,
                    'Ignore the sentence structure and just choose the longest form.',
                    'Use the same pattern in every sentence.',
                    'Translate Chinese directly without checking grammar.'
                ]);
                qs.push({
                    type: '错题巩固 - 规则回练',
                    q: `What is the key rule behind "${g.t}"?`,
                    opts: opts1,
                    ans: opts1.indexOf(correct1),
                    rat: `[解析] 核心规则是：${g.r || g.p || g.t}。`,
                    meta: { type: 'grammar', data: g }
                });

                const correct2 = g.p || g.r || 'Check structure, meaning and signal words.';
                const opts2 = shuffle([
                    correct2,
                    'Guess according to feeling.',
                    'Prefer the -ing form whenever uncertain.',
                    'Ignore subject, tense and logical relation.'
                ]);
                qs.push({
                    type: '错题巩固 - 避坑回练',
                    q: `How should you avoid mistakes on "${g.t}" next time?`,
                    opts: opts2,
                    ans: opts2.indexOf(correct2),
                    rat: `[解析] 避免失分要点：${g.p || g.r || '先看句子结构，再看语义和语法标志'}。`,
                    meta: { type: 'grammar', data: g }
                });
            } else if (mistakeMeta.type === 'sentence') {
                const s = mistakeMeta.data;
                const correct = s.e;
                const opts = shuffle([
                    correct,
                    'It means something completely opposite.',
                    'It only explains a grammar point.',
                    'It has no connection with the unit.'
                ]);
                qs.push({
                    type: '错题巩固 - 句意回练',
                    q: `Choose the best understanding of the sentence:
"${s.z}"`,
                    opts,
                    ans: opts.indexOf(correct),
                    rat: `[解析] 正确理解是：${s.e}。`,
                    meta: { type: 'sentence', data: s }
                });
            } else if (mistakeMeta.type === 'writing') {
                const w = mistakeMeta.data?.word;
                const g = mistakeMeta.data?.grammar;
                const correct = `Use the word accurately, keep the topic clear, and match the grammar point "${g?.t || 'of the unit'}".`;
                const opts = shuffle([
                    correct,
                    'Use a memorized sentence without checking whether it fits the topic.',
                    'Choose vocabulary only by difficulty level.',
                    'Ignore grammar and focus only on Chinese meaning.'
                ]);
                qs.push({
                    type: '错题巩固 - 写作回练',
                    q: `When writing with "${w?.w || 'the target word'}", what should you do first?`,
                    opts,
                    ans: opts.indexOf(correct),
                    rat: `[解析] 写作时要同时保证主题、词义、搭配和语法都正确。`,
                    meta: { type: 'writing', data: { word: w, grammar: g } }
                });
            }

            return qs;
        };


        // ==========================================
        // 5.5 错题考点识别 + 举一反三生成（读解析定考点，比只匹配题干词精准得多）
        // ==========================================
        // 语法术语强词表：解析里出现其一即为强语法信号（不含 ed/ing 等短串，避免普通单词误触发）
        const STRONG_GRAMMAR_TERMS = ['介词', '时态', '定语', '从句', '非谓', '谓语', '分词', '被动', '语态', '主谓', '一致', '冠词', '连词', '副词', '形容', '名词', '代词', '情态', '虚拟', '倒装', '比较', '最高级', '不定式', '动名词', '主语', '宾语', '表语', '完成时', '过去式', '现在时', '将来'];
        // 把语法点标题/标签拆成可比对的关键词：英文≥3字母整词，中文按滑窗二字词；-ed/-ing 作为带连字符的字面量保留
        const pointTokens = (s) => {
            const t = new Set();
            const src = s || '';
            (src.match(/-(?:ed|ing)\b/gi) || []).forEach(x => t.add(x.toLowerCase()));
            src.split(/[^A-Za-z一-龥]+/).forEach(seg => {
                if (!seg) return;
                if (/^[A-Za-z]+$/.test(seg)) { if (seg.length >= 4) t.add(seg.toLowerCase()); return; }
                for (let i = 0; i + 2 <= seg.length; i++) t.add(seg.slice(i, i + 2));
            });
            return [...t];
        };
        // 通用语法模式：读解析的措辞直接判考点（题库题解析措辞有规律，比匹配题干词精准）
        const GRAMMAR_RULES = [
            { re: /令人|感到.{0,6}的|人用|物用|-ed.{0,20}-ing|-ing.{0,20}-ed|现在分词|过去分词|分词作/, label: '-ed / -ing 分词与情感形容词', tokens: ['-ed', '-ing', '分词', '令人', '感到', '人用', '物用'] },
            { re: /定语从句|先行词|关系代词|关系副词/, label: '定语从句', tokens: ['定语', '从句', '先行', '关系'] },
            { re: /主谓一致|谓语用单数|谓语用复数|单复数.{0,6}一致/, label: '主谓一致', tokens: ['主谓', '一致', '单数', '复数'] },
            { re: /被动语态|被动|be\s+done/, label: '被动语态', tokens: ['被动', '语态'] },
            { re: /现在完成|过去完成|一般过去|一般现在|将来时|进行时|时态/, label: '动词时态', tokens: ['时态', '完成', '过去', '将来', '进行'] },
            { re: /不定式|动名词|非谓语|to\s+do\s+作/, label: '非谓语动词', tokens: ['不定', '动名', '非谓', '谓语'] },
            { re: /名词性从句|宾语从句|主语从句|表语从句|同位语/, label: '名词性从句', tokens: ['从句', '宾语', '主语', '表语', '同位'] },
            { re: /情态动词|虚拟语气/, label: '情态动词与虚拟语气', tokens: ['情态', '虚拟'] },
            { re: /比较级|最高级|倍数表达/, label: '比较等级', tokens: ['比较', '最高'] },
            { re: /冠词/, label: '冠词', tokens: ['冠词'] },
            { re: /介词/, label: '介词', tokens: ['介词'] },
            { re: /副词修饰|形容词修饰|词性辨析|词性/, label: '词性与修饰', tokens: ['副词', '形容', '词性', '修饰'] },
        ];
        // 关键词命中打分：强术语/长英文词 +2，普通二字词 +1；≥2 分才认定为该语法点
        const scoreTokens = (tokens, hay) => {
            let score = 0;
            tokens.forEach(tok => {
                if (!hay.includes(tok)) return;
                score += (STRONG_GRAMMAR_TERMS.includes(tok) || /^[a-z]{4,}$/.test(tok)) ? 2 : 1;
            });
            return score;
        };
        // 找出本单元语法填空里与该考点同类的空（举一反三的真题来源）
        const matchFillIdxs = (unitKey, tokens) => {
            const gf = GRAMMAR_FILL_DB[unitKey];
            if (!gf || !tokens || !tokens.length) return [];
            const idxs = [];
            gf.blanks.forEach((b, i) => {
                if (b.tag && scoreTokens(tokens, b.tag.toLowerCase()) >= 2) idxs.push(i);
            });
            return idxs;
        };
        // 从整篇语法填空里抠出含第 n 空的那句话，其余空用答案填好（不用 lookbehind，兼容老 Safari）
        const grammarFillSentence = (gf, n) => {
            if (!gf || !gf.text) return null;
            let t = gf.text;
            gf.blanks.forEach((b, i) => {
                if (i + 1 === n) return;
                t = t.split(`{${i + 1}}`).join((b.ans && b.ans[0]) || b.hint || '');
            });
            const parts = t.match(/[^.!?。]*[.!?。]?/g) || [t];
            const hit = parts.find(p => p.includes(`{${n}}`));
            return hit ? hit.trim().replace(`{${n}}`, '______') : null;
        };
        // 用语法填空的空位造一道单句应用题：同考点、真语境、没见过
        const buildGrammarAppQ = (unitKey, blankIdx) => {
            const gf = GRAMMAR_FILL_DB[unitKey];
            if (!gf) return null;
            const b = gf.blanks[blankIdx];
            if (!b || !b.ans || !b.ans.length) return null;
            const sentence = grammarFillSentence(gf, blankIdx + 1);
            if (!sentence) return null;
            const correct = b.ans[0];
            const base = (b.hint || '').trim();
            const cands = [];
            if (base) {
                const forms = [base, base + 's', base + 'ed', base + 'ing', 'to ' + base, base + 'ly'];
                if (/e$/.test(base)) { forms.push(base.slice(0, -1) + 'ing'); forms.push(base + 'd'); }
                forms.forEach(f => { if (f && f !== correct && !(b.ans || []).includes(f) && !cands.includes(f)) cands.push(f); });
            }
            const opts = shuffle([correct, ...shuffle(cands).slice(0, 3)]);
            if (opts.length < 2) return null;
            return {
                type: '举一反三 - 语法应用',
                q: `[举一反三] 用 "${base || correct}" 的适当形式完成句子：\n${sentence}`,
                opts,
                ans: opts.indexOf(correct),
                rat: `[解析] 考点：${b.tag || '语法变形'}。这里应填 ${correct}。`,
                meta: null,
            };
        };

        // ==========================================
        // 6. 纯净登录组件
        // ==========================================
        const LoginScreen = ({ onLogin }) => {
            const [pwd, setPwd] = useState('');
            const [err, setErr] = useState('');

            const handleLogin = (e) => {
                e?.preventDefault();
                if (pwd === '0825') {
                    onLogin('tangtang');
                } else if (pwd === '0315') {
                    onLogin('mama');
                } else if (pwd === '9999') {
                    onLogin('baba');
                } else if (pwd === '0000') {
                    onLogin('admin');
                } else {
                    setErr('密码不正确，请重新输入');
                }
            };

            return (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-hidden" style={{ background: 'var(--c-bg)' }}>
                    {/* 品牌光斑舞台：与应用内背景同一语言 */}
                    <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-400/25 blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-32 -right-20 w-[460px] h-[460px] rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />
                    <div className="absolute top-1/3 right-1/4 w-[260px] h-[260px] rounded-full bg-fuchsia-400/12 blur-3xl pointer-events-none" />

                    <div className="float-in relative w-full max-w-md rounded-[36px] bg-white/85 backdrop-blur-2xl border border-white/80 shadow-[inset_0_1.5px_0_rgba(255,255,255,1),0_24px_70px_rgba(79,70,229,0.16)] p-7 md:p-9">
                        <div className="relative w-20 h-20 mx-auto mb-6">
                            <div className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-indigo-500 to-blue-500 blur-lg opacity-40 scale-110" />
                            <div className="relative w-20 h-20 bg-gradient-to-br from-indigo-500 via-blue-500 to-sky-400 rounded-[24px] flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                <GraduationCap className="w-10 h-10 text-white" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-black text-center tracking-tight logo-text">糖糖提分通</h2>
                        <p className="text-sm text-slate-500 text-center mt-2.5 mb-7 leading-relaxed font-medium">找准诀窍 · 反复练习 · 一步步靠近 150 分</p>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <input
                                type="password"
                                value={pwd}
                                onChange={(e) => {
                                    setPwd(e.target.value);
                                    setErr('');
                                }}
                                placeholder="请输入密码"
                                autoFocus
                                className="w-full rounded-2xl bg-slate-50/80 border-2 border-slate-200/80 px-4 py-4 text-center text-xl font-bold tracking-[0.4em] text-slate-900 placeholder:tracking-normal placeholder:font-medium placeholder:text-slate-400 transition-all focus:outline-none focus:border-indigo-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(99,102,241,0.12)]"
                            />
                            {err && <p className="text-rose-500 text-sm text-center font-semibold">{err}</p>}
                            <button type="submit" className="w-full py-4 btn-brand text-[16px] tracking-wide">
                                进入学习
                            </button>
                        </form>
                        <p className="text-[11px] text-slate-400 text-center mt-6 font-medium">每天 20 分钟 · 让坚持看得见 🔥</p>
                    </div>
                </div>
            );
        };

        // 闪卡组件
        const FlashcardCarousel = ({ cards, playingWord, handlePlayAudio, onUpdateCardStatus, loopStats, onRestartLoop, onResetAllCards, onGoPractice }) => {
            const [flipped, setFlipped] = useState(false);

            if (!cards || cards.length === 0) {
                const wrongCount = loopStats?.wrongCount || 0;
                return (
                    <div className="text-center p-8 card-lg animate-in zoom-in-95">
                        <div className={`w-20 h-20 ${wrongCount === 0 ? 'bg-emerald-100' : 'bg-amber-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                            {wrongCount === 0 ? <CheckCircle2 className="w-10 h-10 text-emerald-500" /> : <RotateCcw className="w-10 h-10 text-amber-500" />}
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">{wrongCount === 0 ? '卡片已清零' : '本轮已完成'}</h2>
                        <p className="text-slate-500 font-medium mb-6">{wrongCount === 0 ? '这一单元所有互动卡片都已经记住了。' : `本轮还有 ${wrongCount} 张打叉卡片，点击下方按钮继续重新生成新一轮。`}</p>
                        <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
                            <div className="bg-slate-50 rounded-2xl py-3 px-4">
                                <div className="text-slate-400 text-xs mb-1">当前轮次</div>
                                <div className="font-bold text-slate-800">第 {loopStats?.rounds || 1} 轮</div>
                            </div>
                            <div className="bg-slate-50 rounded-2xl py-3 px-4">
                                <div className="text-slate-400 text-xs mb-1">本轮打叉</div>
                                <div className="font-bold text-slate-800">{wrongCount} 张</div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 max-w-sm mx-auto">
                            {onGoPractice && <button onClick={onGoPractice} className="w-full py-4 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2"><Brain className="w-5 h-5" />去单词闯关测一测</button>}
                            {wrongCount > 0 && <button onClick={onRestartLoop} className="w-full py-4 btn-warn">重新生成打叉卡片</button>}
                            <button onClick={onResetAllCards} className="w-full py-4 btn-ghost">重新开始本单元全部卡片</button>
                        </div>
                    </div>
                );
            }

            const card = cards[0];

            const handleNext = (status) => {
                setFlipped(false);
                setTimeout(() => {
                    onUpdateCardStatus(card, status);
                }, 250);
            };

            return (
                <div className="w-full max-w-sm mx-auto flex flex-col items-center animate-in fade-in duration-500">
                    <div className="w-full flex justify-between items-center mb-6 px-2">
                        <span className="text-xs font-bold text-slate-400 tracking-wider">剩余卡片：{cards.length}</span>
                        <div className="flex-1 mx-4 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 transition-all duration-300 ease-out" style={{ width: `${Math.min(100, (((loopStats?.total || cards.length) - cards.length + 1) / Math.max(1, loopStats?.total || cards.length)) * 100)}%` }} />
                        </div>
                    </div>

                    <div className="w-full aspect-[3/4] perspective-1000 cursor-pointer mb-8" onClick={() => setFlipped(!flipped)}>
                        <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d shadow-[0_20px_40px_rgba(0,0,0,0.08)] rounded-[2rem] ${flipped ? 'rotate-y-180' : 'active:scale-[0.98]'}`}>
                            <div className="absolute inset-0 bg-white border border-slate-100 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center backface-hidden shadow-inner">
                                <span className="text-2xl font-bold text-slate-800 tracking-tight mb-8 whitespace-pre-wrap leading-relaxed">{card.f}</span>
                                {card.type !== 'grammar' && (
                                    <button onClick={(e) => handlePlayAudio(card.f, e)} className="p-4 bg-blue-50 active:bg-blue-100 rounded-full transition-all text-blue-500 shadow-inner">
                                        <Volume2 className={`w-8 h-8 ${playingWord === card.f ? 'animate-pulse text-blue-400' : ''}`} />
                                    </button>
                                )}
                                <div className="absolute bottom-6 text-slate-300 text-xs font-medium flex items-center gap-1">
                                    <RotateCcw className="w-3 h-3" /> 点击翻转
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center text-white rotate-y-180 backface-hidden shadow-inner overflow-y-auto">
                                <span className="text-[17px] font-semibold leading-relaxed whitespace-pre-wrap">{card.b}</span>
                            </div>
                        </div>
                    </div>

                    {flipped ? (
                        <div className="flex gap-4 w-full animate-in fade-in slide-in-from-bottom-2">
                            <button onClick={() => handleNext('unknown')} className="flex-1 py-4 btn-ghost text-rose-500 border border-rose-100 flex justify-center items-center gap-1">
                                <XCircle className="w-5 h-5" /> 还不知道
                            </button>
                            <button onClick={() => handleNext('known')} className="flex-1 py-4 btn-ok flex justify-center items-center gap-1">
                                <CheckCircle2 className="w-5 h-5" /> 记住了
                            </button>
                        </div>
                    ) : (
                        <div className="h-[58px] w-full flex items-center justify-center text-slate-400 text-sm font-medium">请点击卡片查看答案</div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 6.5 单词闯关：间隔重复 + 语境回想引擎
        // ==========================================
        // Leitner 5 盒，盒号越高复习间隔越长（天）。答对升一盒，答错回到 1 盒。
        const SRS_INTERVALS = [0, 1, 3, 7, 15]; // index = box-1
        const SRS_DAY = 24 * 60 * 60 * 1000;
        const vocabKey = (unitKey, w) => `${unitKey}::${w}`;

        // 记忆阶梯：记忆越牢，检索方式越难（认识 → 回想 → 语境 → 拼写 → 听写）
        const VOCAB_LADDER = [
            { qt: 'meanChoice', label: '看词选义', desc: '刚认识：看英文选中文' },
            { qt: 'wordChoice', label: '看义选词', desc: '反向回想：看中文选英文' },
            { qt: 'sentChoice', label: '例句填空', desc: '语境运用：句子里选词' },
            { qt: 'spell', label: '拼写', desc: '主动输出：自己拼出来' },
            { qt: 'listen', label: '听写', desc: '终极检验：听音默写' },
        ];
        const typeForBox = (box) => VOCAB_LADDER[Math.max(0, Math.min((box || 1) - 1, 4))].qt;

        // 错因分类：答错后学生自己点一下"为什么错"，比系统瞎猜准得多
        const MISTAKE_CAUSES = [
            { id: 'word', label: '单词不认识', advice: '先去"单词"页把相关单元的词过一遍（智能模式会自动从最简单的"看词选义"开始），词认识了题自然就会了' },
            { id: 'colloc', label: '固定搭配不熟', advice: '去"笔记"页看每个词的搭配栏，搭配是靠"见得多"记住的，每天读两遍比死背快' },
            { id: 'structure', label: '句子结构没看懂', advice: '读长句先找谓语动词，再往前找主语——每天挑 3 个长句练"找主干"，两周就有感觉' },
            { id: 'grammar', label: '语法规则混淆', advice: '去"笔记"页重看对应语法讲解，再做一篇语法填空验证，规则要在题里用一次才算真懂' },
            { id: 'distractor', label: '干扰项误判', advice: '做题时先自己想答案再看选项，别让干扰项"先入为主"；两个都像对的，回原句找证据' },
            { id: 'careless', label: '粗心/审题失误', advice: '审题时圈出 not / except / 主语单复数这类关键词，粗心不是能力问题，是习惯问题，改得掉' },
        ];
        const causeOf = (id) => MISTAKE_CAUSES.find(c => c.id === id) || null;

        // 今日题型轮换：一周七天各主攻一个题型，保证所有板块都在保温（不加长每天的路线）
        // 解决的问题：糖糖只跟今日路线走，抽屉里的模块她不会主动点开
        const WEEK_ROTATION = [
            { day: 0, tab: 'cards', kind: 'cards', need: 8, label: '互动卡片', emoji: '🃏',
              why: '周日轻松一点：用卡片把这周学过的词和考点快速过一遍，翻卡比做题省力，但一样能保温。',
              todo: '一组卡片约 8 张，认不出来的会自动排回队列再考你', gain: '这周学的词不会睡过去，下周开新内容时不用回头补' },
            { day: 1, tab: 'cloze', kind: 'cloze', need: 1, label: '完形填空', emoji: '📝',
              why: '完形考的是"读懂上下文再选词"，浙江卷占 15 分。一周练一篇，语感才不会生。',
              todo: '先通读全文抓大意，再回头逐空选——别一空一空地啃', gain: '完形最好成绩有机会刷新，语境选词的手感会明显变好' },
            { day: 2, tab: 'seven', kind: 'seven', need: 1, label: '七选五', emoji: '🧩',
              why: '七选五是最容易靠"技巧"提分的题型：三个钩子（代词/关联词/话题词）学会了就能稳拿分。',
              todo: '每个空先看前后句找钩子，再去选项里找呼应的词', gain: '这类题一旦形成套路，正确率提升会非常快' },
            { day: 3, tab: 'reading', kind: 'reading', need: 1, label: '阅读理解', emoji: '📖',
              why: '阅读是英语的地基，也是分值最重的板块。一周至少一篇，保持读长文章的耐力。',
              todo: '细节题回原文定位，推断题别过度发挥——答案永远是原文的合理延伸', gain: '读得越多，做其他题型时读题干的速度也会跟着变快' },
            { day: 4, tab: 'listening', kind: 'listening', need: 1, label: '句子精听', emoji: '🎧',
              why: '听力是最容易被忽略、也最容易靠日积月累提分的。基础弱先练"听清一个句子"，别一上来就做整套。',
              todo: '第一遍抓大意，第二遍抠细节词，最后逐句对照原文', gain: '耳朵对英语的敏感度只能靠天天听积累，停一周就退步' },
            { day: 5, tab: 'writing', kind: 'writingTrain', need: 1, label: '读后续写训练', emoji: '✍️', sec: 'xuxietrain',
              why: '读后续写占 25 分，是浙江卷单项最大的一题。它靠的是套路和手感，不是天赋——每周练一次就够。',
              todo: '重点是"接得上首句 + 用上原文伏笔 + 动作情绪交替"', gain: '走完六步就等于写了一篇续写的骨架，考场上不会再一片空白' },
            { day: 6, tab: 'chunks', kind: 'chunks', need: 1, label: '词块工坊', emoji: '🧱',
              why: '高中英语提分靠"词块+句型"，不靠单词数量。周六花点时间把词吃透到会造句的程度。',
              todo: '一个词走四层：含义→搭配→例句→自己造一句', gain: '自己写过一次的词很难忘，还会存进"我的好句本"考前翻' },
        ];
        const rotationOfToday = () => WEEK_ROTATION.find(r => r.day === new Date().getDay()) || WEEK_ROTATION[1];

        const VocabDrill = ({ unitData, unitKey, vocabData, setVocabData, playAudio, playingWord, globalItems }) => {
            const isGlobal = !!globalItems; // 跨单元"今日复习"模式
            // 全局词表在挂载时冻结：作答会让到期列表实时缩小，若跟随 props 变化会跳过结算画面
            const [frozenGlobal] = useState(() => globalItems || null);
            const words = isGlobal ? (frozenGlobal || []) : (unitData.words || []).filter(w => w.ex); // 仅练有例句的词
            const keyOf = (w) => vocabKey(w._uk || unitKey, w.w);
            const buildDeck = () => {
                if (words.length === 0) return [];
                let list;
                if (isGlobal) list = words.slice(); // 全局模式：传入的都是到期词
                else {
                    const now = Date.now();
                    const due = words.filter(w => {
                        const rec = vocabData[keyOf(w)];
                        return !rec || (rec.due || 0) <= now;
                    });
                    list = (due.length > 0 ? due : words).slice();
                }
                // 智能模式：出题时按当时的记忆等级冻结题型（作答会改盒级，不能跟着变）
                return shuffle(list).map(w => ({ ...w, _qt: typeForBox(vocabData[keyOf(w)]?.box), _opts: null, _mopts: null }));
            };
            const [deck, setDeck] = useState(buildDeck);
            const [pos, setPos] = useState(0);
            const [picked, setPicked] = useState(null);
            const [mode, setMode] = useState('auto'); // auto 智能(按记忆阶梯) | choice 选择 | spell 拼写 | listen 听写
            const [typed, setTyped] = useState('');
            const [inputResult, setInputResult] = useState(null);
            const [roundDone, setRoundDone] = useState(0);
            const [roundRight, setRoundRight] = useState(0);
            const [finished, setFinished] = useState(false);

            // 切换单元/模式来源时重置
            useEffect(() => {
                setDeck(buildDeck()); setPos(0); setPicked(null); setTyped(''); setInputResult(null);
                setRoundDone(0); setRoundRight(0); setFinished(false);
            }, [unitKey, isGlobal]);

            if (words.length === 0) {
                return (
                    <div className="text-center p-10 card-lg text-slate-400 font-medium">
                        {isGlobal ? '🎉 今天没有到期待复习的单词，记忆保持得很好！' : '本单元的单词闯关正在制作中，敬请期待。'}
                    </div>
                );
            }

            const masteredCount = words.filter(w => (vocabData[keyOf(w)]?.box || 0) >= 5).length;

            const restart = () => {
                setDeck(buildDeck()); setPos(0); setPicked(null); setTyped(''); setInputResult(null);
                setRoundDone(0); setRoundRight(0); setFinished(false);
            };

            if (finished || deck.length === 0) {
                return (
                    <div className="max-w-xl mx-auto">
                        <div className="text-center bg-white rounded-[32px] p-10 shadow-[0_10px_40px_rgba(15,23,42,0.06)] border border-white/70">
                            <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-violet-500/30">
                                <Brain className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold mb-2 tracking-tight">{isGlobal ? '今日复习完成' : '本组完成'}</h2>
                            {roundDone > 0 && <div className="text-5xl font-bold text-violet-500 mb-2 tracking-tighter">{roundRight}<span className="text-xl text-slate-300 mx-1 font-medium">/</span>{roundDone}</div>}
                            <p className="text-slate-500 font-medium mb-8">{isGlobal ? '本组单词都过了一遍，记忆曲线已更新' : `本单元已掌握 ${masteredCount} / ${words.length} 个单词`}</p>
                            <button onClick={restart} className="w-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform mb-3">再来一组</button>
                        </div>
                    </div>
                );
            }

            const cur = deck[pos];
            const curBox = vocabData[keyOf(cur)]?.box || 1;
            // 当前题型：智能模式用出题时冻结的 _qt；手动模式按选择的 tab
            const qType = mode === 'auto' ? (cur._qt || 'sentChoice') : (mode === 'choice' ? 'sentChoice' : mode);
            const ladderInfo = VOCAB_LADDER.find(l => l.qt === qType) || VOCAB_LADDER[2];
            const isChoiceType = qType === 'meanChoice' || qType === 'wordChoice' || qType === 'sentChoice';

            // 干扰项：同单元其他词；全局模式下不足时用该词所在单元补齐
            let others = words.filter(w => w.w !== cur.w);
            if (others.length < 3) {
                const pool = (getUnitData(cur._uk || unitKey)?.words || []).filter(w => w.ex && w.w !== cur.w);
                others = [...others, ...pool.filter(p => !others.some(o => o.w === p.w))];
            }
            const distractors = shuffle(others.slice()).slice(0, 3).map(w => w.w);
            const opts = (cur._opts || (cur._opts = shuffle([cur.w, ...distractors])));
            // 词义选项（看词选义用）：正确释义 + 3 个同单元其他词的释义
            const meanDistractors = shuffle(others.map(o => o.m).filter((m, i, a) => m !== cur.m && a.indexOf(m) === i)).slice(0, 3);
            const mopts = (cur._mopts || (cur._mopts = shuffle([cur.m, ...meanDistractors])));
            const choiceOpts = qType === 'meanChoice' ? mopts : opts;
            const choiceAnswer = qType === 'meanChoice' ? cur.m : cur.w;
            const blanked = cur.ex.replace(new RegExp(cur.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');

            const answered = isChoiceType ? picked !== null : inputResult !== null;
            const isCorrect = isChoiceType ? (picked !== null && choiceOpts[picked] === choiceAnswer) : inputResult === true;

            const applyResult = (correct) => {
                const rec = vocabData[keyOf(cur)] || { box: 1, seen: 0 };
                const newBox = correct ? Math.min((rec.box || 1) + 1, 5) : 1;
                const due = Date.now() + SRS_INTERVALS[newBox - 1] * SRS_DAY;
                setVocabData(prev => ({ ...prev, [keyOf(cur)]: { box: newBox, due, seen: (rec.seen || 0) + 1 } }));
                setRoundDone(n => n + 1);
                if (correct) setRoundRight(n => n + 1);
                else setDeck(d => [...d, { ...cur, _qt: 'meanChoice', _opts: null, _mopts: null }]); // 答错：本组内退回最基础题型再练一次
            };

            const onPick = (idx) => {
                if (picked !== null) return;
                setPicked(idx);
                applyResult(choiceOpts[idx] === choiceAnswer);
            };

            const onSubmitTyped = () => {
                if (inputResult !== null || !typed.trim()) return;
                const ok = typed.trim().toLowerCase() === cur.w.toLowerCase();
                setInputResult(ok);
                applyResult(ok);
            };

            const next = () => {
                if (pos + 1 >= deck.length) setFinished(true);
                else { setPos(p => p + 1); setPicked(null); setTyped(''); setInputResult(null); }
            };

            const switchMode = (m) => {
                if (m === mode) return;
                setMode(m); setPicked(null); setTyped(''); setInputResult(null);
            };

            const modeTabs = [
                { id: 'auto', label: '✦ 智能' },
                { id: 'choice', label: '选择' },
                { id: 'spell', label: '拼写' },
                { id: 'listen', label: '听写' },
            ];

            return (
                <div className="max-w-xl mx-auto">
                    <div className="card-lg p-6 md:p-8">
                        <div className="flex justify-between items-center mb-4">
                            <span className={`px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide ${isGlobal ? 'bg-amber-100 text-amber-700' : 'bg-violet-100 text-violet-700'}`}>{isGlobal ? '📌 今日复习' : '语境回想'}</span>
                            <span className="text-xs font-bold text-slate-400">{isGlobal ? `第 ${Math.min(pos + 1, deck.length)} / ${deck.length} 个` : `本单元已掌握 ${masteredCount}/${words.length}`}</span>
                        </div>

                        <div className="flex gap-2 mb-4 flex-wrap">
                            {modeTabs.map(t => (
                                <button key={t.id} onClick={() => switchMode(t.id)} className={`px-4 py-1.5 rounded-full text-[12px] font-bold transition-all ${mode === t.id ? 'bg-violet-500 text-white shadow-md shadow-violet-500/25' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{t.label}</button>
                            ))}
                        </div>

                        <div className="flex items-center justify-between gap-3 mb-5 px-3.5 py-2.5 bg-violet-50/70 border border-violet-100 rounded-xl">
                            <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider mr-1">记忆等级</span>
                                {[1, 2, 3, 4, 5].map(b => (
                                    <span key={b} className={`w-2.5 h-2.5 rounded-full transition-colors ${b <= curBox ? 'bg-violet-500' : 'bg-violet-200/70'}`} />
                                ))}
                            </div>
                            <span className="text-[11px] font-bold text-violet-600">{ladderInfo.label}{mode === 'auto' ? ` · ${ladderInfo.desc}` : ''}</span>
                        </div>

                        {qType === 'meanChoice' && (
                            <div className="text-center mb-6">
                                <div className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-3">选出正确的中文意思</div>
                                <p className="text-4xl font-black tracking-tight mb-2 cursor-pointer inline-flex items-center gap-3" onClick={(e) => playAudio(cur.w, e)}>
                                    {cur.w} <Volume2 className={`w-6 h-6 ${playingWord === cur.w ? 'text-violet-500' : 'text-slate-300'}`} />
                                </p>
                                <p className="text-[12px] text-slate-400 font-medium mb-2">点单词可听发音</p>
                            </div>
                        )}
                        {qType === 'wordChoice' && (
                            <div className="text-center mb-6">
                                <div className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-3">选出对应的英文单词</div>
                                <p className="text-3xl font-black tracking-tight mb-2">{cur.m}</p>
                            </div>
                        )}
                        {(qType === 'sentChoice' || qType === 'spell') && (
                            <>
                                <div className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-2">{qType === 'sentChoice' ? '选出填入空格的词' : '拼出填入空格的词'}</div>
                                <p className="text-[18px] font-semibold leading-relaxed mb-2 whitespace-pre-wrap">{blanked}</p>
                                <p className="text-sm font-medium text-slate-500 mb-6">{cur.exCn}（提示：{cur.m}{qType === 'spell' ? ` · 首字母 ${cur.w[0]}` : ''}）</p>
                            </>
                        )}
                        {qType === 'listen' && (
                            <div className="text-center mb-6">
                                <div className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-4">听发音，拼出这个单词</div>
                                <button onClick={(e) => playAudio(cur.w, e)} className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-violet-500/30 active:scale-95 transition-transform mb-4">
                                    <Volume2 className="w-10 h-10" />
                                </button>
                                <p className="text-sm font-medium text-slate-500">提示：{cur.m}（点喇叭可重复播放）</p>
                            </div>
                        )}

                        {isChoiceType ? (
                            <div className="space-y-3">
                                {choiceOpts.map((opt, i) => (
                                    <button key={i} onClick={() => onPick(i)} className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between text-[15px] font-bold ${picked === null ? 'border-slate-100 bg-white active:bg-slate-50 hover:border-violet-200' : opt === choiceAnswer ? 'option-correct text-emerald-800' : picked === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>
                                        <span>{opt}</span>
                                        {picked !== null && opt === choiceAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                                        {picked !== null && picked === i && opt !== choiceAnswer && <XCircle className="w-5 h-5 text-rose-500" />}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <input
                                    type="text" value={typed} onChange={(e) => setTyped(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === 'Enter') onSubmitTyped(); }}
                                    disabled={inputResult !== null}
                                    placeholder="在这里输入单词…" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false"
                                    className={`flex-1 p-4 rounded-2xl border-2 text-[16px] font-bold outline-none transition-all ${inputResult === null ? 'border-slate-200 focus:border-violet-400 bg-white' : inputResult ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-rose-300 bg-rose-50 text-rose-800'}`}
                                />
                                <button onClick={onSubmitTyped} disabled={inputResult !== null || !typed.trim()} className="px-6 rounded-2xl bg-violet-500 text-white font-bold disabled:opacity-40 active:scale-95 transition-all">确认</button>
                            </div>
                        )}

                        {answered && (
                            <div className="mt-8">
                                <div className="p-5 bg-slate-50 rounded-2xl mb-6">
                                    <div className={`font-bold text-[11px] mb-2 uppercase tracking-widest ${isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>{isCorrect ? (mode === 'auto' && curBox < 5 ? `Correct · 记忆升到 ${curBox} 级` : 'Correct') : '记住它（已退回第 1 级，稍后再练）'}</div>
                                    <p className="text-slate-800 text-[15px] font-bold mb-1 cursor-pointer inline-flex items-center gap-2" onClick={(e) => playAudio(cur.w, e)}>
                                        {cur.w} <span className="font-medium text-slate-500">{cur.m}</span> <Volume2 className={`w-4 h-4 ${playingWord === cur.w ? 'text-violet-500' : 'text-slate-300'}`} />
                                    </p>
                                    <p className="text-slate-600 text-sm font-medium leading-relaxed">{cur.ex}</p>
                                    <p className="text-slate-400 text-xs font-medium mt-1">{cur.exCn}</p>
                                    {isGlobal && cur._uk && <p className="text-[10px] font-bold text-amber-500 mt-2 uppercase tracking-wider">来自 {cur._uk} 单元</p>}
                                </div>
                                <button onClick={next} className="w-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform shadow-lg shadow-violet-500/20">{pos + 1 >= deck.length ? '完成本组' : '下一个'}</button>
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        // ==========================================
        // 6.4 语法填空整篇仿真（高考同款：给词变形 + 纯空格，自己输入答案）
        // ==========================================
        const GrammarFill = ({ unitKey, record, onFinish }) => {
            const passage = GRAMMAR_FILL_DB[unitKey];
            const [answers, setAnswers] = useState(() => Array(10).fill(''));
            const [graded, setGraded] = useState(false);

            useEffect(() => { setAnswers(Array(10).fill('')); setGraded(false); }, [unitKey]);

            if (!passage) {
                return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元的语法填空正在制作中，敬请期待。</div>;
            }

            // 归一化：大小写/多空格/iOS 智能标点的弯撇号（doesn't 的直撇号会被键盘打成弯的）
            const norm = (s) => (s || '').trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
            const isRight = (i) => passage.blanks[i].ans.some(a => norm(a) === norm(answers[i]));
            const filledCount = answers.filter(a => a.trim()).length;
            const score = passage.blanks.reduce((n, _, i) => n + (isRight(i) ? 1 : 0), 0);

            const grade = () => {
                if (graded) return;
                setGraded(true);
                onFinish(passage.blanks.reduce((n, _, i) => n + (isRight(i) ? 1 : 0), 0));
            };
            const redo = () => { setAnswers(Array(10).fill('')); setGraded(false); };

            const parts = passage.text.split(/(\{\d+\})/g);

            return (
                <div className="max-w-3xl mx-auto space-y-5">
                    <div className="card-lg p-6 md:p-8">
                        <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
                            <span className="px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-indigo-100 text-indigo-700">语法填空 · 高考仿真</span>
                            {record && record.attempts > 0 && <span className="text-xs font-bold text-slate-400">最好成绩 {record.best}/10 · 已练 {record.attempts} 次</span>}
                        </div>
                        <h2 className="text-xl font-bold tracking-tight mb-2">{passage.title}</h2>
                        <p className="text-[12px] text-slate-400 font-medium mb-6">括号里有提示词的，填它的正确形式（注意：有时不用变形！）；没有提示词的，填一个适当的词（介词/连词/冠词/关系词等）。</p>

                        <div className="text-[16px] leading-[2.6] text-slate-800 font-medium">
                            {parts.map((p, pi) => {
                                const m = p.match(/^\{(\d+)\}$/);
                                if (!m) return <span key={pi}>{p}</span>;
                                const i = Number(m[1]) - 1;
                                const blank = passage.blanks[i];
                                return (
                                    <span key={pi} className="inline-flex items-baseline gap-1 mx-1 whitespace-nowrap">
                                        <span className="text-[11px] font-bold text-indigo-400">{m[1]}</span>
                                        <input
                                            type="text" value={answers[i]} disabled={graded}
                                            onChange={(e) => setAnswers(prev => prev.map((v, vi) => vi === i ? e.target.value : v))}
                                            autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false"
                                            className={`w-[110px] px-2 py-0.5 text-center text-[15px] font-bold border-0 border-b-2 outline-none bg-transparent transition-colors ${!graded ? 'border-slate-300 focus:border-indigo-500' : isRight(i) ? 'border-emerald-400 text-emerald-700' : 'border-rose-400 text-rose-600'}`}
                                        />
                                        {blank.hint && <span className="text-[14px] text-slate-500 font-semibold">({blank.hint})</span>}
                                    </span>
                                );
                            })}
                        </div>

                        {!graded ? (
                            <button onClick={grade} disabled={filledCount === 0} className="w-full mt-8 bg-gradient-to-r from-indigo-500 to-blue-500 text-white py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform shadow-lg shadow-indigo-500/20 disabled:opacity-40">交卷（已填 {filledCount}/10）</button>
                        ) : (
                            <div className="mt-8">
                                <div className="text-center mb-6">
                                    <div className="text-5xl font-bold tracking-tighter mb-1"><span className={score >= 7 ? 'text-emerald-500' : score >= 4 ? 'text-amber-500' : 'text-rose-500'}>{score}</span><span className="text-xl text-slate-300 font-medium"> / 10</span></div>
                                    <p className="text-sm font-medium text-slate-500">{score === 10 ? '满分！这篇的考点你全部拿下了 🎉' : score >= 7 ? '很棒！把错的几个考点记牢' : '别灰心，每个错空都是一个提分点'}</p>
                                </div>
                                <div className="space-y-2.5 mb-6">
                                    {passage.blanks.map((b, i) => !isRight(i) && (
                                        <div key={i} className="p-4 bg-rose-50/70 border border-rose-100 rounded-2xl">
                                            <div className="flex items-baseline gap-2 flex-wrap">
                                                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] flex items-center justify-center shrink-0 self-center">{i + 1}</span>
                                                {answers[i].trim() ? <span className="text-[14px] font-bold text-rose-500 line-through">{answers[i]}</span> : <span className="text-[12px] text-slate-400">（未填）</span>}
                                                <span className="text-[15px] font-bold text-emerald-700">→ {b.ans[0]}</span>
                                                {b.ans.length > 1 && <span className="text-[12px] text-slate-400">（也可：{b.ans.slice(1).join(' / ')}）</span>}
                                            </div>
                                            <p className="text-[12px] font-semibold text-amber-700 mt-1.5 ml-7">考点：{b.tag}</p>
                                        </div>
                                    ))}
                                    {score === 10 && <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-center text-[14px] font-bold text-emerald-700">全对！可以去挑战下一个单元了</div>}
                                </div>
                                <button onClick={redo} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold active:bg-slate-200">再做一遍</button>
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        // ==========================================
        // 6.45 阅读理解训练（试点必修一：整篇 + 4 题 + 诀窍落地讲解）
        // ==========================================
        const ReadingView = ({ unitKey, record, onFinish }) => {
            const data = READING_DB[unitKey];
            const [picks, setPicks] = useState({});
            const [graded, setGraded] = useState(false);

            useEffect(() => { setPicks({}); setGraded(false); }, [unitKey]);

            if (!data) {
                return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元的阅读训练正在制作中，敬请期待。</div>;
            }

            const score = data.qs.reduce((n, q, i) => n + (picks[i] === q.ans ? 1 : 0), 0);
            const allPicked = data.qs.every((_, i) => picks[i] != null);
            const letters = ['A', 'B', 'C', 'D'];

            const grade = () => { if (graded) return; setGraded(true); onFinish(score); };
            const redo = () => { setPicks({}); setGraded(false); };

            return (
                <div className="max-w-3xl mx-auto space-y-5">
                    <div className="card-lg p-6 md:p-8">
                        <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
                            <span className="px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-sky-100 text-sky-700">阅读理解 · {data.genre}</span>
                            {record && record.attempts > 0 && <span className="text-xs font-bold text-slate-400">最好成绩 {record.best}/4 · 已练 {record.attempts} 次</span>}
                        </div>
                        <h2 className="text-xl font-bold tracking-tight mb-1">{data.title}</h2>
                        <p className="text-[12px] text-slate-400 font-medium mb-5">先扫一遍下面 4 道题的题干圈关键词，再回来带着问题读文章——这是高考阅读的正确打开方式。</p>
                        <div className="space-y-4">
                            {data.text.split('\n\n').map((para, i) => (
                                <p key={i} className="text-[15px] leading-[1.9] text-slate-700 font-medium whitespace-pre-wrap">{para}</p>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        {data.qs.map((q, qi) => {
                            const picked = picks[qi];
                            const isRight = picked === q.ans;
                            return (
                                <div key={qi} className="card-lg p-5 md:p-6">
                                    <p className="font-bold text-[15px] mb-4 leading-relaxed"><span className="text-sky-500 mr-1.5">{qi + 1}.</span>{q.q}</p>
                                    <div className="space-y-2.5">
                                        {q.opts.map((opt, oi) => (
                                            <button key={oi} onClick={() => { if (!graded) setPicks(prev => ({ ...prev, [qi]: oi })); }}
                                                className={`w-full p-3.5 rounded-xl border-2 text-left text-[14px] font-semibold transition-all flex items-start gap-2.5 ${
                                                    !graded
                                                        ? (picked === oi ? 'border-sky-400 bg-sky-50 text-sky-800' : 'border-slate-100 bg-white hover:border-sky-200')
                                                        : oi === q.ans ? 'option-correct text-emerald-800'
                                                        : picked === oi ? 'option-wrong text-rose-800'
                                                        : 'border-slate-50 opacity-40'
                                                }`}>
                                                <span className="font-bold shrink-0">{letters[oi]}.</span><span>{opt}</span>
                                            </button>
                                        ))}
                                    </div>
                                    {graded && (
                                        <div className={`mt-4 p-4 rounded-xl ${isRight ? 'bg-emerald-50/70 border border-emerald-100' : 'bg-rose-50/70 border border-rose-100'}`}>
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <span className={`text-[11px] font-bold uppercase tracking-widest ${isRight ? 'text-emerald-500' : 'text-rose-500'}`}>{isRight ? 'Correct' : `正确答案 ${letters[q.ans]}`}</span>
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">💡 {q.skill}</span>
                                            </div>
                                            <p className="text-[13px] font-medium text-slate-600 leading-relaxed">{q.rat}</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {!graded ? (
                        <button onClick={grade} disabled={!allPicked} className="w-full bg-gradient-to-r from-sky-500 to-blue-500 text-white py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform shadow-lg shadow-sky-500/20 disabled:opacity-40">交卷（已选 {Object.keys(picks).length}/4）</button>
                    ) : (
                        <div className="card-lg p-6 text-center">
                            <div className="text-4xl font-bold tracking-tighter mb-1"><span className={score >= 3 ? 'text-emerald-500' : 'text-amber-500'}>{score}</span><span className="text-lg text-slate-300 font-medium"> / 4</span></div>
                            <p className="text-sm font-medium text-slate-500 mb-5">{score === 4 ? '全对！这篇的解题方法你已经掌握了 🎉' : '把错题的"💡诀窍"标签读一遍，方法比对错更重要'}</p>
                            <button onClick={redo} className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-2xl font-bold active:bg-slate-200">再做一遍</button>
                        </div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 6.46 完形填空整篇训练（15 空 × 4 选项，选中的词实时填入原文）
        // ==========================================
        const ClozeView = ({ unitKey, record, onFinish }) => {
            const data = CLOZE_DB[unitKey];
            const [picks, setPicks] = useState({});
            const [graded, setGraded] = useState(false);

            useEffect(() => { setPicks({}); setGraded(false); }, [unitKey]);

            if (!data) return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元的完形填空正在制作中，敬请期待。</div>;

            const letters = ['A', 'B', 'C', 'D'];
            const score = data.qs.reduce((n, q, i) => n + (picks[i] === q.ans ? 1 : 0), 0);
            const pickedCount = Object.keys(picks).length;

            const grade = () => { if (graded) return; setGraded(true); onFinish(score); };
            const redo = () => { setPicks({}); setGraded(false); };

            const parts = data.text.split(/(\{\d+\})/g);

            return (
                <div className="max-w-3xl mx-auto space-y-5">
                    <div className="card-lg p-6 md:p-8">
                        <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
                            <span className="px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-teal-100 text-teal-700">完形填空 · 高考仿真</span>
                            {record && record.attempts > 0 && <span className="text-xs font-bold text-slate-400">最好成绩 {record.best}/15 · 已练 {record.attempts} 次</span>}
                        </div>
                        <h2 className="text-xl font-bold tracking-tight mb-2">{data.title}</h2>
                        <p className="text-[12px] text-slate-400 font-medium mb-5">先通读全文抓主线（人物+情感走向），再逐空作答。选中的词会实时填进文章——填完重读一遍，不通顺就回来改。</p>
                        <div className="text-[15px] leading-[2.1] text-slate-700 font-medium">
                            {parts.map((p, pi) => {
                                const m = p.match(/^\{(\d+)\}$/);
                                if (!m) return <span key={pi} className="whitespace-pre-wrap">{p}</span>;
                                const i = Number(m[1]) - 1;
                                const picked = picks[i];
                                const q = data.qs[i];
                                return (
                                    <span key={pi} className={`inline-block mx-0.5 px-1.5 rounded-md border-b-2 text-[14px] font-bold ${
                                        !graded
                                            ? (picked != null ? 'border-teal-400 text-teal-700 bg-teal-50/60' : 'border-slate-300 text-slate-300')
                                            : picked === q.ans ? 'border-emerald-400 text-emerald-700 bg-emerald-50'
                                            : 'border-rose-400 text-rose-500 bg-rose-50'
                                    }`}>
                                        <span className="text-[10px] text-slate-400 mr-1">{m[1]}</span>
                                        {picked != null ? q.opts[picked] : '______'}
                                        {graded && picked !== q.ans && <span className="text-emerald-600 ml-1">→{q.opts[q.ans]}</span>}
                                    </span>
                                );
                            })}
                        </div>
                    </div>

                    <div className="card-lg p-5 md:p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                            {data.qs.map((q, qi) => {
                                const picked = picks[qi];
                                const isRight = picked === q.ans;
                                return (
                                    <div key={qi}>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${graded ? (isRight ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : picked != null ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{qi + 1}</span>
                                            {q.opts.map((opt, oi) => (
                                                <button key={oi} onClick={() => { if (!graded) setPicks(prev => ({ ...prev, [qi]: oi })); }}
                                                    className={`px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition-all ${
                                                        !graded
                                                            ? (picked === oi ? 'bg-teal-500 text-white shadow-sm' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100')
                                                            : oi === q.ans ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                                            : picked === oi ? 'bg-rose-100 text-rose-700 border border-rose-300 line-through'
                                                            : 'bg-slate-50 text-slate-300 border border-slate-50'
                                                    }`}>
                                                    <span className="text-[10px] opacity-60 mr-0.5">{letters[oi]}</span>{opt}
                                                </button>
                                            ))}
                                        </div>
                                        {graded && !isRight && <p className="text-[12px] font-medium text-slate-500 mt-1 ml-8 leading-relaxed">💡 {q.rat}</p>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {!graded ? (
                        <button onClick={grade} disabled={pickedCount < 15} className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform shadow-lg shadow-teal-500/20 disabled:opacity-40">交卷（已选 {pickedCount}/15）</button>
                    ) : (
                        <div className="card-lg p-6 text-center">
                            <div className="text-4xl font-bold tracking-tighter mb-1"><span className={score >= 11 ? 'text-emerald-500' : score >= 7 ? 'text-amber-500' : 'text-rose-500'}>{score}</span><span className="text-lg text-slate-300 font-medium"> / 15</span></div>
                            <p className="text-sm font-medium text-slate-500 mb-5">{score >= 13 ? '非常棒！完形的感觉找到了 🎉' : score >= 9 ? '不错！把错题的💡解析读一遍，线索都在原文里' : '别灰心——完形是"熟能生巧"最明显的题型，多练几篇就有感觉'}</p>
                            <button onClick={redo} className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-2xl font-bold active:bg-slate-200">再做一遍</button>
                        </div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 6.47 七选五训练（5 空 + 7 选项，先点空格再点选项字母）
        // ==========================================
        const SevenView = ({ unitKey, record, onFinish }) => {
            const data = SEVEN_DB[unitKey];
            const [picks, setPicks] = useState({}); // gapIndex -> optionIndex
            const [graded, setGraded] = useState(false);

            useEffect(() => { setPicks({}); setGraded(false); }, [unitKey]);

            if (!data) return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元的七选五正在制作中，敬请期待。</div>;

            const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
            const score = data.ans.reduce((n, a, i) => n + (picks[i] === a ? 1 : 0), 0);
            const pickedCount = Object.keys(picks).length;
            const usedBy = (oi) => Object.keys(picks).find(g => picks[g] === oi); // 该选项被哪个空用了

            const grade = () => { if (graded) return; setGraded(true); onFinish(score); };
            const redo = () => { setPicks({}); setGraded(false); };

            const parts = data.text.split(/(\{\d+\})/g);

            return (
                <div className="max-w-3xl mx-auto space-y-5">
                    <div className="card-lg p-6 md:p-8">
                        <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
                            <span className="px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-fuchsia-100 text-fuchsia-700">七选五 · 高考仿真</span>
                            {record && record.attempts > 0 && <span className="text-xs font-bold text-slate-400">最好成绩 {record.best}/5 · 已练 {record.attempts} 次</span>}
                        </div>
                        <h2 className="text-xl font-bold tracking-tight mb-2">{data.title}</h2>
                        <p className="text-[12px] text-slate-400 font-medium mb-5">用"三钩子"定位：代词钩（it/they/this 指代谁）· 关联词钩（However/Besides 接什么逻辑）· 话题词钩（选项关键词与上下文是否同话题）。有 2 个多余选项。</p>
                        <div className="text-[15px] leading-[2] text-slate-700 font-medium">
                            {parts.map((p, pi) => {
                                const m = p.match(/^\{(\d+)\}$/);
                                if (!m) return <span key={pi} className="whitespace-pre-wrap">{p}</span>;
                                const i = Number(m[1]) - 1;
                                const picked = picks[i];
                                const right = picked === data.ans[i];
                                return (
                                    <span key={pi} className={`inline-block mx-1 px-2 py-0.5 rounded-lg border-2 text-[13px] font-bold ${
                                        !graded
                                            ? (picked != null ? 'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700' : 'border-dashed border-slate-300 text-slate-400')
                                            : right ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                            : 'border-rose-300 bg-rose-50 text-rose-600'
                                    }`}>
                                        {m[1]}. {picked != null ? letters[picked] : '＿'}
                                        {graded && !right && <span className="text-emerald-600 ml-1">→{letters[data.ans[i]]}</span>}
                                    </span>
                                );
                            })}
                        </div>
                    </div>

                    <div className="card-lg p-5 md:p-6">
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">七个选项（两个多余）</div>
                        <div className="space-y-2 mb-5">
                            {data.options.map((opt, oi) => {
                                const usedGap = usedBy(oi);
                                const isCorrectSomewhere = graded && data.ans.includes(oi);
                                return (
                                    <div key={oi} className={`p-3 rounded-xl border text-[13px] font-medium leading-relaxed flex items-start gap-2 ${
                                        graded
                                            ? (isCorrectSomewhere ? 'border-emerald-200 bg-emerald-50/50 text-slate-700' : 'border-slate-100 bg-slate-50 text-slate-400')
                                            : usedGap != null ? 'border-fuchsia-200 bg-fuchsia-50/50 text-slate-700'
                                            : 'border-slate-100 bg-white text-slate-700'
                                    }`}>
                                        <span className="font-bold shrink-0">{letters[oi]}.</span>
                                        <span className="flex-1">{opt}</span>
                                        {!graded && usedGap != null && <span className="text-[10px] font-bold text-fuchsia-500 shrink-0">→ 空{Number(usedGap) + 1}</span>}
                                        {graded && !isCorrectSomewhere && <span className="text-[10px] font-bold text-slate-400 shrink-0">多余项</span>}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="space-y-3">
                            {[0, 1, 2, 3, 4].map(gi => (
                                <div key={gi}>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className={`w-7 h-7 rounded-full text-[12px] font-bold flex items-center justify-center shrink-0 ${graded ? (picks[gi] === data.ans[gi] ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : picks[gi] != null ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{gi + 1}</span>
                                        {letters.map((L, oi) => {
                                            const takenBy = usedBy(oi);
                                            const takenElsewhere = takenBy != null && Number(takenBy) !== gi;
                                            return (
                                                <button key={oi} onClick={() => { if (!graded) setPicks(prev => ({ ...prev, [gi]: oi })); }}
                                                    className={`w-9 h-9 rounded-lg text-[13px] font-bold transition-all ${
                                                        !graded
                                                            ? (picks[gi] === oi ? 'bg-fuchsia-500 text-white shadow-sm' : takenElsewhere ? 'bg-slate-50 text-slate-300 border border-slate-100' : 'bg-white text-slate-600 border border-slate-200 hover:border-fuchsia-300')
                                                            : oi === data.ans[gi] ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                                            : picks[gi] === oi ? 'bg-rose-100 text-rose-700 border border-rose-300'
                                                            : 'bg-slate-50 text-slate-300 border border-slate-50'
                                                    }`}>{L}</button>
                                            );
                                        })}
                                    </div>
                                    {graded && picks[gi] !== data.ans[gi] && <p className="text-[12px] font-medium text-slate-500 mt-1.5 ml-9 leading-relaxed">💡 {data.rats[gi]}</p>}
                                </div>
                            ))}
                        </div>
                    </div>

                    {!graded ? (
                        <button onClick={grade} disabled={pickedCount < 5} className="w-full bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform shadow-lg shadow-fuchsia-500/20 disabled:opacity-40">交卷（已选 {pickedCount}/5）</button>
                    ) : (
                        <div className="card-lg p-6 text-center">
                            <div className="text-4xl font-bold tracking-tighter mb-1"><span className={score >= 4 ? 'text-emerald-500' : 'text-amber-500'}>{score}</span><span className="text-lg text-slate-300 font-medium"> / 5</span></div>
                            <p className="text-sm font-medium text-slate-500 mb-5">{score === 5 ? '全对！三个钩子你已经会用了 🎉' : '读错题的💡解析，看这道题该用哪个"钩子"定位'}</p>
                            <button onClick={redo} className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-2xl font-bold active:bg-slate-200">再做一遍</button>
                        </div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 6.5 写作宝典（应用文模板 + 读后续写素材）
        // ==========================================
        // 写作四步训练：中文要点→短语→整句→高分句→拼段落（每套走完一遍=真写了一篇的骨架）
        const WRITING_TRAIN_DB = [
            {
                topic: '邀请信 · 邀请外教参加英语角',
                steps: [
                    { q: '第一步 · 要点转短语：「诚挚邀请您参加我们的英语角」用哪个短语最地道？', opts: ['sincerely invite you to join our English Corner', 'ask you come to our English Corner', 'hope you coming to our English Corner', 'invite you attending our English Corner'], ans: 0, rat: 'invite sb to do sth 是固定搭配；"ask you come"缺 to；coming/attending 的形式都不对。' },
                    { q: '第二步 · 短语扩成句子：哪句语法完全正确？', opts: ['We would like to sincerely invite you to join our English Corner this Friday afternoon.', 'We would like to sincerely invite you join our English Corner this Friday afternoon.', 'We are sincerely invite you to join our English Corner this Friday afternoon.', 'We would like to sincerely inviting you to join our English Corner this Friday afternoon.'], ans: 0, rat: 'would like to do + invite sb to do，两处不定式都不能丢；be 动词后不能直接跟动词原形。' },
                    { q: '第三步 · 普通句升级：把 "I think you can help us a lot." 升级成高分句，选哪个？', opts: ['With your rich teaching experience, you are definitely the perfect person to guide us.', 'I think you can help us very much a lot.', 'You can help us, I think so, really.', 'I think you are able to can help us.'], ans: 0, rat: '高分句思路：with 短语开头（介词短语作状语）+ 具体理由（teaching experience）替代空洞的 help。其他选项都有语法或啰嗦问题。' },
                    { type: 'assemble', q: '第四步 · 把四句按顺序拼成完整段落（依次点击）：', parts: ['Dear Mr. Smith, I am Li Hua, chairman of the Student Union.', 'We would like to sincerely invite you to join our English Corner this Friday afternoon.', 'With your rich teaching experience, you are definitely the perfect person to guide us.', 'We would appreciate it if you could come. Looking forward to your reply.'], rat: '应用文骨架：自我介绍 → 说明来意（邀请）→ 给出理由 → 表达期待。顺序一乱，条理分就没了。' },
                ],
            },
            {
                topic: '建议信 · 劝朋友少刷手机',
                steps: [
                    { q: '第一步 · 要点转短语：「建议你合理安排用手机的时间」怎么说？', opts: ['suggest arranging your phone time reasonably', 'suggest to arrange your phone time', 'advise you arranging your phone time', 'suggest that arrange your phone time'], ans: 0, rat: 'suggest doing sth，后面接动名词，不能接 to do；advise 要说 advise sb to do。' },
                    { q: '第二步 · 短语扩成句子：哪句语法完全正确？', opts: ['I strongly suggest arranging a fixed time for your phone every day.', 'I strongly suggest to arrange a fixed time for your phone every day.', 'I strongly suggest arrange a fixed time for your phone every day.', 'I am strongly suggest arranging a fixed time for your phone every day.'], ans: 0, rat: 'suggest + doing 再次巩固；"am suggest"是 be 动词和实义动词连用的典型错误。' },
                    { q: '第三步 · 普通句升级：把 "Reading books is good for you." 升级成高分句，选哪个？', opts: ['Instead of scrolling your phone, why not pick up a book, which will benefit you a lot?', 'Reading books is very very good for you.', 'Books are good. You should read.', 'Reading books is good for you and good for you.'], ans: 0, rat: '高分组合：instead of 对比 + why not 委婉建议 + which 非限制性定语从句。三个加分点一句拿下。' },
                    { type: 'assemble', q: '第四步 · 把四句按顺序拼成完整段落（依次点击）：', parts: ["I'm sorry to hear that you have trouble putting down your phone.", 'I strongly suggest arranging a fixed time for your phone every day.', 'Instead of scrolling your phone, why not pick up a book, which will benefit you a lot?', 'I believe you will get rid of the bad habit soon. Best wishes.'], rat: '建议信骨架：表达关心 → 给出建议一 → 给出建议二（升级句）→ 鼓励收尾。' },
                ],
            },
            {
                topic: '通知 · 英语演讲比赛',
                steps: [
                    { q: '第一步 · 要点转短语：「报名参加比赛」怎么说？', opts: ['sign up for the contest', 'sign up the contest', 'join in for the contest', 'apply the contest'], ans: 0, rat: 'sign up for sth 固定搭配；apply 要说 apply for。' },
                    { q: '第二步 · 短语扩成句子：哪句语法完全正确？', opts: ['Those who want to take part are supposed to sign up for the contest before Wednesday.', 'Those who wants to take part are supposed to sign up for the contest before Wednesday.', 'Those who want to take part is supposed to sign up the contest before Wednesday.', 'Those who want to take part are supposed to signing up for the contest before Wednesday.'], ans: 0, rat: 'Those who + 复数动词（want/are）；be supposed to do 接动词原形。主谓一致是通知类写作最容易丢的分。' },
                    { q: '第三步 · 普通句升级：把 "Everyone can come." 升级成高分句，选哪个？', opts: ['All students are welcome to attend, and active participation will be greatly appreciated.', 'Everyone can come, everyone!', 'All the people can come to here.', 'Everyone is able to can come.'], ans: 0, rat: '通知的收尾金句：be welcome to do + 被动句 will be appreciated，礼貌又正式，比 can come 高一个档位。' },
                    { type: 'assemble', q: '第四步 · 把四句按顺序拼成完整通知（依次点击）：', parts: ['An English speech contest will be held in the lecture hall at 2 p.m. next Friday.', 'The topic is "Youth and Dreams", and each speaker will be given five minutes.', 'Those who want to take part are supposed to sign up for the contest before Wednesday.', 'All students are welcome to attend, and active participation will be greatly appreciated.'], rat: '通知骨架：时间地点事件 → 具体安排 → 报名方式 → 欢迎参加。信息一条不漏，顺序不乱。' },
                ],
            },
        ];

        // 读后续写四步训练：读懂原文 → 抓伏笔 → 定走向 → 升格句 → 谋篇成段 → 对照范文（25分题的骨架）
        const XUXIE_TRAIN_DB = [
            {
                title: '给妈妈的生日惊喜',
                context: 'Emma 想给辛苦工作的妈妈一个难忘的生日惊喜。她攒了几周零花钱，还偷偷拉上爸爸一起布置。生日当天，她起个大早烤蛋糕、挂气球，紧张地等妈妈下班回家。',
                clues: ['攒了几周的零花钱', '爸爸是同谋', '蛋糕和气球', '妈妈下班很疲惫'],
                p1: 'Para 1: Hearing her mother\'s key in the door, Emma quickly hid behind the sofa.',
                p2: 'Para 2: Tears welling up in her eyes, Mother pulled Emma into a warm hug.',
                steps: [
                    { stage: '① 读懂原文', q: '这个故事的主线是什么？', opts: ['Emma 想给辛苦的妈妈准备一个难忘的生日惊喜', 'Emma 和妈妈因为零花钱吵了一架', 'Emma 忘记了妈妈的生日很自责', 'Emma 想让妈妈给自己买生日礼物'], ans: 0, rat: '续写第一步永远是读懂主线和人物关系。这里是"女儿精心为母亲筹备惊喜"，续写必须顺着这条情感线走。' },
                    { stage: '② 抓伏笔', q: '原文特意写了"攒了几周零花钱""爸爸偷偷帮忙"，续写时该怎么处理这些细节？', opts: ['让它们在续写里落地：钱变成礼物/蛋糕，爸爸参与揭晓惊喜', '它们只是背景，续写不用再提', '续写另起炉灶，写一个全新的人物', '只写 Emma 一个人，忽略爸爸'], ans: 0, rat: '改卷老师专门看"协同性"——原文特意提到的物品、人物就是伏笔，续写用上了才得高分。这是续写最容易被忽略的采分点。' },
                    { stage: '③ 定走向', q: '第一段首句是"Emma 躲到沙发后面"，这一段最合理的情节是？', opts: ['妈妈进门 → Emma 跳出来喊惊喜 → 展现布置好的场景和心意', '直接跳到第二天早上发生的事', '回忆妈妈平时工作有多辛苦（原文已交代）', '写 Emma 后悔不该花这么多钱'], ans: 0, rat: '首句给"躲起来"，情节必须顺势推进到"揭晓惊喜"。跳时间、写回忆、写后悔都和首句脱节——续写扣分的重灾区就是"接不上首句"。' },
                    { stage: '④ 升格句', q: '"妈妈很惊讶很感动"怎么写成高分句？', opts: ['Her mother froze in the doorway, her tired eyes slowly filling with surprise.', 'Her mother was very very surprised and happy.', 'Her mother felt surprised, happy, moved and excited at the same time.', 'Her mother saw the cake and was happy.'], ans: 0, rat: '高分句靠"动作/神态"演出情绪，不靠形容词直接说。froze（定住）+ eyes filling（眼含惊喜）把"惊讶感动"演了出来。堆四个形容词反而显得空。' },
                    { type: 'assemble', stage: '⑤ 谋篇成段', q: '把第一段的四句按逻辑排成一段（依次点击）：', parts: ['The moment the door opened, she jumped out and shouted, "Happy birthday, Mom!"', 'The living room lit up with colorful balloons and a glowing cake that her father had secretly helped her carry in.', 'Her mother froze in the doorway, her tired eyes slowly filling with surprise.', '"I saved my pocket money for weeks to make this day special for you," Emma said softly.'], rat: '揭晓的逻辑：跳出来喊 → 展现布置的场景 → 妈妈的反应 → Emma 说出心意（零花钱伏笔落地）。动作和情绪交替，画面就活了。' },
                ],
                model: {
                    p1: 'Hearing her mother\'s key in the door, Emma quickly hid behind the sofa. The moment the door opened, she jumped out and shouted, "Happy birthday, Mom!" The living room lit up with colorful balloons and a glowing cake that her father had secretly helped her carry in. Her mother froze in the doorway, her tired eyes slowly filling with surprise. "I saved my pocket money for weeks to make this day special for you," Emma said softly.',
                    p2: 'Tears welling up in her eyes, Mother pulled Emma into a warm hug. "This is the best gift I have ever received," she whispered, her voice trembling with joy. At that moment, Emma understood that the greatest present was not the cake or the balloons, but the love they shared. From then on, she promised herself to bring more warmth to the woman who had given her everything.',
                    note: '范文全程"动作+情绪交替"推进（froze / eyes filling、tears welling / whispered），把零花钱、爸爸、蛋糕三个伏笔全部用上，结尾升华到"爱与感恩"的主题——这正是续写 25 分的满分骨架。',
                },
            },
            {
                title: '迷路的少年',
                context: '学校组织登山，Jack 为了拍照悄悄脱离了队伍。大雾突然涌起，他的手机没有信号，天渐渐黑下来，气温骤降，他越来越害怕。就在这时，他想起了出发前老师给每个学生发的哨子。',
                clues: ['老师发的哨子', '越来越浓的大雾', '骤降的气温', '手机没信号'],
                p1: 'Para 1: Remembering the whistle in his pocket, Jack blew it as hard as he could.',
                p2: 'Para 2: A bright light suddenly cut through the fog, and a park ranger appeared.',
                steps: [
                    { stage: '① 读懂原文', q: '这个故事此刻的核心困境是什么？', opts: ['Jack 脱队拍照，大雾天黑后迷路、手机没信号，陷入危险', 'Jack 和同学吵架后独自离队', 'Jack 讨厌登山想提前回家', 'Jack 在山上遇到了野生动物'], ans: 0, rat: '读懂困境才能写好脱困。核心是"脱队 + 大雾 + 天黑 + 失联"，续写要沿着"如何自救脱险"展开。' },
                    { stage: '② 抓伏笔', q: '原文结尾特意提到"老师出发前发的哨子"，这是什么信号？', opts: ['这是救命伏笔，续写必须用哨子求救', '只是随口一提，可有可无', '哨子会在续写里弄丢', '应该改用手机求救（可原文说没信号）'], ans: 0, rat: '原文在关键时刻点出哨子，就是给你的"救命道具"。而且首句已经是"吹哨子"，伏笔和首句双重锁定了走向——用哨子求救。' },
                    { stage: '③ 定走向', q: '第一段首句是"Jack 吹响了哨子"，这一段最合理的情节是？', opts: ['在寒冷和恐惧中反复吹哨、坚持等待，直到听见回应', '一吹哨子马上就有人出现（缺少铺垫）', 'Jack 决定不等了，自己摸黑下山（与首句矛盾）', '回忆 Jack 为什么喜欢登山（偏题）'], ans: 0, rat: '首句定了"吹哨求救"，就要把"求救—坚持—有回应"的过程写出张力。马上获救太突兀，自己下山与首句矛盾，回忆则跑题。' },
                    { stage: '④ 升格句', q: '"他很害怕但没有放弃"怎么写成高分句？', opts: ['His hands were shaking with cold, yet he forced himself to blow the whistle again and again.', 'He was afraid but he did not give up.', 'He was very afraid, scared, frightened but strong.', 'He was cold and afraid and he blew the whistle.'], ans: 0, rat: '用"手冻得发抖(动作) + 却强迫自己一次次吹哨(动作)"演出"害怕但坚持"，比直白陈述或堆砌形容词有画面感得多。yet 的转折也加分。' },
                    { type: 'assemble', stage: '⑤ 谋篇成段', q: '把第一段的四句按逻辑排成一段（依次点击）：', parts: ['The sharp sound pierced the thick fog again and again, but only silence answered.', 'His hands were shaking with cold, yet he refused to give up.', 'He pressed his back against a rock, blew the whistle once more, and waited, straining his ears for any reply.', 'Just as hope began to fade, a faint voice echoed from the distance.'], rat: '脱困的张力：哨声反复却无回应 → 又冷又不放弃 → 再吹一次紧张等待 → 希望将灭时传来回声。一步步逼近高潮，最后一句正好接上第二段"救援出现"。' },
                ],
                model: {
                    p1: 'Remembering the whistle in his pocket, Jack blew it as hard as he could. The sharp sound pierced the thick fog again and again, but only silence answered. His hands were shaking with cold, yet he refused to give up. He pressed his back against a rock, blew the whistle once more, and waited, straining his ears for any reply. Just as hope began to fade, a faint voice echoed from the distance.',
                    p2: 'A bright light suddenly cut through the fog, and a park ranger appeared. "You did the right thing by staying put and using your whistle," the ranger said, wrapping a warm blanket around Jack\'s shoulders. Following the ranger\'s steady footsteps, Jack finally rejoined his worried classmates and teacher. That night, he learned that staying calm and never losing hope could turn even the scariest moment into a story of courage.',
                    note: '范文让"哨子"这个伏笔贯穿整个求救过程，动作与情绪交替推进制造紧张感，结尾把经历升华为"冷静与勇气"——续写结尾一定要落到一个正向主题上。',
                },
            },
        ];

        const XuxieTrainer = ({ onDone, playAudio, playingWord }) => {
            const [setIdx, setSetIdx] = useState(0);
            const [step, setStep] = useState(0);
            const [sel, setSel] = useState(null);
            const [asm, setAsm] = useState([]);
            const [asmParts, setAsmParts] = useState(null);
            const [done, setDone] = useState(false);
            const s = XUXIE_TRAIN_DB[setIdx];
            const cur = s.steps[step];
            useEffect(() => { setStep(0); setSel(null); setAsm([]); setAsmParts(null); setDone(false); }, [setIdx]);
            useEffect(() => { setSel(null); setAsm([]); setAsmParts(null); }, [step]);
            useEffect(() => { if (cur && cur.type === 'assemble' && !asmParts) setAsmParts(shuffle(cur.parts.map((p, i) => ({ p, i })))); }, [step, cur, asmParts]);
            const total = s.steps.length;
            return (
                <div className="card-lg p-6">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                        <h3 className="font-bold text-[15px]">📖 读后续写训练 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-600">25 分大题</span></h3>
                        <div className="flex gap-1.5">
                            {XUXIE_TRAIN_DB.map((x, i) => (
                                <button key={i} onClick={() => setSetIdx(i)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${i === setIdx ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500'}`}>第 {i + 1} 篇</button>
                            ))}
                        </div>
                    </div>
                    <p className="text-[12px] text-slate-400 font-medium mb-4">《{s.title}》· 读懂原文 → 抓伏笔 → 定走向 → 句子升格 → 谋篇成段 → 对照范文。续写不靠背模板，靠"接得上、有画面、升主题"。</p>

                    {/* 原文情节卡：全程可参考 */}
                    <div className="p-4 bg-slate-50 rounded-2xl mb-4">
                        <div className="text-[11px] font-bold text-slate-500 mb-1">原文梗概</div>
                        <p className="text-[13px] text-slate-600 leading-relaxed mb-2">{s.context}</p>
                        <div className="flex gap-1.5 flex-wrap mb-2">
                            {s.clues.map((c, i) => <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">🔑 {c}</span>)}
                        </div>
                        <p className="text-[12px] font-semibold text-slate-700 leading-relaxed">{s.p1}</p>
                        <p className="text-[12px] font-semibold text-slate-700 leading-relaxed">{s.p2}</p>
                    </div>

                    {!done && step < total && (
                        <div className="flex gap-1 mb-4">
                            {s.steps.map((_, i) => <span key={i} className={`flex-1 h-1.5 rounded-full ${i < step ? 'bg-indigo-500' : i === step ? 'bg-indigo-300' : 'bg-slate-200'}`} />)}
                        </div>
                    )}

                    {/* 选择题步骤 */}
                    {!done && cur && !cur.type && (
                        <div>
                            <div className="text-[12px] font-bold text-indigo-500 mb-2">{cur.stage}</div>
                            <p className="text-[14px] font-semibold leading-relaxed mb-4">{cur.q}</p>
                            <div className="space-y-2.5">
                                {cur.opts.map((opt, i) => (
                                    <button key={i} onClick={() => sel === null && setSel(i)} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[13px] font-semibold transition-all ${sel === null ? 'border-slate-100 bg-white active:bg-slate-50' : i === cur.ans ? 'option-correct text-emerald-800' : sel === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>{opt}</button>
                                ))}
                            </div>
                            {sel !== null && (
                                <div className="mt-4">
                                    <p className="text-[12px] text-slate-500 bg-slate-50 p-3.5 rounded-xl mb-3 leading-relaxed">{cur.rat}</p>
                                    <button onClick={() => setStep(st => st + 1)} className="w-full py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">下一步</button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* 拼段步骤 */}
                    {!done && cur && cur.type === 'assemble' && asmParts && (
                        <div>
                            <div className="text-[12px] font-bold text-indigo-500 mb-2">{cur.stage}</div>
                            <p className="text-[14px] font-semibold leading-relaxed mb-3">{cur.q}</p>
                            {asm.length > 0 && (
                                <div className="p-3.5 bg-indigo-50/60 border border-indigo-100 rounded-2xl mb-3 space-y-1.5">
                                    {asm.map((pos, n) => <p key={n} className="text-[12px] font-semibold text-slate-700">{n + 1}. {asmParts[pos].p}</p>)}
                                </div>
                            )}
                            <div className="space-y-2.5 mb-3">
                                {asmParts.map((item, pos) => (
                                    <button key={pos} disabled={asm.includes(pos)} onClick={() => setAsm(prev => [...prev, pos])} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[13px] font-semibold transition-all ${asm.includes(pos) ? 'border-slate-50 opacity-30' : 'border-slate-100 bg-white active:bg-indigo-50'}`}>{item.p}</button>
                                ))}
                            </div>
                            {asm.length === asmParts.length && (() => {
                                const right = asm.every((pos, n) => asmParts[pos].i === n);
                                return (
                                    <div>
                                        <p className={`text-[13px] font-bold mb-2 ${right ? 'text-emerald-600' : 'text-rose-500'}`}>{right ? '🎉 顺序完全正确！' : '顺序还不对，看看正确顺序找差距：'}</p>
                                        {!right && <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl mb-2 space-y-1.5">{cur.parts.map((p, n) => <p key={n} className="text-[12px] font-semibold text-slate-700">{n + 1}. {p}</p>)}</div>}
                                        <p className="text-[12px] text-slate-500 bg-slate-50 p-3.5 rounded-xl mb-3 leading-relaxed">{cur.rat}</p>
                                        <div className="flex gap-2">
                                            {!right && <button onClick={() => { setAsm([]); setAsmParts(shuffle(cur.parts.map((p, i) => ({ p, i })))); }} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold active:bg-slate-200">重新排</button>}
                                            <button onClick={() => setStep(st => st + 1)} className="flex-1 py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">看范文</button>
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    )}

                    {/* 对照范文 */}
                    {!done && step >= total && (
                        <div>
                            <div className="text-[12px] font-bold text-emerald-600 mb-2">⑥ 对照范文 · 逐句体会（点句子可听发音）</div>
                            <div className="p-4 bg-emerald-50/60 border border-emerald-100 rounded-2xl mb-2 cursor-pointer" onClick={(e) => playAudio(s.model.p1, e)}>
                                <div className="text-[10px] font-bold text-emerald-600 mb-1">🔊 Para 1</div>
                                <p className="text-[13px] font-semibold text-slate-700 leading-relaxed">{s.model.p1}</p>
                            </div>
                            <div className="p-4 bg-emerald-50/60 border border-emerald-100 rounded-2xl mb-3 cursor-pointer" onClick={(e) => playAudio(s.model.p2, e)}>
                                <div className="text-[10px] font-bold text-emerald-600 mb-1">🔊 Para 2</div>
                                <p className="text-[13px] font-semibold text-slate-700 leading-relaxed">{s.model.p2}</p>
                            </div>
                            <p className="text-[12px] text-slate-500 bg-slate-50 p-3.5 rounded-xl mb-3 leading-relaxed">💡 {s.model.note}</p>
                            <button onClick={() => { setDone(true); onDone && onDone(); }} className="w-full py-3.5 bg-emerald-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">完成这篇训练</button>
                        </div>
                    )}

                    {done && (
                        <div className="text-center py-4">
                            <p className="text-lg font-bold text-emerald-600 mb-1">🎉 《{s.title}》续写训练完成！</p>
                            <p className="text-[12px] text-slate-400 mb-4">读懂、伏笔、走向、升格、成段、范文各过了一遍。续写就是"接得上情节 + 动作情绪交替 + 结尾升主题"。</p>
                            {setIdx < XUXIE_TRAIN_DB.length - 1
                                ? <button onClick={() => setSetIdx(i => i + 1)} className="w-full py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">练下一篇：《{XUXIE_TRAIN_DB[setIdx + 1].title}》</button>
                                : <p className="text-[13px] font-bold text-indigo-600">全部练完！去"续写素材"背一背情绪/动作/环境的高分短语。</p>}
                        </div>
                    )}
                </div>
            );
        };

        const WritingView = ({ playAudio, playingWord, onTrainDone, initialSec }) => {
            const [sec, setSec] = useState(initialSec || 'letters');
            useEffect(() => { if (initialSec) setSec(initialSec); }, [initialSec]);
            const [openType, setOpenType] = useState(null);
            const [tSet, setTSet] = useState(0);
            const [tStep, setTStep] = useState(0);
            const [tSel, setTSel] = useState(null);
            const [asm, setAsm] = useState([]);        // 已点击的句子下标（乱序数组中的位置）
            const [asmParts, setAsmParts] = useState(null); // 乱序后的 {p, i} 数组
            const [tDone, setTDone] = useState(false);
            const trainSet = WRITING_TRAIN_DB[tSet];
            const trainStepData = trainSet.steps[tStep];
            useEffect(() => { setTStep(0); setTSel(null); setAsm([]); setAsmParts(null); setTDone(false); }, [tSet]);
            useEffect(() => {
                if (trainStepData?.type === 'assemble' && !asmParts) setAsmParts(shuffle(trainStepData.parts.map((p, i) => ({ p, i }))));
            }, [tStep, trainStepData, asmParts]);
            const secTabs = [
                { id: 'xuxietrain', label: '续写训练' },
                { id: 'train', label: '应用文训练' },
                { id: 'letters', label: '应用文模板' },
                { id: 'xuxie', label: '续写素材' },
                { id: 'principles', label: '写作心法' },
            ];
            const Sentence = ({ e, c }) => (
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 cursor-pointer active:bg-slate-50 hover:border-indigo-200 transition-all" onClick={(ev) => playAudio(e, ev)}>
                    <p className={`text-[14px] font-semibold leading-relaxed ${playingWord === e ? 'text-indigo-600' : 'text-slate-800'}`}>{e}</p>
                    <p className="text-[12px] text-slate-400 mt-1">{c}</p>
                </div>
            );
            return (
                <div className="max-w-3xl mx-auto space-y-5">
                    <div className="flex gap-2">
                        {secTabs.map(t => (
                            <button key={t.id} onClick={() => setSec(t.id)} className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${sec === t.id ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}>{t.label}</button>
                        ))}
                    </div>

                    {sec === 'xuxietrain' && (
                        <XuxieTrainer onDone={onTrainDone} playAudio={playAudio} playingWord={playingWord} />
                    )}

                    {sec === 'train' && (
                        <div className="card-lg p-6">
                            <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                                <h3 className="font-bold text-[15px]">✏️ 四步写作训练</h3>
                                <div className="flex gap-1.5">
                                    {WRITING_TRAIN_DB.map((s, i) => (
                                        <button key={i} onClick={() => setTSet(i)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${i === tSet ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500'}`}>第 {i + 1} 套</button>
                                    ))}
                                </div>
                            </div>
                            <p className="text-[12px] text-slate-400 font-medium mb-4">{trainSet.topic} · 要点转短语 → 扩成句子 → 升级成高分句 → 拼成段落，走完就是一篇文章的骨架。</p>
                            {!tDone && trainStepData && !trainStepData.type && (
                                <div>
                                    <p className="text-[14px] font-semibold leading-relaxed mb-4">{trainStepData.q}</p>
                                    <div className="space-y-2.5">
                                        {trainStepData.opts.map((opt, i) => (
                                            <button key={i} onClick={() => tSel === null && setTSel(i)} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[13px] font-semibold transition-all ${tSel === null ? 'border-slate-100 bg-white active:bg-slate-50' : i === trainStepData.ans ? 'option-correct text-emerald-800' : tSel === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>{opt}</button>
                                        ))}
                                    </div>
                                    {tSel !== null && (
                                        <div className="mt-4">
                                            <p className="text-[12px] text-slate-500 bg-slate-50 p-3.5 rounded-xl mb-3 leading-relaxed">{trainStepData.rat}</p>
                                            <button onClick={() => { setTStep(s => s + 1); setTSel(null); }} className="w-full py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">下一步</button>
                                        </div>
                                    )}
                                </div>
                            )}
                            {!tDone && trainStepData && trainStepData.type === 'assemble' && asmParts && (
                                <div>
                                    <p className="text-[14px] font-semibold leading-relaxed mb-3">{trainStepData.q}</p>
                                    {asm.length > 0 && (
                                        <div className="p-3.5 bg-indigo-50/60 border border-indigo-100 rounded-2xl mb-3 space-y-1.5">
                                            {asm.map((pos, n) => <p key={n} className="text-[12px] font-semibold text-slate-700">{n + 1}. {asmParts[pos].p}</p>)}
                                        </div>
                                    )}
                                    <div className="space-y-2.5 mb-3">
                                        {asmParts.map((item, pos) => (
                                            <button key={pos} disabled={asm.includes(pos)} onClick={() => setAsm(prev => [...prev, pos])} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[13px] font-semibold transition-all ${asm.includes(pos) ? 'border-slate-50 opacity-30' : 'border-slate-100 bg-white active:bg-indigo-50'}`}>{item.p}</button>
                                        ))}
                                    </div>
                                    {asm.length === asmParts.length && (() => {
                                        const right = asm.every((pos, n) => asmParts[pos].i === n);
                                        return (
                                            <div>
                                                <p className={`text-[13px] font-bold mb-2 ${right ? 'text-emerald-600' : 'text-rose-500'}`}>{right ? '🎉 顺序完全正确！' : '顺序还不对，看看正确段落找差距：'}</p>
                                                {!right && <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl mb-2 space-y-1.5">{trainStepData.parts.map((p, n) => <p key={n} className="text-[12px] font-semibold text-slate-700">{n + 1}. {p}</p>)}</div>}
                                                <p className="text-[12px] text-slate-500 bg-slate-50 p-3.5 rounded-xl mb-3 leading-relaxed">{trainStepData.rat}</p>
                                                <div className="flex gap-2">
                                                    {!right && <button onClick={() => { setAsm([]); setAsmParts(shuffle(trainStepData.parts.map((p, i) => ({ p, i })))); }} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold active:bg-slate-200">重新排</button>}
                                                    <button onClick={() => { setTDone(true); onTrainDone && onTrainDone(); }} className="flex-1 py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">完成本套</button>
                                                </div>
                                            </div>
                                        );
                                    })()}
                                </div>
                            )}
                            {tDone && (
                                <div className="text-center py-4">
                                    <p className="text-lg font-bold text-emerald-600 mb-1">🎉 「{trainSet.topic}」四步走完！</p>
                                    <p className="text-[12px] text-slate-400 mb-4">短语、句子、高分句、段落结构各过了一遍，这就是一篇应用文的完整骨架。</p>
                                    {tSet < WRITING_TRAIN_DB.length - 1 && <button onClick={() => setTSet(s => s + 1)} className="w-full py-3.5 bg-indigo-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">练下一套：{WRITING_TRAIN_DB[tSet + 1].topic}</button>}
                                    {tSet >= WRITING_TRAIN_DB.length - 1 && <p className="text-[13px] font-bold text-indigo-600">三套全部完成！去"应用文模板"看看完整范文，加深印象。</p>}
                                </div>
                            )}
                        </div>
                    )}

                    {sec === 'principles' && (
                        <div className="space-y-4">
                            {WRITING_DB.principles.map((p, i) => (
                                <div key={i} className="card-lg p-6">
                                    <h4 className="font-bold text-indigo-700 mb-2 text-[15px] flex items-center gap-2"><Lightbulb className="w-4 h-4" />{p.t}</h4>
                                    <p className="text-[14px] text-slate-600 leading-relaxed whitespace-pre-wrap">{p.r}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {sec === 'letters' && (
                        <div className="space-y-3">
                            <p className="text-[13px] text-slate-500 font-medium px-1">浙江卷应用文 15 分 · 8 大类模板，每类含结构框架 + 必背句型 + 范文。点句子可听发音。</p>
                            {WRITING_DB.letters.map((L, i) => (
                                <div key={i} className="card-lg overflow-hidden">
                                    <button onClick={() => setOpenType(openType === i ? null : i)} className="w-full p-5 flex items-center justify-between text-left">
                                        <div>
                                            <span className="font-bold text-[16px] text-slate-900">{L.type}</span>
                                            <p className="text-[12px] text-slate-400 mt-0.5">{L.scene}</p>
                                        </div>
                                        <ChevronDown className={`w-5 h-5 text-slate-300 transition-transform shrink-0 ${openType === i ? 'rotate-180' : ''}`} />
                                    </button>
                                    {openType === i && (
                                        <div className="px-5 pb-6 space-y-4">
                                            <div className="p-4 bg-indigo-50 rounded-2xl">
                                                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1.5">结构框架</div>
                                                <p className="text-[13px] font-semibold text-indigo-900 leading-relaxed">{L.frame}</p>
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">必背句型</div>
                                                <div className="space-y-2">
                                                    {L.phrases.map((p, j) => <Sentence key={j} e={p.e} c={p.c} />)}
                                                </div>
                                            </div>
                                            <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100">
                                                <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2">范文</div>
                                                <p className="text-[13px] font-medium text-slate-700 leading-relaxed whitespace-pre-wrap mb-3">{L.sample.en}</p>
                                                <p className="text-[12px] text-emerald-700 leading-relaxed border-t border-emerald-100 pt-2">{L.sample.cn}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {sec === 'xuxie' && (
                        <div className="space-y-5">
                            <p className="text-[13px] text-slate-500 font-medium px-1">读后续写 25 分 · 先看技巧，再背素材。素材按"情绪 → 动作 → 环境"分类，点句子可听发音。</p>
                            <div className="space-y-3">
                                {WRITING_DB.xuxie.tips.map((t, i) => (
                                    <div key={i} className="card-lg p-5">
                                        <h4 className="font-bold text-rose-700 mb-1.5 text-[14px] flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] flex items-center justify-center shrink-0">{i + 1}</span>{t.t}</h4>
                                        <p className="text-[13px] text-slate-600 leading-relaxed">{t.r}</p>
                                    </div>
                                ))}
                            </div>
                            {[['情绪描写', WRITING_DB.xuxie.emotions, 'text-amber-600'], ['动作升级', WRITING_DB.xuxie.actions, 'text-sky-600'], ['环境烘托', WRITING_DB.xuxie.scenery, 'text-emerald-600']].map(([title, groups, color], gi) => (
                                <div key={gi} className="card-lg p-6">
                                    <h3 className={`text-[15px] font-bold mb-4 ${color}`}>{title}</h3>
                                    <div className="space-y-5">
                                        {groups.map((g, i) => (
                                            <div key={i}>
                                                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">{g.name}</div>
                                                <div className="space-y-2">
                                                    {g.items.map((s, j) => <Sentence key={j} e={s.e} c={s.c} />)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 7. 主应用程序
        // ==========================================
        // ==========================================
        // 词块工坊：单词四层递进（含义→搭配→例句→自己造句）
        // ==========================================
        const ChunkWorkshop = ({ unitData, unitKey, playAudio, playingWord, mySentences, addMySentence, removeMySentence }) => {
            const words = useMemo(() => (unitData.words || []).filter(w => w.ex), [unitData]);
            const [wIdx, setWIdx] = useState(0);
            const [step, setStep] = useState(0);
            const [sel, setSel] = useState(null);
            const [sent, setSent] = useState('');
            const [sentErr, setSentErr] = useState('');
            const [saved, setSaved] = useState(false);
            useEffect(() => { setWIdx(0); }, [unitKey]);
            useEffect(() => { setStep(0); setSel(null); setSent(''); setSentErr(''); setSaved(false); }, [wIdx, unitKey]);
            const cur = words[wIdx];
            const others = useMemo(() => cur ? words.filter(w => w.w !== cur.w) : [], [cur, words]);
            const stepData = useMemo(() => {
                if (!cur) return null;
                const mk = (correct, pool, fillers) => {
                    const ds = shuffle(pool.filter(x => x && x !== correct)).slice(0, 3);
                    for (let i = 0; ds.length < 3; i++) ds.push(fillers[i] || `与 ${cur.w} 无关的干扰项`);
                    const opts = shuffle([correct, ...ds]);
                    return { opts, ans: opts.indexOf(correct) };
                };
                const s1 = mk(cur.m || cur.w, others.map(w => w.m), ['一种交通工具', '感到无聊的', '在远处的']);
                const s2 = mk(cur.d || cur.w, others.map(w => w.d), [`${cur.w} off blindly`, `make a ${cur.w} of doing`, `be ${cur.w}ed at sth（错误形式）`]);
                let blanked = null;
                const re = new RegExp(cur.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
                if (cur.ex && re.test(cur.ex)) blanked = cur.ex.replace(re, '______');
                const s3 = mk(cur.w, others.map(w => w.w), ['thing', 'nice', 'make']);
                return { s1, s2, s3, blanked };
            }, [cur, others, unitKey]);
            if (!cur || !stepData) return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元暂无可练的词块。</div>;

            const doneSet = new Set(mySentences.filter(s => s.unitKey === unitKey).map(s => s.w));
            const layers = [
                { name: '① 含义', q: `"${cur.w}" 是什么意思？`, data: stepData.s1 },
                { name: '② 搭配', q: `下面哪个是 "${cur.w}" 的正确搭配 / 用法？`, data: stepData.s2 },
                { name: '③ 例句', q: stepData.blanked ? `选词填进例句：${stepData.blanked}` : `根据中文意思选词：${cur.exCn || cur.m}`, data: stepData.s3 },
            ];
            const checkSentence = () => {
                const t = sent.trim();
                const stem = cur.w.slice(0, Math.min(cur.w.length, 5)).toLowerCase();
                if (t.split(/\s+/).length < 4) { setSentErr('句子太短啦，至少写 4 个单词，把"谁+做什么"说完整'); return; }
                if (!t.toLowerCase().includes(stem)) { setSentErr(`句子里要用上 "${cur.w}"（变形也可以）`); return; }
                setSentErr('');
                addMySentence({ w: cur.w, unitKey, s: t, at: Date.now() });
                setSaved(true);
            };
            return (
                <div className="max-w-2xl mx-auto space-y-5">
                    <div className="card-lg p-6">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                            <h2 className="text-xl font-bold tracking-tight">词块工坊</h2>
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700">四层递进：含义 → 搭配 → 例句 → 自己造句</span>
                        </div>
                        <p className="text-[12px] text-slate-400 font-medium mb-4">高中提分靠"词块+句型"，不靠单词数量。每个词过四层，最后一层写出自己的句子才算真正掌握。</p>
                        <div className="flex gap-1.5 flex-wrap mb-5">
                            {words.map((w, i) => (
                                <button key={w.w} onClick={() => setWIdx(i)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${i === wIdx ? 'bg-purple-500 text-white' : doneSet.has(w.w) ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{doneSet.has(w.w) ? '✓ ' : ''}{w.w}</button>
                            ))}
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                            <p className="text-3xl font-black tracking-tight cursor-pointer inline-flex items-center gap-2" onClick={(e) => playAudio(cur.w, e)}>
                                {cur.w}
                                <Volume2 className={`w-5 h-5 ${playingWord === cur.w ? 'text-purple-500' : 'text-slate-300'}`} />
                            </p>
                            <div className="flex gap-1">
                                {[0, 1, 2, 3].map(i => <span key={i} className={`w-2 h-2 rounded-full ${i < step ? 'bg-purple-500' : i === step ? 'bg-purple-300' : 'bg-slate-200'}`} />)}
                            </div>
                        </div>
                        {step < 3 && (
                            <div>
                                <div className="text-[12px] font-bold text-purple-500 mb-2">{layers[step].name} 层</div>
                                <p className="text-[15px] font-semibold leading-relaxed mb-4 whitespace-pre-wrap">{layers[step].q}</p>
                                <div className="space-y-2.5">
                                    {layers[step].data.opts.map((opt, i) => (
                                        <button key={i} onClick={() => sel === null && setSel(i)} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[14px] font-semibold transition-all ${sel === null ? 'border-slate-100 bg-white active:bg-slate-50' : i === layers[step].data.ans ? 'option-correct text-emerald-800' : sel === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>{opt}</button>
                                    ))}
                                </div>
                                {sel !== null && (
                                    <div className="mt-4">
                                        {step === 0 && cur.d && <p className="text-[12px] text-slate-500 bg-slate-50 p-3 rounded-xl mb-3">搭配预告：{cur.d}</p>}
                                        {step === 2 && cur.ex && <p className="text-[12px] text-slate-500 bg-slate-50 p-3 rounded-xl mb-3 cursor-pointer" onClick={(e) => playAudio(cur.ex, e)}>🔊 完整例句：{cur.ex}{cur.exCn ? `（${cur.exCn}）` : ''}</p>}
                                        <button onClick={() => { setStep(s => s + 1); setSel(null); }} className="w-full py-3.5 bg-purple-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">{sel === layers[step].data.ans ? '答对了，' : '记住正确答案，'}进入下一层</button>
                                    </div>
                                )}
                            </div>
                        )}
                        {step === 3 && !saved && (
                            <div>
                                <div className="text-[12px] font-bold text-purple-500 mb-2">④ 造句层 · 最关键的一步</div>
                                <p className="text-[14px] font-semibold mb-2">模仿例句，用 "{cur.w}" 写一句自己的话：</p>
                                {cur.ex && <p className="text-[12px] text-slate-400 mb-3 cursor-pointer" onClick={(e) => playAudio(cur.ex, e)}>🔊 参考：{cur.ex}</p>}
                                <textarea value={sent} onChange={e => setSent(e.target.value)} rows={3} placeholder={`比如写写你自己的生活：I ... ${cur.w} ...`} className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-purple-400 text-[14px] font-medium resize-none" />
                                {sentErr && <p className="text-[12px] font-bold text-rose-500 mt-2">{sentErr}</p>}
                                <button onClick={checkSentence} className="w-full mt-3 py-3.5 bg-purple-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">检查并存入我的好句本</button>
                            </div>
                        )}
                        {step === 3 && saved && (
                            <div className="text-center py-4">
                                <p className="text-lg font-bold text-emerald-600 mb-1">🎉 "{cur.w}" 四层全部通关！</p>
                                <p className="text-[12px] text-slate-400 mb-4">你的句子已经存进好句本，写过一次的词很难再忘。</p>
                                {wIdx < words.length - 1 && <button onClick={() => setWIdx(i => i + 1)} className="w-full py-3.5 bg-purple-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">下一个词：{words[wIdx + 1].w}</button>}
                                {wIdx >= words.length - 1 && <p className="text-[13px] font-bold text-purple-600">本单元词块全部练完，可以去"单词闯关"巩固！</p>}
                            </div>
                        )}
                    </div>
                    {mySentences.length > 0 && (
                        <div className="card-lg p-6">
                            <h3 className="font-bold text-[15px] mb-1">✍️ 我的好句本（{mySentences.length} 句）</h3>
                            <p className="text-[12px] text-slate-400 font-medium mb-4">自己写出来的句子最不容易忘，考前翻一遍效果拔群。</p>
                            <div className="space-y-2.5">
                                {mySentences.slice(0, 30).map(s => (
                                    <div key={s.at} className="p-3.5 bg-purple-50/50 border border-purple-100 rounded-2xl relative">
                                        <button onClick={() => removeMySentence(s.at)} className="absolute top-2.5 right-2.5 p-1 text-slate-300 active:text-rose-500"><XCircle className="w-4 h-4" /></button>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">{s.w}</span>
                                            <span className="text-[10px] font-bold text-slate-400">{s.unitKey}</span>
                                        </div>
                                        <p className="text-[13px] font-semibold text-slate-700 leading-relaxed pr-6 cursor-pointer" onClick={(e) => playAudio(s.s, e)}>{s.s}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            );
        };

        // ==========================================
        // 听力训练：句子精听闭环（变速 → 听主旨 → 抓细节 → 逐句对照）
        // ==========================================
        const ListeningView = ({ unitData, unitKey, record, onFinish, speakText }) => {
            const items = useMemo(() => (unitData.sentences || []).filter(s => s.e && s.z).slice(0, 5), [unitData]);
            const [idx, setIdx] = useState(0);
            const [phase, setPhase] = useState('listen');
            const [rate, setRate] = useState(1.0);
            const [gistSel, setGistSel] = useState(null);
            const [inputs, setInputs] = useState(['', '']);
            const [checked, setChecked] = useState(false);
            const [score, setScore] = useState(0);
            const [finished, setFinished] = useState(false);
            useEffect(() => { setIdx(0); setPhase('listen'); setGistSel(null); setInputs(['', '']); setChecked(false); setScore(0); setFinished(false); }, [unitKey]);
            const cur = items[idx];
            const quiz = useMemo(() => {
                if (!cur) return null;
                const otherZ = items.filter((s, i) => i !== idx).map(s => s.z);
                const fillers = ['讲的是一次难忘的旅行经历。', '介绍了一位科学家的重要成就。', '抱怨了最近糟糕的天气。'];
                const ds = shuffle([...otherZ, ...fillers]).slice(0, 2);
                const opts = shuffle([cur.z, ...ds]);
                const tokens = [...new Set(cur.e.replace(/[^a-zA-Z' ]/g, ' ').split(/\s+/).filter(t => t.length >= 4).map(t => t.toLowerCase()))];
                const keys = shuffle(tokens).slice(0, Math.min(2, tokens.length));
                let masked = cur.e;
                keys.forEach((k, i) => { masked = masked.replace(new RegExp(`\\b${k}\\b`, 'i'), `【${i + 1}】______`); });
                return { opts, ans: opts.indexOf(cur.z), keys, masked };
            }, [cur, idx, unitKey]);
            if (!cur || !quiz) return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元暂无听力材料。</div>;
            const maxScore = items.length * 2;
            const finishRound = () => {
                setFinished(true);
                onFinish(Math.round(score / maxScore * 10));
            };
            const speeds = [[0.8, '慢速 0.8×'], [1.0, '常速 1.0×'], [1.2, '快速 1.2×']];
            return (
                <div className="max-w-2xl mx-auto space-y-5">
                    <div className="card-lg p-6">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                            <h2 className="text-xl font-bold tracking-tight">句子精听</h2>
                            <span className="text-[11px] font-bold text-slate-400">{finished ? '本轮完成' : `第 ${idx + 1} / ${items.length} 句`}{record?.best != null ? ` · 最好 ${record.best}/10` : ''}</span>
                        </div>
                        <p className="text-[12px] text-slate-400 font-medium mb-5">基础薄弱先练"听清一个句子"：第一遍抓大意，第二遍抠细节，最后逐词对照。</p>
                        {!finished && (
                            <div>
                                <div className="flex items-center justify-center gap-2 mb-4">
                                    {speeds.map(([r, label]) => (
                                        <button key={r} onClick={() => setRate(r)} className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${rate === r ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{label}</button>
                                    ))}
                                </div>
                                <button onClick={() => speakText(cur.e, rate)} className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-teal-400/30 active:scale-95 transition-transform mb-2">
                                    <Volume2 className="w-10 h-10" />
                                </button>
                                <p className="text-center text-[11px] text-slate-400 font-medium mb-5">点喇叭播放，可反复听</p>
                                {phase === 'listen' && (
                                    <button onClick={() => setPhase('gist')} className="w-full py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">听好了，答"大意"题</button>
                                )}
                                {phase === 'gist' && (
                                    <div>
                                        <p className="text-[14px] font-bold mb-3">第一遍 · 这句话的大意是？</p>
                                        <div className="space-y-2.5 mb-4">
                                            {quiz.opts.map((opt, i) => (
                                                <button key={i} onClick={() => { if (gistSel === null) { setGistSel(i); if (i === quiz.ans) setScore(s => s + 1); } }} className={`w-full p-3.5 rounded-2xl border-2 text-left text-[13px] font-semibold transition-all ${gistSel === null ? 'border-slate-100 bg-white active:bg-slate-50' : i === quiz.ans ? 'option-correct text-emerald-800' : gistSel === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>{opt}</button>
                                            ))}
                                        </div>
                                        {gistSel !== null && <button onClick={() => setPhase('detail')} className="w-full py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">第二遍 · 抠细节词</button>}
                                    </div>
                                )}
                                {phase === 'detail' && (
                                    <div>
                                        <p className="text-[14px] font-bold mb-2">第二遍 · 把听到的词填进空里：</p>
                                        <p className="text-[14px] font-semibold text-slate-700 bg-slate-50 p-4 rounded-xl mb-3 leading-relaxed">{quiz.masked}</p>
                                        {quiz.keys.map((k, i) => (
                                            <div key={i} className="flex items-center gap-2 mb-2">
                                                <span className="text-[12px] font-bold text-slate-400 w-8">【{i + 1}】</span>
                                                <input value={inputs[i] || ''} onChange={e => setInputs(prev => { const n = [...prev]; n[i] = e.target.value; return n; })} disabled={checked} placeholder="听到什么写什么" className={`flex-1 p-3 rounded-xl border-2 text-[14px] font-semibold ${checked ? ((inputs[i] || '').trim().toLowerCase() === k ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50') : 'border-slate-200 focus:border-teal-400'}`} />
                                                {checked && <span className="text-[12px] font-bold text-slate-500">{k}</span>}
                                            </div>
                                        ))}
                                        {!checked && <button onClick={() => { setChecked(true); quiz.keys.forEach((k, i) => { if ((inputs[i] || '').trim().toLowerCase() === k) setScore(s => s + 0.5); }); }} className="w-full mt-2 py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">核对</button>}
                                        {checked && <button onClick={() => setPhase('reveal')} className="w-full mt-2 py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">逐句对照</button>}
                                    </div>
                                )}
                                {phase === 'reveal' && (
                                    <div>
                                        <p className="text-[12px] font-bold text-teal-600 mb-2">听后对照 · 点句子可再听</p>
                                        <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl mb-4 cursor-pointer" onClick={() => speakText(cur.e, rate)}>
                                            <p className="text-[15px] font-bold text-slate-800 leading-relaxed mb-1">🔊 {cur.e}</p>
                                            <p className="text-[13px] text-slate-500">{cur.z}</p>
                                        </div>
                                        <button onClick={() => { if (idx < items.length - 1) { setIdx(i => i + 1); setPhase('listen'); setGistSel(null); setInputs(['', '']); setChecked(false); } else { finishRound(); } }} className="w-full py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">{idx < items.length - 1 ? '下一句' : '看本轮成绩'}</button>
                                    </div>
                                )}
                            </div>
                        )}
                        {finished && (
                            <div className="text-center py-4">
                                <p className="text-5xl font-bold text-teal-500 mb-2">{Math.round(score / maxScore * 10)}<span className="text-lg text-slate-300">/10</span></p>
                                <p className="text-[13px] text-slate-500 font-medium mb-5">{score / maxScore >= 0.7 ? '耳朵越来越灵了！可以试试调快语速再来一轮。' : '听不清很正常，换慢速 0.8× 再来一轮，进步会很明显。'}</p>
                                <button onClick={() => { setIdx(0); setPhase('listen'); setGistSel(null); setInputs(['', '']); setChecked(false); setScore(0); setFinished(false); }} className="w-full py-3.5 bg-teal-500 text-white rounded-2xl font-bold active:scale-95 transition-transform">再练一轮</button>
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        const reviewUnitKeys = (vocab, until) => {
            const keys = new Set();
            for (const [id, rec] of Object.entries(vocab || {})) {
                if (rec && (rec.seen || 0) > 0 && (rec.due || 0) <= until) keys.add(id.split('::')[0]);
            }
            return unitKeys.filter(key => keys.has(key));
        };

        const reviewWords = (vocab, keys, until) => keys.flatMap(key =>
            (getUnitData(key)?.words || []).filter(w => {
                const rec = vocab[vocabKey(key, w.w)];
                return w.ex && rec && (rec.seen || 0) > 0 && (rec.due || 0) <= until;
            }).map(w => ({ ...w, _uk: key }))
        );

        const UnitLoadNotice = ({ retry }) => (
            <div className="card-lg p-5 mb-4 text-sm font-semibold text-slate-600" role={retry ? 'alert' : 'status'}>
                {retry ? <>单元内容加载失败，请检查网络后重试。 <button className="text-indigo-600 underline" onClick={retry}>重试</button></> : '正在加载单元内容…'}
            </div>
        );

        const useRequiredUnits = (units) => {
            const request = unitKeys.filter(key => units.has(key)).join(',');
            const [attempt, retry] = useState(0);
            const [result, setResult] = useState(null);
            const ready = [...units].every(getUnitData);
            useEffect(() => {
                const keys = request ? request.split(',') : [];
                if (keys.every(getUnitData)) return;
                let active = true;
                loadUnits(keys).then(
                    () => { if (active) setResult({}); },
                    () => { if (active) setResult({ request, attempt }); }
                );
                return () => { active = false; };
            }, [request, attempt]);
            const failed = result?.request === request && result.attempt === attempt;
            return ready ? null : <UnitLoadNotice retry={failed ? () => retry(n => n + 1) : null} />;
        };

        const useOptionalUnits = (units, tab) => {
            const request = unitKeys.filter(key => units.has(key)).join(',');
            const [attempt, setAttempt] = useState(0);
            const [, renderLoadedUnit] = useState(0);
            useEffect(() => {
                if (!request) return;
                let active = true;
                request.split(',').filter(key => !getUnitData(key)).forEach(key => {
                    loadUnits([key]).then(() => {
                        if (active) renderLoadedUnit(n => n + 1);
                    }, () => {});
                });
                return () => { active = false; };
            }, [request, tab, attempt]);
            return () => setAttempt(n => n + 1);
        };

        const useUnitAction = (scope) => {
            const current = useRef(null);
            const [notice, setNotice] = useState(null);
            useLayoutEffect(() => {
                setNotice(null);
                return () => { current.current = null; };
            }, [scope]);
            const run = (keys, action, fallback) => {
                const required = [...new Set(keys.map(resolveUnitKey))];
                const token = {};
                current.current = token;
                if (required.every(getUnitData)) {
                    setNotice(null);
                    action();
                    return;
                }
                setNotice(<UnitLoadNotice />);
                loadUnits(required).then(() => {
                    if (current.current !== token) return;
                    setNotice(null);
                    action();
                }, () => {
                    if (current.current !== token) return;
                    if (fallback) {
                        setNotice(null);
                        fallback();
                    } else {
                        setNotice(<UnitLoadNotice retry={() => run(keys, action)} />);
                    }
                });
            };
            return [run, notice];
        };

        const App = () => {
            const [isLoggedIn, setIsLoggedIn] = useState(false);
            const [currentUser, setCurrentUser] = useState('');  // 'tangtang' | 'mama'
            const [activeBookId, setActiveBookId] = useState('B1');
            const [activeUnit, setActiveUnit] = useState(1);
            const [tab, setTab] = useState('today');
            const [playingWord, setPlayingWord] = useState(null);
            const [sidebarOpen, setSidebarOpen] = useState(false);

            useEffect(() => { requestPersistentStorage(); }, []);
            // 切换页面/单元时回到页顶（长页面切走后不再落在半中腰）
            useEffect(() => { window.scrollTo(0, 0); }, [tab, activeBookId, activeUnit]);
            // 离开写作页就清掉深链目标，否则以后从抽屉进写作宝典会一直被顶到续写训练
            useEffect(() => { if (tab !== 'writing') setWritingInitSec(null); }, [tab]);

            // 单元前后切换（跨册连续：B1-5 的下一个是 B2-1）
            const flatUnitIndex = SYLLABUS.findIndex(b => b.id === activeBookId) * 5 + (activeUnit - 1);
            const gotoFlatUnit = (i) => {
                if (i < 0 || i >= SYLLABUS.length * 5) return;
                setActiveBookId(SYLLABUS[Math.floor(i / 5)].id);
                setActiveUnit((i % 5) + 1);
                // 测验进行中切单元会导致成绩记错单元，跳回笔记页；其余页面原地切换
                if (tab === 'quiz' || tab === 'gaokaoquiz') setTab('notes');
            };
            // ── 每位用户数据完全隔离：同一个 key 下按用户分区 ──────────
            const userPrefix = currentUser || 'guest';
            const [allUsersData, setAllUsersData, storageError] = useLocalStorage('tt_all_users_v2', {});
            // 写入失败提示：点"知道了"后本轮不再弹，直到某次写入成功、之后再失败才重新出现
            const [storageWarnHidden, setStorageWarnHidden] = useState(false);
            useEffect(() => { if (!storageError) setStorageWarnHidden(false); }, [storageError]);
            // 备份提醒（设备级，独立 key，不进导出文件）：{ lastExportAt, snoozedAt }
            const [backupMeta, setBackupMeta] = useLocalStorage('tt_backup_meta_v1', {});

            const userData     = allUsersData[userPrefix] || {};
            const masteryData  = userData.mastery   || {};
            const progressData = userData.progress  || {};
            const cardLoopData = userData.cardLoop  || {};
            const mistakeBank  = userData.mistakes  || [];
            const vocabData    = userData.vocab     || {};

            // ── 打卡：任何学习动作都盖上"今天学过"的章（按类型计数，供今日任务统计）──────────
            const todayStr = () => {
                const d = new Date();
                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            };
            const stampCheckin = (c, kind) => {
                const t = todayStr();
                const day = (c && typeof c[t] === 'object') ? c[t] : {}; // 兼容旧版 true 值
                return { ...(c || {}), [t]: { ...day, [kind]: (day[kind] || 0) + 1 } };
            };
            // 只盖打卡章、不改学习数据（用于"今日总结"这类无独立数据桶的动作）
            const stampOnlyCheckin = (kind) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                return { ...prev, [userPrefix]: { ...u, checkins: stampCheckin(u.checkins, kind) } };
            });

            const setMasteryData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.mastery || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, mastery: next } };
            });
            const setProgressData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.progress || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, progress: next, checkins: stampCheckin(u.checkins, 'quiz') } };
            });
            const setCardLoopData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.cardLoop || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, cardLoop: next, checkins: stampCheckin(u.checkins, 'cards') } };
            });
            const setMistakeBank = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.mistakes || []) : updater;
                return { ...prev, [userPrefix]: { ...u, mistakes: next, checkins: stampCheckin(u.checkins, 'mistakes') } };
            });
            // 给错题标注错因（不盖打卡章：标注不算一次"学习动作"）
            const setMistakeCause = (mid, cause) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                return { ...prev, [userPrefix]: { ...u, mistakes: (u.mistakes || []).map(m => m.id === mid ? { ...m, cause } : m) } };
            });
            const setVocabData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.vocab || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, vocab: next, checkins: stampCheckin(u.checkins, 'vocab') } };
            });
            const grammarFillData = userData.grammarFill || {};
            const setGrammarFillData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.grammarFill || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, grammarFill: next, checkins: stampCheckin(u.checkins, 'grammarFill') } };
            });
            const finishGrammarFill = (score) => setGrammarFillData(prev => {
                const rec = prev[unitKey] || { attempts: 0, best: 0 };
                return { ...prev, [unitKey]: { attempts: (rec.attempts || 0) + 1, best: Math.max(rec.best || 0, score), lastAt: new Date().toLocaleString('zh-CN', { hour12: false }) } };
            });
            const readingData = userData.reading || {};
            const setReadingData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.reading || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, reading: next, checkins: stampCheckin(u.checkins, 'reading') } };
            });
            const finishReading = (score) => setReadingData(prev => {
                const rec = prev[unitKey] || { attempts: 0, best: 0 };
                return { ...prev, [unitKey]: { attempts: (rec.attempts || 0) + 1, best: Math.max(rec.best || 0, score), lastAt: new Date().toLocaleString('zh-CN', { hour12: false }) } };
            });
            const clozeData = userData.cloze || {};
            const setClozeData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.cloze || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, cloze: next, checkins: stampCheckin(u.checkins, 'cloze') } };
            });
            const finishCloze = (score) => setClozeData(prev => {
                const rec = prev[unitKey] || { attempts: 0, best: 0 };
                return { ...prev, [unitKey]: { attempts: (rec.attempts || 0) + 1, best: Math.max(rec.best || 0, score), lastAt: new Date().toLocaleString('zh-CN', { hour12: false }) } };
            });
            const sevenData = userData.seven || {};
            const setSevenData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.seven || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, seven: next, checkins: stampCheckin(u.checkins, 'seven') } };
            });
            const finishSeven = (score) => setSevenData(prev => {
                const rec = prev[unitKey] || { attempts: 0, best: 0 };
                return { ...prev, [unitKey]: { attempts: (rec.attempts || 0) + 1, best: Math.max(rec.best || 0, score), lastAt: new Date().toLocaleString('zh-CN', { hour12: false }) } };
            });
            const listeningData = userData.listening || {};
            const setListeningData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.listening || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, listening: next, checkins: stampCheckin(u.checkins, 'listening') } };
            });
            const finishListening = (score) => setListeningData(prev => {
                const rec = prev[unitKey] || { attempts: 0, best: 0 };
                return { ...prev, [unitKey]: { attempts: (rec.attempts || 0) + 1, best: Math.max(rec.best || 0, score), lastAt: new Date().toLocaleString('zh-CN', { hour12: false }) } };
            });
            // 单元通关认证 + 温故排程：{ attempts, best, passed, passedAt, reviewStage, reviewDue }
            const unitCertData = userData.unitCert || {};
            const setUnitCertData = (updater) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                const next = typeof updater === 'function' ? updater(u.unitCert || {}) : updater;
                return { ...prev, [userPrefix]: { ...u, unitCert: next, checkins: stampCheckin(u.checkins, 'unitCert') } };
            });
            // 词块工坊的"我的好句本"：造句成功记一次 chunks 打卡
            const mySentences = userData.mySentences || [];
            const addMySentence = (entry) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                return { ...prev, [userPrefix]: { ...u, mySentences: [entry, ...(u.mySentences || [])], checkins: stampCheckin(u.checkins, 'chunks') } };
            });
            const removeMySentence = (at) => setAllUsersData(prev => {
                const u = prev[userPrefix] || {};
                return { ...prev, [userPrefix]: { ...u, mySentences: (u.mySentences || []).filter(x => x.at !== at) } };
            });

            // ── 连续学习天数 & 今日活动量 ──────────
            const checkins = userData.checkins || {};
            const todayAct = (typeof checkins[todayStr()] === 'object') ? checkins[todayStr()] : {};
            const fmtDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            const streakDays = (() => {
                let n = 0;
                const d = new Date();
                if (!checkins[fmtDate(d)]) d.setDate(d.getDate() - 1); // 今天还没学，从昨天起算
                while (checkins[fmtDate(d)]) { n++; d.setDate(d.getDate() - 1); }
                return n;
            })();
            const totalCheckinDays = Object.keys(checkins).length;

            // ── 学习数据导出 / 导入（防 localStorage 丢失）──────────
            const importFileRef = useRef(null);
            const exportUserData = () => {
                const payload = { app: 'tangtang-english', version: 2, exportedAt: new Date().toISOString(), data: allUsersData };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `糖糖提分通-学习数据-${todayStr().replace(/-/g, '')}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                setBackupMeta(prev => ({ ...(prev || {}), lastExportAt: Date.now() }));
            };
            // 有学习记录、且距上次导出/上次"稍后提醒"满 7 天，今日页提醒一次
            const BACKUP_REMIND_MS = 7 * 24 * 60 * 60 * 1000;
            const hasLearningData = Object.values(allUsersData || {}).some(u => u && u.checkins && Object.keys(u.checkins).length > 0);
            const backupLastTouched = Math.max(backupMeta?.lastExportAt || 0, backupMeta?.snoozedAt || 0);
            const showBackupReminder = hasLearningData && Date.now() - backupLastTouched >= BACKUP_REMIND_MS;
            const snoozeBackupReminder = () => setBackupMeta(prev => ({ ...(prev || {}), snoozedAt: Date.now() }));
            const fmtBackupDate = (ts) => { const d = new Date(ts); return `${d.getMonth() + 1} 月 ${d.getDate()} 日`; };
            const importUserData = (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const parsed = JSON.parse(reader.result);
                        const data = parsed && parsed.app === 'tangtang-english' && parsed.data ? parsed.data : parsed;
                        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad format');
                        if (window.confirm('导入将覆盖当前设备上的全部学习数据（所有用户），确定吗？\n建议先点"导出"做个备份。')) {
                            setAllUsersData(data);
                            window.alert('✅ 导入成功！学习数据已恢复。');
                        }
                    } catch (err) {
                        window.alert('❌ 导入失败：这个文件不是有效的学习数据备份。');
                    }
                };
                reader.readAsText(file);
                e.target.value = '';
            };

            const normalizeProgressRecord = (record) => {
                const base = {
                    started: false,
                    attempts: 0,
                    completed: false,
                    totalQuestions: 0,
                    totalCorrect: 0,
                    totalAnswered: 0,
                    bestScore: 0,
                    lastScore: 0,
                    fullAttempts: 0,
                    focusAttempts: 0,
                    completedQuizCount: 0,
                    currentSessionAnswered: 0,
                    currentSessionTotal: 0,
                    currentSessionMode: '',
                    lastMode: '',
                    lastPracticedAt: ''
                };
                if (typeof record === 'number') {
                    return { ...base, attempts: 1, completed: true, bestScore: record, lastScore: record, lastMode: '旧版记录' };
                }
                return { ...base, ...(record || {}) };
            };

            const getUnitProgress = (key) => normalizeProgressRecord(progressData[key] ?? masteryData[key]);

            const buildInitialCardQueue = (unitData, unitKey, mistakeBank = []) => {
                const baseCards = generateCards(unitData);
                const errorCards = mistakeBank
                    .filter(m => m.unitKey === unitKey)
                    .map(m => ({
                        id: `err-${m.id}`,
                        f: m.q,
                        b: `${m.wrongOpt}

✅ 正确答案：${m.correctOpt}

解析：${m.rat}`,
                        type: 'error'
                    }));
                return [...errorCards, ...baseCards].map((card, index) => ({ ...card, _seed: `${card.id}-${index}` }));
            };

            const normalizeCardLoopRecord = (record) => ({
                queue: [],
                wrongIds: [],
                masteredIds: [],
                rounds: 0,
                reviewed: 0,
                completed: false,
                totalBaseCards: 0,
                lastStudiedAt: '',
                ...(record || {})
            });

            const startCardLoop = (keepWrongOnly = false) => {
                const existing = normalizeCardLoopRecord(cardLoopData[unitKey]);
                const fullDeck = buildInitialCardQueue(dbData, unitKey, mistakeBank);
                let queue = [];
                let rounds = existing.rounds || 0;
                let masteredIds = [];

                if (keepWrongOnly) {
                    // 一轮结束后 queue 已被清空，打叉卡片要按 wrongIds 从完整卡池里重建
                    const wrongIds = existing.wrongIds || [];
                    const wrongCards = fullDeck.filter(card => wrongIds.includes(card.id));
                    if (wrongCards.length === 0) {
                        alert('当前没有需要重新循环的打叉卡片。');
                        return;
                    }
                    queue = shuffle(wrongCards).map((card, index) => ({ ...card, _seed: `${card.id}-retry-${rounds + 1}-${index}` }));
                    rounds = rounds + 1;
                    masteredIds = existing.masteredIds || [];
                } else {
                    queue = shuffle(fullDeck).map((card, index) => ({ ...card, _seed: `${card.id}-round1-${index}` }));
                    rounds = 1;
                }

                setCardLoopData(prev => ({
                    ...prev,
                    [unitKey]: {
                        queue,
                        wrongIds: [],
                        masteredIds,
                        rounds,
                        reviewed: 0,
                        completed: false,
                        totalBaseCards: fullDeck.length,
                        lastStudiedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                    }
                }));
                setActiveCards(queue);
                setTab('cards');
            };


            const unitKey = `${activeBookId}-${activeUnit}`;
            const dbData = getUnitData(unitKey);
            const [withUnitData, unitActionNotice] = useUnitAction(isLoggedIn ? `${currentUser}:${unitKey}:${tab}` : null);
            const [quizArr, setQuizArr] = useState([]);
            const [qIdx, setQIdx] = useState(0);
            const [ansIdx, setAnsIdx] = useState(null);
            const [score, setScore] = useState(0);
            const [sessionCorrect, setSessionCorrect] = useState(0);
            const [sessionAnswered, setSessionAnswered] = useState(0);
            const [sessionModeLabel, setSessionModeLabel] = useState('');
            const [isFinished, setIsFinished] = useState(false);
            const [isReinforcement, setIsReinforcement] = useState(false);
            const [isMistakePractice, setIsMistakePractice] = useState(false);
            const [wrongStreak, setWrongStreak] = useState(0);       // 本轮练习连续答错数（答对清零）
            const [lastMistakeId, setLastMistakeId] = useState(null); // 刚产生的错题 id，供错因标注定位
            const [showWarmup, setShowWarmup] = useState(false);     // 做题前的"考点速览"卡（把笔记塞进做题流程）
            const [isPassExam, setIsPassExam] = useState(false);     // 单元通关测模式（80% 点亮通关徽章）
            const [unitReviewPending, setUnitReviewPending] = useState(null); // 温故小测进行中的单元 key
            const [dossier, setDossier] = useState(null);            // 单词档案弹窗 {word, unitKey}
            const [mExpandId, setMExpandId] = useState(null);        // 错题库：展开的卡片 id
            const [mRevealIds, setMRevealIds] = useState({});        // 错题库：已翻开答案的卡片 id 集
            const [mFilterUnit, setMFilterUnit] = useState('all');   // 错题库：单元筛选
            const [mFilterCause, setMFilterCause] = useState('all'); // 错题库：错因筛选
            const [writingInitSec, setWritingInitSec] = useState(null); // 深链到写作宝典的某个子页（今日轮换用）
            const [nextReady, setNextReady] = useState(true);        // 答错后"下一题"延迟2秒，逼一眼解析
            useEffect(() => {
                if (ansIdx === null) { setNextReady(true); return; }
                const wrong = quizArr[qIdx] && ansIdx !== quizArr[qIdx].ans;
                if (!wrong) { setNextReady(true); return; }
                setNextReady(false);
                const t = setTimeout(() => setNextReady(true), 2000);
                return () => clearTimeout(t);
            }, [ansIdx, qIdx]);
            const [showUniversalTips, setShowUniversalTips] = useState(false);
            const [activeCards, setActiveCards] = useState([]);

            useEffect(() => {
                if (!isLoggedIn || tab !== 'cards' || !dbData) return;
                const existing = normalizeCardLoopRecord(cardLoopData[unitKey]);
                if (existing.queue && existing.queue.length > 0) {
                    setActiveCards(existing.queue);
                } else if ((existing.rounds || 0) > 0) {
                    // 本轮已刷完：保持空队列以显示结算页，不要自动重置整副卡片
                    setActiveCards([]);
                } else {
                    // 从未开始过：自动生成第一轮
                    const initialQueue = shuffle(buildInitialCardQueue(dbData, unitKey, mistakeBank)).map((card, index) => ({ ...card, _seed: `${card.id}-auto-${index}` }));
                    setActiveCards(initialQueue);
                    setCardLoopData(prev => ({
                        ...prev,
                        [unitKey]: {
                            ...normalizeCardLoopRecord(prev[unitKey]),
                            queue: initialQueue,
                            wrongIds: [],
                            masteredIds: [],
                            rounds: 1,
                            reviewed: 0,
                            completed: false,
                            totalBaseCards: initialQueue.length,
                            lastStudiedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                        }
                    }));
                }
            }, [isLoggedIn, tab, unitKey, dbData, mistakeBank, cardLoopData]);

            const handleUpdateCardStatus = (card, status) => {
                const current = normalizeCardLoopRecord(cardLoopData[unitKey]);
                const currentQueue = current.queue && current.queue.length ? current.queue : activeCards;
                if (!currentQueue || currentQueue.length === 0) return;

                const nextQueue = currentQueue.slice(1);
                let wrongIds = current.wrongIds || [];
                let masteredIds = current.masteredIds || [];

                if (status === 'known') {
                    wrongIds = wrongIds.filter(id => id !== card.id);
                    masteredIds = unique([...masteredIds, card.id]);
                } else {
                    if (!wrongIds.includes(card.id)) wrongIds = [...wrongIds, card.id];
                    masteredIds = masteredIds.filter(id => id !== card.id);
                }

                // 单词卡的记忆结果汇入单词闯关的间隔重复：
                // 「还不知道」→ 立刻进入待复习；「记住了」→ 若从未练过则记为初学(1天后再考)
                if (card.type === 'word') {
                    const vk = vocabKey(unitKey, card.f);
                    setVocabData(prev => {
                        const rec = prev[vk];
                        if (status === 'known') {
                            if (rec) return prev; // 已有真实练习记录则不覆盖
                            return { ...prev, [vk]: { box: 2, due: Date.now() + SRS_INTERVALS[1] * SRS_DAY, seen: 1 } };
                        }
                        return { ...prev, [vk]: { box: 1, due: Date.now(), seen: (rec?.seen || 0) + 1 } };
                    });
                }

                setActiveCards(nextQueue);
                setCardLoopData(prev => ({
                    ...prev,
                    [unitKey]: {
                        ...normalizeCardLoopRecord(prev[unitKey]),
                        queue: nextQueue,
                        wrongIds,
                        masteredIds,
                        reviewed: (current.reviewed || 0) + 1,
                        completed: nextQueue.length === 0,
                        lastStudiedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                    }
                }));
            };

            // ── 发音：显式选英文语音 + 规避 Chrome cancel/speak 竞态 + 失败给人话提示 ──
            const voicesRef = useRef([]);
            const [audioTip, setAudioTip] = useState(null);
            useEffect(() => {
                if (!window.speechSynthesis) return;
                const load = () => { const v = window.speechSynthesis.getVoices(); if (v && v.length) voicesRef.current = v; };
                load();
                window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', load);
                return () => { window.speechSynthesis.removeEventListener && window.speechSynthesis.removeEventListener('voiceschanged', load); };
            }, []);
            useEffect(() => {
                if (!audioTip) return;
                const t = setTimeout(() => setAudioTip(null), 6000);
                return () => clearTimeout(t);
            }, [audioTip]);
            // ── 在线发音兜底：系统语音合成不可用时切有道词典发音（国内可达，不依赖本机语音包）──
            const fallbackAudioRef = useRef(null);
            const preferFallbackRef = useRef(false); // 本设备语音合成失败过一次后，本次会话直接走在线发音（免得每次干等）
            const playFallbackAudio = useCallback((text, rate = 1) => {
                preferFallbackRef.current = true;
                try {
                    const a = fallbackAudioRef.current || (fallbackAudioRef.current = new Audio());
                    a.pause();
                    a.src = 'https://dict.youdao.com/dictvoice?type=2&audio=' + encodeURIComponent(text);
                    a.defaultPlaybackRate = rate;
                    a.playbackRate = rate;
                    a.onended = () => setPlayingWord(null);
                    a.onerror = () => { setPlayingWord(null); setAudioTip('本地语音不可用，在线发音也没连上：检查网络后再点一次'); };
                    const p = a.play();
                    if (p && p.catch) p.catch(() => { setPlayingWord(null); setAudioTip('浏览器拦住了这次播放，再点一次就有声音了'); });
                } catch (_) { setPlayingWord(null); }
            }, []);
            const speakText = useCallback((text, rate = 0.85) => {
                if (!text) return;
                if (preferFallbackRef.current || !window.speechSynthesis) {
                    setPlayingWord(text);
                    playFallbackAudio(text, rate);
                    return;
                }
                const synth = window.speechSynthesis;
                setPlayingWord(text);
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'en-US';
                utterance.rate = rate;
                let started = false;
                utterance.onstart = () => { started = true; };
                utterance.onend = () => setPlayingWord(null);
                utterance.onerror = (ev) => {
                    const code = (ev && ev.error) || '';
                    // 连点两个词时旧朗读被 cancel 会触发 canceled/interrupted，不是故障，忽略
                    if (code === 'canceled' || code === 'interrupted') return;
                    // 真失败（Safari 的 not-allowed / synthesis-failed 等）：切在线发音兜底
                    playFallbackAudio(text, rate);
                };
                const speakNow = () => {
                    // 开口前才挑语音（列表异步加载完也能用上）。
                    // 关键：优先 localService 本地语音——Chrome（尤其 Mac 版）列表里的
                    // "Google US English" 等网络语音要连谷歌服务器，在国内会静默无声。
                    const vs = voicesRef.current.length ? voicesRef.current : (synth.getVoices() || []);
                    const ens = vs.filter(v => /^en/i.test(v.lang || ''));
                    const en = ens.find(v => /US/i.test(v.lang) && v.localService)
                        || ens.find(v => v.localService)
                        || ens.find(v => /US/i.test(v.lang))
                        || ens[0];
                    if (en) { utterance.voice = en; utterance.lang = en.lang; }
                    try { synth.resume(); } catch (_) {} // Chrome 偶发卡在 paused 状态，先恢复
                    synth.speak(utterance);
                    setTimeout(() => {
                        // 部分浏览器静默失败且不触发 onerror：2.5 秒仍未开始就切在线发音兜底
                        if (!started && !synth.speaking && !synth.pending) {
                            playFallbackAudio(text, rate);
                        }
                    }, 2500);
                };
                // Chrome 的 cancel() 紧跟 speak() 会吞掉本次朗读：只在确有播放时才 cancel，并等一拍再说
                if (synth.speaking || synth.pending) {
                    synth.cancel();
                    setTimeout(speakNow, 80);
                } else {
                    speakNow();
                }
            }, [playFallbackAudio]);
            const playAudio = useCallback((text, e) => {
                if (e) e.stopPropagation();
                speakText(text, 0.85);
            }, [speakText]);

            const startQuiz = (mode = 'full') => withUnitData([unitKey], () => {
                const isGaokao = mode === 'gaokao';
                const qs = generateZhejiangQuiz(getUnitData(unitKey), isGaokao, unitKey);
                const modeLabel = isGaokao ? '重点练习' : '单元练习';
                setQuizArr(qs);
                setQIdx(0);
                setScore(0);
                setSessionCorrect(0);
                setSessionAnswered(0);
                setSessionModeLabel(modeLabel);
                setAnsIdx(null);
                setIsFinished(false);
                setIsReinforcement(false);
                setIsMistakePractice(false);
                setIsPassExam(false);
                setUnitReviewPending(null);
                setWrongStreak(0);
                setLastMistakeId(null);
                setShowWarmup(true);
                setProgressData(prev => {
                    const existing = normalizeProgressRecord(prev[unitKey] ?? masteryData[unitKey]);
                    return {
                        ...prev,
                        [unitKey]: {
                            ...existing,
                            started: true,
                            currentSessionAnswered: 0,
                            currentSessionTotal: qs.length,
                            currentSessionMode: modeLabel,
                            lastMode: modeLabel,
                            lastPracticedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                        }
                    };
                });
                setTab(isGaokao ? 'gaokaoquiz' : 'quiz');
            });

            const startReinforcement = (mistakeMeta) => {
                const qs = buildReinforcementQs(mistakeMeta);
                if (qs.length === 0) return alert('当前题目暂无可强化练习内容');
                setQuizArr(qs);
                setQIdx(0);
                setScore(0);
                setAnsIdx(null);
                setIsFinished(false);
                setIsReinforcement(true);
                setIsPassExam(false);
                setUnitReviewPending(null);
                setWrongStreak(0);
                setLastMistakeId(null);
                setShowWarmup(false);
                setTab('quiz');
            };

            // 用错题本里的真题重建练习：找回原题四选项并洗牌，找不到就用对/错两项兜底
            const buildMistakeQuiz = (mArr) => mArr.map(m => {
                const bankUnit = getUnitQuestions(m.unitKey);
                const origQ = bankUnit.find(bq => bq.q === m.q);
                let opts, ans;
                if (origQ) {
                    opts = shuffle([...origQ.opts]);
                    ans = opts.indexOf(origQ.opts[origQ.ans]);
                } else {
                    opts = shuffle([m.correctOpt, m.wrongOpt]);
                    ans = opts.indexOf(m.correctOpt);
                }
                return { q: m.q, opts, ans, rat: m.rat, source: 'AI生成', mistakeId: m.id };
            });

            // 到期错题（记忆曲线：新错题 3 天后到期，答对进 7 天档，连对两次攻克；旧数据无 srsDue 视为已到期）
            const activeMistakes = mistakeBank.filter(m => !m.cleared);
            const clearedMistakes = mistakeBank.filter(m => m.cleared);
            const dueMistakes = activeMistakes.filter(m => (m.srsDue || 0) <= Date.now());

            const startDueMistakePractice = () => {
                if (dueMistakes.length === 0) return;
                startMistakeQuiz(dueMistakes);
            };

            // ── 弱点诊断：综合错题/语法填空/练习正确率，找出最薄弱的单元（今日任务和进度页共用）──
            const gotoUnit = (k, targetTab) => {
                const [b, u] = k.split('-');
                setActiveBookId(b); setActiveUnit(Number(u)); setTab(targetTab);
            };
            const weakUnits = unitKeys.map(k => {
                const mCount = activeMistakes.filter(m => m.unitKey === k).length;
                const gf = grammarFillData[k];
                const prog = getUnitProgress(k);
                const acc = prog.totalAnswered >= 5 ? prog.totalCorrect / prog.totalAnswered : null;
                let weakScore = 0;
                const reasons = [];
                if (mCount > 0) { weakScore += mCount * 2; reasons.push(`${mCount} 道错题待攻克`); }
                if (gf && gf.attempts > 0 && (gf.best || 0) <= 6) { weakScore += 7 - gf.best; reasons.push(`语法填空最好 ${gf.best}/10`); }
                if (acc !== null && acc < 0.7) { weakScore += Math.round((0.7 - acc) * 20); reasons.push(`练习正确率 ${Math.round(acc * 100)}%`); }
                return { key: k, weakScore, reasons };
            }).filter(u => u.weakScore > 0).sort((a, b) => b.weakScore - a.weakScore).slice(0, 3);

            // ── 基础能力分级：按真实表现给单元定档（补基础/跟教材/冲高考），数据不足不评 ──
            const unitTier = (k) => {
                const prog = getUnitProgress(k);
                const gf = grammarFillData[k];
                const acc = prog.totalAnswered >= 5 ? prog.totalCorrect / prog.totalAnswered : null;
                const gfBest = (gf && gf.attempts > 0) ? (gf.best || 0) : null;
                if (acc === null && gfBest === null) return null; // 还没练够，不贴标签
                if ((acc !== null && acc < 0.5) || (gfBest !== null && gfBest <= 4)) {
                    return { id: 'base', label: '补基础', cls: 'bg-rose-100 text-rose-700', tip: '先把核心词认熟、句子主干找对，别急着刷整篇题' };
                }
                if ((acc !== null && acc < 0.75) || (gfBest !== null && gfBest <= 7)) {
                    return { id: 'mid', label: '跟教材', cls: 'bg-amber-100 text-amber-700', tip: '跟住单元词汇和语法，稳步把正确率提到 75% 以上' };
                }
                return { id: 'high', label: '本单元扎实', cls: 'bg-emerald-100 text-emerald-700', tip: '这个单元的平时练习表现不错，可以试试完形、七选五等综合题（注意：这是不限时、可重复作答的练习表现，不等于考试水平）' };
            };

            // ── 单元掌握度：只统计"真的练过的维度"，按权重归一化 ──
            // 词汇牢固40% + 语法填空25% + 测验正确率20% + 错题清零15%
            // 关键约束：没有任何作答记录时返回 null（界面显示"未评估"）。
            // 历史 bug：无错题时把清零率按 1 计入，导致零数据单元凭空显示 15% 掌握度——
            // "没有数据"不等于"已掌握"，任何维度没练过就不参与计算，也绝不给默认分。
            const unitMasteryPercent = (k) => {
                const ws = getUnitData(k).words.filter(w => w.ex);
                const seen = ws.filter(w => (vocabData[vocabKey(k, w.w)]?.seen || 0) > 0).length;
                const solid = ws.filter(w => (vocabData[vocabKey(k, w.w)]?.box || 0) >= 4).length;
                const gf = grammarFillData[k];
                const prog = getUnitProgress(k);
                const um = mistakeBank.filter(m => m.unitKey === k);
                const parts = [];
                if (seen > 0 && ws.length) parts.push([solid / ws.length, 0.4]);
                if (gf && gf.attempts > 0) parts.push([Math.min(1, (gf.best || 0) / 10), 0.25]);
                if (prog.totalAnswered >= 5) parts.push([prog.totalCorrect / prog.totalAnswered, 0.2]);
                if (um.length > 0) parts.push([um.filter(m => m.cleared).length / um.length, 0.15]);
                const wsum = parts.reduce((s, p) => s + p[1], 0);
                if (wsum === 0) return null; // 未评估
                return Math.round(parts.reduce((s, p) => s + p[0] * p[1], 0) / wsum * 100);
            };
            // ── 重点盯防词：出过错题 或 学过但记忆盒子还在低位 的词，按风险排序取前5 ──
            const keyWatchWords = (k) => {
                const um = activeMistakes.filter(m => m.unitKey === k);
                return getUnitData(k).words.filter(w => w.ex).map(w => {
                    const rec = vocabData[vocabKey(k, w.w)];
                    const mCount = um.filter(m => `${m.q} ${m.correctOpt || ''}`.toLowerCase().includes(w.w.toLowerCase())).length;
                    const lowBox = rec && (rec.seen || 0) > 0 && (rec.box || 1) <= 2;
                    return { w, risk: mCount * 2 + (lowBox ? 1 : 0) };
                }).filter(x => x.risk > 0).sort((a, b) => b.risk - a.risk).slice(0, 5).map(x => x.w);
            };

            // ── 单元通关测：5词+4语法+3句型混合12题，≥80% 点亮通关徽章并排入温故计划 ──
            const startPassExam = (k) => withUnitData([k], () => {
                const [b, u] = k.split('-');
                setActiveBookId(b); setActiveUnit(Number(u));
                const ud = getUnitData(k);
                const { words, all } = getWordPool(ud);
                const gpool = getGrammarPool(ud);
                const spool = getSentencePool(ud);
                let qs = [];
                pickN(words, 5).forEach((w, i) => qs.push([buildThemeMeaningQ, buildContextWordQ, buildCollocationQ][i % 3](ud, w, all)));
                pickN(gpool, 2).forEach(g => { qs.push(buildGrammarInContextQ(ud, g, gpool)); qs.push(buildGrammarErrorQ(ud, g, gpool)); });
                pickN(spool, 3).forEach(s => qs.push(buildSentenceInferenceQ(ud, s)));
                const seenQ = new Set();
                qs = qs.filter(Boolean).filter(q => { if (seenQ.has(q.q)) return false; seenQ.add(q.q); return true; });
                const bank = getUnitQuestions(k);
                for (let i = 0; qs.length < 12 && i < bank.length; i++) {
                    if (seenQ.has(bank[i].q)) continue;
                    seenQ.add(bank[i].q);
                    qs.push({ q: bank[i].q, opts: bank[i].opts, ans: bank[i].ans, rat: bank[i].rat, source: 'AI生成', meta: null });
                }
                if (qs.length === 0) return alert('本单元内容不足，暂无法通关测');
                setQuizArr(shuffle(qs).slice(0, 12));
                setQIdx(0); setScore(0); setSessionCorrect(0); setSessionAnswered(0);
                setAnsIdx(null); setIsFinished(false);
                setIsReinforcement(false); setIsMistakePractice(false); setIsPassExam(true);
                setWrongStreak(0); setLastMistakeId(null); setShowWarmup(false); setUnitReviewPending(null);
                setTab('quiz');
            });

            // ── 单元温故小测：通关后第3/7/15天抽查（低盒子词3题+语法2题），完成即推进档期 ──
            const startUnitReview = (k) => withUnitData([k], () => {
                const ud = getUnitData(k);
                const { words, all } = getWordPool(ud);
                const gpool = getGrammarPool(ud);
                const lowWords = words.map(w => ({ w, box: vocabData[vocabKey(k, w.w)]?.box || 0 })).sort((a, b) => a.box - b.box).slice(0, 3).map(x => x.w);
                let qs = lowWords.map(w => buildThemeMeaningQ(ud, w, all));
                pickN(gpool, 2).forEach(g => qs.push(buildGrammarInContextQ(ud, g, gpool)));
                const seenQ = new Set();
                qs = qs.filter(Boolean).filter(q => { if (seenQ.has(q.q)) return false; seenQ.add(q.q); return true; });
                if (qs.length === 0) return;
                const [b, u] = k.split('-');
                setActiveBookId(b); setActiveUnit(Number(u));
                setQuizArr(shuffle(qs));
                setQIdx(0); setScore(0); setSessionCorrect(0); setSessionAnswered(0);
                setAnsIdx(null); setIsFinished(false);
                setIsReinforcement(true); setIsMistakePractice(false); setIsPassExam(false);
                setWrongStreak(0); setLastMistakeId(null); setShowWarmup(false);
                setUnitReviewPending(k);
                setTab('quiz');
            });
            // 温故到期单元列表（今日路线用）
            const dueUnitReviews = Object.keys(unitCertData).filter(k => {
                const r = unitCertData[k];
                return r && r.passed && r.reviewDue && r.reviewDue <= Date.now();
            });

            // ── 错题知识点汇总文本：供复制到微信/文档，或导出 TXT 打印 ──
            const buildMistakeReport = () => {
                const groups = {};
                activeMistakes.forEach(m => {
                    const p = mistakePointOf(m);
                    if (!groups[p.key]) groups[p.key] = { point: p, ms: [] };
                    groups[p.key].ms.push(m);
                });
                const kindName = { word: '词义', colloc: '固定搭配', grammar: '语法', sentence: '句型', writing: '写作', unit: '待归类' };
                const lines = [];
                lines.push(`糖糖错题知识点汇总 · ${todayStr()}`);
                lines.push(`待攻克 ${activeMistakes.length} 道 · 已攻克 ${clearedMistakes.length} 道`);
                lines.push('');
                Object.values(groups).sort((a, b) => b.ms.length - a.ms.length).forEach(({ point, ms }, gi) => {
                    lines.push(`${gi + 1}.【${kindName[point.kind] || '综合'}】${point.label}${point.sub ? `（${point.sub}）` : ''} —— ${ms.length} 道错题 · ${point.unitKey}`);
                    // 知识点讲解：先学后练，导出的单子拿来就能复习
                    if ((point.kind === 'word' || point.kind === 'colloc') && point.data) {
                        lines.push(`   ◆ 知识点：${point.data.w} = ${point.data.m || ''}`);
                        if (point.data.d) lines.push(`     搭配/用法：${point.data.d}`);
                        if (point.data.ex) lines.push(`     例句：${point.data.ex}${point.data.exCn ? `（${point.data.exCn}）` : ''}`);
                    } else if (point.kind === 'grammar') {
                        lines.push(`   ◆ 考点：${point.label}`);
                        if (point.data && point.data.r) lines.push(`     规则：${point.data.r}`);
                        if (point.data && point.data.p) lines.push(`     避坑：${point.data.p}`);
                        if (!point.data && point.sub) lines.push(`     说明：${point.sub}`);
                    } else if (point.kind === 'sentence' && point.data) {
                        lines.push(`   ◆ 句型：${point.data.e}`);
                        if (point.data.z) lines.push(`     中文：${point.data.z}`);
                    } else if (point.kind === 'unit') {
                        const ud = getUnitData(point.unitKey);
                        lines.push(`   ◆ 单元：${ud?.title || point.unitKey}${ud?.grammar.length ? `，本单元考点：${ud.grammar.map(g => g.t).join('、')}` : ''}`);
                    }
                    ms.forEach((m, i) => {
                        lines.push(`   ${i + 1}) ${(m.q || '').replace(/\s*\n\s*/g, ' ')}`);
                        lines.push(`      错选：${m.wrongOpt} ｜ 正确：${m.correctOpt}${m.cause ? ` ｜ 错因：${causeOf(m.cause)?.label || m.cause}` : ''}`);
                        if (m.rat) lines.push(`      解析：${m.rat.replace(/^\[解析\]\s*/, '').replace(/\s*\n\s*/g, ' ')}`);
                    });
                    lines.push('');
                });
                return lines.join('\n');
            };
            const copyMistakeReport = async () => {
                const text = buildMistakeReport();
                try {
                    await navigator.clipboard.writeText(text);
                    alert('已复制到剪贴板，可以直接粘贴到微信或文档里');
                } catch (_) {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); alert('已复制到剪贴板'); } catch (e2) { alert('复制失败，请改用"导出TXT"'); }
                    document.body.removeChild(ta);
                }
            };
            const exportMistakeReport = () => {
                const blob = new Blob(['﻿' + buildMistakeReport()], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `糖糖错题知识点-${todayStr().replace(/-/g, '')}.txt`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            };

            const launchMistakeQuiz = (qs) => {
                setQuizArr(qs);
                setQIdx(0);
                setScore(0);
                setSessionCorrect(0);
                setSessionAnswered(0);
                setAnsIdx(null);
                setIsFinished(false);
                setIsReinforcement(false);
                setIsMistakePractice(true);
                setIsPassExam(false);
                setUnitReviewPending(null);
                setWrongStreak(0);
                setLastMistakeId(null);
                setShowWarmup(false);
                setTab('quiz');
            };

            const startMistakePractice = () => {
                if (activeMistakes.length === 0) return;
                startMistakeQuiz(activeMistakes);
            };

            const startSingleMistakePractice = (m) => {
                startMistakeQuiz([m]);
            };

            const startMistakeQuiz = (mistakes) => {
                const launch = () => launchMistakeQuiz(shuffle(buildMistakeQuiz(mistakes)));
                withUnitData(mistakes.map(m => m.unitKey), launch, launch);
            };

            // ── 防背答案验证：用刚练过的错题的考点现场生成"变式新题"，答对变式才算真懂 ──
            const startVariantCheck = (mids) => {
                const ms = mistakeBank.filter(m => mids.includes(m.id));
                withUnitData(ms.map(m => m.unitKey), () => launchVariantCheck(ms));
            };

            const launchVariantCheck = (ms) => {
                const pts = [];
                const seenP = new Set();
                ms.forEach(m => {
                    const p = mistakePointOf(m);
                    if (p.kind !== 'unit' && !seenP.has(p.key)) { seenP.add(p.key); pts.push(p); }
                });
                let qs = [];
                pts.slice(0, 4).forEach(p => { qs = qs.concat(pointVariantQs(p).slice(0, 2)); });
                const seenQ = new Set();
                qs = qs.filter(Boolean).filter(q => { if (seenQ.has(q.q)) return false; seenQ.add(q.q); return true; });
                if (qs.length === 0) return alert('这组错题暂时生成不了变式题，可以在知识点归集里逐个"练类似题"');
                setQuizArr(shuffle(qs).slice(0, 5));
                setQIdx(0);
                setScore(0);
                setAnsIdx(null);
                setIsFinished(false);
                setIsReinforcement(true);
                setIsMistakePractice(false);
                setIsPassExam(false);
                setUnitReviewPending(null);
                setWrongStreak(0);
                setLastMistakeId(null);
                setShowWarmup(false);
                setTab('quiz');
            };

            // ── 错题考点识别：搭配 → 语法点（读解析比对关键词）→ 词汇 → 待归类 ──
            const mistakePointOf = (m) => {
                const meta = m.meta;
                if (meta && meta.type === 'word' && meta.data?.w) return { kind: 'word', key: `词义::${meta.data.w}`, label: meta.data.w, sub: meta.data.m || '', unitKey: m.unitKey, data: meta.data };
                if (meta && meta.type === 'grammar' && meta.data?.t) return { kind: 'grammar', key: `语法::${meta.data.t}`, label: meta.data.t, sub: meta.data.r || '语法点', unitKey: m.unitKey, data: meta.data, fillIdxs: matchFillIdxs(m.unitKey, pointTokens(meta.data.t)) };
                if (meta && meta.type === 'sentence' && meta.data?.e) return { kind: 'sentence', key: `句型::${meta.data.e}`, label: (meta.data.z || meta.data.e).slice(0, 26), sub: '句型理解', unitKey: m.unitKey, data: meta.data };
                if (meta && meta.type === 'writing') return { kind: 'writing', key: `写作::${m.unitKey}`, label: '写作表达策略', sub: '', unitKey: m.unitKey, data: meta.data };
                const ud = getUnitData(m.unitKey);
                const ratLow = (m.rat || '').toLowerCase();
                const ansLow = `${m.correctOpt || ''} ${m.wrongOpt || ''}`.toLowerCase();
                const qLow = (m.q || '').toLowerCase();
                const words = (ud?.words || []).filter(w => w.w && w.w.length >= 3);
                const findWordIn = (hay) => words.find(w => hay.includes(w.w.toLowerCase()));
                // ① 固定搭配：解析明说"搭配"且能定位到具体词
                if (/搭配/.test(m.rat || '')) {
                    const w = findWordIn(ratLow) || findWordIn(ansLow) || findWordIn(qLow);
                    if (w) return { kind: 'colloc', key: `搭配::${w.w}`, label: `${w.w} 的搭配`, sub: w.d || w.m || '', unitKey: m.unitKey, data: w };
                }
                // ② 语法点：单元语法标题 & 语法填空 tag 的关键词，与解析文本比对打分
                let best = null;
                (ud?.grammar || []).forEach(g => {
                    const toks = pointTokens(g.t);
                    const score = scoreTokens(toks, ratLow);
                    if (score >= 2 && (!best || score > best.score)) best = { label: g.t, sub: g.r || '', data: g, toks, score };
                });
                const gfDb = GRAMMAR_FILL_DB[m.unitKey];
                if (gfDb) gfDb.blanks.forEach((b) => {
                    if (!b.tag) return;
                    const toks = pointTokens(b.tag);
                    const score = scoreTokens(toks, ratLow);
                    if (score >= 2 && (!best || score > best.score)) best = { label: b.tag, sub: '语法填空同款考点', data: null, toks, score };
                });
                // ②b 单元考点匹配不上时，用通用语法模式识别解析措辞兜底
                if (!best) {
                    const rule = GRAMMAR_RULES.find(r => r.re.test(m.rat || ''));
                    if (rule) best = { label: rule.label, sub: '', data: null, toks: rule.tokens, score: 2 };
                }
                if (best) return { kind: 'grammar', key: `语法::${best.label}`, label: best.label, sub: best.sub, unitKey: m.unitKey, data: best.data, fillIdxs: matchFillIdxs(m.unitKey, best.toks) };
                // ③ 词汇：选项里出现的单元词最可信，其次解析，最后题干
                const w = findWordIn(ansLow) || findWordIn(ratLow) || findWordIn(qLow);
                if (w) return { kind: 'word', key: `词义::${w.w}`, label: w.w, sub: w.m || '', unitKey: m.unitKey, data: w };
                return { kind: 'unit', key: `待归类::${m.unitKey}`, label: `${m.unitKey} 待归类`, sub: ud?.title || '', unitKey: m.unitKey, data: null };
            };

            // ── 举一反三题组：同一考点的"没见过的新题"（语法优先用语法填空真句改造）──
            const pointVariantQs = (point) => {
                const ud = getUnitData(point.unitKey);
                const { all } = getWordPool(ud);
                const gpool = getGrammarPool(ud);
                let qs = [];
                if ((point.kind === 'word' || point.kind === 'colloc') && point.data) {
                    if (point.kind === 'colloc') qs.push(buildCollocationQ(ud, point.data, all));
                    qs.push(buildContextWordQ(ud, point.data, all));
                    qs.push(buildThemeMeaningQ(ud, point.data, all));
                    if (point.kind === 'word') qs.push(buildCollocationQ(ud, point.data, all));
                    qs = qs.concat(buildReinforcementQs({ type: 'word', data: point.data }));
                } else if (point.kind === 'grammar') {
                    (point.fillIdxs || []).slice(0, 3).forEach(i => qs.push(buildGrammarAppQ(point.unitKey, i)));
                    if (point.data) { qs.push(buildGrammarInContextQ(ud, point.data, gpool)); qs.push(buildGrammarErrorQ(ud, point.data, gpool)); }
                } else if (point.kind === 'sentence' && point.data) {
                    qs.push(buildSentenceInferenceQ(ud, point.data));
                    qs = qs.concat(buildReinforcementQs({ type: 'sentence', data: point.data }));
                } else if (point.kind === 'writing' && point.data) {
                    qs = buildReinforcementQs({ type: 'writing', data: point.data });
                }
                const seenQ = new Set();
                return qs.filter(Boolean).filter(q => { if (seenQ.has(q.q)) return false; seenQ.add(q.q); return true; });
            };

            // ── 练类似题：按考点出一小组"新题"（不是原题重做）──
            const startSimilarPractice = (point, groupMistakes) => {
                const qs = pointVariantQs(point);
                if (qs.length === 0) {
                    // 待归类/生成失败：退回重练这组错题原题
                    if (groupMistakes && groupMistakes.length) startMistakeQuiz(groupMistakes);
                    return;
                }
                setQuizArr(shuffle(qs).slice(0, 4));
                setQIdx(0);
                setScore(0);
                setAnsIdx(null);
                setIsFinished(false);
                setIsReinforcement(true);
                setIsMistakePractice(false);
                setIsPassExam(false);
                setUnitReviewPending(null);
                setWrongStreak(0);
                setLastMistakeId(null);
                setShowWarmup(false);
                setTab('quiz');
            };

            const handleAnswer = (idx) => {
                if (ansIdx !== null) return;
                setAnsIdx(idx);
                const currentQ = quizArr[qIdx];
                const isCorrect = idx === currentQ.ans;
                setWrongStreak(s => isCorrect ? 0 : s + 1);
                // 答错当轮复现：错题追加到本轮队尾再考一遍（含错题回炉；最多复现2次；复现题不计分不入错题本不改SRS）
                if (!isCorrect && !isReinforcement && (tab === 'quiz' || tab === 'gaokaoquiz') && (currentQ._retry || 0) < 2) {
                    setQuizArr(prev => [...prev, { ...currentQ, _retry: (currentQ._retry || 0) + 1 }]);
                }
                if (isCorrect) {
                    if (!currentQ._retry) {
                        setScore(s => s + 1);
                        setSessionCorrect(s => s + 1);
                    }
                } else if (!isReinforcement && !isMistakePractice && !currentQ._retry && tab !== 'cards') {
                    // 同一道题已有错题卡（含已攻克的）：重置回炉状态，不建重复卡
                    const dup = mistakeBank.find(m => m.q === currentQ.q);
                    if (dup) {
                        setMistakeBank(prev => prev.map(m => m.id === dup.id ? { ...m, srsBox: 1, srsDue: Date.now() + 3 * SRS_DAY, cleared: false, wrongOpt: currentQ.opts[idx], lapses: (m.lapses || 1) + 1 } : m));
                        setLastMistakeId(dup.id);
                    } else {
                        const mistakeCard = {
                            id: Date.now() + Math.random(),
                            ts: Date.now(),
                            unitKey,
                            q: currentQ.q,
                            wrongOpt: currentQ.opts[idx],
                            correctOpt: currentQ.opts[currentQ.ans],
                            rat: currentQ.rat,
                            meta: currentQ.meta,
                            srsBox: 1,
                            srsDue: Date.now() + 3 * SRS_DAY, // 3 天后回炉
                            cleared: false,
                            lapses: 1,
                        };
                        setMistakeBank(prev => [mistakeCard, ...prev]);
                        setLastMistakeId(mistakeCard.id);
                    }
                }

                // 错题练习模式：按记忆曲线更新错题状态（连对两次 → 攻克）。
                // 当轮复现题不写 SRS——以本轮第一次作答为准，刚看过答案的复现答对不算"记住了"。
                if (isMistakePractice && currentQ.mistakeId != null && !currentQ._retry) {
                    setMistakeBank(prev => prev.map(m => {
                        if (m.id !== currentQ.mistakeId) return m;
                        if (isCorrect) {
                            const box = (m.srsBox || 1) + 1;
                            if (box >= 3) return { ...m, srsBox: box, cleared: true, srsDue: null, clearedAt: Date.now() };
                            return { ...m, srsBox: box, srsDue: Date.now() + 7 * SRS_DAY, cleared: false };
                        }
                        // 回炉答错：明天再来，而不是推到3天后"蒙混过关"；错误次数+1（顽固错题置顶用）
                        return { ...m, srsBox: 1, srsDue: Date.now() + 1 * SRS_DAY, cleared: false, lapses: (m.lapses || 1) + 1 };
                    }));
                }

                if (!isReinforcement && !isMistakePractice && !isPassExam && !currentQ._retry && (tab === 'quiz' || tab === 'gaokaoquiz')) {
                    setSessionAnswered(s => s + 1);
                    setProgressData(prev => {
                        const existing = normalizeProgressRecord(prev[unitKey] ?? masteryData[unitKey]);
                        const modeLabel = tab === 'gaokaoquiz' ? '重点练习' : '单元练习';
                        return {
                            ...prev,
                            [unitKey]: {
                                ...existing,
                                started: true,
                                totalAnswered: existing.totalAnswered + 1,
                                totalCorrect: existing.totalCorrect + (isCorrect ? 1 : 0),
                                currentSessionAnswered: Math.min((existing.currentSessionTotal || quizArr.length || 0), (existing.currentSessionAnswered || 0) + 1),
                                currentSessionTotal: existing.currentSessionTotal || quizArr.length,
                                currentSessionMode: modeLabel,
                                lastMode: modeLabel,
                                lastPracticedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                            }
                        };
                    });
                }
            };

            const nextQuestion = () => {
                if (qIdx < quizArr.length - 1) {
                    setQIdx(i => i + 1);
                    setAnsIdx(null);
                } else {
                    setIsFinished(true);
                    // 通关测结算：≥80% 点亮徽章并排入 3 天后的第一次温故
                    if (isPassExam) {
                        const baseCount = quizArr.filter(q => !q._retry).length || quizArr.length;
                        const pct = Math.round((sessionCorrect / Math.max(1, baseCount)) * 100);
                        setUnitCertData(prev => {
                            const r = prev[unitKey] || {};
                            const nowPassed = pct >= 80;
                            return {
                                ...prev,
                                [unitKey]: {
                                    ...r,
                                    attempts: (r.attempts || 0) + 1,
                                    best: Math.max(r.best || 0, pct),
                                    passed: r.passed || nowPassed,
                                    passedAt: r.passed ? r.passedAt : (nowPassed ? Date.now() : r.passedAt),
                                    reviewStage: r.passed ? r.reviewStage : (nowPassed ? 0 : r.reviewStage),
                                    reviewDue: r.passed ? r.reviewDue : (nowPassed ? Date.now() + 3 * SRS_DAY : r.reviewDue),
                                }
                            };
                        });
                    }
                    // 温故小测完成：推进档期 3天→7天→15天→毕业
                    if (isReinforcement && unitReviewPending) {
                        const k = unitReviewPending;
                        setUnitCertData(prev => {
                            const r = prev[k] || {};
                            const stage = (r.reviewStage || 0) + 1;
                            const nextDays = stage === 1 ? 7 : stage === 2 ? 15 : null;
                            return { ...prev, [k]: { ...r, reviewStage: stage, reviewDue: nextDays ? Date.now() + nextDays * SRS_DAY : null, lastReviewAt: Date.now() } };
                        });
                        // 保留 unitReviewPending 用于结算页标题显示；其他练习入口会重置它
                    }
                    if (!isReinforcement && !isMistakePractice && !isPassExam && (tab === 'quiz' || tab === 'gaokaoquiz')) {
                        const baseCount = quizArr.filter(q => !q._retry).length || quizArr.length;
                        const finalCorrect = sessionCorrect;
                        const finalScore = Math.round((finalCorrect / Math.max(1, baseCount)) * 100);
                        setMasteryData(prev => {
                            const existing = typeof prev[unitKey] === 'number' ? prev[unitKey] : (prev[unitKey]?.bestScore || 0);
                            return { ...prev, [unitKey]: Math.max(existing, finalScore) };
                        });
                        setProgressData(prev => {
                            const existing = normalizeProgressRecord(prev[unitKey] ?? masteryData[unitKey]);
                            const isFocusMode = tab === 'gaokaoquiz';
                            return {
                                ...prev,
                                [unitKey]: {
                                    ...existing,
                                    started: true,
                                    attempts: existing.attempts + 1,
                                    completed: true,
                                    totalQuestions: existing.totalQuestions + baseCount,
                                    bestScore: Math.max(existing.bestScore, finalScore),
                                    lastScore: finalScore,
                                    fullAttempts: existing.fullAttempts + (isFocusMode ? 0 : 1),
                                    focusAttempts: existing.focusAttempts + (isFocusMode ? 1 : 0),
                                    completedQuizCount: existing.completedQuizCount + 1,
                                    currentSessionAnswered: baseCount,
                                    currentSessionTotal: baseCount,
                                    currentSessionMode: isFocusMode ? '重点练习' : '单元练习',
                                    lastMode: isFocusMode ? '重点练习' : '单元练习',
                                    lastPracticedAt: new Date().toLocaleString('zh-CN', { hour12: false })
                                }
                            };
                        });
                    }
                }
            };

            const navItems = [
                { id: 'today', label: '今日任务', icon: <CheckCircle2 className="w-4 h-4" /> },
                { id: 'notes', label: '核心笔记', icon: <BookOpen className="w-4 h-4" /> },
                { id: 'chunks', label: '词块工坊', icon: <GraduationCap className="w-4 h-4" /> },
                { id: 'vocab', label: '单词闯关', icon: <Brain className="w-4 h-4" /> },
                { id: 'listening', label: '句子精听', icon: <Volume2 className="w-4 h-4" /> },
                { id: 'grammarfill', label: '语法填空', icon: <Zap className="w-4 h-4" /> },
                { id: 'cloze', label: '完形填空', icon: <FileText className="w-4 h-4" /> },
                { id: 'seven', label: '七选五', icon: <ListChecks className="w-4 h-4" /> },
                { id: 'reading', label: '阅读理解', icon: <Book className="w-4 h-4" /> },
                { id: 'gaokao', label: '重点练习', icon: <Award className="w-4 h-4" /> },
                { id: 'writing', label: '写作宝典', icon: <PenLine className="w-4 h-4" /> },
                { id: 'cards', label: '互动卡片', icon: <Layers className="w-4 h-4" /> },
                { id: 'mistakes', label: '错题库', icon: <AlertCircle className="w-4 h-4" /> },
                { id: 'mastery', label: '进度', icon: <BarChart3 className="w-4 h-4" /> },
            ];
            // 侧栏/抽屉里按学习行为分组展示，结构一眼可读
            const navGroups = [
                { title: null, ids: ['today'] },
                { title: '学一学', ids: ['notes', 'chunks', 'cards', 'writing'] },
                { title: '练一练', ids: ['vocab', 'listening', 'grammarfill', 'cloze', 'seven', 'reading', 'gaokao'] },
                { title: '查漏补缺', ids: ['mistakes', 'mastery'] },
            ];

            const currentBookName = SYLLABUS.find((b) => b.id === activeBookId)?.name || '教材';
            const currentTabLabel = navItems.find((item) => item.id === (tab === 'gaokaoquiz' ? 'gaokao' : tab))?.label || (tab === 'review' ? '今日复习' : '学习中心');

            const now = Date.now();
            const needsReview = isLoggedIn && ['today', 'notes', 'vocab', 'review'].includes(tab);
            const reviewDeadline = tab === 'today' ? now + SRS_DAY : now;
            const reviewKeys = needsReview ? reviewUnitKeys(vocabData, reviewDeadline) : [];
            const requiredUnits = new Set();
            const optionalUnits = new Set(reviewKeys);
            if (isLoggedIn) {
                const isUnitQuiz = tab === 'gaokaoquiz' || (tab === 'quiz' && !isMistakePractice && !isReinforcement);
                if (isUnitQuiz || ['today', 'notes', 'vocab', 'chunks', 'listening', 'cards'].includes(tab)) {
                    requiredUnits.add(resolveUnitKey(unitKey));
                }
                if (tab === 'today' && weakUnits[0]) optionalUnits.add(weakUnits[0].key);
                if (tab === 'mistakes') activeMistakes.forEach(m => optionalUnits.add(resolveUnitKey(m.unitKey)));
                if (tab === 'mastery') {
                    unitKeys.filter(key => key.startsWith(activeBookId + '-')).forEach(key => optionalUnits.add(key));
                    weakUnits.forEach(({ key }) => optionalUnits.add(key));
                    const reportUsers = currentUser === 'admin' ? ['tangtang', 'mama', 'baba'] : currentUser === 'mama' ? ['tangtang'] : [];
                    reportUsers.forEach(user => reviewUnitKeys(allUsersData[user]?.vocab, now).forEach(key => optionalUnits.add(key)));
                }
            }
            requiredUnits.forEach(key => optionalUnits.delete(key));
            const unitLoadNotice = useRequiredUnits(requiredUnits);
            const retryOptionalUnits = useOptionalUnits(optionalUnits, tab);
            const scheduledReview = unitLoadNotice ? [] : reviewWords(vocabData, reviewKeys, reviewDeadline);
            const dueReviewItems = scheduledReview.filter(w => (vocabData[vocabKey(w._uk, w.w)].due || 0) <= now);

            if (!isLoggedIn) return <LoginScreen onLogin={(user) => { setCurrentUser(user); setIsLoggedIn(true); }} />;

            const renderMainContent = () => {
                if (unitLoadNotice) return unitLoadNotice;
                if (tab === 'today') {
                    // ── 每日自适应学习路线：到期旧词→新词→薄弱语法点→针对性练习→1分钟总结 ──
                    const reviewItems = dueReviewItems.slice(0, 5);
                    const missingReviewKeys = new Set(reviewKeys.filter(key => !getUnitData(key)));
                    let unavailableDueCount = 0;
                    let tomorrowDueCount = scheduledReview.length - dueReviewItems.length;
                    for (const [id, rec] of Object.entries(vocabData)) {
                        if (!(rec?.seen > 0) || !missingReviewKeys.has(id.split('::')[0])) continue;
                        const due = rec.due || 0;
                        if (due <= now) unavailableDueCount++;
                        else if (due <= reviewDeadline) tomorrowDueCount++;
                    }
                    const dueReviewCount = dueReviewItems.length + unavailableDueCount;
                    const reviewNeedsConnection = dueReviewItems.length === 0 && unavailableDueCount > 0;
                    const unavailableReviewMessage = `${unavailableDueCount} 个词的单元尚未加载，联网后可继续复习`;
                    const unitWords = dbData.words.filter(w => w.ex);
                    const newWordItems = unitWords.filter(w => !vocabData[vocabKey(unitKey, w.w)]).slice(0, 5);
                    const weakTarget = weakUnits[0] && getUnitData(weakUnits[0].key) ? weakUnits[0] : null;
                    const grammarUnitKey = weakTarget?.key || unitKey;
                    const grammarUnit = weakTarget ? getUnitData(weakTarget.key) : dbData;
                    const weakGrammar = grammarUnit.grammar[0] || null;
                    const practiceIsMistakes = dueMistakes.length > 0;
                    const colorMap = { amber: 'bg-amber-50 text-amber-600', purple: 'bg-purple-50 text-purple-600', indigo: 'bg-indigo-50 text-indigo-500', rose: 'bg-rose-50 text-rose-600', cyan: 'bg-cyan-50 text-cyan-600', teal: 'bg-teal-50 text-teal-600' };

                    const plan = [
                        ...(dueUnitReviews.length > 0 ? [{
                            key: 'plan-unitreview', color: 'cyan', icon: <RotateCcw className="w-5 h-5" />,
                            title: `温故 ${dueUnitReviews[0]} 单元（5 分钟抽查）`,
                            desc: `到期待温故：${dueUnitReviews.join(' · ')}`,
                            why: '这个单元你已经通关了，但通关不等于永久记住——按 3/7/15 天回头抽查一次，才能把它焊死在长期记忆里。',
                            need: '5 道抽查题：3 个记得最浅的词 + 2 个语法点，几分钟就完',
                            impact: '完成后这个单元进入下一个温故档期（3天→7天→15天→毕业）',
                            tomorrow: dueUnitReviews.length > 1 ? `还有 ${dueUnitReviews.length - 1} 个单元排队待温故` : '温故队列清空，专心学新内容',
                            done: false, action: () => startUnitReview(dueUnitReviews[0]), btn: '去抽查',
                        }] : []),
                        {
                            key: 'plan-review', color: 'amber', icon: <RotateCcw className="w-5 h-5" />,
                            title: dueReviewCount > 0 ? `复习 ${unavailableDueCount ? dueReviewCount : reviewItems.length} 个到期旧词` : '到期旧词已清零',
                            desc: unavailableDueCount > 0 ? unavailableReviewMessage : (reviewItems.length > 0 ? reviewItems.map(w => w.w).join(' · ') : '按记忆曲线暂无到期词，先往下学新内容'),
                            why: '这些词你之前学过，今天正好是记忆曲线安排"该复习"的日子——现在花1分钟过一遍，比忘了再重学省十倍时间。',
                            need: reviewNeedsConnection ? '先学新内容，联网后再复习这些词' : (dueReviewItems.length > 5 ? `可用到期词共 ${dueReviewItems.length} 个，今天先集中攻克最要紧的 5 个，别贪多` : (reviewItems.length > 0 ? '把词义和例句在脑子里过一遍，答对会自动排进更长的复习间隔' : '继续保持，到期词随时清零')),
                            impact: reviewNeedsConnection ? '未复习的单词保留原进度' : (reviewItems.length > 0 ? '每答对一个，这个词的复习间隔会自动拉长（最长 15 天不用再见它），说明它已经记牢了' : '词库健康，今天可以把时间留给新内容'),
                            tomorrow: tomorrowDueCount > 0 ? `明天预计有 ${tomorrowDueCount} 个词到期，系统会自动排进"今日复习"` : '预计没有新到期词',
                            // 没有到期词是"今天无需复习"，不是"今天完成了一次学习"——标记 noop 后不计入今日进度分母
                            noop: dueReviewCount === 0,
                            done: dueReviewCount === 0,
                            action: reviewNeedsConnection ? retryOptionalUnits : () => setTab('review'),
                            btn: reviewNeedsConnection ? '联网后重试' : '去复习',
                        },
                        {
                            key: 'plan-newwords', color: 'purple', icon: <Brain className="w-5 h-5" />,
                            title: newWordItems.length > 0 ? `学 ${newWordItems.length} 个新词` : '本单元新词已学完',
                            desc: newWordItems.length > 0 ? newWordItems.map(w => w.w).join(' · ') : '去闯关模式巩固已学词，或切换下一单元',
                            why: `跟着 ${currentBookName} Unit ${activeUnit} 的进度往前走，每天学 5 个新词，一周就能吃透一个单元的核心词汇。`,
                            need: newWordItems.length > 0 ? '先看词义和例句，选对1次会进入下一记忆阶段；选错也没关系，系统会安排重来' : '新词已清空，可以巩固复习或推进到下一单元',
                            impact: newWordItems.length > 0 ? `学完这 ${newWordItems.length} 个词，本单元词库会新增 ${newWordItems.length} 条记忆记录，正式进入记忆阶梯` : '本单元词汇已全部起步，进度领先',
                            tomorrow: '答对的词第1天后会安排第一次复习，帮你巩固刚学的印象',
                            done: (todayAct.vocab || 0) >= 5, action: () => setTab('vocab'), btn: '去闯关',
                        },
                        {
                            key: 'plan-grammar', color: 'indigo', icon: <Lightbulb className="w-5 h-5" />,
                            title: weakGrammar ? `补语法点：${weakGrammar.t}` : '语法基础状态良好',
                            desc: `${grammarUnitKey} · ${grammarUnit.title}${weakTarget ? `（${weakTarget.reasons.join(' · ')}）` : ''}`,
                            why: weakTarget ? `这个单元最近${weakTarget.reasons.join('、')}，说明这个语法点还没吃透，今天优先补它，比继续往前学更划算。` : (weakUnits.length > 0 ? '薄弱单元的笔记暂不可用，先巩固当前单元的语法点。' : '目前没有明显薄弱单元，巩固当前单元的语法点即可。'),
                            need: weakGrammar ? `重点看：${weakGrammar.r}` : '继续保持当前节奏',
                            impact: '看完笔记再去做对应的语法填空，理解 + 练习结合，记得更牢',
                            tomorrow: '明天系统会重新诊断薄弱单元，今天补上了的话，明天大概率会换一个新的薄弱点',
                            done: (todayAct.grammarFill || 0) >= 1, action: () => gotoUnit(grammarUnitKey, 'notes'), btn: '去学',
                        },
                        {
                            key: 'plan-practice', color: 'rose', icon: <Target className="w-5 h-5" />,
                            title: practiceIsMistakes ? `回炉 ${dueMistakes.length} 道到期错题` : '做 1 组针对性练习',
                            desc: practiceIsMistakes ? '错题记忆曲线到期，连续答对 2 次就能归档"已攻克"' : `${grammarUnitKey} · 语法填空整篇仿真`,
                            why: practiceIsMistakes ? '错题比新题更值得优先练——它精确暴露了你还没搞懂的地方，到期不复习很快又会忘。' : '刚补完语法点，趁热用一整篇语法填空巩固，比只看笔记记得牢。',
                            need: practiceIsMistakes ? '每道题看清"当时为什么错"，别只记答案' : '把这个语法点在文章里再认一遍，找到规律',
                            impact: practiceIsMistakes ? `做完这组，最多有 ${dueMistakes.length} 道错题会往"已攻克"更近一步` : '语法填空最佳成绩有机会被刷新',
                            tomorrow: practiceIsMistakes ? '答对的错题会进入 7 天复习档，连续答对 2 次就会归档为"已攻克"' : '明天会根据今天的成绩重新判断这个单元是否还薄弱',
                            done: practiceIsMistakes ? dueMistakes.length === 0 : (todayAct.grammarFill || 0) >= 1,
                            action: () => practiceIsMistakes ? startDueMistakePractice() : gotoUnit(grammarUnitKey, 'grammarfill'),
                            btn: practiceIsMistakes ? '去回炉' : '去做题',
                        },
                        (() => {
                            // 今日题型轮换：一周七天各主攻一个板块，保证完形/七选五/阅读/精听/续写/词块/卡片都在保温
                            const rot = rotationOfToday();
                            const rotDone = (todayAct[rot.kind] || 0) >= rot.need;
                            const tmrRot = WEEK_ROTATION.find(r => r.day === (new Date().getDay() + 1) % 7);
                            return {
                                key: 'plan-rotation', color: 'teal', icon: <ListChecks className="w-5 h-5" />,
                                title: `${rot.emoji} 今日题型：${rot.label}`,
                                desc: rotDone ? '今天这个板块已经练过了 👍' : `每周固定一天练一个板块，今天轮到${rot.label}`,
                                why: rot.why,
                                need: rot.todo,
                                impact: rot.gain,
                                tomorrow: tmrRot ? `明天轮到${tmrRot.emoji} ${tmrRot.label}` : '明天继续轮换下一个板块',
                                done: rotDone,
                                action: () => {
                                    if (rot.sec) { setWritingInitSec(rot.sec); setTab(rot.tab); }
                                    else setTab(rot.tab);
                                },
                                btn: '去练',
                            };
                        })(),
                    ];

                    const summaryDone = (todayAct.summary || 0) >= 1;
                    // noop 步骤（今天本来就没这项任务）不计入分子分母，避免"什么都没做也显示完成了 1/6"
                    const realPlan = plan.filter(t => !t.noop);
                    const doneCount = realPlan.filter(t => t.done).length + (summaryDone ? 1 : 0);
                    const totalCount = realPlan.length + 1;
                    const allDone = doneCount === totalCount;
                    const dateLabel = new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
                    const summaryBits = [];
                    if ((todayAct.vocab || 0) > 0) summaryBits.push(`记了 ${todayAct.vocab} 个词`);
                    if ((todayAct.grammarFill || 0) > 0) summaryBits.push(`做完 ${todayAct.grammarFill} 篇语法填空`);
                    if ((todayAct.mistakes || 0) > 0) summaryBits.push(`处理了 ${todayAct.mistakes} 道错题`);
                    const summaryMsg = summaryBits.length === 0
                        ? '今天还没开始学习，从复习到期词或学 5 个新词开始吧。'
                        : `今天你${summaryBits.join('、')}，` + (streakDays >= 3 ? `已经连续学习 ${streakDays} 天，坚持就是最大的进步。` : '保持这个节奏，进步会越来越明显。');

                    return (
                        <div className="max-w-2xl mx-auto space-y-5">
                            {showBackupReminder && (
                                <div className="card p-4 bg-amber-50/80 border border-amber-100" role="status">
                                    <p className="text-[13px] font-bold text-amber-700">💾 该备份学习数据了</p>
                                    <p className="text-[12px] text-amber-700/80 font-medium mt-1 leading-relaxed">
                                        学习记录只存在这台设备的浏览器里，清缓存或换手机就会丢。{backupMeta?.lastExportAt ? `上次备份是 ${fmtBackupDate(backupMeta.lastExportAt)}，` : '还没备份过，'}花 5 秒导出一份存到微信或网盘吧。
                                    </p>
                                    <div className="flex gap-2 mt-3">
                                        <button onClick={exportUserData} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-white text-[12px] font-bold active:scale-95 transition-transform"><Download className="w-3.5 h-3.5" />导出备份</button>
                                        <button onClick={snoozeBackupReminder} className="px-3.5 py-2 rounded-xl bg-white/80 text-amber-700 text-[12px] font-bold active:bg-white">7 天后再提醒</button>
                                    </div>
                                </div>
                            )}
                            <div className={`card-lg p-6 md:p-8 ${allDone ? 'bg-gradient-to-br from-emerald-50 via-teal-50/80 to-white' : 'bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/60'}`}>
                                <div className="flex items-start justify-between gap-4 flex-wrap">
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 mb-1">{dateLabel}</div>
                                        <h2 className="text-2xl font-bold tracking-tight">{currentUser === 'tangtang' ? '糖糖，' : ''}{allDone ? '今日学习路线全部完成！🎉' : '今天的自适应学习路线'}</h2>
                                        <p className="text-sm text-slate-500 font-medium mt-1">{allDone ? '坚持就是最了不起的天赋，明天见！' : '系统按你的薄弱点自动排好了，含每日轮换题型，约 25-35 分钟'}</p>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 shrink-0">
                                        <Flame className="w-4 h-4 text-orange-500" />
                                        <span className="text-[13px] font-bold text-orange-600">{streakDays > 0 ? `连续 ${streakDays} 天` : '点亮今天'}</span>
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <div className="flex justify-between text-xs font-bold text-slate-400 mb-1.5"><span>完成进度</span><span>{doneCount} / {totalCount}</span></div>
                                    <div className="w-full h-2.5 pbar-track"><div className="h-full pbar-fill transition-all" style={{ width: `${Math.round(doneCount / totalCount * 100)}%` }} /></div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {plan.map((t, i) => (
                                    <div key={t.key} className={`card-lg p-5 ${t.done ? 'opacity-70' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${t.noop ? 'bg-slate-100 text-slate-400' : t.done ? 'bg-emerald-100 text-emerald-600' : colorMap[t.color]}`}>
                                                {t.noop ? <span className="text-lg font-bold">—</span> : t.done ? <CheckCircle2 className="w-5 h-5" /> : t.icon}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className={`font-bold text-[15px] ${t.noop ? 'text-slate-400' : t.done ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{i + 1}. {t.title}{t.noop && <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-400 align-middle">今天无需做</span>}</div>
                                                <div className="text-[12px] text-slate-400 font-medium mt-0.5 truncate">{t.desc}</div>
                                            </div>
                                            {!t.done && <button onClick={t.action} className="px-4 py-2.5 rounded-xl bg-indigo-500 text-white text-[13px] font-bold active:scale-95 transition-transform shrink-0">{t.btn}</button>}
                                        </div>
                                        <details className="mt-3 group">
                                            <summary className="text-[11px] font-bold text-slate-400 cursor-pointer select-none list-none flex items-center gap-1">
                                                <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />为什么安排这个 · 明天会怎样
                                            </summary>
                                            <div className="mt-2 pl-4 space-y-1.5 text-[12px] text-slate-500 leading-relaxed border-l-2 border-slate-100">
                                                <p><span className="font-bold text-slate-600">为什么：</span>{t.why}</p>
                                                <p><span className="font-bold text-slate-600">今天最需要：</span>{t.need}</p>
                                                <p><span className="font-bold text-slate-600">完成后：</span>{t.impact}</p>
                                                <p><span className="font-bold text-slate-600">明天：</span>{t.tomorrow}</p>
                                            </div>
                                        </details>
                                    </div>
                                ))}
                                <div className={`card-lg p-5 ${summaryDone ? 'opacity-70' : ''}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${summaryDone ? 'bg-emerald-100 text-emerald-600' : 'bg-emerald-50 text-emerald-500'}`}>
                                            <Award className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className={`font-bold text-[15px] ${summaryDone ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{plan.length + 1}. 用 1 分钟看看今天学了什么</div>
                                            <div className="text-[12px] text-slate-400 font-medium mt-0.5">今日总结 · 明日预告</div>
                                        </div>
                                        {!summaryDone && <button onClick={() => stampOnlyCheckin('summary')} className="px-4 py-2.5 rounded-xl bg-emerald-500 text-white text-[13px] font-bold active:scale-95 transition-transform shrink-0">完成总结</button>}
                                    </div>
                                    <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
                                        <div className="p-3 bg-slate-50 rounded-xl"><div className="text-slate-400 font-semibold">今日已学</div><div className="font-bold text-slate-800 mt-0.5">{todayAct.vocab || 0} 个词 · {todayAct.grammarFill || 0} 篇语法填空</div></div>
                                        <div className="p-3 bg-slate-50 rounded-xl"><div className="text-slate-400 font-semibold">连续打卡</div><div className="font-bold text-slate-800 mt-0.5">{streakDays} 天</div></div>
                                        <div className="p-3 bg-slate-50 rounded-xl"><div className="text-slate-400 font-semibold">错题库</div><div className="font-bold text-slate-800 mt-0.5">待攻克 {activeMistakes.length} 道 · 到期 {dueMistakes.length} 道</div></div>
                                        <div className="p-3 bg-slate-50 rounded-xl"><div className="text-slate-400 font-semibold">明天预告</div><div className="font-bold text-slate-800 mt-0.5">{tomorrowDueCount} 个词到期复习</div></div>
                                    </div>
                                    <p className="text-[12px] text-slate-500 leading-relaxed mt-3">{summaryMsg}</p>
                                </div>
                            </div>
                            {(() => {
                                // ── 看得见的成长：不比正确率，比"这周比上周多会了什么" ──
                                const weekAgoTs = Date.now() - 7 * SRS_DAY;
                                const learnedWords = Object.values(vocabData).filter(r => r && (r.seen || 0) > 0).length;
                                const masteredWords = Object.values(vocabData).filter(r => r && (r.box || 0) >= 4).length;
                                const weekCleared = clearedMistakes.filter(m => (m.clearedAt || 0) >= weekAgoTs).length;
                                const last7keys = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return fmtDate(d); });
                                const weekDays = last7keys.filter(ds => checkins[ds]).length;
                                let tierUp = 0; unitKeys.forEach(k => { const t = unitTier(k); if (t && t.id !== 'base') tierUp++; });
                                const nextGoal = Math.max(25, Math.ceil((masteredWords + 1) / 25) * 25);
                                const growthMsg = masteredWords > 0
                                    ? `已经有 ${masteredWords} 个词进入"牢固"阶段（拼写/听写关），距离 ${nextGoal} 个的小目标还差 ${nextGoal - masteredWords} 个。`
                                    : (learnedWords > 0 ? `已经学过 ${learnedWords} 个词，坚持复习，它们很快会进入"牢固"阶段。` : '从今天的 5 个新词开始，成长面板会记录你会的每一个词。');
                                return (
                                    <div className="card-lg p-6">
                                        <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">🌱 看得见的成长 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-600">只和昨天的自己比</span></h3>
                                        <p className="text-[12px] text-slate-400 font-medium mb-4">{growthMsg}</p>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-center">
                                            <div className="p-3 bg-emerald-50/60 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold">学过的词</div><div className="text-xl font-bold text-emerald-600">{learnedWords}</div><div className="text-[10px] text-slate-400">牢固 {masteredWords} 个</div></div>
                                            <div className="p-3 bg-rose-50/60 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold">攻克旧错题</div><div className="text-xl font-bold text-rose-500">{clearedMistakes.length}</div><div className="text-[10px] text-slate-400">本周 +{weekCleared}</div></div>
                                            <div className="p-3 bg-amber-50/60 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold">本周学习</div><div className="text-xl font-bold text-amber-500">{weekDays}<span className="text-xs text-slate-300">/7天</span></div><div className="text-[10px] text-slate-400">连续 {streakDays} 天</div></div>
                                            <div className="p-3 bg-indigo-50/60 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold">达标单元</div><div className="text-xl font-bold text-indigo-500">{tierUp}</div><div className="text-[10px] text-slate-400">跟教材及以上</div></div>
                                        </div>
                                        {(() => {
                                            // 本周板块覆盖：七个题型这周碰过哪些，防偏科
                                            const hit = {};
                                            last7keys.forEach(ds => { const day = checkins[ds]; if (day && typeof day === 'object') Object.keys(day).forEach(k => { hit[k] = (hit[k] || 0) + day[k]; }); });
                                            const coveredN = WEEK_ROTATION.filter(r => (hit[r.kind] || 0) > 0).length;
                                            return (
                                                <div className="mt-4 pt-4 border-t border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-[11px] font-bold text-slate-500">本周板块覆盖</span>
                                                        <span className="text-[11px] font-bold text-teal-600">{coveredN} / {WEEK_ROTATION.length} 个板块</span>
                                                    </div>
                                                    <div className="flex gap-1.5 flex-wrap">
                                                        {WEEK_ROTATION.map(r => {
                                                            const on = (hit[r.kind] || 0) > 0;
                                                            return <span key={r.kind} className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${on ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-400'}`}>{on ? '✓' : '○'} {r.label}</span>;
                                                        })}
                                                    </div>
                                                    <p className="text-[11px] text-slate-400 mt-2">跟着"今日题型"走，一周下来七个板块都能碰到，不会只练单词和语法。</p>
                                                </div>
                                            );
                                        })()}
                                    </div>
                                );
                            })()}
                            <div className="card-lg px-4 py-3 flex items-center justify-between gap-2">
                                <button onClick={() => gotoFlatUnit(flatUnitIndex - 1)} disabled={flatUnitIndex <= 0} className="flex items-center gap-1 px-3 py-2 rounded-xl text-[13px] font-bold text-slate-500 bg-slate-100/70 active:bg-slate-200 disabled:opacity-30 transition-colors">
                                    <ChevronRight className="w-3.5 h-3.5 rotate-180" />上一单元
                                </button>
                                <div className="text-center min-w-0">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">当前学习单元</div>
                                    <div className="text-[13px] font-bold text-slate-800 truncate flex items-center justify-center gap-1.5">{currentBookName} · Unit {activeUnit}{(() => { const t = unitTier(unitKey); return t ? <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${t.cls}`}>{t.label}</span> : null; })()}</div>
                                </div>
                                <button onClick={() => gotoFlatUnit(flatUnitIndex + 1)} disabled={flatUnitIndex >= SYLLABUS.length * 5 - 1} className="flex items-center gap-1 px-3 py-2 rounded-xl text-[13px] font-bold text-slate-500 bg-slate-100/70 active:bg-slate-200 disabled:opacity-30 transition-colors">
                                    下一单元<ChevronRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    );
                }

                if (tab === 'grammarfill') {
                    return <GrammarFill unitKey={unitKey} record={grammarFillData[unitKey]} onFinish={finishGrammarFill} />;
                }

                if (tab === 'reading') {
                    return <ReadingView unitKey={unitKey} record={readingData[unitKey]} onFinish={finishReading} />;
                }

                if (tab === 'cloze') {
                    return <ClozeView unitKey={unitKey} record={clozeData[unitKey]} onFinish={finishCloze} />;
                }

                if (tab === 'seven') {
                    return <SevenView unitKey={unitKey} record={sevenData[unitKey]} onFinish={finishSeven} />;
                }

                if (tab === 'notes') {
                    return (
                        <div className="space-y-6">
                            {dueReviewItems.length > 0 && (
                                <button onClick={() => setTab('review')} className="w-full text-left p-5 rounded-[24px] bg-gradient-to-r from-amber-400 to-orange-400 shadow-lg shadow-amber-400/25 active:scale-[0.99] transition-transform flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="bg-white/25 p-2.5 rounded-xl shrink-0"><RotateCcw className="w-5 h-5 text-white" /></div>
                                        <div className="min-w-0">
                                            <div className="font-bold text-white text-[15px]">今日复习：{dueReviewItems.length} 个单词到期啦</div>
                                            <div className="text-amber-50 text-[12px] mt-0.5 truncate">按记忆曲线，现在复习效果最好 · 覆盖 {new Set(dueReviewItems.map(i => i._uk)).size} 个单元</div>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-white shrink-0" />
                                </button>
                            )}
                            <div className="card-lg p-6 md:p-8 xl:p-10">
                                {dbData.msg && (
                                    <div className="mb-10 teacher-banner p-6 flex items-start gap-4">
                                        <div className="bg-white/20 p-2.5 rounded-xl shrink-0">
                                            <Lightbulb className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white mb-1 text-base">老师寄语</h3>
                                            <p className="text-blue-50 text-sm md:text-base leading-relaxed">{dbData.msg}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-2 mb-6 flex-wrap">
                                    {[['sec-words', '📖 词汇'], ['sec-grammar', '🧩 语法'], ['sec-tips', '🎯 诀窍'], ['sec-sentences', '✍️ 句型']].map(([id, label]) => (
                                        <button key={id} onClick={() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="px-3.5 py-1.5 rounded-full text-[12px] font-bold bg-slate-100 text-slate-600 active:bg-slate-200 hover:bg-slate-200/70 transition-colors">{label}</button>
                                    ))}
                                </div>

                                <h3 id="sec-words" className="scroll-mt-24 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Level 1</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
                                    {dbData.words.map((w, i) => (
                                        <div key={i} className="bg-slate-50 p-4 rounded-2xl flex items-start justify-between group active:bg-slate-100 cursor-pointer hover:bg-white hover:shadow-md border border-transparent hover:border-blue-100 transition-all" onClick={(e) => playAudio(w.w, e)}>
                                            <div className="flex-1 pr-3">
                                                <div className={`font-black text-xl mb-1 ${playingWord === w.w ? 'text-blue-500' : 'text-slate-800'} group-hover:text-blue-600 transition-colors`}>{w.w}</div>
                                                <div className="text-sm font-medium text-slate-500 mb-3">{w.m}</div>
                                                <div className="flex flex-col items-start gap-1.5">
                                                    <span className="text-[9px] font-bold text-slate-400 bg-slate-200/50 px-2 py-0.5 rounded-full uppercase tracking-wider">Usage</span>
                                                    <div className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1.5 rounded-lg inline-block border border-blue-100/50">{w.d}</div>
                                                </div>
                                                {w.ex && (
                                                    <div className="mt-3 pt-3 border-t border-slate-200/70">
                                                        <p className="text-[13px] font-medium text-slate-600 italic leading-relaxed">{w.ex}</p>
                                                        <p className="text-[11px] text-slate-400 mt-0.5">{w.exCn}</p>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-col items-end gap-2 shrink-0 mt-1">
                                                <Volume2 className={`w-5 h-5 ${playingWord === w.w ? 'text-blue-500' : 'text-slate-300'} group-hover:text-blue-400 transition-colors`} />
                                                {w.ex && <button onClick={(e) => { e.stopPropagation(); setDossier({ word: w, unitKey }); }} className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-500 active:bg-slate-100">档案</button>}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {dbData.l2 && dbData.l2.length > 0 && (
                                    <>
                                        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Level 2</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
                                            {dbData.l2.map((w, i) => (
                                                <div key={i} className="bg-indigo-50/60 p-4 rounded-2xl flex items-start justify-between group active:bg-indigo-100 cursor-pointer hover:bg-white hover:shadow-md border border-indigo-100/50 hover:border-indigo-200 transition-all" onClick={(e) => playAudio(w.w, e)}>
                                                    <div className="flex-1 pr-3">
                                                        <div className={`font-black text-xl mb-1 ${playingWord === w.w ? 'text-indigo-600' : 'text-indigo-900'} group-hover:text-indigo-600 transition-colors`}>{w.w}</div>
                                                        <div className="text-sm font-medium text-indigo-700">{w.m}</div>
                                                    </div>
                                                    <Volume2 className={`w-5 h-5 flex-shrink-0 mt-1 ${playingWord === w.w ? 'text-indigo-600' : 'text-indigo-300'} group-hover:text-indigo-500 transition-colors`} />
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                <h3 id="sec-grammar" className="scroll-mt-24 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Grammar</h3>
                                <div className="space-y-4 mb-10">
                                    {dbData.grammar.map((g, i) => (
                                        <div key={i} className="bg-slate-900 text-white p-6 rounded-[24px] shadow-md">
                                            <h4 className="font-bold mb-3 flex items-center gap-2 text-amber-400"><Target className="w-5 h-5" />{g.t}</h4>
                                            <p className="text-[15px] font-medium leading-relaxed opacity-90 mb-4 whitespace-pre-wrap">{g.r}</p>
                                            <div className="bg-white/10 p-4 rounded-xl text-sm font-medium leading-relaxed border border-white/5"><span className="text-amber-300 mr-2">例句：</span>{g.p}</div>
                                        </div>
                                    ))}
                                </div>

                                {(() => {
                                    const unitTips = EXAM_TIPS_DB[unitKey] || {};
                                    const tips = unitTips.examTips || dbData.examTips || [];
                                    const rTips = unitTips.readingTips || dbData.readingTips || [];
                                    return (<>
                                        {tips.length > 0 && (
                                            <>
                                                <h3 id="sec-tips" className="scroll-mt-24 text-[11px] font-bold text-amber-500 uppercase tracking-widest mb-3 flex items-center gap-1.5"><Target className="w-3.5 h-3.5" />题型诀窍 · 语法填空/完形</h3>
                                                <div className="space-y-4 mb-6">
                                                    {tips.map((tip, i) => (
                                                        <div key={i} className="bg-amber-50 border border-amber-100 p-5 rounded-[24px]">
                                                            <h4 className="font-bold text-amber-800 mb-2 text-[15px]">{tip.t}</h4>
                                                            <p className="text-[14px] font-medium text-slate-700 leading-relaxed mb-3 whitespace-pre-wrap">{tip.r}</p>
                                                            {tip.eg && <div className="bg-white/70 p-3.5 rounded-xl text-[13px] font-semibold text-amber-900 leading-relaxed border border-amber-100"><span className="text-amber-500 mr-2">举例：</span>{tip.eg}</div>}
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                        {rTips.length > 0 && (
                                            <>
                                                <h3 className="text-[11px] font-bold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" />阅读诀窍</h3>
                                                <div className="space-y-3 mb-6">
                                                    {rTips.map((tip, i) => (
                                                        <div key={i} className="bg-rose-50/70 border border-rose-100 p-5 rounded-[24px]">
                                                            <h4 className="font-bold text-rose-800 mb-2 text-[15px] flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] flex items-center justify-center shrink-0">{i + 1}</span>{tip.t}</h4>
                                                            <p className="text-[14px] font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">{tip.r}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                        <div className="mb-10">
                                            <button onClick={() => setShowUniversalTips(v => !v)} className="w-full flex items-center justify-between p-4 bg-violet-50 border border-violet-100 rounded-2xl text-left hover:bg-violet-100/70 transition-colors">
                                                <span className="flex items-center gap-2 text-[13px] font-bold text-violet-700"><Target className="w-4 h-4" />通用高考解题诀窍（完形·语法·阅读）</span>
                                                <span className="text-violet-400 text-[11px] font-bold">{showUniversalTips ? '收起 ▲' : '展开 ▼'}</span>
                                            </button>
                                            {showUniversalTips && (
                                                <div className="mt-3 space-y-6">
                                                    <div>
                                                        <p className="text-[10px] font-bold text-violet-400 uppercase tracking-widest mb-2 ml-1">完形填空</p>
                                                        <div className="space-y-3">
                                                            {UNIVERSAL_TIPS.cloze.map((tip, i) => (
                                                                <div key={i} className="bg-violet-50/80 border border-violet-100 p-4 rounded-2xl">
                                                                    <h4 className="font-bold text-violet-800 mb-1.5 text-[14px]">{tip.t}</h4>
                                                                    <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-wrap">{tip.r}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-bold text-violet-400 uppercase tracking-widest mb-2 ml-1">语法填空</p>
                                                        <div className="space-y-3">
                                                            {UNIVERSAL_TIPS.grammarFill.map((tip, i) => (
                                                                <div key={i} className="bg-violet-50/80 border border-violet-100 p-4 rounded-2xl">
                                                                    <h4 className="font-bold text-violet-800 mb-1.5 text-[14px]">{tip.t}</h4>
                                                                    <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-wrap">{tip.r}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-bold text-violet-400 uppercase tracking-widest mb-2 ml-1">阅读理解</p>
                                                        <div className="space-y-3">
                                                            {UNIVERSAL_TIPS.reading.map((tip, i) => (
                                                                <div key={i} className="bg-violet-50/80 border border-violet-100 p-4 rounded-2xl">
                                                                    <h4 className="font-bold text-violet-800 mb-1.5 text-[14px]">{tip.t}</h4>
                                                                    <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-wrap">{tip.r}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </>);
                                })()}

                                <h3 id="sec-sentences" className="scroll-mt-24 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Sentences</h3>
                                <div className="space-y-3">
                                    {dbData.sentences.map((s, i) => (
                                        <div key={i} className="p-5 bg-emerald-50 rounded-2xl active:bg-emerald-100 cursor-pointer" onClick={(e) => playAudio(s.e, e)}>
                                            <p className={`font-bold italic text-lg mb-2 leading-relaxed ${playingWord === s.e ? 'text-emerald-600' : 'text-emerald-900'}`}>{s.e}</p>
                                            <p className="text-sm font-medium text-emerald-700">{s.z}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                }

                if (tab === 'vocab') {
                    return (
                        <div className="max-w-xl mx-auto space-y-4">
                            {dueReviewItems.length > 0 && (
                                <button onClick={() => setTab('review')} className="w-full text-left px-5 py-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3 active:bg-amber-100 transition-colors">
                                    <span className="text-[13px] font-bold text-amber-700">📌 跨单元今日复习：{dueReviewItems.length} 个词到期</span>
                                    <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />
                                </button>
                            )}
                            <VocabDrill unitData={dbData} unitKey={unitKey} vocabData={vocabData} setVocabData={setVocabData} playAudio={playAudio} playingWord={playingWord} />
                        </div>
                    );
                }

                if (tab === 'review') {
                    return <VocabDrill unitData={dbData} unitKey={unitKey} vocabData={vocabData} setVocabData={setVocabData} playAudio={playAudio} playingWord={playingWord} globalItems={dueReviewItems} />;
                }

                if (tab === 'writing') {
                    return <WritingView playAudio={playAudio} playingWord={playingWord} onTrainDone={() => stampOnlyCheckin('writingTrain')} initialSec={writingInitSec} />;
                }

                if (tab === 'chunks') {
                    return <ChunkWorkshop unitData={dbData} unitKey={unitKey} playAudio={playAudio} playingWord={playingWord} mySentences={mySentences} addMySentence={addMySentence} removeMySentence={removeMySentence} />;
                }

                if (tab === 'listening') {
                    return <ListeningView unitData={dbData} unitKey={unitKey} record={listeningData[unitKey]} onFinish={finishListening} speakText={speakText} />;
                }

                if (tab === 'cards') {
                    const cardRecord = normalizeCardLoopRecord(cardLoopData[unitKey]);
                    const currentWrongCount = cardRecord.queue.length === 0 ? (cardRecord.wrongIds || []).length : activeCards.filter(card => (cardRecord.wrongIds || []).includes(card.id)).length;
                    return <FlashcardCarousel cards={activeCards} playingWord={playingWord} handlePlayAudio={playAudio} onUpdateCardStatus={handleUpdateCardStatus} loopStats={{ total: (cardRecord.queue && cardRecord.queue.length > 0 ? cardRecord.queue.length : activeCards.length) || 0, rounds: cardRecord.rounds || 1, wrongCount: currentWrongCount }} onRestartLoop={() => startCardLoop(true)} onResetAllCards={() => startCardLoop(false)} onGoPractice={() => setTab('vocab')} />;
                }

                if (tab === 'quiz' || tab === 'gaokaoquiz') {
                    if (showWarmup && !isFinished) {
                        // ── 考前10秒速览：她不去看笔记，就把笔记最要紧的3条塞进做题流程 ──
                        const warmTips = [
                            ...dbData.grammar.slice(0, 2).map(g => ({ t: g.t, r: g.r })),
                            ...((EXAM_TIPS_DB[unitKey]?.examTips || []).slice(0, 1).map(x => ({ t: x.t, r: x.r }))),
                        ];
                        if (warmTips.length === 0) warmTips.push({ t: '先想后选', r: '先自己想答案，再看选项，干扰项就骗不到你' });
                        return (
                            <div className="max-w-xl mx-auto">
                                <div className="card-lg p-6 md:p-8">
                                    <div className="text-center mb-5">
                                        <div className="text-4xl mb-2">📌</div>
                                        <h3 className="text-xl font-bold tracking-tight">考前偷看 10 秒</h3>
                                        <p className="text-[12px] text-slate-400 font-medium mt-1">本单元最可能考的就这几条，带着它们进考场</p>
                                    </div>
                                    <div className="space-y-3 mb-6">
                                        {warmTips.map((t, i) => (
                                            <div key={i} className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl">
                                                <p className="text-[13px] font-bold text-indigo-700 mb-1">{i + 1}. {t.t}</p>
                                                <p className="text-[12px] text-slate-500 leading-relaxed">{t.r}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <button onClick={() => setShowWarmup(false)} className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-4 rounded-2xl font-bold text-[16px] active:scale-95 transition-transform shadow-lg shadow-blue-500/20">记住了，开始做题</button>
                                </div>
                            </div>
                        );
                    }
                    return (
                        <div className="max-w-xl mx-auto">
                            {!isFinished ? (
                                <div className="card-lg p-6 md:p-8">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className={`px-3 py-1 rounded-lg text-[11px] font-bold tracking-wide ${isPassExam ? 'bg-emerald-100 text-emerald-700' : isMistakePractice ? 'bg-rose-100 text-rose-700' : unitReviewPending ? 'bg-cyan-100 text-cyan-700' : isReinforcement ? 'bg-amber-100 text-amber-700' : tab === 'gaokaoquiz' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>{isPassExam ? `🏅 ${unitKey} 通关测 · 80%达标` : isMistakePractice ? '错题练习' : unitReviewPending ? `♻️ ${unitReviewPending} 温故抽查` : isReinforcement ? '强化练习' : tab === 'gaokaoquiz' ? '重点练习' : '单元测验'}</span>
                                        <span className="text-xs font-bold text-slate-400">{qIdx + 1} / {quizArr.length}</span>
                                    </div>

                                    {(quizArr[qIdx]?.source || quizArr[qIdx]?._retry) && (
                                        <div className="flex gap-2 mb-3">
                                            {quizArr[qIdx]?._retry && <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 text-rose-700 tracking-wide">🔁 刚才错的题 · 赢回来</span>}
                                            {quizArr[qIdx]?.source && <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-100 text-violet-700 tracking-wide">AI生成</span>}
                                            {quizArr[qIdx]?.needsReview && <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-700 tracking-wide">需复核</span>}
                                        </div>
                                    )}
                                    <p className="text-[17px] font-semibold leading-relaxed mb-6 whitespace-pre-wrap">{quizArr[qIdx]?.q}</p>

                                    <div className="space-y-3">
                                        {quizArr[qIdx]?.opts.map((opt, i) => (
                                            <button key={i} onClick={() => handleAnswer(i)} className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between text-[15px] font-bold ${ansIdx === null ? 'border-slate-100 bg-white active:bg-slate-50 hover:border-blue-200' : i === quizArr[qIdx].ans ? 'option-correct text-emerald-800' : ansIdx === i ? 'option-wrong text-rose-800' : 'border-slate-50 opacity-40'}`}>
                                                <span>{opt}</span>
                                                {ansIdx !== null && i === quizArr[qIdx].ans && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                                                {ansIdx !== null && ansIdx === i && i !== quizArr[qIdx].ans && <XCircle className="w-5 h-5 text-rose-500" />}
                                            </button>
                                        ))}
                                    </div>

                                    {ansIdx !== null && (
                                        <div className="mt-8">
                                            {(() => {
                                                // 解析瘦身：抽第一句做"一句话记住"，长解析折叠，降低阅读门槛
                                                const rawRat = (quizArr[qIdx]?.rat || '').replace(/^\[解析\]\s*/, '');
                                                const cut = rawRat.indexOf('。');
                                                const brief = cut > 0 && cut < rawRat.length - 1 ? rawRat.slice(0, cut + 1) : rawRat;
                                                const rest = cut > 0 && cut < rawRat.length - 1 ? rawRat.slice(cut + 1).trim() : '';
                                                return (
                                                    <div className="p-5 bg-slate-50 rounded-2xl mb-4">
                                                        <p className="text-slate-800 text-[15px] font-bold leading-relaxed">💡 一句话记住：{brief}</p>
                                                        {rest && (
                                                            <details className="mt-2 group">
                                                                <summary className="text-[11px] font-bold text-blue-500 cursor-pointer select-none list-none flex items-center gap-1"><ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />展开详细讲解</summary>
                                                                <p className="text-slate-600 text-sm font-medium leading-relaxed whitespace-pre-wrap mt-2">{rest}</p>
                                                            </details>
                                                        )}
                                                    </div>
                                                );
                                            })()}
                                            {ansIdx !== quizArr[qIdx]?.ans && !isReinforcement && (tab === 'quiz' || tab === 'gaokaoquiz') && (quizArr[qIdx]?._retry || 0) < 2 && (
                                                <p className="text-[12px] font-bold text-rose-500 mb-4 text-center">🔁 这题过一会儿会再考一遍——看好上面那句话，等下赢回来</p>
                                            )}
                                            {ansIdx !== quizArr[qIdx]?.ans && !isReinforcement && (() => {
                                                const causeTargetId = quizArr[qIdx]?.mistakeId ?? lastMistakeId;
                                                if (causeTargetId == null) return null;
                                                const tagged = mistakeBank.find(m => m.id === causeTargetId)?.cause;
                                                return (
                                                    <div className="p-4 bg-rose-50/60 border border-rose-100 rounded-2xl mb-4">
                                                        <div className="text-[11px] font-bold text-rose-500 mb-2">这道题为什么错？点一下，系统帮你统计弱项（可跳过）</div>
                                                        <div className="flex flex-wrap gap-2">
                                                            {MISTAKE_CAUSES.map(c => (
                                                                <button key={c.id} onClick={() => setMistakeCause(causeTargetId, tagged === c.id ? null : c.id)} className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors ${tagged === c.id ? 'bg-rose-500 text-white' : 'bg-white border border-rose-200 text-rose-600 active:bg-rose-100'}`}>{c.label}</button>
                                                            ))}
                                                        </div>
                                                        {tagged && <p className="text-[11px] text-rose-500/90 leading-relaxed mt-2.5">💡 {causeOf(tagged)?.advice}</p>}
                                                    </div>
                                                );
                                            })()}
                                            {ansIdx !== quizArr[qIdx]?.ans && !isReinforcement && !isMistakePractice && wrongStreak >= 2 && (() => {
                                                // 题库精选题没有 meta：从题干/选项里匹配本单元单词，合成一个词汇强化目标兜底
                                                const reinfMeta = quizArr[qIdx]?.meta || (() => {
                                                    const qtext = ((quizArr[qIdx]?.q || '') + ' ' + (quizArr[qIdx]?.opts || []).join(' ')).toLowerCase();
                                                    const hit = (dbData.words || []).find(w => w.w && w.w.length >= 3 && qtext.includes(w.w.toLowerCase()));
                                                    return hit ? { type: 'word', data: hit } : null;
                                                })();
                                                return (
                                                    <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl mb-4">
                                                        <div className="text-[12px] font-bold text-amber-700 mb-1">连着错了 {wrongStreak} 题，别硬撑</div>
                                                        <p className="text-[12px] text-amber-600 mb-3 leading-relaxed">先退一小步把卡住的地方搞懂，再回来做题，比连错更省时间（当前进度已经记下了，不会丢）。</p>
                                                        <div className="flex gap-2 flex-wrap">
                                                            {reinfMeta && <button onClick={() => startReinforcement(reinfMeta)} className="px-4 py-2 rounded-xl bg-amber-500 text-white text-[12px] font-bold active:scale-95 transition-transform">就这个考点做 2 道小题</button>}
                                                            <button onClick={() => gotoUnit(unitKey, 'notes')} className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-amber-700 text-[12px] font-bold active:bg-amber-100">回笔记看讲解</button>
                                                        </div>
                                                    </div>
                                                );
                                            })()}
                                            <button onClick={nextQuestion} disabled={!nextReady} className={`w-full py-4 rounded-2xl font-bold text-[17px] transition-transform ${nextReady ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white active:scale-95 shadow-lg shadow-blue-500/20' : 'bg-slate-200 text-slate-400'}`}>{nextReady ? (qIdx === quizArr.length - 1 ? '查看成绩' : '下一题') : '👀 先扫一眼上面的解析…'}</button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center bg-white rounded-[32px] p-10 shadow-[0_10px_40px_rgba(15,23,42,0.06)] border border-white/70">
                                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
                                        <CheckCircle2 className="w-10 h-10 text-white" />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2 tracking-tight">{isPassExam ? '单元通关测完成' : isMistakePractice ? '错题练习完成' : unitReviewPending === null && isReinforcement ? '强化练习完成' : isReinforcement ? '温故抽查完成' : tab === 'gaokaoquiz' ? '真题完成' : '测验完成'}</h2>
                                    {(() => { const bc = quizArr.filter(q => !q._retry).length || quizArr.length; return (
                                    <div className="text-6xl font-bold text-blue-500 mb-8 tracking-tighter">{Math.round((score / Math.max(1, bc)) * 100)}<span className="text-xl text-slate-300 ml-1 font-medium">%</span></div>
                                    ); })()}
                                    {isPassExam && (() => {
                                        const bc = quizArr.filter(q => !q._retry).length || quizArr.length;
                                        const pct = Math.round((score / Math.max(1, bc)) * 100);
                                        return (
                                            <div className="mb-3">
                                                {pct >= 80
                                                    ? <p className="text-[15px] font-bold text-emerald-600 mb-4">🏅 {unitKey} 单元通关！徽章已点亮，3 天后安排第一次温故。</p>
                                                    : <p className="text-[15px] font-bold text-amber-600 mb-4">差一点！通关线是 80%——先把错题弄懂，再冲一次。</p>}
                                                <div className="flex flex-col gap-3">
                                                    <button onClick={() => startPassExam(unitKey)} className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">{pct >= 80 ? '再刷一次分' : '再冲一次'}</button>
                                                    <button onClick={() => { setIsPassExam(false); setTab('mastery'); }} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold active:bg-slate-200">回进度页看掌握清单</button>
                                                </div>
                                            </div>
                                        );
                                    })()}
                                    {isMistakePractice && (
                                        <div className="flex flex-col gap-3 mb-3">
                                            <button onClick={() => startVariantCheck([...new Set(quizArr.filter(q => q.mistakeId != null).map(q => q.mistakeId))])} className="w-full bg-indigo-500 text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">🔄 换新题再验一遍（防背答案）</button>
                                            <button onClick={startMistakePractice} className="w-full bg-rose-500 text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">再练一遍（重新洗牌）</button>
                                            <button onClick={() => { setIsMistakePractice(false); setTab('mistakes'); }} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold active:bg-slate-200">返回错题库</button>
                                        </div>
                                    )}
                                    {!isMistakePractice && !isPassExam && (tab === 'quiz' || tab === 'gaokaoquiz') && !isReinforcement && <button onClick={() => setTab('mistakes')} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold mb-3 active:scale-95 transition-transform">查看错题</button>}
                                    {!isMistakePractice && !isPassExam && <button onClick={() => startQuiz(tab === 'gaokaoquiz' ? 'gaokao' : 'full')} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold active:bg-slate-200">重新开始</button>}
                                </div>
                            )}
                        </div>
                    );
                }

                if (tab === 'mistakes') {
                    const srsLabel = (m) => {
                        if (m.cleared) return null;
                        if ((m.srsDue || 0) <= Date.now()) return { text: '📌 已到期 · 该回炉了', cls: 'bg-amber-100 text-amber-700' };
                        const days = Math.ceil((m.srsDue - Date.now()) / SRS_DAY);
                        return { text: `${(m.srsBox || 1) >= 2 ? '连对1次 · ' : ''}${days} 天后回炉`, cls: 'bg-slate-100 text-slate-500' };
                    };
                    return (
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight mb-2">错题库</h2>
                            <p className="text-[13px] text-slate-400 font-medium mb-6">错题按记忆曲线回炉：新错题 3 天后到期；回炉答对进 7 天档，连对两次算攻克；回炉答错当场重考一遍，明天再来。</p>
                            {mistakeBank.length === 0 ? (
                                <div className="text-center p-10 card-lg text-slate-400 font-medium">还没有错题，继续保持。</div>
                            ) : (
                                <div className="space-y-6">
                                    {(() => {
                                        // ── 回炉预告条：今天/明天/本周欠账 + 攻克率，一眼看清节奏 ──
                                        const now = Date.now();
                                        const tmr = activeMistakes.filter(m => (m.srsDue || 0) > now && (m.srsDue || 0) <= now + SRS_DAY).length;
                                        const week = activeMistakes.filter(m => (m.srsDue || 0) > now && (m.srsDue || 0) <= now + 7 * SRS_DAY).length;
                                        const clearRate = mistakeBank.length ? Math.round(clearedMistakes.length / mistakeBank.length * 100) : 0;
                                        return (
                                            <div className="card-lg p-4">
                                                <div className="grid grid-cols-4 gap-2 text-center mb-3">
                                                    <div className="p-2 bg-amber-50 rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">今天到期</div><div className="text-lg font-bold text-amber-600">{dueMistakes.length}</div></div>
                                                    <div className="p-2 bg-slate-50 rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">明天</div><div className="text-lg font-bold text-slate-600">{tmr}</div></div>
                                                    <div className="p-2 bg-slate-50 rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">未来7天</div><div className="text-lg font-bold text-slate-600">{week}</div></div>
                                                    <div className="p-2 bg-emerald-50 rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">已攻克</div><div className="text-lg font-bold text-emerald-600">{clearedMistakes.length}</div></div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 h-2 pbar-track"><div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${clearRate}%` }} /></div>
                                                    <span className="text-[11px] font-bold text-slate-400 shrink-0">攻克率 {clearRate}%</span>
                                                </div>
                                            </div>
                                        );
                                    })()}
                                    {dueMistakes.length > 0 && (
                                        <button onClick={startDueMistakePractice} className="w-full py-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-2xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-amber-400/25"><Zap className="w-4 h-4" />练到期错题（{dueMistakes.length} 题）</button>
                                    )}
                                    {activeMistakes.length > 0 && (() => {
                                        const groups = {};
                                        activeMistakes.forEach(m => {
                                            const p = mistakePointOf(m);
                                            if (!groups[p.key]) groups[p.key] = { point: p, ms: [] };
                                            groups[p.key].ms.push(m);
                                        });
                                        const list = Object.values(groups).sort((a, b) => b.ms.length - a.ms.length).slice(0, 8);
                                        const kindBadge = { word: ['词义', 'bg-purple-100 text-purple-700'], colloc: ['搭配', 'bg-fuchsia-100 text-fuchsia-700'], grammar: ['语法', 'bg-indigo-100 text-indigo-700'], sentence: ['句型', 'bg-sky-100 text-sky-700'], writing: ['写作', 'bg-emerald-100 text-emerald-700'], unit: ['待归类', 'bg-slate-200 text-slate-600'] };
                                        return (
                                            <div className="card-lg p-6">
                                                <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">📚 知识点归集 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">同一个坑不摔两次</span></h3>
                                                <p className="text-[12px] text-slate-400 font-medium mb-3">错题按知识点归好类了：先"学一学"搞懂，再"练类似题"用新题验证学会没有（不是原题重做）。</p>
                                                <div className="flex gap-2 mb-4">
                                                    <button onClick={copyMistakeReport} className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-600 text-[12px] font-bold active:bg-slate-200 transition-colors">📋 复制汇总</button>
                                                    <button onClick={exportMistakeReport} className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-600 text-[12px] font-bold active:bg-slate-200 transition-colors">⬇️ 导出 TXT</button>
                                                </div>
                                                <div className="space-y-2.5">
                                                    {list.map(({ point, ms }) => (
                                                        <div key={point.key} className="p-3.5 bg-slate-50/80 border border-slate-100 rounded-2xl flex items-center gap-3 flex-wrap">
                                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${kindBadge[point.kind][1]}`}>{kindBadge[point.kind][0]}</span>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="font-bold text-[13px] text-slate-800 truncate">{point.label}<span className="text-slate-400 font-semibold"> · {ms.length} 道错题</span></div>
                                                                {point.sub && <div className="text-[11px] text-slate-400 truncate">{point.sub}</div>}
                                                            </div>
                                                            <div className="flex gap-2 shrink-0">
                                                                <button onClick={() => gotoUnit(point.unitKey, 'notes')} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[12px] font-bold text-slate-600 active:bg-slate-100">学一学</button>
                                                                <button onClick={() => startSimilarPractice(point, ms)} className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-[12px] font-bold active:scale-95 transition-transform">{point.kind === 'unit' ? '重练这组' : '练类似题'}</button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })()}
                                    {(() => {
                                        // ── 错题卡列表 2.0：筛选 → 顽固置顶 → 折叠卡 → 遮答案自测 ──
                                        const units = [...new Set(activeMistakes.map(m => m.unitKey))];
                                        const causesUsed = [...new Set(activeMistakes.map(m => m.cause).filter(Boolean))];
                                        const filtered = activeMistakes
                                            .filter(m => mFilterUnit === 'all' || m.unitKey === mFilterUnit)
                                            .filter(m => mFilterCause === 'all' || m.cause === mFilterCause)
                                            .sort((a, b) => {
                                                const aDue = (a.srsDue || 0) <= Date.now() ? 1 : 0;
                                                const bDue = (b.srsDue || 0) <= Date.now() ? 1 : 0;
                                                if (aDue !== bDue) return bDue - aDue;           // 到期的排前
                                                const al = a.lapses || 1, bl = b.lapses || 1;
                                                if (al !== bl) return bl - al;                    // 错得多的排前
                                                return (a.srsDue || 0) - (b.srsDue || 0);
                                            });
                                        return (
                                            <div className="space-y-3">
                                                {(units.length > 1 || causesUsed.length > 0) && (
                                                    <div className="card-lg p-4 space-y-2.5">
                                                        {units.length > 1 && (
                                                            <div className="flex gap-1.5 flex-wrap items-center">
                                                                <span className="text-[10px] font-bold text-slate-400 shrink-0">单元</span>
                                                                {['all', ...units].map(u => (
                                                                    <button key={u} onClick={() => setMFilterUnit(u)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${mFilterUnit === u ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{u === 'all' ? '全部' : u}</button>
                                                                ))}
                                                            </div>
                                                        )}
                                                        {causesUsed.length > 0 && (
                                                            <div className="flex gap-1.5 flex-wrap items-center">
                                                                <span className="text-[10px] font-bold text-slate-400 shrink-0">错因</span>
                                                                {['all', ...causesUsed].map(c => (
                                                                    <button key={c} onClick={() => setMFilterCause(c)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${mFilterCause === c ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{c === 'all' ? '全部' : (causeOf(c)?.label || c)}</button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                                {filtered.length === 0 && <div className="text-center p-6 card-lg text-slate-400 font-medium text-[13px]">这个筛选条件下没有错题</div>}
                                                {filtered.map((m) => {
                                                    const expanded = mExpandId === m.id;
                                                    const revealed = !!mRevealIds[m.id];
                                                    return (
                                                        <div key={m.id} className={`card-lg overflow-hidden border-l-4 ${(m.lapses || 1) >= 3 ? 'border-rose-600' : 'border-rose-300'}`}>
                                                            <button onClick={() => { setMExpandId(expanded ? null : m.id); }} className="w-full text-left p-4">
                                                                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{m.unitKey}</span>
                                                                    {(() => { const s = srsLabel(m); return s ? <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.cls}`}>{s.text}</span> : null; })()}
                                                                    {(m.lapses || 1) >= 2 && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">🔥 错 {m.lapses} 次</span>}
                                                                    {m.cause && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">{causeOf(m.cause)?.label || m.cause}</span>}
                                                                </div>
                                                                <p className={`font-semibold text-[14px] leading-relaxed whitespace-pre-wrap ${expanded ? '' : 'line-clamp-2'}`}>{m.q}</p>
                                                                {!expanded && <p className="text-[11px] font-bold text-slate-300 mt-1">点开自测 ▾</p>}
                                                            </button>
                                                            {expanded && (
                                                                <div className="px-4 pb-4">
                                                                    {!revealed ? (
                                                                        <button onClick={() => setMRevealIds(prev => ({ ...prev, [m.id]: true }))} className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-[14px] active:scale-95 transition-transform">🙈 先自己想答案 · 想好了点这里看</button>
                                                                    ) : (
                                                                        <div>
                                                                            <div className="flex flex-col gap-2 mb-3">
                                                                                <div className="bg-rose-50 text-rose-700 px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2"><XCircle className="w-4 h-4 shrink-0" />当时错选：{m.wrongOpt}</div>
                                                                                <div className="bg-emerald-50 text-emerald-700 px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0" />正确答案：{m.correctOpt}</div>
                                                                            </div>
                                                                            <p className="text-xs font-medium text-slate-500 bg-slate-50 p-4 rounded-xl mb-3 leading-relaxed whitespace-pre-wrap">{m.rat}</p>
                                                                            <div className="flex gap-2">
                                                                                <button onClick={() => startSingleMistakePractice(m)} className="flex-1 py-3 bg-amber-50 text-amber-700 font-bold rounded-xl active:bg-amber-100 transition-colors text-[13px]">再练这道</button>
                                                                                <button onClick={() => { if (window.confirm('确定删除这道错题吗？删了就不会再回炉了')) setMistakeBank((prev) => prev.filter((x) => x.id !== m.id)); }} className="px-4 py-3 bg-slate-100 text-slate-400 font-bold rounded-xl active:bg-slate-200 text-[13px]">删除</button>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        );
                                    })()}
                                    {activeMistakes.length === 0 && <div className="text-center p-8 card-lg text-emerald-600 font-bold">🎉 待攻克的错题清零了！</div>}
                                    {activeMistakes.length > 0 && <button onClick={startMistakePractice} className="w-full mt-2 py-4 bg-rose-500 text-white rounded-2xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2"><RotateCcw className="w-4 h-4" />重新练习所有错题（{activeMistakes.length} 题）</button>}
                                    {clearedMistakes.length > 0 && (
                                        <div className="card-lg p-6">
                                            <h3 className="font-bold text-[15px] text-emerald-600 mb-4">✅ 已攻克（{clearedMistakes.length} 题）</h3>
                                            <div className="space-y-3">
                                                {clearedMistakes.map((m) => (
                                                    <div key={m.id} className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl relative">
                                                        <button onClick={() => setMistakeBank((prev) => prev.filter((x) => x.id !== m.id))} className="absolute top-3 right-3 p-1 text-slate-300 active:text-rose-500"><XCircle className="w-4 h-4" /></button>
                                                        <div className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">{m.unitKey}</div>
                                                        <p className="text-[13px] font-medium text-slate-600 leading-relaxed pr-6">{m.q}</p>
                                                        <p className="text-[12px] font-bold text-emerald-700 mt-1">✓ {m.correctOpt}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <button onClick={() => { if (window.confirm('确定清空全部错题（含已攻克）吗？')) setMistakeBank([]); }} className="w-full mt-3 py-4 btn-ghost text-rose-500">清空错题库</button>
                                </div>
                            )}
                        </div>
                    );
                }

                if (tab === 'mastery') {
                    const bookUnits = [1, 2, 3, 4, 5].map((u) => {
                        const key = `${activeBookId}-${u}`;
                        return {
                            unit: u,
                            key,
                            progress: getUnitProgress(key),
                            cards: normalizeCardLoopRecord(cardLoopData[key])
                        };
                    });

                    const engagedCount = bookUnits.filter(item => item.progress.totalAnswered > 0 || item.cards.reviewed > 0).length;
                    const totalAttempts = bookUnits.reduce((sum, item) => sum + item.progress.attempts, 0);
                    const totalAnswered = bookUnits.reduce((sum, item) => sum + item.progress.totalAnswered, 0);
                    const totalCorrect = bookUnits.reduce((sum, item) => sum + item.progress.totalCorrect, 0);
                    const overallAccuracy = totalAnswered ? Math.round(totalCorrect / totalAnswered * 100) : 0;

                    // ── 学情报告计算（妈妈督学 / 管理员总览共用）──
                    const buildUserReport = (uData) => {
                        const tc = uData.checkins || {};
                        const last7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return fmtDate(d); });
                        const weekDays = last7.filter(ds => tc[ds]).length;
                        let ttStreak = 0; { const d = new Date(); if (!tc[fmtDate(d)]) d.setDate(d.getDate() - 1); while (tc[fmtDate(d)]) { ttStreak++; d.setDate(d.getDate() - 1); } }
                        const tp = uData.progress || {};
                        let answered = 0, correct = 0;
                        Object.values(tp).forEach(r => { if (r && typeof r === 'object') { answered += r.totalAnswered || 0; correct += r.totalCorrect || 0; } });
                        const openMistakes = (uData.mistakes || []).filter(m => !m.cleared).length;
                        const vocab = uData.vocab || {};
                        const keys = reviewUnitKeys(vocab, now);
                        const ttDue = keys.every(getUnitData) ? reviewWords(vocab, keys, now).length : '—';
                        const todayDone = !!tc[todayStr()];
                        const totalDays = Object.keys(tc).length;
                        return { weekDays, ttStreak, answered, acc: answered ? Math.round(correct / answered * 100) : null, openMistakes, ttDue, todayDone, totalDays };
                    };
                    // ── 妈妈督学报告：mama 账号查看糖糖的学习数据 ──
                    const ttReport = currentUser === 'mama' ? buildUserReport(allUsersData['tangtang'] || {}) : null;
                    // ── 管理员总览：admin 账号查看每个账户的学习情况 ──
                    const adminReports = currentUser === 'admin' ? [
                        { key: 'tangtang', label: '👧 糖糖' },
                        { key: 'mama', label: '👩 妈妈' },
                        { key: 'baba', label: '👨 爸爸' },
                    ].map(a => ({ ...a, hasData: !!allUsersData[a.key], report: buildUserReport(allUsersData[a.key] || {}) })) : null;

                    return (
                        <div className="space-y-6">
                            <div>
                                <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
                                    <h2 className="text-2xl font-bold tracking-tight">学习进度</h2>
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100">
                                        <Flame className="w-4 h-4 text-orange-500" />
                                        <span className="text-[13px] font-bold text-orange-600">{streakDays > 0 ? `连续学习 ${streakDays} 天` : '今天还没打卡，学一组单词就点亮火苗'}{totalCheckinDays > 0 ? ` · 累计 ${totalCheckinDays} 天` : ''}</span>
                                    </div>
                                </div>

                                {ttReport && (
                                    <div className="card-lg p-6 mb-6 border-l-4 border-pink-400">
                                        <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">👧 糖糖学情报告 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-pink-600">家长视角</span></h3>
                                        <p className="text-[12px] text-slate-400 font-medium mb-4">{ttReport.todayDone ? '✅ 糖糖今天已经学习过了' : '⏳ 糖糖今天还没有开始学习'}</p>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            <div className="p-3.5 bg-slate-50 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold mb-1">本周学习</div><div className="text-xl font-bold text-slate-900">{ttReport.weekDays}<span className="text-xs text-slate-400 font-semibold"> / 7 天</span></div></div>
                                            <div className="p-3.5 bg-slate-50 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold mb-1">连续学习</div><div className="text-xl font-bold text-slate-900">{ttReport.ttStreak}<span className="text-xs text-slate-400 font-semibold"> 天</span></div></div>
                                            <div className="p-3.5 bg-slate-50 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold mb-1">累计答题</div><div className="text-xl font-bold text-slate-900">{ttReport.answered}<span className="text-xs text-slate-400 font-semibold">{ttReport.acc !== null ? ` · 对${ttReport.acc}%` : ''}</span></div></div>
                                            <div className="p-3.5 bg-slate-50 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold mb-1">待攻克错题</div><div className="text-xl font-bold text-slate-900">{ttReport.openMistakes}<span className="text-xs text-slate-400 font-semibold"> 道</span></div></div>
                                            <div className="p-3.5 bg-slate-50 rounded-2xl"><div className="text-[11px] text-slate-400 font-semibold mb-1">到期待复习词</div><div className="text-xl font-bold text-slate-900">{ttReport.ttDue}<span className="text-xs text-slate-400 font-semibold"> 个</span></div></div>
                                        </div>
                                        <p className="text-[11px] text-slate-400 mt-3">数据来自糖糖账号（本设备）。提醒比批评有用：今天没学的话，问问她"要不要一起过 10 个单词"。</p>
                                    </div>
                                )}

                                {adminReports && (
                                    <div className="card-lg p-6 mb-6 border-l-4 border-indigo-400">
                                        <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">🛡️ 全账户学习总览 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">管理员视角</span></h3>
                                        <p className="text-[12px] text-slate-400 font-medium mb-4">每个账户在本设备上的学习情况一览：</p>
                                        <div className="space-y-4">
                                            {adminReports.map(a => (
                                                <div key={a.key} className="p-4 bg-slate-50/70 border border-slate-100 rounded-2xl">
                                                    <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                                                        <span className="font-bold text-[14px] text-slate-800">{a.label}</span>
                                                        {a.hasData
                                                            ? <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.report.todayDone ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>{a.report.todayDone ? '✅ 今天已学习' : '⏳ 今天还没学'}</span>
                                                            : <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-500">暂无学习数据</span>}
                                                    </div>
                                                    {a.hasData && (
                                                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-center">
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">本周</div><div className="text-[15px] font-bold text-slate-800">{a.report.weekDays}/7</div></div>
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">连续</div><div className="text-[15px] font-bold text-slate-800">{a.report.ttStreak} 天</div></div>
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">累计打卡</div><div className="text-[15px] font-bold text-slate-800">{a.report.totalDays} 天</div></div>
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">累计答题</div><div className="text-[15px] font-bold text-slate-800">{a.report.answered}{a.report.acc !== null && <span className="text-[10px] text-slate-400"> 对{a.report.acc}%</span>}</div></div>
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">待攻克错题</div><div className="text-[15px] font-bold text-slate-800">{a.report.openMistakes}</div></div>
                                                            <div className="p-2 bg-white rounded-xl"><div className="text-[10px] text-slate-400 font-semibold">到期词</div><div className="text-[15px] font-bold text-slate-800">{a.report.ttDue}</div></div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-[11px] text-slate-400 mt-3">数据均来自本设备浏览器的 localStorage；换设备或清缓存后这里看不到对方数据。</p>
                                    </div>
                                )}

                                {(() => {
                                    // ── 本周错因分析：统计最近7天错题的错因分布，给出下周训练建议 ──
                                    const weekAgo = Date.now() - 7 * SRS_DAY;
                                    const weekMistakes = mistakeBank.filter(m => (m.ts || Math.floor(m.id) || 0) >= weekAgo);
                                    const causeCounts = {};
                                    weekMistakes.forEach(m => { if (m.cause) causeCounts[m.cause] = (causeCounts[m.cause] || 0) + 1; });
                                    const ranked = Object.entries(causeCounts).sort((a, b) => b[1] - a[1]);
                                    const taggedTotal = ranked.reduce((s, [, n]) => s + n, 0);
                                    if (weekMistakes.length === 0) return null;
                                    const top = ranked[0] ? causeOf(ranked[0][0]) : null;
                                    return (
                                        <div className="card-lg p-6 mb-6">
                                            <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">🔍 本周错因分析 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-600">知道为什么错，才能补对地方</span></h3>
                                            <p className="text-[12px] text-slate-400 font-medium mb-4">最近 7 天产生 {weekMistakes.length} 道错题{taggedTotal > 0 ? `，其中 ${taggedTotal} 道标注了错因：` : '。'}</p>
                                            {taggedTotal === 0 ? (
                                                <p className="text-[13px] text-slate-500 leading-relaxed">还没有标注错因——下次答错时，在解析下面点一下"为什么错"，一周后这里就能告诉你丢分主要丢在哪。</p>
                                            ) : (
                                                <div>
                                                    <div className="space-y-2 mb-4">
                                                        {ranked.map(([cid, n]) => (
                                                            <div key={cid} className="flex items-center gap-3">
                                                                <span className="text-[12px] font-bold text-slate-600 w-28 shrink-0">{causeOf(cid)?.label || cid}</span>
                                                                <div className="flex-1 h-2 pbar-track"><div className="h-full bg-purple-400 rounded-full" style={{ width: `${Math.round(n / taggedTotal * 100)}%` }} /></div>
                                                                <span className="text-[12px] font-bold text-slate-400 w-8 text-right">{n} 道</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    {top && (
                                                        <div className="p-4 bg-purple-50/60 border border-purple-100 rounded-2xl">
                                                            <p className="text-[13px] font-bold text-purple-700 mb-1">本周丢分最多的原因：{top.label}</p>
                                                            <p className="text-[12px] text-purple-600/90 leading-relaxed">{top.advice}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })()}

                                {weakUnits.length > 0 && (
                                    <div className="card-lg p-6 mb-6">
                                        <h3 className="font-bold text-[15px] mb-1 flex items-center gap-2">🎯 弱点诊断 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-600">哪里漏了补哪里</span></h3>
                                        <p className="text-[12px] text-slate-400 font-medium mb-4">综合错题、语法填空成绩和练习正确率，最该优先补的单元：</p>
                                        <div className="space-y-3">
                                            {weakUnits.map((w, i) => (
                                                <div key={w.key} className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl">
                                                    <div className="flex items-center gap-2 flex-wrap mb-2">
                                                        <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                                                        <span className="font-bold text-slate-800 text-[14px]">{w.key}{getUnitData(w.key) ? ` · ${getUnitData(w.key).title}` : ''}</span>
                                                    </div>
                                                    <p className="text-[12px] font-semibold text-rose-600 mb-1.5 ml-7">{w.reasons.join(' · ')}</p>
                                                    {getUnitData(w.key) && <p className="text-[11px] text-slate-500 mb-3 ml-7">本单元考点：{getUnitData(w.key).grammar.map(g => g.t).join('、')}</p>}
                                                    <div className="flex gap-2 ml-7 flex-wrap">
                                                        <button onClick={() => gotoUnit(w.key, 'notes')} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[12px] font-bold text-slate-600 active:bg-slate-50">重学笔记</button>
                                                        <button onClick={() => gotoUnit(w.key, 'grammarfill')} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[12px] font-bold text-slate-600 active:bg-slate-50">重做语法填空</button>
                                                        {activeMistakes.some(m => m.unitKey === w.key) && <button onClick={() => startMistakeQuiz(activeMistakes.filter(m => m.unitKey === w.key))} className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-[12px] font-bold active:scale-95">练该单元错题</button>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                                    <div className="card rounded-[28px] p-5">
                                        <div className="text-xs text-slate-400 font-semibold mb-2">已学习单元</div>
                                        <div className="text-3xl font-bold text-slate-900">{engagedCount}<span className="text-base text-slate-400 font-semibold"> / 5</span></div>
                                        <div className="text-sm text-slate-500 mt-2">做过题或刷过卡片都算已学习</div>
                                    </div>
                                    <div className="card rounded-[28px] p-5">
                                        <div className="text-xs text-slate-400 font-semibold mb-2">完成练习次数</div>
                                        <div className="text-3xl font-bold text-slate-900">{totalAttempts}</div>
                                        <div className="text-sm text-slate-500 mt-2">完成一次单元练习或重点练习记 1 次</div>
                                    </div>
                                    <div className="card rounded-[28px] p-5">
                                        <div className="text-xs text-slate-400 font-semibold mb-2">累计作答题数</div>
                                        <div className="text-3xl font-bold text-slate-900">{totalAnswered}</div>
                                        <div className="text-sm text-slate-500 mt-2">按每一道题真实累计</div>
                                    </div>
                                    <div className="card rounded-[28px] p-5">
                                        <div className="text-xs text-slate-400 font-semibold mb-2">累计正确率</div>
                                        <div className="text-3xl font-bold text-slate-900">{overallAccuracy}%</div>
                                        <div className="text-sm text-slate-500 mt-2">基于所有已作答题目计算</div>
                                    </div>
                                </div>
                            </div>

                            <div className="card-lg p-6">
                                <div className="mb-5 border-b border-slate-100 pb-3">
                                    <h3 className="font-bold text-[15px]">{SYLLABUS.find((b) => b.id === activeBookId)?.name}</h3>
                                    <p className="text-[11px] text-slate-400 font-medium mt-1">单元标签按练习表现自动评定：<span className="text-rose-500 font-bold">补基础</span>（正确率&lt;50% 或语法填空≤4）· <span className="text-amber-500 font-bold">跟教材</span>（50-75%）· <span className="text-emerald-500 font-bold">本单元扎实</span>（&gt;75%）。<span className="text-slate-500">说明：这些数字来自本单元的平时练习——不限时、可重复作答、题目范围只限本单元，只能反映单元内掌握程度，不代表高考水平。没有作答记录的单元显示"未评估"。</span></p>
                                </div>
                                <div className="space-y-5">
                                    {bookUnits.map(({ unit, key, progress, cards }) => {
                                        const accuracy = progress.totalAnswered ? Math.round(progress.totalCorrect / progress.totalAnswered * 100) : 0;
                                        const cardMastered = cards.masteredIds?.length || 0;
                                        const unitData = getUnitData(key);
                                        const cardTotal = cards.totalBaseCards || (unitData ? buildInitialCardQueue(unitData, key, mistakeBank).length : null);
                                        const cardPercent = cardTotal ? Math.round(cardMastered / cardTotal * 100) : 0;
                                        const quizPercent = progress.currentSessionTotal ? Math.round(progress.currentSessionAnswered / progress.currentSessionTotal * 100) : (progress.attempts > 0 ? 100 : 0);
                                        const overallBar = Math.max(progress.bestScore, cardPercent, (progress.totalAnswered > 0 || cards.reviewed > 0) ? 8 : 0);
                                        return (
                                            <div key={key} className="card rounded-2xl p-4">
                                                <div className="flex items-start justify-between gap-4 mb-3">
                                                    <div>
                                                        <div className="font-bold text-slate-800 flex items-center gap-2 flex-wrap">Unit {unit}{(() => { const t = unitTier(key); return t ? <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.cls}`} title={t.tip}>{t.label}</span> : null; })()}{unitCertData[key]?.passed && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">🏅 已通关</span>}</div>
                                                        <div className="text-xs text-slate-400 mt-1">{progress.lastPracticedAt || cards.lastStudiedAt || '尚未开始学习'}</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-sm font-bold text-blue-600">最佳 {progress.bestScore}%</div>
                                                        <div className="text-xs text-slate-400 mt-1">最近 {progress.lastScore}%</div>
                                                    </div>
                                                </div>

                                                <div className="w-full h-2.5 pbar-track mb-4">
                                                    <div className={`h-full transition-all duration-1000 ${overallBar >= 90 ? 'bg-emerald-500' : overallBar >= 60 ? 'bg-blue-500' : overallBar > 0 ? 'bg-amber-500' : 'bg-slate-200'}`} style={{ width: `${overallBar}%` }} />
                                                </div>

                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                                                    <div className="stat-chip px-3 py-2">
                                                        <div className="text-slate-400 text-xs">完成练习</div>
                                                        <div className="font-bold text-slate-700 mt-1">{progress.attempts}</div>
                                                    </div>
                                                    <div className="stat-chip px-3 py-2">
                                                        <div className="text-slate-400 text-xs">累计答题</div>
                                                        <div className="font-bold text-slate-700 mt-1">{progress.totalAnswered}</div>
                                                    </div>
                                                    <div className="stat-chip px-3 py-2">
                                                        <div className="text-slate-400 text-xs">累计正确率</div>
                                                        <div className="font-bold text-slate-700 mt-1">{accuracy}%</div>
                                                    </div>
                                                    <div className="stat-chip px-3 py-2">
                                                        <div className="text-slate-400 text-xs">卡片掌握</div>
                                                        <div className="font-bold text-slate-700 mt-1">{cardMastered}/{cardTotal ?? '—'}</div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                                    <div className="bg-blue-50 rounded-xl px-4 py-3">
                                                        <div className="flex justify-between text-xs text-blue-500 mb-2">
                                                            <span>本次练习进度</span>
                                                            <span>{progress.currentSessionAnswered}/{progress.currentSessionTotal || 0}</span>
                                                        </div>
                                                        <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden mb-2">
                                                            <div className="h-full bg-blue-500" style={{ width: `${quizPercent}%` }} />
                                                        </div>
                                                        <div className="text-xs text-blue-700">{progress.currentSessionMode || '暂无练习记录'}</div>
                                                    </div>
                                                    <div className="bg-emerald-50 rounded-xl px-4 py-3">
                                                        <div className="flex justify-between text-xs text-emerald-500 mb-2">
                                                            <span>互动卡片进度</span>
                                                            <span>{cardTotal === null ? '—' : `${cardPercent}%`}</span>
                                                        </div>
                                                        <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden mb-2">
                                                            <div className="h-full bg-emerald-500" style={{ width: `${cardPercent}%` }} />
                                                        </div>
                                                        <div className="text-xs text-emerald-700">已掌握 {cardMastered} 张，未清零 {cards.wrongIds?.length || 0} 张</div>
                                                    </div>
                                                </div>

                                                {(() => {
                                                    // ── 单元掌握清单：词/语法点/句型逐项打勾 + 掌握度 + 通关测入口 ──
                                                    if (!unitData) return null;
                                                    const mp = unitMasteryPercent(key);
                                                    const cert = unitCertData[key] || {};
                                                    const uws = unitData.words.filter(w => w.ex);
                                                    const watch = keyWatchWords(key);
                                                    const boxCls = (b) => b >= 4 ? 'bg-emerald-100 text-emerald-700' : b >= 3 ? 'bg-blue-100 text-blue-700' : b >= 1 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400';
                                                    const gf = grammarFillData[key];
                                                    const gpoints = unitData.grammar.map(g => {
                                                        const hasMistake = activeMistakes.some(m => m.unitKey === key && m.meta?.type === 'grammar' && m.meta.data?.t === g.t);
                                                        const practiced = (gf && gf.attempts > 0) || getUnitProgress(key).totalAnswered > 0;
                                                        const solid = practiced && !hasMistake && (gf?.best || 0) >= 8;
                                                        return { t: g.t, state: hasMistake ? ['有错题', 'bg-rose-100 text-rose-600'] : solid ? ['已掌握', 'bg-emerald-100 text-emerald-700'] : practiced ? ['练过', 'bg-amber-100 text-amber-700'] : ['没练过', 'bg-slate-100 text-slate-400'] };
                                                    });
                                                    const unitSentences = mySentences.filter(s => s.unitKey === key).length;
                                                    return (
                                                        <details className="mt-3 group">
                                                            <summary className="cursor-pointer select-none list-none flex items-center justify-between gap-2 p-3 bg-slate-50 rounded-xl">
                                                                <span className="text-[12px] font-bold text-slate-600 flex items-center gap-1.5"><ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />📋 掌握清单 · {mp === null ? '未评估（还没有作答记录）' : `掌握度 ${mp}%`}</span>
                                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cert.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>{cert.passed ? `通关 ${cert.best}%` : cert.attempts ? `最好 ${cert.best}%` : '未通关'}</span>
                                                            </summary>
                                                            <div className="mt-3 space-y-3 px-1">
                                                                {watch.length > 0 && (
                                                                    <div>
                                                                        <div className="text-[11px] font-bold text-rose-500 mb-1.5">🎯 重点盯防词（出过错/记得浅）：</div>
                                                                        <div className="flex gap-1.5 flex-wrap">
                                                                            {watch.map(w => <button key={w.w} onClick={() => setDossier({ word: w, unitKey: key })} className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-600 active:scale-95">{w.w}</button>)}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                                <div>
                                                                    <div className="text-[11px] font-bold text-slate-500 mb-1.5">重点词（点开看档案 · 绿=牢固 蓝=巩固中 黄=刚起步 灰=没学）：</div>
                                                                    <div className="flex gap-1.5 flex-wrap">
                                                                        {uws.map(w => { const b = vocabData[vocabKey(key, w.w)]?.box || 0; return <button key={w.w} onClick={() => setDossier({ word: w, unitKey: key })} className={`px-2.5 py-1 rounded-full text-[11px] font-bold active:scale-95 ${boxCls(b)}`}>{w.w}</button>; })}
                                                                    </div>
                                                                </div>
                                                                <div>
                                                                    <div className="text-[11px] font-bold text-slate-500 mb-1.5">语法点：</div>
                                                                    <div className="space-y-1.5">
                                                                        {gpoints.map(g => (
                                                                            <div key={g.t} className="flex items-center justify-between gap-2 text-[12px]">
                                                                                <span className="font-semibold text-slate-700 truncate">{g.t}</span>
                                                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${g.state[1]}`}>{g.state[0]}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                                <div className="text-[11px] text-slate-400 font-medium">句型积累：精听练过 {listeningData[key]?.attempts || 0} 轮 · 本单元造句 {unitSentences} 句</div>
                                                                <button onClick={() => startPassExam(key)} className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold text-[13px] active:scale-95 transition-transform">{cert.passed ? '🏅 已通关 · 再刷一次分' : '🏁 挑战单元通关测（12题 · 80%达标）'}</button>
                                                            </div>
                                                        </details>
                                                    );
                                                })()}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    );
                }

                return null;
            };

            return (
                <div className="min-h-screen text-slate-800">
                    <div className="max-w-[1480px] mx-auto p-3 md:p-5">
                        <div className="flex gap-4 md:gap-6">
                            <aside className="hidden lg:flex w-[292px] shrink-0 flex-col glass rounded-[30px] p-4 sticky top-5 h-[calc(100vh-40px)]">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="bg-gradient-to-br from-indigo-500 to-blue-500 p-2.5 rounded-2xl shadow-lg shadow-blue-500/20">
                                        <GraduationCap className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="font-bold tracking-tight text-lg logo-text">糖糖提分通</h1>
                                        <p className="text-xs text-slate-500">英语提分学习平台</p>
                        {currentUser && <p className="text-xs font-semibold text-blue-500 mt-0.5">{currentUser === 'tangtang' ? '👧 糖糖' : currentUser === 'mama' ? '👩 妈妈' : currentUser === 'admin' ? '🛡️ 管理员' : '👨 爸爸'} 的学习空间</p>}
                                    </div>
                                </div>

                                <div className="space-y-3 mb-5">
                                    <div className="relative">
                                        <select value={activeBookId} onChange={(e) => { setActiveBookId(e.target.value); setActiveUnit(1); if (tab === 'quiz' || tab === 'gaokaoquiz') setTab('notes'); }} className="w-full bg-white/80 border border-slate-200 font-semibold rounded-2xl pl-4 pr-10 py-3 outline-none shadow-sm">
                                            {SYLLABUS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                    <div className="relative">
                                        <select value={activeUnit} onChange={(e) => { setActiveUnit(Number(e.target.value)); if (tab === 'quiz' || tab === 'gaokaoquiz') setTab('notes'); }} className="w-full bg-white/80 border border-slate-200 font-semibold rounded-2xl pl-4 pr-10 py-3 outline-none shadow-sm">
                                            {[1,2,3,4,5].map((u) => <option key={u} value={u}>Unit {u}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>

                                <div className="flex-1 min-h-0 overflow-y-auto">
                                    {navGroups.map((g, gi) => (
                                        <div key={gi}>
                                            {g.title && <div className="px-4 pt-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{g.title}</div>}
                                            <div className="space-y-1.5">
                                                {g.ids.map(id => { const item = navItems.find(n => n.id === id); return (
                                                    <button
                                                        key={item.id}
                                                        onClick={() => { if (item.id === 'gaokao') startQuiz('gaokao'); else setTab(item.id); }}
                                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-semibold ${((tab === item.id) || (tab === 'gaokaoquiz' && item.id === 'gaokao')) ? 'nav-item active' : 'nav-item'}`}
                                                    >
                                                        {item.icon}
                                                        <span>{item.label}</span>
                                                    </button>
                                                ); })}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto">
                                    {streakDays > 0 && (
                                        <div className="flex items-center gap-2 px-4 py-2.5 mb-2 rounded-2xl bg-orange-50 border border-orange-100">
                                            <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                                            <span className="text-xs font-bold text-orange-600">连续学习 {streakDays} 天 · 累计 {totalCheckinDays} 天</span>
                                        </div>
                                    )}
                                    <div className="flex gap-2 mb-2">
                                        <button onClick={exportUserData} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all font-semibold"><Download className="w-3.5 h-3.5" />导出数据</button>
                                        <button onClick={() => importFileRef.current && importFileRef.current.click()} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all font-semibold"><Upload className="w-3.5 h-3.5" />导入恢复</button>
                                    </div>
                                    <input ref={importFileRef} type="file" accept=".json,application/json" onChange={importUserData} className="hidden" />
                                    <button onClick={() => { setIsLoggedIn(false); setCurrentUser(''); }} className="w-full text-xs text-slate-400 hover:text-slate-600 py-2 mb-2 rounded-xl hover:bg-slate-100 transition-all font-medium">退出登录</button>
                                    <div className="rounded-[24px] card p-4">
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">当前学习</div>
                                        <div className="text-base font-bold text-slate-900 mb-1">{currentBookName}</div>
                                        <div className="text-sm text-slate-500 mb-3">Unit {activeUnit}</div>
                                        <div className="w-full h-2 pbar-track">
                                            <div className="h-full pbar-fill" style={{ width: `${masteryData[unitKey] || 0}%` }} />
                                        </div>
                                        <div className="text-xs text-slate-500 mt-2">掌握度：{masteryData[unitKey] || 0}%</div>
                                    </div>
                                </div>
                            </aside>

                            <section className="flex-1 min-w-0">
                                <div className="lg:hidden sticky top-3 z-40 mb-4">
                                    <div className="rounded-[24px] bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_8px_30px_rgba(15,23,42,0.06)] px-4 py-3 flex items-center justify-between">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-2 rounded-xl shadow-md shadow-blue-500/20">
                                                <GraduationCap className="w-5 h-5 text-white" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="font-bold text-slate-900 truncate">糖糖提分通</div>
                                                <div className="text-xs text-slate-500 truncate">{currentBookName} · Unit {activeUnit}{currentUser ? ` · ${currentUser === 'tangtang' ? '糖糖' : currentUser === 'mama' ? '妈妈' : currentUser === 'admin' ? '管理员' : '爸爸'}` : ''}</div>
                                            </div>
                                        </div>
                                        <button onClick={() => setSidebarOpen(true)} className="w-10 h-10 rounded-xl bg-slate-100/80 border border-slate-200 flex items-center justify-center">
                                            <Menu className="w-5 h-5 text-slate-700" />
                                        </button>
                                    </div>
                                </div>

                                {sidebarOpen && (
                                    <div className="lg:hidden fixed inset-0 z-50">
                                        <div className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                                        <div className="absolute left-0 top-0 h-full w-[84%] max-w-[320px] bg-white rounded-r-[28px] shadow-2xl p-4 overflow-y-auto">
                                            <div className="flex items-center justify-between mb-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-2.5 rounded-2xl"><GraduationCap className="w-5 h-5 text-white" /></div>
                                                    <div>
                                                        <h2 className="font-bold text-slate-900">糖糖提分通</h2>
                                                        <p className="text-xs text-slate-500">学习导航</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSidebarOpen(false)} className="w-10 h-10 rounded-xl bg-slate-100/80 border border-slate-200 flex items-center justify-center"><X className="w-5 h-5 text-slate-700" /></button>
                                            </div>

                                            <div className="space-y-3 mb-5">
                                                <div className="relative">
                                                    <select value={activeBookId} onChange={(e) => { setActiveBookId(e.target.value); setActiveUnit(1); if (tab === 'quiz' || tab === 'gaokaoquiz') setTab('notes'); setSidebarOpen(false); }} className="w-full bg-white/80 border border-slate-200 font-semibold rounded-2xl pl-4 pr-10 py-3 outline-none shadow-sm">
                                                        {SYLLABUS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                                                    </select>
                                                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                                </div>
                                                <div className="relative">
                                                    <select value={activeUnit} onChange={(e) => { setActiveUnit(Number(e.target.value)); if (tab === 'quiz' || tab === 'gaokaoquiz') setTab('notes'); setSidebarOpen(false); }} className="w-full bg-white/80 border border-slate-200 font-semibold rounded-2xl pl-4 pr-10 py-3 outline-none shadow-sm">
                                                        {[1,2,3,4,5].map((u) => <option key={u} value={u}>Unit {u}</option>)}
                                                    </select>
                                                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                                </div>
                                            </div>

                                            <div>
                                                {navGroups.map((g, gi) => (
                                                    <div key={gi}>
                                                        {g.title && <div className="px-4 pt-3 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{g.title}</div>}
                                                        <div className="space-y-1.5">
                                                            {g.ids.map(id => { const item = navItems.find(n => n.id === id); return (
                                                                <button
                                                                    key={item.id}
                                                                    onClick={() => { if (item.id === 'gaokao') startQuiz('gaokao'); else setTab(item.id); setSidebarOpen(false); }}
                                                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-semibold ${((tab === item.id) || (tab === 'gaokaoquiz' && item.id === 'gaokao')) ? 'nav-item active' : 'nav-item'}`}
                                                                >
                                                                    {item.icon}
                                                                    <span>{item.label}</span>
                                                                </button>
                                                            ); })}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-5 pt-4 border-t border-slate-100">
                                                {streakDays > 0 && (
                                                    <div className="flex items-center gap-2 px-4 py-2.5 mb-2 rounded-2xl bg-orange-50 border border-orange-100">
                                                        <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                                                        <span className="text-xs font-bold text-orange-600">连续学习 {streakDays} 天 · 累计 {totalCheckinDays} 天</span>
                                                    </div>
                                                )}
                                                <div className="flex gap-2 mb-2">
                                                    <button onClick={exportUserData} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 py-2 rounded-xl bg-slate-50 active:bg-slate-100 font-semibold"><Download className="w-3.5 h-3.5" />导出数据</button>
                                                    <button onClick={() => importFileRef.current && importFileRef.current.click()} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-500 py-2 rounded-xl bg-slate-50 active:bg-slate-100 font-semibold"><Upload className="w-3.5 h-3.5" />导入恢复</button>
                                                </div>
                                                <button onClick={() => { setIsLoggedIn(false); setCurrentUser(''); setSidebarOpen(false); }} className="w-full text-xs text-slate-400 py-2 rounded-xl active:bg-slate-100 font-medium">退出登录</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="rounded-[30px] bg-white/70 backdrop-blur-xl border border-white/70 shadow-[0_8px_30px_rgba(15,23,42,0.05)] px-3 py-3 mb-5">
                                    <div className="flex items-center justify-between gap-3 flex-wrap">
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 mb-1">Learning Center</div>
                                            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">{currentTabLabel}</h2>
                                        </div>
                                        <div className="hidden md:flex p-1 bg-slate-100/80 rounded-[18px] overflow-x-auto no-scrollbar shadow-inner">
                                            {navItems.map((t) => (
                                                <button
                                                    key={t.id}
                                                    onClick={() => { if (t.id === 'gaokao') startQuiz('gaokao'); else setTab(t.id); }}
                                                    className={`flex-none flex items-center justify-center gap-1.5 min-w-[92px] px-4 py-2.5 rounded-[14px] transition-all ${((tab === t.id) || (tab === 'gaokaoquiz' && t.id === 'gaokao')) ? 'bg-white text-blue-500 shadow-sm font-bold' : 'text-slate-500 font-semibold active:bg-slate-300/50'}`}
                                                >
                                                    {t.icon}
                                                    <span className="text-sm tracking-wide">{t.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    {['notes', 'vocab', 'grammarfill', 'cloze', 'seven', 'reading', 'cards'].includes(tab) && (
                                        <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-100/80">
                                            <button onClick={() => gotoFlatUnit(flatUnitIndex - 1)} disabled={flatUnitIndex <= 0} className="flex items-center gap-1 px-3 py-2 rounded-xl text-[13px] font-bold text-slate-500 bg-slate-100/70 active:bg-slate-200 disabled:opacity-30 transition-colors">
                                                <ChevronRight className="w-3.5 h-3.5 rotate-180" />上一单元
                                            </button>
                                            <span className="text-[13px] font-bold text-slate-700 truncate">{currentBookName} · Unit {activeUnit}</span>
                                            <button onClick={() => gotoFlatUnit(flatUnitIndex + 1)} disabled={flatUnitIndex >= SYLLABUS.length * 5 - 1} className="flex items-center gap-1 px-3 py-2 rounded-xl text-[13px] font-bold text-slate-500 bg-slate-100/70 active:bg-slate-200 disabled:opacity-30 transition-colors">
                                                下一单元<ChevronRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <main className={storageError && !storageWarnHidden ? 'pb-72 lg:pb-52' : 'pb-28 lg:pb-10'}>{unitActionNotice}<div key={tab} className="page-enter">{renderMainContent()}</div></main>
                                {/* 写入失败提示：固定浮在底部导航上方，滚到页面任何位置都能看到 */}
                                {storageError && !storageWarnHidden && (
                                    <div className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-[75] w-[92vw] md:max-w-md p-4 rounded-2xl bg-rose-50 border border-rose-200 shadow-xl" role="alert">
                                        <p className="text-[13px] font-bold text-rose-700">⚠️ 学习记录没能保存到本设备</p>
                                        <p className="text-[12px] text-rose-700/80 font-medium mt-1 leading-relaxed">
                                            {storageError.kind === 'quota'
                                                ? '浏览器存储空间已满，刚才的进度只留在当前页面里，刷新或关闭就会丢。请先导出备份，再清理手机/浏览器空间。'
                                                : '浏览器不允许本站保存数据（可能开了无痕/隐私模式），刚才的进度只留在当前页面里，关闭就会丢。请先导出备份，或换普通模式打开。'}
                                        </p>
                                        <div className="flex gap-2 mt-3">
                                            <button onClick={exportUserData} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500 text-white text-[12px] font-bold active:scale-95 transition-transform"><Download className="w-3.5 h-3.5" />立即导出备份</button>
                                            <button onClick={() => setStorageWarnHidden(true)} className="px-3.5 py-2 rounded-xl bg-white/80 text-rose-700 text-[12px] font-bold active:bg-white">知道了</button>
                                        </div>
                                    </div>
                                )}
                                {audioTip && (
                                    <div onClick={() => setAudioTip(null)} className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-[70] px-4 py-3 rounded-2xl bg-slate-900/95 text-white text-[12px] font-bold shadow-xl max-w-[90vw] md:max-w-md leading-relaxed cursor-pointer">
                                        🔇 {audioTip}
                                    </div>
                                )}
                                {dossier && (() => {
                                    // ── 一词一档：这个词的记忆等级、错题史、搭配例句、她自己的造句 ──
                                    const { word: dw, unitKey: dk } = dossier;
                                    const rec = vocabData[vocabKey(dk, dw.w)];
                                    const box = rec?.box || 0;
                                    const ladder = box > 0 ? VOCAB_LADDER[Math.min(box, 5) - 1] : null;
                                    const relMistakes = mistakeBank.filter(m => m.unitKey === dk && `${m.q} ${m.correctOpt || ''}`.toLowerCase().includes(dw.w.toLowerCase()));
                                    const mySents = mySentences.filter(s => s.w === dw.w);
                                    return (
                                        <div className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-slate-900/40 p-0 md:p-6" onClick={() => setDossier(null)}>
                                            <div className="bg-white w-full md:max-w-md rounded-t-[28px] md:rounded-[28px] p-6 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                                                <div className="flex items-start justify-between gap-3 mb-3">
                                                    <div>
                                                        <p className="text-2xl font-black tracking-tight cursor-pointer inline-flex items-center gap-2" onClick={(e) => playAudio(dw.w, e)}>{dw.w} <Volume2 className="w-4 h-4 text-slate-300" /></p>
                                                        <p className="text-[13px] font-semibold text-slate-500 mt-0.5">{dw.m}</p>
                                                    </div>
                                                    <button onClick={() => setDossier(null)} className="p-2 text-slate-300 active:text-slate-500 shrink-0"><X className="w-5 h-5" /></button>
                                                </div>
                                                <div className="flex items-center gap-2 mb-4 flex-wrap">
                                                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${box >= 4 ? 'bg-emerald-100 text-emerald-700' : box >= 1 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                                                        {box > 0 ? `记忆盒 ${box}/5 · ${ladder.label}关` : '还没开始练'}
                                                    </span>
                                                    {rec && (rec.seen || 0) > 0 && <span className="text-[11px] font-bold text-slate-400">练过 {rec.seen} 次</span>}
                                                    {relMistakes.length > 0 && <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-600">错过 {relMistakes.length} 题</span>}
                                                </div>
                                                {dw.d && <div className="p-3.5 bg-purple-50/60 rounded-2xl mb-2.5"><div className="text-[10px] font-bold text-purple-500 mb-1">搭配 / 用法</div><p className="text-[13px] font-semibold text-slate-700">{dw.d}</p></div>}
                                                {dw.ex && <div className="p-3.5 bg-slate-50 rounded-2xl mb-2.5 cursor-pointer" onClick={(e) => playAudio(dw.ex, e)}><div className="text-[10px] font-bold text-slate-400 mb-1">🔊 例句</div><p className="text-[13px] font-semibold text-slate-700">{dw.ex}</p>{dw.exCn && <p className="text-[12px] text-slate-400 mt-0.5">{dw.exCn}</p>}</div>}
                                                {mySents.length > 0 && <div className="p-3.5 bg-emerald-50/60 rounded-2xl mb-2.5"><div className="text-[10px] font-bold text-emerald-600 mb-1">✍️ 我写的句子</div>{mySents.map(s => <p key={s.at} className="text-[13px] font-semibold text-slate-700">{s.s}</p>)}</div>}
                                                {relMistakes.slice(0, 2).map(m => <div key={m.id} className="p-3.5 bg-rose-50/60 rounded-2xl mb-2.5"><div className="text-[10px] font-bold text-rose-500 mb-1">相关错题</div><p className="text-[12px] font-medium text-slate-600 leading-relaxed">{m.q.length > 80 ? m.q.slice(0, 80) + '…' : m.q}</p></div>)}
                                                <div className="flex gap-2 mt-4">
                                                    <button onClick={() => { setDossier(null); startSimilarPractice({ kind: 'word', key: `词汇::${dw.w}`, label: dw.w, unitKey: dk, data: dw }, []); }} className="flex-1 py-3.5 bg-purple-500 text-white rounded-2xl font-bold text-[13px] active:scale-95 transition-transform">单练这个词</button>
                                                    <button onClick={() => { setDossier(null); gotoUnit(dk, 'chunks'); }} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-[13px] active:bg-slate-200">去词块工坊</button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </section>
                        </div>
                    </div>

                    {/* 手机底部导航：高频五入口，拇指可及；其余功能走右上角菜单 */}
                    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 backdrop-blur-xl border-t border-slate-200/70 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
                        <div className="flex items-stretch justify-around max-w-xl mx-auto">
                            {[
                                { id: 'today', label: '今日', icon: <CheckCircle2 className="w-5 h-5" /> },
                                { id: 'vocab', label: '单词', icon: <Brain className="w-5 h-5" /> },
                                { id: 'grammarfill', label: '语法', icon: <Zap className="w-5 h-5" /> },
                                { id: 'reading', label: '阅读', icon: <Book className="w-5 h-5" /> },
                                { id: 'mistakes', label: '错题', icon: <AlertCircle className="w-5 h-5" /> },
                            ].map(item => (
                                <button key={item.id} onClick={() => setTab(item.id)} className={`flex-1 flex flex-col items-center gap-0.5 pt-2 pb-1.5 transition-colors ${tab === item.id ? 'text-indigo-600' : 'text-slate-400 active:text-slate-600'}`}>
                                    <span className={`px-4 py-1 rounded-full transition-all duration-300 ${tab === item.id ? 'bg-indigo-100/90 shadow-sm shadow-indigo-200/60' : 'bg-transparent'}`}>{item.icon}</span>
                                    <span className={`text-[10px] tracking-wide ${tab === item.id ? 'font-bold' : 'font-semibold'}`}>{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </nav>
                </div>
            );
        };

const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
    
