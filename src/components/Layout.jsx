import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMenu, 
  FiX, 
  FiHeart,
  FiMail,
  FiInstagram,
  FiYoutube
} from 'react-icons/fi'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Tutorials', path: '/tutorials' },
  { name: 'Courses', path: '/courses' },
  { name: 'Community', path: '/community' },
  { name: 'Shop', path: '/shop' },
  { name: 'Tools', path: '/tools' },
]

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-rice-white/95 backdrop-blur-md shadow-sm' 
            : 'bg-transparent'
        }`}
      >
        <nav className="container-wide flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-full h-full text-pine-green">
                <path 
                  fill="currentColor" 
                  d="M20 5c-2 0-3.5 1.5-3.5 3.5 0 1.2.6 2.3 1.5 3-3.5 1.5-6 5-6 9 0 5.5 4.5 10 10 10s10-4.5 10-10c0-4-2.5-7.5-6-9 .9-.7 1.5-1.8 1.5-3 0-2-1.5-3.5-3.5-3.5h-4zm2 5c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7z"
                  style={{ transform: 'rotate(-30deg)', transformOrigin: 'center' }}
                />
              </svg>
            </div>
            <span className="font-display text-xl text-ink-black">
              Oriental Wellness
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path}
                className={`nav-link ${
                  location.pathname === item.path 
                    ? 'text-pine-green' 
                    : 'text-charcoal'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/courses" className="btn-primary text-sm">
              Start Your Journey
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-rice-white border-t border-sand/30"
            >
              <div className="container-wide py-6 flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path}
                    className={`py-3 text-lg font-medium ${
                      location.pathname === item.path 
                        ? 'text-pine-green' 
                        : 'text-charcoal'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-sand/30">
                  <Link to="/courses" className="btn-primary w-full text-center block">
                    Start Your Journey
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-ink-black text-rice-white">
        <div className="container-wide py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg viewBox="0 0 40 40" className="w-full h-full text-pine-green">
                    <path 
                      fill="currentColor" 
                      d="M20 5c-2 0-3.5 1.5-3.5 3.5 0 1.2.6 2.3 1.5 3-3.5 1.5-6 5-6 9 0 5.5 4.5 10 10 10s10-4.5 10-10c0-4-2.5-7.5-6-9 .9-.7 1.5-1.8 1.5-3 0-2-1.5-3.5-3.5-3.5h-4zm2 5c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7z"
                      style={{ transform: 'rotate(-30deg)', transformOrigin: 'center' }}
                    />
                  </svg>
                </div>
                <span className="font-display text-lg">Oriental Wellness</span>
              </div>
              <p className="text-stone text-sm leading-relaxed">
                Embrace gentle movement and inner peace through 
                time-honored Eastern practices adapted for modern life.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-lg mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-stone">
                <li><Link to="/tutorials" className="hover:text-pine-green transition-colors">Tutorial Library</Link></li>
                <li><Link to="/courses" className="hover:text-pine-green transition-colors">Course Center</Link></li>
                <li><Link to="/community" className="hover:text-pine-green transition-colors">Community</Link></li>
                <li><Link to="/shop" className="hover:text-pine-green transition-colors">Wellness Shop</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-display text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-stone">
                <li><Link to="/privacy" className="hover:text-pine-green transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-pine-green transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="hover:text-pine-green transition-colors">Cookie Policy</Link></li>
                <li><a href="mailto:support@orientalwellness.com" className="hover:text-pine-green transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h4 className="font-display text-lg mb-4">Stay Connected</h4>
              <p className="text-sm text-stone mb-4">
                Subscribe for weekly wellness tips and exclusive content.
              </p>
              <form className="flex gap-2 mb-6">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 bg-charcoal text-rice-white px-4 py-2 rounded-lg text-sm border border-charcoal focus:border-pine-green focus:outline-none"
                />
                <button type="submit" className="btn-primary text-sm px-4 py-2">
                  Join
                </button>
              </form>
              <div className="flex gap-4">
                <a href="#" className="text-stone hover:text-pine-green transition-colors" aria-label="Instagram">
                  <FiInstagram size={20} />
                </a>
                <a href="#" className="text-stone hover:text-pine-green transition-colors" aria-label="YouTube">
                  <FiYoutube size={20} />
                </a>
                <a href="#" className="text-stone hover:text-pine-green transition-colors" aria-label="Email">
                  <FiMail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-charcoal mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone">
              © {new Date().getFullYear()} Oriental Wellness. All rights reserved.
            </p>
            <p className="text-xs text-stone">
              Made with <FiHeart className="inline text-pine-green" /> for mindful movement
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
