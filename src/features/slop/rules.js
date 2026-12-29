// 글투 규칙
//
// 출처: post_draft_v2의 automation/studio.py(STYLE_RULES, short_runs, ending_stats)와
//       automation/prompts/style_korean.md
// 블로그 운영에만 필요한 규칙(1인칭, 상대 시점, 메인 키워드, 사라진 수치, 합니다체 비율)은 뺐습니다.
//
//   limit  : 3,500자 글에서 허용하는 횟수. 글 길이에 맞춰 늘거나 줄어듭니다(analyze.js).
//   weight : 허용 횟수를 넘었을 때 점수에 반영하는 정도
//   pattern: 정규식으로 찾는 규칙 / find: 문장이나 문단을 함께 봐야 하는 규칙

export const rules = [
  {
    id: 'contrast',
    name: '‘A가 아니라 B’ 반복',
    limit: 2,
    weight: 14,
    pattern: /아니라(?![면고])/g,
    how: 'B를 바로 말하고 근거를 붙입니다.',
    before: '토큰 소비가 한 자릿수 배가 아니라 수십 배로 뜁니다.',
    after: '에이전트형 키의 요청당 토큰량은 사람형 키의 약 24배였어요.',
  },
  {
    id: 'nominal',
    name: '‘~다는 점입니다’로 맺기',
    limit: 1,
    weight: 14,
    pattern: /[다라]는 (?:점|것)(?:이에요|입니다)|[다라]는 거예요|\s때입니다|셈(?:이에요|입니다)/g,
    how: '문장 끝을 명사로 감싸지 말고 동사로 풉니다.',
    before: '핵심은 운영 DB를 그대로 열지 않는다는 것입니다.',
    after: '운영 DB는 그대로 열지 않아요. 목적별 읽기 전용 뷰로 좁혀서 붙여요.',
  },
  {
    id: 'jyo',
    name: '‘~죠’ 말끝',
    limit: 0,
    weight: 8,
    pattern: /[가-힣]죠(?=[.?!,…"'”’)*]|\s|$)/g,
    how: '글의 다른 문장과 같은 말끝으로 맞춥니다.',
    before: '세션 만료를 끼워 넣는 식이죠.',
    after: '세션 만료 조건을 명세에 적어요.',
  },
  {
    id: 'emotion',
    name: '감정을 과장하는 말',
    limit: 1,
    weight: 12,
    pattern: /뼈아픈|무서운|선명한|충격적인|짜릿한/g,
    how: '감정 표현을 빼고 수치나 사실을 넣습니다.',
    before: '글에서 가장 뼈아픈 문장은 이 대목이에요.',
    after: '저자는 요구를 추가로 설명하느라 수정 요청이 늘었다고 봤어요.',
  },
  {
    id: 'figure',
    name: '구어 비유',
    limit: 0,
    weight: 6,
    pattern: /읊(?:다|는|어|고|습)|뚱뚱(?:하|한|해)|박아\s?(?:두|둔|둬|뒀|둡)|정면으로 다루/g,
    how: '뜻이 바로 전달되는 평이한 말로 바꿉니다.',
    before: '기준을 문서에 박아 둡니다.',
    after: '기준을 문서에 적습니다.',
  },
  {
    id: 'report',
    name: '‘발표했다·밝혔다’ 반복',
    limit: 2,
    weight: 8,
    pattern: /(?:발표했|밝혔|전했|강조했|설명했|보고했|공개했|안내했)(?:어요|습니다)/g,
    how: '출처는 문단 첫 문장에 한 번 밝히고, 이어지는 내용은 설명 문장으로 씁니다.',
    before: '연간 3만6800시간을 줄였다고 발표했어요. 비용으로는 16억6000만원이라고 밝혔어요.',
    after: '발표에 따르면 연간 3만6800시간을 줄였고, 비용으로 환산하면 16억6000만원이에요.',
  },
  {
    id: 'passive',
    name: '주어가 사라진 피동',
    limit: 1,
    weight: 6,
    pattern: /무시(?:됩니다|돼요)|읽(?:힙니다|혀요)/g,
    how: '누가 무엇을 하는지 드러나게 씁니다.',
    before: '매 턴 그 1만 토큰을 다시 돈 내고 읽힙니다.',
    after: '모델은 매 턴 그 1만 토큰을 다시 읽어요.',
  },
  {
    id: 'shortRun',
    name: '짧은 문장만 이어짐',
    limit: 0,
    weight: 8,
    find: findShortRuns,
    how: '원인, 대조, 조건 관계인 문장은 연결어미로 묶습니다. 원문에 없는 관계는 만들지 않습니다.',
    before: '그중 240개를 폐기했어요. 511개가 운영에 남았어요. 매일 활용된 건 121개였어요.',
    after: '240개를 폐기해 511개가 운영에 남았어요. 하지만 매일 활용된 건 121개에 그쳤어요.',
  },
  {
    id: 'mixedEnding',
    name: '해요체와 합니다체가 섞인 문단',
    limit: 2,
    weight: 3,
    find: findMixedParagraphs,
    how: '한 문단은 한 가지 말끝으로 맞춥니다.',
    before: '기준값을 정합니다. 그다음 로그를 확인해요.',
    after: '기준값을 정해요. 그다음 로그를 확인해요.',
  },
  {
    id: 'boldLabel',
    name: '목록마다 굵은 머리말과 쌍점',
    limit: 1,
    weight: 8,
    pattern: /^[^\S\n]*(?:[-*]|\d+\.)\s+\*\*[^*\n]+?(?:\*\*\s*[:：]|[:：]\s*\*\*)/gm,
    how: '머리말을 빼고 문장으로 쓰거나, 항목 이름이 꼭 필요하면 표로 바꿉니다.',
    before: '- **선택 실패**: 도구를 잘못 고릅니다.',
    after: '- 도구를 잘못 고릅니다.',
  },
  {
    id: 'bold',
    name: '굵은 글씨 남용',
    limit: 8,
    weight: 5,
    pattern: /\*\*[^*\n]+\*\*/g,
    how: '꼭 필요한 곳에만 남깁니다.',
    before: '**핵심**은 **속도**와 **비용**입니다.',
    after: '속도와 비용을 함께 봅니다.',
  },
  {
    id: 'loanword',
    name: '바꿔 쓸 수 있는 외래어',
    limit: 0,
    weight: 3,
    pattern: /레이트\s?리밋|보일러플레이트/g,
    how: '우리말로 바꿔도 뜻이 같으면 우리말로 씁니다.',
    before: '레이트 리밋을 확인합니다.',
    after: '요청 제한을 확인합니다.',
  },
]

// ── 문장·문단 단위 규칙 ───────────────────────────────────────

const SHORT_LENGTH = 40 // 이 길이(공백 포함) 이하를 짧은 문장으로 봅니다.
const SHORT_COUNT = 3 // 짧은 문장이 이만큼 이어지면 한 묶음으로 셉니다.

// 앞뒤 공백을 뺀 조각의 위치를 돌려줍니다.
function split(text, separator, offset = 0) {
  const parts = []
  let from = 0
  const push = to => {
    const raw = text.slice(from, to)
    const value = raw.trim()
    if (value) {
      const start = offset + from + raw.indexOf(value)
      parts.push({ start, end: start + value.length, text: value })
    }
  }
  for (const match of text.matchAll(separator)) {
    push(match.index)
    from = match.index + match[0].length
  }
  push(text.length)
  return parts
}

const paragraphs = text => split(text, /\n\s*\n/g)
const sentences = paragraph => split(paragraph.text, /(?<=[.!?])\s+/g, paragraph.start)
const ending = sentence => sentence.replace(/[\s.!?"'”’)*]+$/, '')

function findShortRuns(text) {
  const runs = []
  let current = []
  const close = () => {
    if (current.length >= SHORT_COUNT) runs.push({ start: current[0].start, end: current.at(-1).end })
    current = []
  }
  for (const paragraph of paragraphs(text)) {
    if (/^(?:#|[-*]\s|\d+\.\s|>)/.test(paragraph.text)) {
      close()
      continue
    }
    for (const sentence of sentences(paragraph)) {
      // 가려진 코드는 길이에 넣지 않습니다.
      const { length } = sentence.text.replace(/\s+/g, ' ')
      if (ending(sentence.text).endsWith('요') && length <= SHORT_LENGTH) current.push(sentence)
      else close()
    }
  }
  close()
  return runs
}

const endingsIn = paragraph => sentences({ ...paragraph, text: paragraph.text.replace(/^[> ]+/, '') }).map(({ text }) => ending(text))
const prose = text => paragraphs(text).filter(paragraph => !/^(?:#|[-*]\s|\d+\.\s)/.test(paragraph.text))

export function countEndings(text) {
  const all = prose(text).flatMap(endingsIn)
  return { yo: all.filter(end => end.endsWith('요')).length, nida: all.filter(end => end.endsWith('니다')).length }
}

function findMixedParagraphs(text) {
  return prose(text)
    .filter(paragraph => {
      const ends = endingsIn(paragraph)
      return ends.some(end => end.endsWith('요')) && ends.some(end => end.endsWith('니다'))
    })
    .map(({ start, end }) => ({ start, end }))
}
