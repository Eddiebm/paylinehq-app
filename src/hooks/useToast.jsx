import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(null)

const COLORS = {
  error:   { bg: '#fef2f2', border: '#fecaca', text: '#991b1b', dot: '#dc2626' },
  success: { bg: '#f0fdf4', border: '#bbf7d0', text: '#166534', dot: '#16a34a' },
  info:    { bg: '#f8fafc', border: '#e2e8f0', text: '#334155', dot: '#64748b' },
}

function ToastItem({ t, onDismiss }) {
  const c = COLORS[t.type] || COLORS.info
  return (
    <div style={{
      pointerEvents: 'all',
      display: 'flex', alignItems: 'flex-start', gap: 10,
      padding: '11px 14px',
      background: c.bg,
      border: `0.5px solid ${c.border}`,
      borderRadius: 10,
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
      maxWidth: 360,
      fontSize: 13,
      lineHeight: 1.45,
      color: c.text,
      animation: 'toastIn 0.18s ease',
    }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot, flexShrink: 0, marginTop: 4 }} />
      <span style={{ flex: 1 }}>{t.message}</span>
      <button
        onClick={() => onDismiss(t.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.text, opacity: 0.45, fontSize: 17, lineHeight: 1, padding: 0, flexShrink: 0, marginTop: -1 }}
      >×</button>
    </div>
  )
}

function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 10000, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map(t => <ToastItem key={t.id} t={t} onDismiss={onDismiss} />)}
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counter = useRef(0)

  const addToast = useCallback((message, type = 'info') => {
    const id = ++counter.current
    setToasts(prev => [...prev.slice(-3), { id, message, type }])
    const ms = type === 'error' ? 6000 : 4000
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), ms)
  }, [])

  const toast = {
    error:   (msg) => addToast(String(msg), 'error'),
    success: (msg) => addToast(String(msg), 'success'),
    info:    (msg) => addToast(String(msg), 'info'),
  }

  const dismiss = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
