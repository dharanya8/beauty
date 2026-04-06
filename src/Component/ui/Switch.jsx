import React from 'react'

const Switch = ({ checked, onChange, label, disabled = false }) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
        />
        <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${checked ? 'bg-beauty-pink-500' : 'bg-neutral-300'}`} />
        <div className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
      </div>
      {label && <span className="text-sm text-neutral-700">{label}</span>}
    </label>
  )
}

export default Switch