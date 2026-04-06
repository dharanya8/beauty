import React, { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { revenueData } from '../../../data/admindata'

const ReportsPage = () => {
  const [period, setPeriod] = useState('6m')
  
  const categoryData = [
    { name: 'Skincare', value: 45 },
    { name: 'Makeup', value: 30 },
    { name: 'Hair', value: 15 },
    { name: 'Fragrance', value: 10 },
  ]
  
  const COLORS = ['#f43f5e', '#fecdd3', '#fda4af', '#fb7185']
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-neutral-800">Sales Reports</h1>
          <p className="text-neutral-500 mt-1">Analytics and insights</p>
        </div>
        <select className="px-3 py-2 rounded-xl border border-neutral-200 bg-white text-sm">
          <option>Last 6 Months</option>
          <option>Last Year</option>
          <option>Last 30 Days</option>
        </select>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <h3 className="font-semibold text-neutral-800 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#f43f5e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <h3 className="font-semibold text-neutral-800 mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default ReportsPage