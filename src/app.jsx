import { getUnitData, getUnitQuestions, loadUnits, resolveUnitKey, unitKeys } from './unit-data.js';
import { MockExam, mockQuestionKey, normalizeGrammarAnswer } from './mock-exam.jsx';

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
        const Clock = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></SvgIcon>;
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
            const gf = getUnitData(unitKey)?.grammarFill;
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
            const gf = getUnitData(unitKey)?.grammarFill;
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
            const passage = getUnitData(unitKey)?.grammarFill;
            const [answers, setAnswers] = useState(() => Array(10).fill(''));
            const [graded, setGraded] = useState(false);

            useEffect(() => { setAnswers(Array(10).fill('')); setGraded(false); }, [unitKey]);

            if (!passage) {
                return <div className="text-center p-10 card-lg text-slate-400 font-medium">本单元的语法填空正在制作中，敬请期待。</div>;
            }

            // 归一化：大小写/多空格/iOS 智能标点的弯撇号（doesn't 的直撇号会被键盘打成弯的）
            const isRight = (i) => passage.blanks[i].ans.some(a => normalizeGrammarAnswer(a) === normalizeGrammarAnswer(answers[i] || ''));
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
            const data = getUnitData(unitKey)?.reading;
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
            const data = getUnitData(unitKey)?.cloze;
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
            const data = getUnitData(unitKey)?.seven;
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
            const syncMockMistakes = (mistakes) => {
                const ts = Date.now();
                const cards = mistakes.map(card => ({
                    ...card, id: 'mock:' + card.mockKey, ts, srsBox: 1, srsDue: ts + 3 * SRS_DAY, cleared: false, lapses: 1,
                }));
                const byKey = new Map(cards.map(card => [card.mockKey, card]));
                setMistakeBank(prev => {
                    const existing = new Set(prev.map(card => card.mockKey));
                    return [...cards.filter(card => !existing.has(card.mockKey)), ...prev.map(card => {
                        const next = byKey.get(card.mockKey);
                        return next ? { ...card, ...next, clearedAt: null, lapses: (card.lapses || 1) + 1 } : card;
                    })];
                });
            };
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
                if (m.mockKey && Array.isArray(m.opts)) {
                    opts = shuffle([...m.opts]);
                    ans = opts.indexOf(m.correctOpt);
                } else if (origQ) {
                    opts = shuffle([...origQ.opts]);
                    ans = opts.indexOf(origQ.opts[origQ.ans]);
                } else {
                    opts = shuffle([m.correctOpt, m.wrongOpt]);
                    ans = opts.indexOf(m.correctOpt);
                }
                return { q: m.q, opts, ans, rat: m.rat, context: m.context, source: m.mockKey ? undefined : 'AI生成', mistakeId: m.id };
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
                        if (m.context) lines.push(`      原文：${m.context.replace(/\n/g, '\n      ')}`);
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
                const originalKeys = new Set(ms.map(m => m.mockKey));
                ms.forEach(m => {
                    const p = mistakePointOf(m);
                    if (p.kind !== 'unit' && !seenP.has(p.key)) { seenP.add(p.key); pts.push(p); }
                });
                let qs = [];
                pts.slice(0, 4).forEach(p => { qs = qs.concat(pointVariantQs(p, originalKeys).slice(0, 2)); });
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
                const gfDb = ud?.grammarFill;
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
            const pointVariantQs = (point, originalKeys) => {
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
                    (point.fillIdxs || [])
                        .filter(i => !originalKeys.has(mockQuestionKey(point.unitKey, 'grammar-' + (i + 1))))
                        .slice(0, 3).forEach(i => qs.push(buildGrammarAppQ(point.unitKey, i)));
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
            const startSimilarPractice = (point, groupMistakes = []) => {
                const qs = pointVariantQs(point, new Set(groupMistakes.map(m => m.mockKey)));
                if (qs.length === 0) {
                    // 待归类/生成失败：退回重练这组错题原题
                    if (groupMistakes.length) startMistakeQuiz(groupMistakes);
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
                { id: 'mockexam', label: '限时模考', icon: <Clock className="w-4 h-4" /> },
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
                { title: '练一练', ids: ['vocab', 'listening', 'grammarfill', 'cloze', 'seven', 'reading', 'mockexam', 'gaokao'] },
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
                if (isUnitQuiz || ['today', 'notes', 'vocab', 'chunks', 'listening', 'cards', 'grammarfill', 'reading', 'cloze', 'seven'].includes(tab)) {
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
                                    {quizArr[qIdx]?.context && <p lang="en" className="mb-4 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-sm leading-relaxed">{quizArr[qIdx].context}</p>}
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
                                                                    {m.context && <p lang="en" className="mb-3 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-3 text-sm leading-relaxed">{m.context}</p>}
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
                                        <button aria-label="打开学习菜单" onClick={() => setSidebarOpen(true)} className="w-10 h-10 rounded-xl bg-slate-100/80 border border-slate-200 flex items-center justify-center">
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

                                <main className={storageError && !storageWarnHidden ? 'pb-72 lg:pb-52' : 'pb-28 lg:pb-10'}>
                                    {unitActionNotice}
                                    <div key={tab} className="page-enter">{renderMainContent()}</div>
                                    <MockExam key={userPrefix} visible={tab === 'mockexam'} unitKey={unitKey} onMistakes={syncMockMistakes} onOpenMistakes={() => setTab('mistakes')} />
                                </main>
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
    
