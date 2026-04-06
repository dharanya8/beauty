import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../../components/ui/button'
import Input from '../../../components/ui/input'
import Textarea from '../../../components/ui/textarea'
import { useLocalProducts } from '../../../hooks/useLocalProducts'
import { useToast } from '../../../hooks/use-toast'

const AddProductPage = () => {
  const navigate = useNavigate()
  const { addProduct } = useLocalProducts()
  const { addToast } = useToast()
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: '',
    image: 'https://placehold.co/100x100/fee2e2/f43f5e?text=✨',
  })
  
  const handleSubmit = (e) => {
    e.preventDefault()
    const product = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      status: 'active',
    }
    addProduct(product)
    addToast({ title: 'Success', description: 'Product added successfully', variant: 'success' })
    navigate('/products')
  }
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-800">Add New Product</h1>
        <p className="text-neutral-500 mt-1">Fill in the product details</p>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-soft p-6 space-y-5">
        <Input
          label="Product Name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        
        <Input
          label="Category"
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price ($)"
            type="number"
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
          <Input
            label="Stock Quantity"
            type="number"
            required
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          />
        </div>
        
        <Textarea
          label="Description"
          rows={4}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        
        <div className="flex gap-3 pt-4">
          <Button type="submit">Create Product</Button>
          <Button type="button" variant="outline" onClick={() => navigate('/products')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}

export default AddProductPage