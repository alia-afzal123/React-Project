import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductCard from './components/ProductCard'
import Navbar from './components/Navbar'
import CartPage from './components/CartPage'

import './App.css'

// Products data
const products = [
  { id: 1, name: "Nike Shoes", price: 9500, emoji: "👟", category: "shoes" },
  { id: 2, name: "Sapphire Dress", price: 2500, emoji: "👗", category: "dress" },
  { id: 3, name: "Tote Bag", price: 1200, emoji: "👜", category: "bag" },
  { id: 4, name: "Lipstick", price: 800, emoji: "💄", category: "beauty" },
  {id :5 , name : "Watch" , price : 5000 , emoji : "⌚" , category : "accessories"}
]

function App() {
  // ========== STATES ==========
  const [cart, setCart] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // ========== LOCAL STORAGE (Save cart) ==========
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // ========== CART FUNCTIONS (with quantity) ==========
  function addToCart(product) {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      
      if (existingItem) {
        // Product already in cart — increase quantity
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        // New product — add with quantity 1
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  function updateQuantity(index, newQuantity) {
    if (newQuantity < 1) return
    setCart(prevCart => {
      const updated = [...prevCart]
      updated[index] = { ...updated[index], quantity: newQuantity }
      return updated
    })
  }

  function removeFromCart(index) {
    setCart(prevCart => prevCart.filter((_, i) => i !== index))
  }

  // ========== CALCULATIONS ==========
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  // ========== FILTERS ==========
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // ========== CATEGORIES ==========
  const categories = ['all', ...new Set(products.map(p => p.category))]

  return (
    <BrowserRouter>
      <div>
        <Navbar cartCount={cartCount} />
        
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <div className="container">
              {/* Search Bar */}
              <input
                type="text"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-bar"
              />

              {/* Category Filter */}
              <div className="categories">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={selectedCategory === cat ? 'active' : ''}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Products Grid */}
              <div className="cards-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    emoji={product.emoji}
                    onAdd={() => addToCart(product)}
                  />
                ))}
              </div>
            </div>
          } />
          {
<Route path="/cart" element={
  <CartPage
    cart={cart}
    updateQuantity={updateQuantity}
    removeFromCart={removeFromCart}
    total={total}
  />
} />   // ← YEH POORA <Route> ... /> DELETE KARO
}
          
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App