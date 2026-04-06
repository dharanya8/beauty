import React, { useEffect } from 'react'

const Toast = ({ id, title, description, variant = 'default', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id)
    }, 5000)
    
    return () => clearTimeout(timer)
  }, [id, onClose])
  
  const variants = {
    default: 'bg-white border-neutral-200',
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
  }
  
  const icons = {
    success: '✓',
    error: '✕',
    warning: '!',
    default: 'ℹ',
  }
  
  const icon = icons[variant] || icons.default
  
  return (
    <div className={`${variants[variant]} border rounded-xl shadow-medium p-4 mb-3 animate-in slide-in-from-right duration-300`}>
      <div className="flex gap-3">
        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-current flex items-center justify-center text-white text-xs">
          {icon}
        </div>
        <div className="flex-1">
          {title && <h4 className="font-semibold text-sm">{title}</h4>}
          {description && <p className="text-sm mt-0.5">{description}</p>}
        </div>
        <button onClick={() => onClose(id)} className="text-neutral-400 hover:text-neutral-600">
          ✕
        </button>
      </div>
    </div>
  )
}

export default Toast