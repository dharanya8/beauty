import React, { useState } from 'react'
import Input from '../../../components/ui/input'
import { customers } from '../../../data/admindata'

const CustomersPage = () => {
  const [search, setSearch] = useState('')
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Customers</h1>
        <p className="text-neutral-500 mt-1">View and manage customer information</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="p-4 border-b border-neutral-100">
          <Input
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Total Spent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-beauty-pink-100 rounded-full flex items-center justify-center">
                        <span className="text-beauty-pink-600 text-xs font-semibold">
                          {customer.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm">{customer.email}</td>
                  <td className="px-6 py-3 text-sm">{customer.orders}</td>
                  <td className="px-6 py-3 text-sm font-medium">${customer.spent}</td>
                  <td className="px-6 py-3">
                    <button className="text-beauty-pink-600 hover:text-beauty-pink-800">
                      <i className="fas fa-user-edit"></i>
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

export default CustomersPage