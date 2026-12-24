import { useRef, useState } from 'react'
import { contact, inquiryTypes, site } from '../data/portfolio'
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
              className="flex min-h-11 cursor-pointer items-center rounded-full border border-[#858d9b] bg-white px-4 text-[15px] has-checked:border-accent has-checked:bg-accent has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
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
    <div className="mt-5 rounded-2xl border border-accent/20 bg-accent/5 p-4 sm:p-5 leading-relaxed">
      <p role="status">
        <strong>메일 앱에서 보내기를 눌러야 문의가 전달됩니다.</strong> 메일 앱이 열리지 않았다면 내용을 복사해{' '}
        <span className="break-all">{site.email}</span>로 보내 주세요.
      </p>
      <button
        type="button"
        onClick={copy}
        className="button button-secondary mt-3"
      >
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}

function TypeCard({ option, selected, onSelect, className = '' }) {
  return (
    <label
      className={`block cursor-pointer rounded-2xl border p-5 transition-colors motion-reduce:transition-none has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent sm:p-6 ${
        selected ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-line bg-paper hover:border-accent/40'
      } ${className}`}
    >
      <input
        type="radio"
        name="type"
        value={option.id}
        checked={selected}
        onChange={() => onSelect(option.id)}
        className="sr-only"
      />
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-xl font-bold">{option.title}</span>
        <span className={`shrink-0 text-[15px] font-semibold ${selected ? 'text-accent' : 'text-muted'}`}>
          {selected ? '선택함' : '선택'}
        </span>
      </span>
      <span className="mt-1 block text-muted">{option.summary}</span>
      {option.situations.length > 0 && (
        <span className="mt-5 grid gap-2.5 leading-relaxed">
          {option.situations.map((situation) => (
            <span key={situation}>“{situation}”</span>
          ))}
        </span>
      )}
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
    if (event.detail > 0) requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ block: 'start' }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = buildInquiry(event.currentTarget, selected)
    setInquiry(next)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(next.subject)}&body=${encodeURIComponent(next.body)}`
  }

  return (
    <form onSubmit={submit} onChange={() => setInquiry(null)}>
      <fieldset onClick={revealDetails}>
        <legend className="sr-only">문의 유형</legend>
        <div className="grid gap-4 md:grid-cols-2">
          {inquiryTypes.map((option) => (
            <TypeCard
              key={option.id}
              option={option}
              selected={option.id === type}
              onSelect={select}
              className={option.situations.length ? '' : 'md:col-span-2'}
            />
          ))}
        </div>
      </fieldset>

      {selected && (
        <div ref={detailsRef} id="inquiry-details" className="mt-8 scroll-mt-20 border-t border-line pt-7">
          <h3 className="text-xl font-bold sm:text-2xl">{selected.title} 문의</h3>
          <div className="mt-6 grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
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
            className="button button-primary mt-8 w-full sm:w-auto"
          >
            메일로 문의 보내기
          </button>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            작성한 내용이 채워진 메일이 열립니다. {contact.reply}
          </p>
          {inquiry && <SentNotice inquiry={inquiry} />}
        </div>
      )}
    </form>
  )
}
