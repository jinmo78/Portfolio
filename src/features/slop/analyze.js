import { countEndings, rules } from './rules.js'

export const MAX_LENGTH = 10000
export const MIN_LENGTH = 100 // 이보다 짧으면 점수를 내지 않습니다.
const BASE_LENGTH = 3500 // 규칙의 limit를 정한 글 길이
const MAX_RULE_POINTS = 30 // 규칙 하나가 올릴 수 있는 점수

// 코드, 표, 참고 자료는 검사하지 않습니다. 위치가 밀리지 않도록 같은 길이의 빈칸으로 가립니다.
const blank = match => match.replace(/[^\n]/g, ' ')
export function maskText(text) {
  return text
    .replace(/```[\s\S]*?```/g, blank)
    .replace(/`[^`\n]+`/g, blank)
    .replace(/^[^\S\n]*\|.*$/gm, blank)
    .replace(/^#+[^\S\n]*참고 자료[\s\S]*/m, blank)
}

const allowance = (limit, length) => (limit === 0 ? 0 : Math.max(1, Math.round((limit * length) / BASE_LENGTH)))

export function analyze(text) {
  const masked = maskText(text)
  const length = masked.replace(/\s+/g, ' ').trim().length
  const found = rules.flatMap(rule => {
    const ranges = rule.find
      ? rule.find(masked)
      : [...masked.matchAll(rule.pattern)].map(match => ({ start: match.index, end: match.index + match[0].length }))
    const allowed = allowance(rule.limit, length)
    const over = ranges.length - allowed
    if (over <= 0) return []
    const points = Math.min(MAX_RULE_POINTS, (rule.weight * over) / Math.max(1, length / 1000))
    return [{ rule, ranges, allowed, points }]
  }).sort((a, b) => b.points - a.points)

  const { yo, nida } = countEndings(masked)
  return {
    length,
    found,
    score: length < MIN_LENGTH ? null : Math.min(100, Math.round(found.reduce((sum, item) => sum + item.points, 0))),
    formal: nida > yo,
  }
}

export function level(score) {
  if (score < 10) return { id: 'low', label: '자연스러워요' }
  if (score < 30) return { id: 'mid', label: '조금 보여요' }
  return { id: 'high', label: '많이 보여요' }
}

// 화면에 표시할 수 있게 겹치는 구간을 잘라 이어 붙입니다.
export function toSegments(text, found) {
  const marks = found.flatMap(({ rule, ranges }) => ranges.map(range => ({ ...range, id: rule.id })))
  const points = [...new Set([0, text.length, ...marks.flatMap(({ start, end }) => [start, end])])].sort((a, b) => a - b)
  return points.slice(0, -1).map((start, index) => {
    const end = points[index + 1]
    return { start, text: text.slice(start, end), ids: marks.filter(mark => mark.start <= start && mark.end >= end).map(({ id }) => id) }
  })
}
