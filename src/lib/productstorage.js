const STORAGE_KEY = 'beauty_products'

const defaultProducts = [
  {
    id: '1',
    name: 'Rose Radiance Serum',
    category: 'Skincare',
    price: 48,
    stock: 142,
    description: 'Hydrating serum with rose extract',
    image: 'https://placehold.co/100x100/fee2e2/f43f5e?text=🌹',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Velvet Matte Lipstick',
    category: 'Makeup',
    price: 29,
    stock: 87,
    description: 'Long-lasting matte lipstick',
    image: 'https://placehold.co/100x100/fee2e2/f43f5e?text=💄',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Hydrating Face Mist',
    category: 'Skincare',
    price: 24,
    stock: 210,
    description: 'Refreshing face mist',
    image: 'https://placehold.co/100x100/fee2e2/f43f5e?text=🌸',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
]

export const getProducts = () => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts))
    return defaultProducts
  }
  return JSON.parse(stored)
}

export const saveProduct = (product) => {
  const products = getProducts()
  const newProduct = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  products.push(newProduct)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  return newProduct
}

export const updateProduct = (id, updates) => {
  const products = getProducts()
  const index = products.findIndex(p => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    return products[index]
  }
  return null
}

export const deleteProduct = (id) => {
  const products = getProducts()
  const filtered = products.filter(p => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}