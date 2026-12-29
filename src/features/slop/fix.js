import { countEndings } from './rules.js'

// 뜻이 바뀌지 않는 표현만 고칩니다. 확실하지 않으면 그대로 두고 사람이 고르게 합니다.

const hasFinal = char => (char.charCodeAt(0) - 0xac00) % 28 !== 0
const FINAL_L = 8 // ㄹ 받침
const FINAL_SS = 20 // ㅆ 받침
const final = char => (char.charCodeAt(0) - 0xac00) % 28

// '~죠' 앞 글자 → 해요체
const politeStem = {
  하: '해', 되: '돼', 없: '없어', 같: '같아', 않: '않아', 좋: '좋아', 많: '많아', 맞: '맞아',
  쉽: '쉬워', 렵: '려워', 섭: '서워', 볍: '벼워', 겁: '거워', 깝: '까워',
}
// '줄이죠', '높이죠'처럼 동사일 수 있어 '이에요'로 바꾸면 안 되는 글자
const verbBeforeI = '줄높붙먹들울움직망설짝녹죽속숙끓늘깊덧곁핥'

function fixJyo(before, formal) {
  const char = before.at(-1)
  const prev = before.at(-2) ?? ''
  if (char === '거' && /\s/.test(prev)) return formal ? '겁니다' : '거예요'
  if (char === '이') {
    if (!/[가-힣]/.test(prev) || !hasFinal(prev) || verbBeforeI.includes(prev)) return null
    return formal ? '입니다' : '이에요'
  }
  if (!formal) return final(char) === FINAL_SS ? `${char}어요` : politeStem[char] ? `${politeStem[char]}요` : null
  if (char === '하') return '합니다'
  if (char === '되') return '됩니다'
  return hasFinal(char) && final(char) !== FINAL_L ? `${char}습니다` : null
}

// 말끝은 같은 문단에 맞춥니다. 문단만 보고 정할 수 없으면 글 전체를 따릅니다.
function isFormal(text, { start, end }, fallback) {
  const before = text.slice(0, start).split(/\n\s*\n/).at(-1)
  const after = text.slice(end).split(/\n\s*\n/)[0]
  const { yo, nida } = countEndings(`${before}${text.slice(start, end)}${after}`)
  return yo === nida ? fallback : nida > yo
}

const fixers = {
  // 되묻는 '~죠?'는 말끝을 바꾸면 뜻이 달라지므로 고치지 않습니다.
  jyo: (text, range, formal) =>
    text[range.end] === '?' ? null : fixJyo(text.slice(Math.max(0, range.start - 1), range.start + 1), isFormal(text, range, formal)),
  bold: (text, { start, end }) => text.slice(start + 2, end - 2),
  boldLabel: (text, { start, end }) => text.slice(start, end).replaceAll('**', ''),
  loanword: (text, { start }) => (text[start] === '레' ? '요청 제한' : '틀이 정해진 코드'),
}

export function getFixes(text, { found, formal }) {
  const all = found.flatMap(({ rule, ranges }) =>
    fixers[rule.id]
      ? ranges.flatMap(range => {
          const replacement = fixers[rule.id](text, range, formal)
          return replacement === null ? [] : [{ ...range, replacement }]
        })
      : [],
  ).sort((a, b) => a.start - b.start || b.end - a.end)

  // 겹치는 구간은 앞의 것만 고칩니다.
  const fixes = []
  for (const fix of all) if (fix.start >= (fixes.at(-1)?.end ?? 0)) fixes.push(fix)
  return fixes
}

export function applyFixes(text, fixes) {
  return fixes.reduceRight((result, { start, end, replacement }) => result.slice(0, start) + replacement + result.slice(end), text)
}

export function buildPrompt(text, { found, formal }) {
  const guide = found.map(({ rule }) => `- ${rule.name}: ${rule.how}\n  피할 문장: ${rule.before}\n  고친 문장: ${rule.after}`)
  return `아래 글을 자연스러운 한국어로 다듬어 주세요.

[지킬 것]
- 사실, 수치, 고유명사, 출처 표시는 바꾸거나 지우지 않습니다.
- 원문에 없는 내용, 경험, 인과관계를 만들지 않습니다.
- 말끝은 ${formal ? '합니다체' : '해요체'}로 통일합니다.
- 코드와 표는 그대로 둡니다.
- 다듬은 글만 답합니다.
${guide.length ? `\n[이 글에서 고칠 점]\n${guide.join('\n')}\n` : ''}
[글]
${text}`
}
