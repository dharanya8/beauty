import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DashboardHeader = ({ onMenuClick }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  
  return (
    <header className="bg-white border-b border-neutral-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
        >
          <i className="fas fa-bars text-neutral-600"></i>
        </button>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm"></i>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl border border-neutral-200 bg-neutral-50 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-transparent"
            />
          </div>
          
          <button className="relative p-2 rounded-lg hover:bg-neutral-100">
            <i className="fas fa-bell text-neutral-600"></i>
            <span className="absolute top-1 right-1 w-2 h-2 bg-beauty-pink-500 rounded-full"></span>
          </button>
          
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-neutral-100 transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-beauty-pink-400 to-beauty-pink-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-semibold">AD</span>
            </div>
            <span className="text-sm font-medium text-neutral-700 hidden sm:inline">Admin</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader