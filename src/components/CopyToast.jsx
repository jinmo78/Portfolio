export default function CopyToast({ message }) {
  return (
    <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 bottom-[calc(var(--mobile-bar-space)+0.75rem)] z-50 flex justify-center md:bottom-6">
      {message && (
        <p className="copy-toast rounded-full border border-white/15 bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  )
}
