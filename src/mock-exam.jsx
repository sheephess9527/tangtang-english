import { getUnitData, loadUnits } from './unit-data.js';

const { useCallback, useEffect, useRef, useState } = React;

const PLANS = [
    { minutes: 10, grammar: 3, cloze: 4 },
    { minutes: 15, grammar: 6, cloze: 8 },
    { minutes: 20, grammar: 10, cloze: 15 },
];
const LETTERS = 'ABCDEFG';
export const normalizeGrammarAnswer = value => value.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
export const mockQuestionKey = (unitKey, itemId) => unitKey + ':' + itemId;
const isAnswered = value => typeof value === 'number' || Boolean(value?.trim());
const correctText = item => item.options ? item.options[item.correct] : item.accepted[0];

function makeSections(unit, plan) {
    const { grammarFill, cloze, reading, seven } = unit;
    return [
        { kind: 'grammar', label: '语法填空', color: 'bg-indigo-100 text-indigo-700', passage: grammarFill, count: plan.grammar,
            items: grammarFill.blanks.map(({ hint, ans, tag }) => ({ hint, accepted: ans, explanation: tag })) },
        { kind: 'cloze', label: '完形填空', color: 'bg-teal-100 text-teal-700', passage: cloze, count: plan.cloze,
            items: cloze.qs.map(({ opts, ans, rat }) => ({ options: opts, correct: ans, explanation: rat })) },
        { kind: 'reading', label: '阅读理解', color: 'bg-sky-100 text-sky-700', passage: reading, count: reading.qs.length,
            items: reading.qs.map(({ q, opts, ans, rat }) => ({ prompt: q, options: opts, correct: ans, explanation: rat })) },
        { kind: 'seven', label: '七选五', color: 'bg-fuchsia-100 text-fuchsia-700', passage: seven, count: seven.ans.length,
            items: seven.ans.map((correct, index) => ({ options: seven.options, correct, explanation: seven.rats[index] })) },
    ].map(section => ({ ...section, items: section.items.map((item, index) => ({
        ...item,
        id: section.kind + '-' + (index + 1),
        prompt: item.prompt || '第 ' + (index + 1) + ' 空',
    })) }));
}

function formatPassage(section, fill) {
    return section.passage.text.replace(/\{(\d+)\}/g, (_, n) => fill(section.items[Number(n) - 1], Number(n)));
}

function gradeExam(exam, answers, timedOut) {
    const mistakes = [];
    let score = 0;
    let total = 0;
    let unanswered = 0;
    const sections = exam.sections.map(section => {
        const rows = section.items.slice(0, section.count).map(item => {
            const answer = answers[item.id];
            const answered = isAnswered(answer);
            const correct = answered && (item.options
                ? answer === item.correct
                : item.accepted.some(expected => normalizeGrammarAnswer(answer) === normalizeGrammarAnswer(expected)));
            const wrongOpt = answered ? (item.options ? item.options[answer] : answer.trim()) : '';
            const expected = item.options ? correctText(item) : item.accepted.join(' / ');
            total++;
            if (correct) score++;
            if (!answered) unanswered++;
            if (answered && !correct) {
                mistakes.push({
                    mockKey: mockQuestionKey(exam.unitKey, item.id),
                    unitKey: exam.unitKey,
                    q: section.passage.title + ' · ' + item.prompt,
                    context: formatPassage(section, blank => blank === item ? '_____' : correctText(blank)),
                    wrongOpt,
                    correctOpt: correctText(item),
                    ...(item.options ? { opts: item.options } : {}),
                    rat: item.explanation,
                });
            }
            return { ...item, answered, correct, wrongOpt, expected };
        });
        return { ...section, rows };
    });
    return { unitKey: exam.unitKey, sections, score, total, unanswered, mistakes, timedOut };
}

const primary = 'rounded-xl bg-indigo-600 px-4 py-2.5 font-bold text-white hover:bg-indigo-700 disabled:opacity-50';
const secondary = 'rounded-xl bg-slate-100 px-4 py-2.5 font-bold text-slate-700 hover:bg-slate-200';
const passageClass = 'whitespace-pre-wrap break-words text-[15px] font-medium leading-loose text-slate-700';

function ExamSection({ section, answers, setAnswer }) {
    const shown = section.items.slice(0, section.count);
    const hasSharedOptions = section.kind === 'seven';
    return (
        <div className="space-y-4">
            <div className="card-lg p-4 sm:p-6">
                <span className={'inline-block rounded-lg px-2.5 py-1 text-xs font-bold ' + section.color}>{section.label}</span>
                <h3 className="mb-3 mt-2 text-lg font-bold" lang="en">{section.passage.title}</h3>
                {section.count < section.items.length && <p className="mb-2 text-sm text-slate-600">只需作答有编号的空，其余已填好。</p>}
                <p className={passageClass} lang="en">{formatPassage(section, (item, n) => n <= section.count ? '[' + n + '] _____' : correctText(item))}</p>
            </div>
            {hasSharedOptions && (
                <div className="card-lg p-4 sm:p-6">
                    <p className="mb-3 text-sm font-bold">每个选项只用一次，有两个多余选项。</p>
                    <ol className="space-y-2 text-sm" lang="en">
                        {section.passage.options.map((option, index) => <li key={index}><b>{LETTERS[index]}.</b> {option}</li>)}
                    </ol>
                </div>
            )}
            {shown.map((item, index) => {
                const value = answers[item.id];
                if (section.kind === 'grammar' || hasSharedOptions) {
                    const label = section.label + ' · ' + item.prompt;
                    return (
                        <label key={item.id} className="card flex flex-wrap items-center justify-between gap-2 p-3 sm:px-5">
                            <span className="text-sm font-bold">{label}{item.hint && <span className="ml-2 text-slate-500" lang="en">({item.hint})</span>}</span>
                            {hasSharedOptions ? (
                                <select value={value ?? ''} onChange={event => setAnswer(item.id, event.target.value === '' ? '' : Number(event.target.value))}
                                    className="rounded-xl border border-slate-300 bg-white px-2 py-2 text-base">
                                    <option value="">未选</option>
                                    {item.options.map((_, option) => (
                                        <option key={option} value={option} disabled={shown.some(other => other.id !== item.id && answers[other.id] === option)}>{LETTERS[option]}</option>
                                    ))}
                                </select>
                            ) : (
                                <input type="text" value={value ?? ''} onChange={event => setAnswer(item.id, event.target.value)}
                                    autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={120}
                                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base sm:w-44" />
                            )}
                        </label>
                    );
                }
                return (
                    <fieldset key={item.id} className="card-lg min-w-0 space-y-2 p-4 sm:p-5">
                        <legend className="max-w-full break-words px-2 text-sm font-bold" lang={section.kind === 'reading' ? 'en' : undefined}>
                            {section.kind === 'reading' ? (index + 1) + '. ' + item.prompt : item.prompt}
                        </legend>
                        {item.options.map((option, oi) => (
                            <label key={oi} className={'flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2.5 text-sm ' +
                                (value === oi ? 'border-indigo-400 bg-indigo-50 text-indigo-800' : 'border-slate-200 hover:bg-slate-50')}>
                                <input type="radio" name={'mock-' + item.id} checked={value === oi} onChange={() => setAnswer(item.id, oi)}
                                    className="mt-0.5 shrink-0 accent-indigo-600" />
                                <span className="break-words" lang="en"><b>{LETTERS[oi]}.</b> {option}</span>
                            </label>
                        ))}
                    </fieldset>
                );
            })}
        </div>
    );
}

function ExamResult({ result, heading, onReset, onOpenMistakes }) {
    const accuracy = Math.round(result.score / result.total * 100);
    return (
        <div className="space-y-4">
            <div className="card-lg p-5 sm:p-7">
                <p className="text-sm font-bold text-indigo-700">{result.unitKey} · {result.timedOut ? '时间到，已自动交卷' : '已交卷'}</p>
                <h2 ref={heading} tabIndex={-1} className="mt-2 text-2xl font-bold">模考结果</h2>
                <p className="mt-3 text-lg font-bold">得分 {result.score}/{result.total} · 正确率 {accuracy}%</p>
                <p className="mt-2 text-sm text-slate-600">未作答 {result.unanswered} 题，计 0 分；每题 1 分，仅反映这套练习。</p>
                <p className="mt-1 text-sm text-slate-600">{result.mistakes.length
                    ? '已将 ' + result.mistakes.length + ' 道答错题加入或更新到错题库。'
                    : '本次没有答错的题需要同步。'}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={onReset} className={primary}>返回模考设置</button>
                    <button type="button" onClick={onOpenMistakes} className={secondary}>打开错题库</button>
                </div>
            </div>
            {result.sections.map(section => (
                <section key={section.kind} className="card-lg p-4 sm:p-6">
                    <h3 className="text-lg font-bold">{section.label}解析 · {section.rows.filter(row => row.correct).length}/{section.rows.length}</h3>
                    <details className="mt-2 text-sm text-slate-600">
                        <summary className="cursor-pointer font-semibold">查看文章</summary>
                        <p className={passageClass} lang="en">{formatPassage(section, item => correctText(item))}</p>
                    </details>
                    <ol className="mt-4 space-y-3">
                        {section.rows.map(row => (
                            <li key={row.id} className="break-words rounded-xl bg-slate-50 p-3 text-sm">
                                <p className="font-bold">{row.prompt} · <span className={row.correct ? 'text-emerald-700' : 'text-rose-700'}>{row.correct ? '正确' : row.answered ? '答错' : '未作答'}</span></p>
                                {section.kind === 'reading' && (
                                    <ul className="mt-2 space-y-1 text-slate-600" lang="en">
                                        {row.options.map((option, i) => <li key={i}><b>{LETTERS[i]}.</b> {option}</li>)}
                                    </ul>
                                )}
                                {row.answered && <p className="mt-1 text-slate-600">你的答案：<span lang="en">{row.wrongOpt}</span></p>}
                                <p className="mt-1 text-emerald-800">正确答案：<span lang="en">{row.expected}</span></p>
                                <p className="mt-1 leading-relaxed text-slate-700">解析：{row.explanation}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            ))}
        </div>
    );
}

export function MockExam({ visible, unitKey, onMistakes, onOpenMistakes }) {
    const [minutes, setMinutes] = useState(10);
    const [loading, setLoading] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);
    const [exam, setExam] = useState(null);
    const [answers, setAnswers] = useState({});
    const [sectionIndex, setSectionIndex] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [result, setResult] = useState(null);
    const heading = useRef(null);
    const activeExam = useRef(null);
    const latestAnswers = useRef({});

    const focusTop = () => {
        window.scrollTo(0, 0);
        heading.current?.focus({ preventScroll: true });
    };
    useEffect(() => {
        if (visible) focusTop();
    }, [visible, exam, result, sectionIndex]);

    const finish = useCallback((attempt, timedOut) => {
        if (activeExam.current !== attempt) return;
        activeExam.current = null;
        const next = gradeExam(attempt, latestAnswers.current, timedOut);
        if (next.mistakes.length) onMistakes(next.mistakes);
        setResult(next);
        setExam(null);
    }, [onMistakes]);

    useEffect(() => {
        if (!exam) return;
        const tick = () => {
            const remaining = Math.max(0, Math.ceil((exam.deadline - Date.now()) / 1000));
            setSeconds(remaining);
            if (remaining === 0) finish(exam, true);
        };
        const warnOnUnload = event => {
            if (activeExam.current !== exam) return;
            event.preventDefault();
            event.returnValue = '';
        };
        tick();
        const timer = window.setInterval(tick, 250);
        window.addEventListener('focus', tick);
        window.addEventListener('beforeunload', warnOnUnload);
        document.addEventListener('visibilitychange', tick);
        return () => {
            window.clearInterval(timer);
            window.removeEventListener('focus', tick);
            window.removeEventListener('beforeunload', warnOnUnload);
            document.removeEventListener('visibilitychange', tick);
        };
    }, [exam, finish]);

    const start = async () => {
        if (loading || activeExam.current) return;
        setLoading(true);
        setLoadFailed(false);
        try {
            await loadUnits([unitKey]);
            const sections = makeSections(getUnitData(unitKey), PLANS.find(plan => plan.minutes === minutes));
            const next = { unitKey, sections, deadline: Date.now() + minutes * 60000 };
            activeExam.current = next;
            latestAnswers.current = {};
            setAnswers({});
            setSectionIndex(0);
            setSeconds(minutes * 60);
            setExam(next);
        } catch {
            setLoadFailed(true);
        } finally {
            setLoading(false);
        }
    };

    const setAnswer = (id, value) => {
        if (!exam || activeExam.current !== exam) return;
        if (Date.now() >= exam.deadline) {
            finish(exam, true);
            return;
        }
        const next = { ...latestAnswers.current, [id]: value };
        latestAnswers.current = next;
        setAnswers(next);
    };

    if (!visible) return null;

    let content;
    if (result) {
        content = <ExamResult result={result} heading={heading} onReset={() => setResult(null)} onOpenMistakes={onOpenMistakes} />;
    } else if (exam) {
        const total = exam.sections.reduce((n, section) => n + section.count, 0);
        const count = Object.values(answers).filter(isAnswered).length;
        const submit = () => {
            if (Date.now() >= exam.deadline) return finish(exam, true);
            if (count < total && !window.confirm('还有 ' + (total - count) + ' 题未作答，确定交卷？')) return;
            finish(exam, Date.now() >= exam.deadline);
        };
        const time = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
        content = (
            <div className="space-y-4">
                <div className="card-lg sticky top-20 z-20 space-y-2 bg-white p-3 sm:p-4 lg:top-5">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                        <div>
                            <h2 ref={heading} tabIndex={-1} className="font-bold">限时模考 · {exam.unitKey}</h2>
                            <p className="text-xs text-slate-600">已答 {count}/{total} 题</p>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-4">
                            <span role="timer" aria-label="剩余时间" className={'flex items-center gap-1 rounded-lg px-2 py-1.5 text-base font-bold tabular-nums ' +
                                (seconds <= 60 ? 'bg-rose-100 text-rose-800' : 'bg-indigo-50 text-indigo-800')}>
                                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                                {time}
                            </span>
                            <button type="button" className={primary + ' text-sm'} onClick={submit}>交卷</button>
                        </div>
                    </div>
                    <nav aria-label="模考题型" className="grid grid-cols-4 gap-1">
                        {exam.sections.map((section, index) => (
                            <button type="button" key={section.kind} aria-current={index === sectionIndex ? 'step' : undefined}
                                onClick={() => setSectionIndex(index)}
                                className={'rounded-lg px-1 py-2 text-xs font-bold ' + (index === sectionIndex ? section.color : 'bg-slate-50 text-slate-600 hover:bg-slate-100')}>
                                <span className="block">{section.label}</span>
                                <span>{section.items.slice(0, section.count).filter(item => isAnswered(answers[item.id])).length}/{section.count}</span>
                            </button>
                        ))}
                    </nav>
                </div>
                <ExamSection key={sectionIndex} section={exam.sections[sectionIndex]} answers={answers} setAnswer={setAnswer} />
                {sectionIndex < exam.sections.length - 1 && (
                    <button type="button" className={primary + ' w-full'} onClick={() => setSectionIndex(sectionIndex + 1)}>下一题型：{exam.sections[sectionIndex + 1].label}</button>
                )}
            </div>
        );
    } else {
        content = (
            <div className="card-lg p-5 sm:p-8">
                <p className="mb-2 text-xs font-bold text-indigo-700">综合训练 · {unitKey}</p>
                <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold">限时模考</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">用当前单元的语法填空、完形填空、阅读理解和七选五练节奏。</p>
                <fieldset disabled={loading} className="mt-5 grid grid-cols-3 gap-2">
                    <legend className="mb-2 text-sm font-bold">选择时长</legend>
                    {PLANS.map(plan => (
                        <label key={plan.minutes} className={'flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 text-center text-sm sm:p-3 ' +
                            (minutes === plan.minutes ? 'border-indigo-400 bg-indigo-50 text-indigo-800' : 'border-slate-200 hover:bg-slate-50')}>
                            <input type="radio" name="mock-duration" checked={minutes === plan.minutes} onChange={() => setMinutes(plan.minutes)}
                                className="accent-indigo-600" />
                            <span className="font-bold">{plan.minutes} 分钟</span>
                            <span className="text-xs">{plan.grammar + plan.cloze + 9} 题</span>
                        </label>
                    ))}
                </fieldset>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">到时自动交卷；切换板块不暂停。刷新、关闭页面或退出登录不会保留未交卷的答案。答错的题会自动加入错题库。</p>
                {loadFailed && <p role="alert" className="mt-3 text-sm font-bold text-rose-700">题库加载失败，未开始计时。请联网后重试。</p>}
                {loading && <p role="status" className="mt-3 text-sm text-slate-600">正在加载题库，还未开始计时…</p>}
                <button type="button" disabled={loading} onClick={start} className={primary + ' mt-4 w-full sm:w-auto'}>{loadFailed ? '重试加载题库' : '开始模考'}</button>
            </div>
        );
    }

    return <div className="mx-auto max-w-3xl">{content}</div>;
}
