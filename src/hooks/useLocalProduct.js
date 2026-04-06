import { useState, useEffect } from 'react'
import { getProducts, saveProduct, updateProduct, deleteProduct } from '../lib/productStorage'

export const useLocalProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadProducts()
  }, [])
  
  const loadProducts = () => {
    setProducts(getProducts())
    setLoading(false)
  }
  
  const addProduct = (product) => {
    const newProduct = saveProduct(product)
    setProducts(prev => [...prev, newProduct])
    return newProduct
  }
  
  const editProduct = (id, updates) => {
    const updated = updateProduct(id, updates)
    setProducts(prev => prev.map(p => p.id === id ? updated : p))
    return updated
  }
  
  const removeProduct = (id) => {
    deleteProduct(id)
    setProducts(prev => prev.filter(p => p.id !== id))
  }
  
  return {
    products,
    loading,
    addProduct,
    editProduct,
    removeProduct,
  }
}