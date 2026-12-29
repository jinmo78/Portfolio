import { useEffect, useRef } from 'react'
import Icon from './Icon'

// 열려 있을 때만 렌더링합니다. 닫으면 브라우저가 원래 버튼으로 포커스를 돌려줍니다.
export default function Dialog({ title, actions, onClose, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={event => event.target === ref.current && ref.current.close()}
      className={`site-dialog ${className}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center gap-3 border-b border-line bg-white py-1 pr-2 pl-5">
          <p className="min-w-0 flex-1 truncate font-bold">{title}</p>
          {actions}
          <button type="button" autoFocus aria-label="닫기" onClick={() => ref.current.close()} className="grid size-12 place-items-center rounded-full hover:text-accent">
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1">{children}</div>
      </div>
    </dialog>
  )
}
