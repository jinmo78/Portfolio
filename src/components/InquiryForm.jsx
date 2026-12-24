import { useRef, useState } from 'react'
import Icon from './Icon'
import { inquiryTypes, site } from '../data/portfolio'
import useCopyText from '../hooks/useCopyText'

const inputClass =
  'mt-2 block min-h-12 w-full rounded-xl border border-[#858d9b] bg-white px-4 py-2.5 text-base text-ink placeholder:text-[#6b7280]'

function Label({ children, required }) {
  return (
    <span className="font-semibold">
      {children}
      <span className="ml-1.5 text-sm font-normal text-muted">{required ? '필수' : '선택'}</span>
    </span>
  )
}

function Field({ field }) {
  const { name, type, label, options, placeholder, required } = field

  if (type === 'checks') {
    return (
      <fieldset>
        <legend>
          <Label>{label}</Label>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex min-h-12 cursor-pointer items-center rounded-xl border border-[#929db0] bg-white px-4 text-[15px] has-checked:border-accent has-checked:bg-accent has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input type="checkbox" name={name} value={option} className="sr-only" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }

  return (
    <label className="block">
      <Label required={required}>{label}</Label>
      {type === 'select' ? (
        <select name={name} defaultValue="" className={`${inputClass} select-arrow`}>
          <option value="">선택해 주세요</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <textarea
          name={name}
          rows={3}
          maxLength={500}
          required={required}
          placeholder={placeholder}
          className={`${inputClass} resize-y`}
        />
      )}
    </label>
  )
}

function buildInquiry(form, type) {
  const data = new FormData(form)
  const lines = [
    ['문의 유형', type.title],
    ['이름 / 회사명', data.get('name').trim()],
    ['연락처', data.get('reply').trim()],
    ...type.fields.map((field) => [field.label, data.getAll(field.name).join(', ').trim()]),
  ]
  return {
    subject: `[${type.title}] ${data.get('name').trim()} 문의`,
    body: lines
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\n'),
  }
}

function SentNotice({ inquiry }) {
  const { copy, label } = useCopyText(`받는 사람: ${site.email}\n제목: ${inquiry.subject}\n\n${inquiry.body}`, {
    idle: '문의 내용 복사',
  })

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/20 bg-accent/5 p-4 sm:p-5 leading-relaxed">
      <p role="status" className="font-semibold">
        메일을 전송하면 접수됩니다.
      </p>
      <button
        type="button"
        onClick={copy}
        className="button button-secondary w-full md:w-auto"
      >
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}

function TypeCard({ option, selected, onSelect }) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors motion-reduce:transition-none has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent lg:p-5 ${
        selected ? 'border-accent bg-[#edf3ff] ring-1 ring-inset ring-accent' : 'border-line bg-white hover:border-accent/45'
      }`}
    >
      <input
        type="radio"
        name="type"
        value={option.id}
        checked={selected}
        onChange={() => onSelect(option.id)}
        className="mt-1 size-5 shrink-0 cursor-pointer accent-accent"
      />
      <span>
        <span className="block text-lg leading-snug font-bold">{option.title}</span>
        <span className="mt-1 block text-[15px] text-muted">{option.summary}</span>
      </span>
    </label>
  )
}

export default function InquiryForm({ type, onTypeChange }) {
  const detailsRef = useRef(null)
  const [inquiry, setInquiry] = useState(null)
  const selected = inquiryTypes.find(({ id }) => id === type)

  const select = (id) => {
    onTypeChange(id)
    setInquiry(null)
  }

  // 카드를 누르면 입력칸이 보이는 곳까지 내려갑니다. 키보드로 고를 때는 움직이지 않습니다.
  const revealDetails = (event) => {
    if (event.detail > 0 && event.target.closest('label')) {
      requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ block: 'start' }))
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const next = buildInquiry(event.currentTarget, selected)
    setInquiry({ ...next, type })
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(next.subject)}&body=${encodeURIComponent(next.body)}`
  }

  return (
    <form className="mt-7" onSubmit={submit} onChange={() => setInquiry(null)}>
      <fieldset onClick={revealDetails}>
        <legend className="sr-only">문의 유형</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {inquiryTypes.map((option) => (
            <TypeCard
              key={option.id}
              option={option}
              selected={option.id === type}
              onSelect={select}
            />
          ))}
        </div>
      </fieldset>

      {selected && (
        <div ref={detailsRef} id="inquiry-details" className="mt-4 rounded-2xl border border-line bg-white p-5 shadow-card md:p-8">
          <h3 className="text-xl font-bold sm:text-2xl">문의 내용</h3>
          {selected.situations.length > 0 && (
            <details className="mt-1 text-[15px] text-muted" key={selected.id}>
              <summary className="inline-flex min-h-12 cursor-pointer items-center gap-2 text-accent">
                <Icon name="help" className="size-4" /> 문의 예시 보기
              </summary>
              <ul className="grid gap-1">
                {selected.situations.map(situation => <li key={situation}>“{situation}”</li>)}
              </ul>
            </details>
          )}
          <div className="mt-4 grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <label className="block">
                <Label required>이름 / 회사명</Label>
                <input name="name" required maxLength={80} autoComplete="name" placeholder="홍길동 / OO커머스" className={inputClass} />
              </label>
              <label className="block">
                <Label required>연락처</Label>
                <input name="reply" required maxLength={120} placeholder="이메일, 휴대폰, 카카오톡 ID 중 하나" className={inputClass} />
              </label>
            </div>
            <div key={selected.id} className="grid gap-6">
              {selected.fields.map((field) => (
                <Field key={field.name} field={field} />
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="button button-primary mt-7 w-full md:w-auto"
          >
            메일로 문의 보내기
            <Icon name="arrow" className="action-arrow size-4" />
          </button>
          {inquiry?.type === type && <SentNotice inquiry={inquiry} />}
        </div>
      )}
    </form>
  )
}
