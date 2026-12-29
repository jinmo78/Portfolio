// 프로젝트마다 다른 현황 파일을 읽어 같은 모양으로 바꿉니다.
//   badge    : { text, tone }  tone은 ok, wait, warn, run
//   facts    : [[이름, 값]]
//   items    : [{ title, meta, tone, file }]
//   attention: [확인할 일]
import { execFile } from 'node:child_process'
import { readdir, readFile, stat } from 'node:fs/promises'
import { connect } from 'node:net'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const RECENT = 5
const LOCK_HOURS = 3 // 두 블로그 파이프라인 모두 3시간이 지난 잠금은 무시합니다.

const json = async file => JSON.parse(await readFile(file, 'utf8'))
const list = dir => readdir(dir).catch(() => [])
const exists = file => stat(file).then(() => true, () => false)

async function lockBadge(file) {
  const lock = await stat(file).catch(() => null)
  if (!lock) return null
  return Date.now() - lock.mtimeMs < LOCK_HOURS * 3600e3 ? { text: '실행 중', tone: 'run' } : { text: '잠금이 남아 있음', tone: 'warn' }
}

// 날짜별 상태 파일을 최근 것부터 읽습니다.
async function recentStates(dir) {
  const names = (await list(dir)).filter(name => /^\d{4}-.*\.json$/.test(name))
  names.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
  return { total: names.length, states: await Promise.all(names.slice(0, RECENT).map(name => json(join(dir, name)))) }
}

const statusTone = { '검토 대기': 'wait', '확인 필요': 'warn', done: 'ok', failed: 'warn', 실패: 'warn' }
const statusName = { done: '초안 완성', failed: '실패' }

async function blog(dir, { fileKey, extraFacts = [] }) {
  const stateDir = join(dir, 'automation/state')
  const { total, states } = await recentStates(stateDir)
  const items = states.map(state => ({
    title: state.title || state.selection?.title || state.plan?.topic || '제목 없음',
    meta: `${state.date} · ${statusName[state.status] ?? state.status}`,
    tone: statusTone[state.status] ?? 'wait',
    file: state.files?.[fileKey],
  }))
  const latest = states[0]
  return {
    badge: (await lockBadge(join(stateDir, '.lock')))
      ?? (latest ? { text: statusName[latest.status] ?? latest.status, tone: items[0].tone } : { text: '기록 없음', tone: 'wait' }),
    facts: [['마지막 실행', latest?.updated?.slice(0, 16).replace('T', ' ') ?? '없음'], ['만든 초안', `${total}편`], ...extraFacts],
    items,
    attention: latest?.issues ?? [],
  }
}

const cells = row => row.split(/(?<!\\)\|/).slice(1, -1).map(cell => cell.trim().replaceAll('\\|', '|'))

export function parseChecklist(text) {
  return text.split('\n').filter(line => /^\|\s*(?:✅|⏰|⬜)/u.test(line)).map(line => {
    const [mark, folder, episode, title, date, link, comment] = cells(line)
    return { state: { '✅': 'posted', '⏰': 'reserved', '⬜': 'todo' }[mark], folder, episode, title, date, link, commented: comment === '✅' }
  })
}

async function shorts(dir) {
  const file = 'drafts/publish_checklist.md'
  const rows = parseChecklist(await readFile(join(dir, file), 'utf8'))
  const of = state => rows.filter(row => row.state === state)
  const todo = of('todo')
  const show = (row, meta, tone) => ({ title: `${row.episode} ${row.title}`, meta, tone, file })
  return {
    badge: todo.length ? { text: `${todo.length}편 남음`, tone: 'wait' } : { text: '모두 게시', tone: 'ok' },
    facts: [['게시', `${of('posted').length} / ${rows.length}편`], ['예약', `${of('reserved').length}편`]],
    progress: { done: of('posted').length, total: rows.length },
    items: [
      ...of('reserved').map(row => show(row, row.date, 'run')),
      ...todo.slice(0, 3).map(row => show(row, `다음 게시 후보 · 폴더 ${row.folder}`, 'wait')),
    ],
    attention: of('posted').filter(row => !row.commented).map(row => `${row.episode}: 고정 댓글을 달지 않았습니다.`),
  }
}

export async function readTrack(dir) {
  const images = (await list(join(dir, 'images'))).filter(name => /^\d{2}.*\.(?:png|webp|jpe?g)$/i.test(name))
  const cuts = new Set(images.map(name => name.slice(0, 2))).size
  const steps = [
    ['가사', await exists(join(dir, 'lyrics.txt'))],
    ['음원', await exists(join(dir, 'song.mp3'))],
    ['이미지', cuts >= 10],
    ['본편', await exists(join(dir, 'output/final_mv.mp4'))],
    ['쇼츠', await exists(join(dir, 'output/shorts_mv.mp4'))],
    ['유튜브 문구', await exists(join(dir, 'youtube_meta.md'))],
  ]
  return { steps, missing: steps.filter(([, done]) => !done).map(([name]) => name) }
}

async function music(dir) {
  const names = (await list(join(dir, 'tracks'))).filter(name => /^\d{3}_/.test(name)).sort().reverse()
  const tracks = await Promise.all(names.map(async name => ({ name, ...(await readTrack(join(dir, 'tracks', name))) })))
  const open = tracks.filter(track => track.missing.length)
  return {
    badge: open.length ? { text: `${open.length}곡 작업 중`, tone: 'wait' } : { text: '모두 완성', tone: 'ok' },
    facts: [['완성', `${tracks.length - open.length} / ${tracks.length}곡`]],
    progress: { done: tracks.length - open.length, total: tracks.length },
    items: tracks.map(({ name, missing }) => ({
      title: name.replace('_', ' '),
      meta: missing.length ? `남은 일: ${missing.join(', ')}` : '완성',
      tone: missing.length ? 'wait' : 'ok',
      file: `tracks/${name}/lyrics.txt`,
    })),
    attention: [],
  }
}

// reader를 적지 않은 프로젝트는 Git 현황, 명령어, 프롬프트만 보여 줍니다.
const basic = async dir => {
  await readdir(dir)
  return { facts: [], items: [], attention: [] }
}

const readers = {
  postDraft: dir => blog(dir, { fileKey: 'draft' }),
  blogStudio: async dir => {
    const series = await json(join(dir, 'automation/series.json')).catch(() => [])
    const waiting = series.filter(item => item.status === 'pending').length
    return blog(dir, { fileKey: 'md', extraFacts: [['밀린 연재 약속', `${waiting}건`]] })
  },
  nightMargin: shorts,
  musicStudio: music,
}

async function git(dir) {
  const call = (...args) => run('git', ['--no-optional-locks', '-C', dir, ...args]).then(({ stdout }) => stdout.trim(), () => null)
  const [last, changes, ahead] = await Promise.all([
    call('log', '-1', '--format=%cs%x09%s'),
    call('status', '--porcelain'),
    call('rev-list', '--count', '@{u}..HEAD'),
  ])
  if (last === null) return null
  const [date, subject] = last.split('\t')
  return { date, subject, changes: changes ? changes.split('\n').length : 0, ahead: Number(ahead ?? 0) }
}

const quote = path => `'${path.replaceAll("'", "'\\''")}'`

async function readProject(root, project) {
  const dir = join(root, project.dir)
  const base = {
    id: project.dir,
    name: project.name,
    schedule: project.schedule,
    links: project.links ?? [],
    commands: (project.commands ?? []).map(command => ({ ...command, run: `cd ${quote(dir)} && ${command.run}` })),
    prompts: await Promise.all((project.prompts ?? []).map(async ({ label, text, file }) => ({
      label,
      text: file ? await readFile(join(dir, file), 'utf8').catch(() => null) : text,
      file: file && join(dir, file),
    }))),
  }
  try {
    const read = project.reader ? readers[project.reader] : basic
    if (!read) throw new Error(`알 수 없는 reader입니다: ${project.reader}`)
    const [state, repository] = await Promise.all([read(dir), git(dir)])
    const items = state.items.map(item => ({ ...item, file: item.file && join(dir, item.file) }))
    return { ...base, ...state, items, git: repository }
  } catch (error) {
    return { ...base, error: error.message }
  }
}

const portOpen = port => new Promise(resolve => {
  const socket = connect({ port, host: '127.0.0.1', timeout: 500 })
  const finish = open => { socket.destroy(); resolve(open) }
  socket.once('connect', () => finish(true)).once('error', () => finish(false)).once('timeout', () => finish(false))
})

export async function readWorkspace({ root, projects, n8nPort = 5678 }) {
  const [n8n, ...cards] = await Promise.all([portOpen(n8nPort), ...projects.map(project => readProject(root, project))])
  return { n8n: { running: n8n, url: `http://127.0.0.1:${n8nPort}` }, projects: cards }
}
