import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiShoppingBag, 
  FiStar, 
  FiFilter,
  FiHeart,
  FiPlus,
  FiMinus,
  FiCheck
} from 'react-icons/fi'

const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'apparel', name: 'Apparel' },
  { id: 'equipment', name: 'Equipment' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'digital', name: 'Digital Guides' },
]

const products = [
  {
    id: 1,
    name: 'Organic Cotton Practice Set',
    description: 'Breathable, eco-friendly top and pants designed for gentle movement.',
    price: 89,
    originalPrice: 119,
    category: 'apparel',
    rating: 4.9,
    reviews: 234,
    colors: ['Sand', 'Pine', 'Cloud'],
    image: 'apparel'
  },
  {
    id: 2,
    name: 'Bamboo Meditation Cushion',
    description: 'Ergonomically designed cushion with organic buckwheat fill for optimal posture.',
    price: 59,
    originalPrice: null,
    category: 'equipment',
    rating: 4.8,
    reviews: 189,
    colors: ['Natural'],
    image: 'cushion'
  },
  {
    id: 3,
    name: 'Recycled Rubber Yoga Mat',
    description: 'Non-slip, eco-conscious mat with subtle oriental wave pattern.',
    price: 78,
    originalPrice: 95,
    category: 'equipment',
    rating: 5.0,
    reviews: 312,
    colors: ['Stone', 'Pine'],
    image: 'mat'
  },
  {
    id: 4,
    name: 'Linen Practice Wrap',
    description: 'Versatile wrap for warmth before and after practice sessions.',
    price: 65,
    originalPrice: null,
    category: 'apparel',
    rating: 4.7,
    reviews: 98,
    colors: ['Rice', 'Mist'],
    image: 'wrap'
  },
  {
    id: 5,
    name: 'Cork Yoga Blocks (Set of 2)',
    description: 'Sustainable cork blocks for support and alignment in gentle poses.',
    price: 42,
    originalPrice: null,
    category: 'equipment',
    rating: 4.9,
    reviews: 156,
    colors: ['Natural'],
    image: 'blocks'
  },
  {
    id: 6,
    name: 'Silk Eye Pillow',
    description: 'Weighted silk eye pillow with lavender for deep relaxation.',
    price: 35,
    originalPrice: null,
    category: 'accessories',
    rating: 4.8,
    reviews: 267,
    colors: ['Indigo', 'Sand', 'Sage'],
    image: 'eyepillow'
  },
  {
    id: 7,
    name: 'Complete Practice Guide',
    description: 'Digital guide with 50+ sequences, breathing exercises, and wellness tips.',
    price: 29,
    originalPrice: 49,
    category: 'digital',
    rating: 4.9,
    reviews: 523,
    colors: [],
    image: 'guide',
    digital: true
  },
  {
    id: 8,
    name: 'Organic Cotton Strap',
    description: '8-foot cotton strap with D-ring for gentle stretching support.',
    price: 22,
    originalPrice: null,
    category: 'equipment',
    rating: 4.7,
    reviews: 134,
    colors: ['Natural', 'Pine'],
    image: 'strap'
  },
  {
    id: 9,
    name: 'Mindfulness Journal',
    description: 'Undated journal with prompts for daily reflection and practice tracking.',
    price: 28,
    originalPrice: null,
    category: 'accessories',
    rating: 4.6,
    reviews: 89,
    colors: ['Linen'],
    image: 'journal'
  },
  {
    id: 10,
    name: 'Bamboo Water Bottle',
    description: 'Insulated bottle with natural bamboo exterior, keeps drinks cold 24hrs.',
    price: 45,
    originalPrice: null,
    category: 'accessories',
    rating: 4.8,
    reviews: 201,
    colors: ['Natural', 'Black'],
    image: 'bottle'
  },
  {
    id: 11,
    name: 'Breathing Exercise Cards',
    description: '30 beautifully designed cards with breathing techniques for calm.',
    price: 24,
    originalPrice: null,
    category: 'digital',
    rating: 4.9,
    reviews: 178,
    colors: [],
    image: 'cards'
  },
  {
    id: 12,
    name: 'Meditation Timer',
    description: 'Simple wooden timer with soft chime for unguided practice sessions.',
    price: 55,
    originalPrice: null,
    category: 'accessories',
    rating: 4.7,
    reviews: 92,
    colors: ['Walnut'],
    image: 'timer'
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState([])

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const addToCart = (productId) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId)
      if (existing) {
        return prev.map(item => 
          item.id === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { id: productId, quantity: 1 }]
    })
  }

  const cartTotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id)
    return sum + (product.price * item.quantity)
  }, 0)

  return (
    <div className="min-h-screen bg-rice-cream">
      {/* Header */}
      <section className="pt-16 pb-8 bg-rice-white">
        <div className="container-wide">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <span className="text-pine-green text-sm font-medium tracking-wider uppercase">
              Wellness Essentials
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Wellness Shop
            </h1>
            <p className="text-charcoal max-w-2xl">
              Thoughtfully curated products to support your gentle movement practice. 
              Eco-conscious, sustainable, and designed with intention.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Cart */}
      <section className="bg-rice-white border-b border-sand/20 sticky top-20 z-30">
        <div className="container-wide py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto flex-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-pine-green text-white'
                    : 'bg-rice-cream text-charcoal hover:bg-mist'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 bg-ink-black text-white px-4 py-2 rounded-lg relative">
            <FiShoppingBag />
            <span className="text-sm">Cart</span>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-pine-green rounded-full text-xs flex items-center justify-center">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="card-elegant group cursor-pointer"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gradient-to-br from-rice-cream to-mist rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <svg 
                    viewBox="0 0 100 100" 
                    className="w-1/2 h-auto text-pine-green/20 group-hover:scale-110 transition-transform duration-500"
                  >
                    {product.image === 'apparel' && (
                      <path fill="currentColor" d="M50 10 L70 20 L70 50 L65 90 L35 90 L30 50 L30 20 Z" opacity="0.3" />
                    )}
                    {product.image === 'cushion' && (
                      <ellipse cx="50" cy="60" rx="35" ry="15" fill="currentColor" opacity="0.3" />
                    )}
                    {product.image === 'mat' && (
                      <rect x="20" y="20" width="60" height="70" rx="3" fill="currentColor" opacity="0.2" />
                    )}
                    {product.image === 'wrap' && (
                      <path fill="currentColor" d="M30 20 Q50 30 70 20 L80 80 Q50 70 20 80 Z" opacity="0.3" />
                    )}
                    {product.image === 'blocks' && (
                      <>
                        <rect x="25" y="40" width="25" height="35" rx="2" fill="currentColor" opacity="0.25" />
                        <rect x="50" y="50" width="25" height="25" rx="2" fill="currentColor" opacity="0.35" />
                      </>
                    )}
                    {product.image === 'eyepillow' && (
                      <ellipse cx="50" cy="50" rx="40" ry="15" fill="currentColor" opacity="0.3" />
                    )}
                    {product.image === 'guide' && (
                      <rect x="25" y="15" width="50" height="70" rx="3" fill="currentColor" opacity="0.25" />
                    )}
                    {product.image === 'strap' && (
                      <rect x="15" y="45" width="70" height="8" rx="4" fill="currentColor" opacity="0.3" />
                    )}
                    {product.image === 'journal' && (
                      <rect x="25" y="15" width="50" height="70" rx="2" fill="currentColor" opacity="0.25" />
                    )}
                    {product.image === 'bottle' && (
                      <path fill="currentColor" d="M40 15 L40 25 L35 30 L35 85 L65 85 L65 30 L60 25 L60 15 Z" opacity="0.25" />
                    )}
                    {product.image === 'cards' && (
                      <>
                        <rect x="30" y="20" width="40" height="25" rx="2" fill="currentColor" opacity="0.15" />
                        <rect x="30" y="35" width="40" height="25" rx="2" fill="currentColor" opacity="0.25" />
                        <rect x="30" y="50" width="40" height="25" rx="2" fill="currentColor" opacity="0.35" />
                      </>
                    )}
                    {product.image === 'timer' && (
                      <>
                        <circle cx="50" cy="50" r="30" fill="currentColor" opacity="0.2" />
                        <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.5" />
                        <line x1="50" y1="50" x2="50" y2="30" stroke="currentColor" strokeWidth="2" opacity="0.4" />
                      </>
                    )}
                  </svg>
                  
                  {product.digital && (
                    <span className="absolute top-2 left-2 bg-ink-black text-white text-xs px-2 py-1 rounded">
                      Digital
                    </span>
                  )}

                  <button className="absolute top-2 right-2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiHeart className="text-stone hover:text-pine-green" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-medium text-ink-black group-hover:text-pine-green transition-colors text-sm">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 text-pine-green text-xs">
                    <FiStar className="fill-pine-green" size={12} />
                    <span>{product.rating}</span>
                  </div>
                </div>

                <p className="text-stone text-xs mb-3 line-clamp-2">
                  {product.description}
                </p>

                {product.colors.length > 0 && (
                  <div className="flex gap-1 mb-3">
                    {product.colors.slice(0, 4).map((color, idx) => (
                      <span key={idx} className="text-xs bg-mist text-stone px-2 py-0.5 rounded">
                        {color}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-sand/30">
                  <div className="flex items-end gap-2">
                    <span className="font-medium text-ink-black">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-stone line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      addToCart(product.id)
                    }}
                    className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1"
                  >
                    <FiPlus size={14} /> Add
                  </button>
                </div>

                <div className="text-xs text-stone mt-2">
                  {product.reviews} reviews
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-12 bg-rice-white border-t border-sand/20">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-pine-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-medium text-ink-black mb-1">Free Shipping</h3>
              <p className="text-sm text-stone">On orders over $75 in US, UK, EU, AU</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-pine-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-medium text-ink-black mb-1">Easy Returns</h3>
              <p className="text-sm text-stone">30-day hassle-free returns</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-pine-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-medium text-ink-black mb-1">Secure Checkout</h3>
              <p className="text-sm text-stone">SSL encrypted with Stripe & PayPal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-pine-green">
        <div className="container-wide text-center">
          <h2 className="text-white mb-8">Our Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '🌿', label: 'Eco-Friendly Materials' },
              { icon: '♻️', label: 'Sustainable Packaging' },
              { icon: '🤝', label: 'Ethical Manufacturing' },
              { icon: '📦', label: 'Carbon-Neutral Shipping' }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-white/80 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
