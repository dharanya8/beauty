import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  onClick,
  type = 'button',
  ...props 
}) => {
  const variants = {
    primary: 'bg-beauty-pink-500 text-white hover:bg-beauty-pink-600 shadow-soft',
    secondary: 'bg-white text-beauty-pink-600 border border-beauty-pink-200 hover:bg-beauty-pink-50',
    outline: 'border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700',
    ghost: 'hover:bg-beauty-pink-50 text-neutral-600',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 rounded-xl text-sm',
    lg: 'px-6 py-3 rounded-xl text-base',
  }
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variants[variant]} ${sizes[size]} font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button