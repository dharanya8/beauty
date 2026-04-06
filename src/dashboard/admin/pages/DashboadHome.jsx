import React from 'react'
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Area, AreaChart 
} from 'recharts'
import StatCard from '../../../Component/Startcard.jsx'
import { revenueData, recentOrders } from '../../../data/admindata'
import { useLocalProducts } from '../../../hooks/useLocalProducts.js'

const DashboardHome = () => {
  const { products } = useLocalProducts()
  
  const stats = {
    totalProducts: products.length,
    totalOrders: 1284,
    totalRevenue: 54892,
    pendingOrders: 23,
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Dashboard</h1>
        <p className="text-neutral-500 mt-1">Welcome back! Here's your store overview</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} icon="fa-dollar-sign" trend="up" trendValue="+12.5%" color="green" />
        <StatCard title="Total Orders" value={stats.totalOrders.toLocaleString()} icon="fa-shopping-cart" trend="up" trendValue="+8.2%" color="blue" />
        <StatCard title="Total Products" value={stats.totalProducts} icon="fa-box" trend="up" trendValue="+3" color="pink" />
        <StatCard title="Pending Orders" value={stats.pendingOrders} icon="fa-clock" trend="down" trendValue="-2" color="orange" />
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <h3 className="font-semibold text-neutral-800 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#f43f5e" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <h3 className="font-semibold text-neutral-800 mb-4">Orders Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#fecdd3" radius={[8,8,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="font-semibold text-neutral-800">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Payment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3 text-sm">{order.id}</td>
                  <td className="px-6 py-3 text-sm">{order.customer}</td>
                  <td className="px-6 py-3 text-sm font-medium">${order.amount}</td>
                  <td className="px-6 py-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${order.payment === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm">
                    <span className="capitalize">{order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome