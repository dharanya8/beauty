import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../../components/ui/button'
import Input from '../../../components/ui/input'
import { useLocalProducts } from '../../../hooks/useLocalProducts'
import { formatCurrency } from '../../../lib/utils'

const ProductsPage = () => {
  const navigate = useNavigate()
  const { products, removeProduct } = useLocalProducts()
  const [search, setSearch] = useState('')
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-neutral-800">Products</h1>
          <p className="text-neutral-500 mt-1">Manage your product catalog</p>
        </div>
        <Button onClick={() => navigate('/products/add')}>
          <i className="fas fa-plus mr-2"></i> Add Product
        </Button>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="p-4 border-b border-neutral-100">
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-sm font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm">{product.category}</td>
                  <td className="px-6 py-3 text-sm font-medium">{formatCurrency(product.price)}</td>
                  <td className="px-6 py-3 text-sm">{product.stock}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">Active</span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      <button className="text-beauty-pink-600 hover:text-beauty-pink-800">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button onClick={() => removeProduct(product.id)} className="text-red-500 hover:text-red-700">
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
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

export default ProductsPage