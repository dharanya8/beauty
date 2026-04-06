import React, { useState } from 'react'
import Input from '../../../components/ui/input'
import { recentOrders } from '../../../data/admindata'

const OrdersPage = () => {
  const [search, setSearch] = useState('')
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Orders</h1>
        <p className="text-neutral-500 mt-1">Track and manage customer orders</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="p-4 border-b border-neutral-100">
          <Input
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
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
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3 text-sm">{order.id}</td>
                  <td className="px-6 py-3 text-sm">{order.customer}</td>
                  <td className="px-6 py-3 text-sm font-medium">${order.amount}</td>
                  <td className="px-6 py-3 text-sm">{order.payment}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700 capitalize">{order.status}</span>
                  </td>
                  <td className="px-6 py-3">
                    <button className="text-beauty-pink-600 hover:text-beauty-pink-800">
                      <i className="fas fa-eye"></i>
                    </button>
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

export default OrdersPage