import React from 'react'
import { useToast } from '../../hooks/use-toast'
import Toast from './Toast'

export function Toaster() {
  const { toasts, removeToast } = useToast()
  
  return (
    <div className="fixed bottom-4 right-4 z-50 w-80">
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onClose={removeToast} />
      ))}
    </div>
  )
}