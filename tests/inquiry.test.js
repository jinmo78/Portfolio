import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { categories, options } from '../src/data/inquiry.js'
import { buildInquiry, findCategory, findKind, selectedTitles } from '../src/features/inquiry/inquiry.js'

const kindOf = (category, kind) => findKind(findCategory(category), kind)

test('카테고리는 없는 옵션을 가리키지 않는다', () => {
  for (const kind of categories.flatMap(category => category.kinds)) {
    for (const id of kind.options) assert.ok(options[id], `${kind.id}: 옵션 ${id}이(가) 없습니다`)
  }
})

test('문의 항목에 금액이나 기간을 적지 않는다', () => {
  const source = readFileSync(new URL('../src/data/inquiry.js', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /만 ?원|price|days/)
})

test('다른 종류의 옵션은 무시한다', () => {
  assert.deepEqual(selectedTitles(kindOf('web', 'homepage'), ['payment', 'serverMove']), ['결제'])
})

test('종류가 여러 개면 직접 골라야 한다', () => {
  assert.equal(kindOf('web', ''), undefined)
  assert.equal(kindOf('app', '').id, 'app')
  assert.equal(kindOf('unsure', ''), undefined)
})

test('문의 내용에는 고른 항목이 들어가고 빈 항목은 빠진다', () => {
  const { subject, body } = buildInquiry({
    category: findCategory('web'), kind: kindOf('web', 'system'), picked: ['payment'], fields: { name: '홍길동', reply: 'a@b.c' },
  })
  assert.equal(subject, '[웹·시스템 개발] 홍길동 문의')
  assert.equal(body, '문의 유형: 웹·시스템 개발 / 웹·업무 시스템\n선택한 항목: 결제\n금액·기간: 추후 협의\n이름 / 회사명: 홍길동\n연락처: a@b.c')
})
