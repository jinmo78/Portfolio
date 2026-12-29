import { categories, options, terms, unsure } from '../../data/inquiry.js'

export const findCategory = id => (id === unsure.id ? unsure : categories.find(category => category.id === id))

// 종류가 하나뿐이면 고르지 않아도 그 종류로 봅니다.
export function findKind(category, kindId) {
  if (!category?.kinds) return undefined
  return category.kinds.length === 1 ? category.kinds[0] : category.kinds.find(kind => kind.id === kindId)
}

// 다른 카테고리에서 골라 둔 옵션은 빼고, 화면에 나오는 순서대로 돌려줍니다.
export const selectedTitles = (kind, picked) => kind.options.filter(id => picked.includes(id)).map(id => options[id])

export function buildInquiry({ category, kind, picked, fields }) {
  const type = kind && category.kinds.length > 1 ? `${category.title} / ${kind.title}` : category.title
  const lines = [
    ['문의 유형', type],
    ['선택한 항목', kind && selectedTitles(kind, picked).join(', ')],
    [terms.label, kind && terms.value],
    ['이름 / 회사명', fields.name],
    ['연락처', fields.reply],
    ['운영 중인 환경', fields.environment],
    ['희망 완료 시기', fields.deadline],
    ['내용', fields.message],
  ]
  return {
    subject: `[${category.title}] ${fields.name ? `${fields.name} ` : ''}문의`,
    body: lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n'),
  }
}
