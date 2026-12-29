// 개인 작업실의 서버 쪽입니다. 개발 서버에서만 켜지고 배포 결과에는 들어가지 않습니다.
// 파일을 읽기만 합니다. 명령을 실행하거나 프로젝트를 고치는 기능은 없습니다.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { readWorkspace } from './readers.js'

const local = new Set(['localhost', '127.0.0.1', '[::1]'])
const loopback = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])

// 이 컴퓨터에서 연 작업실 화면의 요청만 받습니다.
export function isLocal(request) {
  const host = (request.headers.host ?? '').replace(/:\d+$/, '')
  const site = request.headers['sec-fetch-site']
  return loopback.has(request.socket.remoteAddress) && local.has(host) && (!site || site === 'same-origin' || site === 'none')
}

async function status(root) {
  const configFile = join(root, 'workspace.local.json')
  let config
  try {
    config = JSON.parse(await readFile(configFile, 'utf8'))
  } catch (error) {
    return {
      configFile,
      error: error.code === 'ENOENT'
        ? 'workspace.local.json이 없습니다. workspace/config.example.json을 복사해 프로젝트 폴더에 만드세요.'
        : `workspace.local.json을 읽지 못했습니다: ${error.message}`,
    }
  }
  return { configFile, ...(await readWorkspace(config)) }
}

export default function workspace() {
  return {
    name: 'johnk-workspace',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = request.url.split('?')[0]
        if (!/^\/(?:__)?workspace(?:\/|$)/.test(path)) return next()
        if (!isLocal(request)) {
          response.statusCode = 403
          return response.end('이 컴퓨터에서만 열 수 있습니다.')
        }
        if (path === '/workspace') {
          response.writeHead(302, { Location: '/workspace/' })
          return response.end()
        }
        if (path !== '/__workspace/status') return next()
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        response.setHeader('Cache-Control', 'no-store')
        response.end(JSON.stringify(await status(server.config.root)))
      })
    },
  }
}
