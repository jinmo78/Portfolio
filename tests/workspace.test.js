import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { isLocal } from '../workspace/plugin.js'
import { parseChecklist, readTrack, readWorkspace } from '../workspace/readers.js'

async function project(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'workspace-'))
  t.after(() => rm(root, { recursive: true }))
  for (const [name, content] of Object.entries(files)) {
    await mkdir(dirname(join(root, name)), { recursive: true })
    await writeFile(join(root, name), typeof content === 'string' ? content : JSON.stringify(content))
  }
  return root
}
const read = async (root, config) => (await readWorkspace({ root, n8nPort: 1, projects: [{ name: '시험', ...config }] })).projects[0]

test('게시 목록에서 상태, 제목 속 세로줄, 고정 댓글을 읽는다', () => {
  const rows = parseChecklist(`| 게시 | 폴더 | 편 | 유튜브 제목 | 게시일 | 링크 | 고정 댓글 |
|---|---|---|---|---|---|---|
| ✅ | a | 12편 | 밤 \\| 에피쿠로스 | 2026-12-25 | https://x | ✅ |
| ⏰ | b | 13편 | 예약 | 2026-12-29 21:00 예약 | https://y | ⬜ |
| ⬜ | c | 14편 | 남음 | - | - | ⬜ |`)
  assert.deepEqual(rows.map(row => row.state), ['posted', 'reserved', 'todo'])
  assert.equal(rows[0].title, '밤 | 에피쿠로스')
  assert.deepEqual(rows.map(row => row.commented), [true, false, false])
})

test('블로그 상태는 최근 것부터 보여 주고, 잠금이 있으면 실행 중으로 표시한다', async t => {
  const state = (date, status) => ({ date, status, title: `${date} 글`, updated: `${date}T10:00:00`, files: { draft: `초안/${date}.md` }, issues: ['확인'] })
  const files = { 'blog/automation/state/2026-12-02.json': state('2026-12-02', '확인 필요'), 'blog/automation/state/2026-12-01.json': state('2026-12-01', '검토 대기') }
  const root = await project(t, files)
  const card = await read(root, { dir: 'blog', reader: 'postDraft' })
  assert.deepEqual(card.badge, { text: '확인 필요', tone: 'warn' })
  assert.equal(card.items[0].file, join(root, 'blog/초안/2026-12-02.md'))
  await writeFile(join(root, 'blog/automation/state/.lock'), '')
  assert.equal((await read(root, { dir: 'blog', reader: 'postDraft' })).badge.text, '실행 중')
})

test('곡마다 남은 일을 찾는다', async t => {
  const root = await project(t, { 'lyrics.txt': '가사', 'images/01.png': '', 'images/02.png': '' })
  assert.deepEqual((await readTrack(root)).missing, ['음원', '이미지', '본편', '쇼츠', '유튜브 문구'])
})

test('명령어에는 폴더 이동을 붙이고, 읽지 못한 프로젝트는 오류로 표시한다', async t => {
  const root = await project(t, { "it's/prompt.md": '지침' })
  const card = await read(root, { dir: "it's", reader: 'nightMargin', commands: [{ label: '실행', run: 'ls' }], prompts: [{ label: '파일', file: 'prompt.md' }] })
  assert.equal(card.commands[0].run, `cd '${root}/it'\\''s' && ls`)
  assert.equal(card.prompts[0].text, '지침')
  assert.match(card.error, /ENOENT/)
})

test('reader가 없는 프로젝트도 추가할 수 있고, 없는 폴더와 잘못된 reader는 오류로 표시한다', async t => {
  const root = await project(t, { 'app/README.md': '설명' })
  const card = await read(root, { dir: 'app', commands: [{ label: '실행', run: 'npm run dev' }] })
  assert.equal(card.error, undefined)
  assert.equal(card.commands.length, 1)
  assert.match((await read(root, { dir: '없음' })).error, /ENOENT/)
  assert.match((await read(root, { dir: 'app', reader: '오타' })).error, /알 수 없는 reader/)
})

test('이 컴퓨터에서 연 화면의 요청만 받는다', () => {
  const request = (remoteAddress, host, site) => ({ socket: { remoteAddress }, headers: { host, 'sec-fetch-site': site } })
  assert.ok(isLocal(request('127.0.0.1', 'localhost:5173', 'same-origin')))
  assert.ok(isLocal(request('::1', '[::1]:5173')))
  assert.ok(!isLocal(request('192.168.0.5', 'localhost:5173')))
  assert.ok(!isLocal(request('127.0.0.1', 'evil.example:5173')))
  assert.ok(!isLocal(request('127.0.0.1', 'localhost:5173', 'cross-site')))
})
