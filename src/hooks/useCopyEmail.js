import { useEffect, useRef, useState } from 'react'
import { site } from '../data/portfolio'

function legacyCopy(text) {
  const field = document.createElement('textarea')
  field.value = text
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()
  const copied = document.execCommand('copy')
  field.remove()
  return copied
}

export default function useCopyEmail() {
  const [status, setStatus] = useState('idle')
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    let copied
    try {
      await navigator.clipboard.writeText(site.email)
      copied = true
    } catch {
      copied = legacyCopy(site.email)
    }
    setStatus(copied ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 2500)
  }

  const label = { idle: '이메일 복사', copied: '복사했습니다', failed: '복사하지 못했습니다' }[status]

  return { copy, label }
}
