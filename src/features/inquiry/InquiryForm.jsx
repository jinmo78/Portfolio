import { useState } from 'react'
import Icon from '../../components/Icon'
import { categories, deadlines, environments, options, terms, unsure } from '../../data/inquiry'
import { site } from '../../data/portfolio'
import useCopyText from '../../hooks/useCopyText'
import { buildInquiry, findCategory, findKind, selectedTitles } from './inquiry'

const inputClass =
  'mt-2 block min-h-12 w-full rounded-xl border border-[#858f88] bg-white px-4 py-2.5 text-base text-ink placeholder:text-[#6b7280]'
const focusRing = 'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent'

function Label({ children, required }) {
  return (
    <span className="font-semibold">
      {children}
      <span className="ml-1.5 text-sm font-normal text-muted">{required ? '필수' : '선택'}</span>
    </span>
  )
}

function ChoiceCard({ name, item, checked, onSelect, className = '' }) {
  return (
    <label
      className={`flex min-w-0 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors motion-reduce:transition-none lg:p-5 ${focusRing} ${
        checked ? 'border-accent bg-[#e6f2ea] ring-1 ring-accent ring-inset' : 'border-line bg-white hover:border-accent/45'
      } ${className}`}
    >
      <input type="radio" name={name} value={item.id} checked={checked} onChange={() => onSelect(item.id)} className="sr-only" />
      {item.icon && <Icon name={item.icon} className="mt-0.5 size-6 text-accent max-sm:hidden" />}
      <span className="min-w-0">
        <span className="block text-lg leading-snug font-bold">{item.title}</span>
        <span className="mt-1 block text-[15px] leading-normal text-muted">{item.summary}</span>
      </span>
    </label>
  )
}

function OptionCard({ id, checked, onToggle }) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 ${focusRing} ${
        checked ? 'border-accent bg-[#e6f2ea]' : 'border-line bg-white hover:border-accent/45'
      }`}
    >
      <input type="checkbox" checked={checked} onChange={() => onToggle(id)} className="size-5 shrink-0 cursor-pointer accent-accent" />
      <span className="font-medium">{options[id]}</span>
    </label>
  )
}

function Summary({ kind, picked }) {
  const rows = [
    ['선택한 항목', selectedTitles(kind, picked).join(', ') || '없음'],
    ['기본 포함', kind.includes],
    [terms.label, terms.value],
  ]
  return (
    <dl aria-live="polite" className="grid gap-2.5 rounded-2xl bg-accent-strong p-5 text-white md:p-6">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
          <dt className="text-[15px] text-[#c9ddd2]">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function InquiryForm({ selection, onSelect }) {
  const [picked, setPicked] = useState([])
  const [fields, setFields] = useState({ name: '', reply: '', deadline: '', message: '' })
  const [environment, setEnvironment] = useState([])
  const [sent, setSent] = useState(false)

  const category = findCategory(selection.category)
  const kind = findKind(category, selection.kind)
  const maintenance = category?.id === 'maintenance'
  const isUnsure = category?.id === unsure.id
  const ready = kind || isUnsure

  const inquiry = category && buildInquiry({
    category,
    kind,
    picked,
    fields: {
      name: fields.name.trim(),
      reply: fields.reply.trim(),
      message: fields.message.trim(),
      environment: maintenance ? environment.join(', ') : '',
      deadline: maintenance || isUnsure ? '' : fields.deadline,
    },
  })
  const { copy, label } = useCopyText(
    inquiry ? `받는 사람: ${site.email}\n제목: ${inquiry.subject}\n\n${inquiry.body}` : '',
    { idle: '문의 내용 복사' },
  )

  const toggle = (list, value) => (list.includes(value) ? list.filter(item => item !== value) : [...list, value])
  const field = name => ({
    name,
    value: fields[name],
    onChange: event => setFields({ ...fields, [name]: event.target.value }),
  })
  const choose = next => {
    onSelect(next)
    setSent(false)
  }
  const submit = event => {
    event.preventDefault()
    setSent(true)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`
  }

  return (
    <form className="inquiry-form mt-7 min-w-0" onSubmit={submit} onChange={() => setSent(false)}>
      <fieldset>
        <legend className="sr-only">문의 유형</legend>
        <div className="grid grid-cols-2 gap-3">
          {categories.map(item => (
            <ChoiceCard key={item.id} name="category" item={item} checked={item.id === category?.id} onSelect={id => choose({ category: id, kind: '' })} />
          ))}
          <ChoiceCard name="category" item={unsure} checked={isUnsure} onSelect={id => choose({ category: id, kind: '' })} className="col-span-2" />
        </div>
      </fieldset>

      {category && (
        <div className="mt-4 grid min-w-0 gap-7 rounded-2xl border border-line bg-white p-5 shadow-card md:p-8">
          {category.kinds?.length > 1 && (
            <fieldset>
              <legend className="text-xl font-bold">무엇을 만드시나요?</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {category.kinds.map(item => (
                  <ChoiceCard key={item.id} name="kind" item={item} checked={item.id === kind?.id} onSelect={id => choose({ category: category.id, kind: id })} />
                ))}
              </div>
            </fieldset>
          )}

          {kind && (
            <>
              <fieldset>
                <legend className="text-xl font-bold">{maintenance ? '먼저 해결할 일이 있나요?' : '필요한 기능을 골라 주세요'}</legend>
                <p className="mt-1 text-[15px] text-muted">
                  {maintenance ? '시작할 때 한 번 하는 작업입니다. 없으면 넘어가셔도 됩니다.' : '여러 개를 고를 수 있습니다. 없으면 넘어가셔도 됩니다.'}
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {kind.options.map(id => (
                    <OptionCard key={id} id={id} checked={picked.includes(id)} onToggle={value => setPicked(toggle(picked, value))} />
                  ))}
                </div>
              </fieldset>
              <Summary kind={kind} picked={picked} />
            </>
          )}

          {ready && (
            <div className="grid min-w-0 gap-6">
              <h3 className="text-xl font-bold">문의 내용</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <Label required>이름 / 회사명</Label>
                  <input {...field('name')} required maxLength={80} autoComplete="name" placeholder="홍길동 / OO커머스" className={inputClass} />
                </label>
                <label className="block">
                  <Label required>연락처</Label>
                  <input {...field('reply')} required maxLength={120} placeholder="이메일, 휴대폰, 카카오톡 ID 중 하나" className={inputClass} />
                </label>
              </div>
              {maintenance && (
                <fieldset>
                  <legend><Label>운영 중인 환경</Label></legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {environments.map(item => (
                      <label key={item} className={`flex min-h-12 cursor-pointer items-center rounded-xl border border-[#89978f] bg-white px-4 text-[15px] has-checked:border-accent has-checked:bg-accent has-checked:text-white ${focusRing}`}>
                        <input type="checkbox" checked={environment.includes(item)} onChange={() => setEnvironment(toggle(environment, item))} className="sr-only" />
                        {item}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {!maintenance && !isUnsure && (
                <label className="block">
                  <Label>희망 완료 시기</Label>
                  <select {...field('deadline')} className={`${inputClass} select-arrow`}>
                    <option value="">선택해 주세요</option>
                    {deadlines.map(item => <option key={item}>{item}</option>)}
                  </select>
                </label>
              )}
              <label className="block">
                <Label required={isUnsure}>{isUnsure ? '지금 상황' : maintenance ? '가장 급한 문제' : '프로젝트 설명'}</Label>
                <textarea {...field('message')} rows={3} maxLength={500} required={isUnsure} placeholder={category.placeholder} className={`${inputClass} resize-y`} />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="button button-primary">
                  메일로 문의 보내기
                  <Icon name="arrow" className="action-arrow size-4" />
                </button>
                <button type="button" onClick={copy} className="button button-secondary">
                  <Icon name="copy" className="size-4" />
                  <span aria-live="polite">{label}</span>
                </button>
              </div>
              <p role="status" className={sent ? 'rounded-xl border border-accent/20 bg-accent/5 p-4 font-semibold' : 'sr-only'}>
                {sent && '메일 앱에서 전송하면 접수됩니다. 메일 앱이 열리지 않으면 문의 내용을 복사해 보내 주세요.'}
              </p>
            </div>
          )}
        </div>
      )}
    </form>
  )
}
