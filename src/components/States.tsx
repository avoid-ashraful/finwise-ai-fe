export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return <div className="surface status-panel">{label}</div>
}

export function ErrorState({ message }: { message: string }) {
  return <div className="surface status-panel status-panel--error">{message}</div>
}
