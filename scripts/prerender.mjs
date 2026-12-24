// 빌드된 dist/index.html에 본문을 채웁니다. 검색엔진과 JavaScript를 실행하지 않는 도구도 내용을 읽을 수 있습니다.
import { existsSync } from 'node:fs'
import { readFile, rm, writeFile } from 'node:fs/promises'

const htmlFile = new URL('../dist/index.html', import.meta.url)
const serverDir = new URL('../dist-ssr/', import.meta.url)
const emptyRoot = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', serverDir))
const template = await readFile(htmlFile, 'utf8')
if (!template.includes(emptyRoot)) throw new Error(`dist/index.html에 ${emptyRoot}가 없습니다.`)

// React가 본문 앞에 붙이는 이미지 preload 태그는 <head>로 옮깁니다.
const rendered = render()
const preloads = rendered.match(/^(?:<link[^>]*>)*/)[0]
const body = rendered.slice(preloads.length)
if (!body.includes('<h1')) throw new Error('본문이 비어 있습니다.')

const html = template
  .replace('</head>', () => `${preloads}</head>`)
  .replace(emptyRoot, () => `<div id="root">${body}</div>`)

for (const [, path] of html.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)) {
  if (!existsSync(new URL(`../dist/${path}`, import.meta.url))) throw new Error(`빌드 결과에 없는 파일입니다: ${path}`)
}

await writeFile(htmlFile, html)
await rm(serverDir, { recursive: true })
console.log(`본문을 dist/index.html에 넣었습니다 (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB).`)
