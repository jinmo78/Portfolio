import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze, level, maskText, toSegments } from '../src/features/slop/analyze.js'
import { applyFixes, buildPrompt, getFixes } from '../src/features/slop/fix.js'
import { rules } from '../src/features/slop/rules.js'
import sample from '../src/features/slop/sample.js'

const fix = text => {
  const result = analyze(text)
  return applyFixes(text, getFixes(text, result))
}
const ids = text => analyze(text).found.map(({ rule }) => rule.id)

test('예문은 점수가 높고, 평범한 글은 점수가 낮다', () => {
  const plain = '운영 DB는 그대로 열지 않고 목적별 읽기 전용 뷰로 좁혀서 붙여요. 이렇게 하면 에이전트가 잘못된 쿼리를 보내도 고객 정보가 바깥으로 나가지 않아요. 뷰를 만들 때는 필요한 열만 고르고, 접속 계정도 조회 권한만 준 계정으로 따로 만들어요. 권한은 분기마다 다시 확인해요.'
  assert.equal(level(analyze(sample).score).id, 'high')
  assert.equal(analyze(plain).score, 0)
})

test('짧은 글은 점수를 내지 않는다', () => {
  assert.equal(analyze('').score, null)
  assert.equal(analyze('그렇죠.').score, null)
})

test('코드, 표, 참고 자료는 검사하지 않고 글자 위치도 유지한다', () => {
  const text = '본문이에요.\n\n```\n그렇죠.\n```\n\n| 하죠 | 되죠 |\n\n`있죠` 확인해요.\n\n## 참고 자료\n그렇죠.'
  assert.equal(maskText(text).length, text.length)
  assert.deepEqual(ids(text), [])
})

test('각 규칙의 ‘고친 문장’은 그 규칙에 걸리지 않는다', () => {
  for (const rule of rules) assert.ok(!ids(rule.after).includes(rule.id), rule.name)
})

test('짧은 문장이 셋 이상 이어지면 한 묶음으로 찾는다', () => {
  assert.deepEqual(ids('비가 왔어요. 바람도 불었어요. 우산이 없었어요.'), ['shortRun'])
  assert.deepEqual(ids('비가 왔어요. 바람도 불었어요.'), [])
})

test('~죠는 글의 말끝에 맞춰 고친다', () => {
  assert.equal(fix('방법은 이렇게 하죠.'), '방법은 이렇게 해요.')
  assert.equal(fix('이미 확인했죠. 문제가 있죠.'), '이미 확인했어요. 문제가 있어요.')
  assert.equal(fix('그런 식이죠.'), '그런 식이에요.')
  assert.equal(fix('기준을 정합니다. 이미 확인했죠. 그런 식이죠.'), '기준을 정합니다. 이미 확인했습니다. 그런 식입니다.')
})

test('말끝이 다른 문단이 섞인 글은 문단마다 맞춰 고친다', () => {
  const text = '기준을 정합니다. 이미 확인했죠.\n\n로그를 봐요. 원인을 찾아요. 그런 식이죠.'
  assert.equal(fix(text), '기준을 정합니다. 이미 확인했습니다.\n\n로그를 봐요. 원인을 찾아요. 그런 식이에요.')
  assert.ok(!ids(fix(sample)).includes('mixedEnding'))
})

test('뜻이 달라질 수 있는 ~죠는 그대로 둔다', () => {
  for (const text of ['맞죠?', '비용을 줄이죠.', '품질을 높이죠.', '화면이 보이죠.', '좋은 정보죠.', '우리나라 최고 국가죠.']) {
    assert.equal(fix(text), text)
  }
})

test('굵은 글씨와 외래어를 고치고, 다시 검사하면 남지 않는다', () => {
  const fixed = fix(sample)
  assert.doesNotMatch(fixed, /\*\*|레이트/)
  assert.ok(analyze(fixed).score < analyze(sample).score)
  assert.equal(getFixes(fixed, analyze(fixed)).length, 0)
})

test('표시 구간을 이으면 원문과 같다', () => {
  assert.equal(toSegments(sample, analyze(sample).found).map(({ text }) => text).join(''), sample)
})

test('교정 프롬프트에는 찾은 규칙과 원문이 들어간다', () => {
  const prompt = buildPrompt(sample, analyze(sample))
  assert.ok(prompt.includes('‘A가 아니라 B’ 반복') && prompt.endsWith(sample))
})
