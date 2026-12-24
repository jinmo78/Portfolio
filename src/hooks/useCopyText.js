import { useEffect, useRef, useState } from 'react'

function legacyCopy(text) {
  const previousFocus = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)

  try {
    field.select()
    return document.execCommand('copy')
  } finally {
    field.remove()
    previousFocus?.focus({ preventScroll: true })
  }
}

export default function useCopyText(text, { idle, done }) {
  const [status, setStatus] = useState('idle')
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    let copied
    try {
      await navigator.clipboard.writeText(text)
      copied = true
    } catch {
      try {
        copied = legacyCopy(text)
      } catch {
        copied = false
      }
    }
    setStatus(copied ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 2500)
  }

  const label = { idle, copied: '복사했습니다', failed: '복사하지 못했습니다' }[status]
  const message = { idle: '', copied: done, failed: '복사하지 못했습니다' }[status]

  return { copy, label, message }
}
