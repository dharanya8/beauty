import { createContext, useContext, useState, useCallback } from 'react'

let toastId = 0
let listeners = []

export const addToast = (toast) => {
  const id = ++toastId
  const newToast = { ...toast, id }
  listeners.forEach(listener => listener(newToast))
  return id
}

export const removeToast = (id) => {
  listeners.forEach(listener => listener({ type: 'REMOVE', id }))
}

export const useToast = () => {
  const [toasts, setToasts] = useState([])
  
  const add = useCallback((toast) => {
    const id = ++toastId
    setToasts(prev => [...prev, { ...toast, id }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 5000)
    return id
  }, [])
  
  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])
  
  return { toasts, addToast: add, removeToast: remove }
}