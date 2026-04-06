import React from 'react'

const Textarea = ({ 
  label, 
  error, 
  rows = 4, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={`w-full px-4 py-2.5 rounded-xl border ${error ? 'border-red-300' : 'border-neutral-200'} focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-transparent transition-all duration-200 ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
}

export default Textarea