import React from 'react'
import NavLink from '../../../Component/Navlink'

const DashboardSidebar = ({ isOpen }) => {
  const navItems = [
    { to: '/dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
    { to: '/products', icon: 'fa-box', label: 'Products' },
    { to: '/orders', icon: 'fa-shopping-cart', label: 'Orders' },
    { to: '/customers', icon: 'fa-users', label: 'Customers' },
    { to: '/reviews', icon: 'fa-star', label: 'Reviews' },
    { to: '/reports', icon: 'fa-chart-bar', label: 'Reports' },
    { to: '/settings', icon: 'fa-cog', label: 'Settings' },
    { to: '/profile', icon: 'fa-user', label: 'Profile' },
  ]
  
  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-white border-r border-neutral-200 transition-all duration-300 flex flex-col overflow-y-auto`}>
      <div className="p-6 border-b border-neutral-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-beauty-pink-400 to-beauty-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-sm font-bold">B</span>
          </div>
          {isOpen && (
            <span className="font-semibold text-neutral-800">BeautyAdmin</span>
          )}
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink key={item.to} {...item} />
        ))}
      </nav>
      
      {isOpen && (
        <div className="p-4 border-t border-neutral-100">
          <p className="text-xs text-neutral-400 text-center">© 2024 BeautyStore</p>
        </div>
      )}
    </aside>
  )
}

export default DashboardSidebar