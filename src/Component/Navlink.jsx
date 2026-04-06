import React from 'react'
import { NavLink as RouterNavLink } from 'react-router-dom'

const NavLink = ({ to, icon, label, exact = false }) => {
  return (
    <RouterNavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
          isActive
            ? 'bg-beauty-pink-50 text-beauty-pink-600 font-medium'
            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800'
        }`
      }
    >
      <i className={`fas ${icon} w-5`}></i>
      <span className="text-sm">{label}</span>
    </RouterNavLink>
  )
}

export default NavLink