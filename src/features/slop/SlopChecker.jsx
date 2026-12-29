import { useDeferredValue, useMemo, useState } from 'react'
import Icon from '../../components/Icon'
import useCopyText from '../../hooks/useCopyText'
import { analyze, level, MAX_LENGTH, MIN_LENGTH, toSegments } from './analyze'
import { applyFixes, buildPrompt, getFixes } from './fix'
import { rules } from './rules'
import sample from './sample'

const levelStyle = {
  low: { text: 'text-accent', bar: 'bg-accent' },
  mid: { text: 'text-[#8a5a00]', bar: 'bg-[#d19a2a]' },
  high: { text: 'text-[#a63a1e]', bar: 'bg-[#c8553a]' },
}

function Example({ rule }) {
  return (
    <dl className="mt-3 grid gap-1.5 text-[15px]">
      <div className="flex gap-2"><dt className="shrink-0 font-semibold text-[#a63a1e]">전</dt><dd className="text-muted">{rule.before}</dd></div>
      <div className="flex gap-2"><dt className="shrink-0 font-semibold text-accent">후</dt><dd>{rule.after}</dd></div>
    </dl>
  )
}

function Score({ score, count }) {
  if (score === null) {
    return <p className="font-semibold">{MIN_LENGTH}자 이상 넣으면 점수가 나옵니다.</p>
  }
  const { id, label } = level(score)
  return (
    <>
      <p className="font-semibold">AI 글투 점수</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <span className={`text-5xl font-bold tracking-[-.04em] tabular-nums ${levelStyle[id].text}`}>{score}</span>
        <span className="text-muted">/ 100</span>
        <span className={`text-lg font-bold ${levelStyle[id].text}`}>{label}</span>
      </p>
      <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-line">
        <div className={`h-full rounded-full ${levelStyle[id].bar}`} style={{ width: `${Math.max(2, score)}%` }} />
      </div>
      <p className="mt-3 text-sm text-muted">
        {count ? `고칠 만한 유형이 ${count}가지 있습니다. ` : '기준을 넘은 표현이 없습니다. '}
        점수가 낮을수록 자연스럽습니다. AI가 썼는지를 판별하는 점수는 아닙니다.
      </p>
    </>
  )
}

function MarkedText({ text, found, active }) {
  const segments = useMemo(() => toSegments(text, found), [text, found])
  return (
    <div role="region" aria-label="표시된 글" tabIndex={0} className="max-h-[32rem] overflow-y-auto rounded-2xl border border-line bg-white p-5 whitespace-pre-wrap">
      {segments.map(({ start, text: part, ids }) =>
        ids.length ? (
          <mark key={start} className={`rounded-sm text-ink ${ids.includes(active) ? 'bg-[#f0b84a]' : 'bg-[#fbe9bf]'}`}>{part}</mark>
        ) : (
          part
        ),
      )}
    </div>
  )
}

export default function SlopChecker() {
  const [text, setText] = useState('')
  const [undo, setUndo] = useState(null)
  const [active, setActive] = useState('')
  const deferred = useDeferredValue(text)
  const result = useMemo(() => analyze(deferred), [deferred])
  const fixes = useMemo(() => getFixes(deferred, result), [deferred, result])
  const copyText = useCopyText(text, { idle: '글 복사' })
  const copyPrompt = useCopyText(buildPrompt(deferred, result), { idle: 'AI 교정 프롬프트 복사' })
  const filled = deferred.trim().length > 0

  const update = next => {
    setText(next)
    setUndo(null)
  }
  const fix = () => {
    setText(applyFixes(deferred, fixes))
    setUndo({ text: deferred, count: fixes.length })
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-card md:p-7">
        <label htmlFor="slop-text" className="text-lg font-bold">검사할 글</label>
        <textarea
          id="slop-text"
          value={text}
          onChange={event => update(event.target.value)}
          maxLength={MAX_LENGTH}
          rows={10}
          placeholder="글을 붙여넣으면 바로 검사합니다."
          className="mt-3 block w-full resize-y rounded-xl border border-[#858f88] bg-white px-4 py-3 text-base placeholder:text-[#6b7280]"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            <span className="tabular-nums">{text.length.toLocaleString('ko-KR')} / {MAX_LENGTH.toLocaleString('ko-KR')}자</span>
            <span className="mx-2" aria-hidden="true">·</span>
            붙여넣은 글은 서버로 보내지 않고 브라우저 안에서만 검사합니다.
          </p>
          <div className="flex gap-2">
            {text ? (
              <button type="button" onClick={() => update('')} className="button button-secondary">지우기</button>
            ) : (
              <button type="button" onClick={() => update(sample)} className="button button-secondary">예문 넣기</button>
            )}
          </div>
        </div>
      </div>

      {filled ? (
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="grid min-w-0 gap-4">
            <div role="status" className="rounded-2xl border border-line bg-white p-5 shadow-card md:p-7">
              <Score score={result.score} count={result.found.length} />
            </div>
            <div className="grid gap-2.5 sm:flex sm:flex-wrap">
              <button type="button" onClick={fix} disabled={!fixes.length} className="button button-primary disabled:cursor-not-allowed disabled:bg-[#5f6f66]">
                {fixes.length ? `${fixes.length}곳 바로 고치기` : '바로 고칠 표현 없음'}
              </button>
              <button type="button" onClick={copyText.copy} className="button button-secondary">
                <Icon name="copy" className="size-4" /><span aria-live="polite">{copyText.label}</span>
              </button>
              <button type="button" onClick={copyPrompt.copy} className="button button-secondary">
                <Icon name="spark" className="size-4" /><span aria-live="polite">{copyPrompt.label}</span>
              </button>
            </div>
            {undo && (
              <p role="status" className="flex flex-wrap items-center justify-between gap-x-4 rounded-xl border border-accent/20 bg-accent/5 px-4 py-2">
                {undo.count}곳을 고쳤습니다.
                <button type="button" onClick={() => update(undo.text)} className="min-h-11 font-semibold text-accent hover:underline">되돌리기</button>
              </p>
            )}
            <p className="text-sm text-muted">
              바로 고치기는 뜻이 바뀌지 않는 표현만 고칩니다. 문장 전체를 다듬으려면 교정 프롬프트를 복사해 쓰시는 AI에 붙여넣으세요.
            </p>
            <MarkedText text={deferred} found={result.found} active={active} />
          </div>

          <section aria-label="고칠 점" className="min-w-0">
            {result.found.length ? (
              <ul className="grid gap-3">
                {result.found.map(({ rule, ranges }) => (
                  <li key={rule.id} className={`rounded-2xl border bg-white p-5 ${active === rule.id ? 'border-accent' : 'border-line'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-bold">{rule.name}</h2>
                      <button
                        type="button"
                        aria-pressed={active === rule.id}
                        onClick={() => setActive(active === rule.id ? '' : rule.id)}
                        className="-my-2 min-h-11 shrink-0 text-sm font-semibold text-accent hover:underline"
                      >
                        {ranges.length}곳 강조
                      </button>
                    </div>
                    <p className="mt-1">{rule.how}</p>
                    <Example rule={rule} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-line bg-white p-5">기준을 넘은 표현이 없습니다.</p>
            )}
          </section>
        </div>
      ) : (
        <section>
          <h2 className="mt-4 text-2xl font-bold">이런 표현을 찾습니다</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {rules.map(rule => (
              <li key={rule.id} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-lg font-bold">{rule.name}</h3>
                <p className="mt-1 text-muted">{rule.how}</p>
                <Example rule={rule} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
