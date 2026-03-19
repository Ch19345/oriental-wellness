import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlayCircle, FiClock, FiFilter, FiSearch, FiX } from 'react-icons/fi'

const categories = [
  { id: 'all', name: 'All Practices' },
  { id: 'morning', name: 'Morning Routines' },
  { id: 'stress-relief', name: 'Stress Relief' },
  { id: 'flexibility', name: 'Flexibility' },
  { id: 'strength', name: 'Gentle Strength' },
  { id: 'meditation', name: 'Mindfulness' },
  { id: 'evening', name: 'Evening Wind-Down' },
]

const levels = [
  { id: 'all', name: 'All Levels' },
  { id: 'beginner', name: 'Beginner' },
  { id: 'intermediate', name: 'Intermediate' },
  { id: 'advanced', name: 'Advanced' },
]

const tutorials = [
  {
    id: 1,
    title: 'Gentle Morning Awakening',
    description: 'A soft, energizing sequence to start your day with clarity and intention.',
    duration: '15 min',
    level: 'Beginner',
    category: 'morning',
    instructor: 'Sarah Chen',
    rating: 4.9,
    views: '12.5K'
  },
  {
    id: 2,
    title: 'Desk Tension Release',
    description: 'Quick stretches targeting neck, shoulders, and lower back for office workers.',
    duration: '10 min',
    level: 'All Levels',
    category: 'stress-relief',
    instructor: 'Michael Wong',
    rating: 4.8,
    views: '8.3K'
  },
  {
    id: 3,
    title: 'Flowing River Sequence',
    description: 'Smooth, continuous movements that mimic flowing water for deep relaxation.',
    duration: '25 min',
    level: 'Intermediate',
    category: 'flexibility',
    instructor: 'Li Wei',
    rating: 5.0,
    views: '15.2K'
  },
  {
    id: 4,
    title: 'Breath and Balance',
    description: 'Combine breathing techniques with gentle standing movements for stability.',
    duration: '20 min',
    level: 'Beginner',
    category: 'meditation',
    instructor: 'Sarah Chen',
    rating: 4.9,
    views: '9.1K'
  },
  {
    id: 5,
    title: 'Evening Serenity Flow',
    description: 'Unwind from your day with calming, restorative movements before sleep.',
    duration: '18 min',
    level: 'All Levels',
    category: 'evening',
    instructor: 'Jennifer Liu',
    rating: 4.7,
    views: '11.8K'
  },
  {
    id: 6,
    title: 'Core Stability for Beginners',
    description: 'Gentle core strengthening that builds stability without strain.',
    duration: '15 min',
    level: 'Beginner',
    category: 'strength',
    instructor: 'Michael Wong',
    rating: 4.8,
    views: '7.4K'
  },
  {
    id: 7,
    title: 'Stress Melt Mini-Session',
    description: 'A quick 5-minute practice to release tension during busy days.',
    duration: '5 min',
    level: 'All Levels',
    category: 'stress-relief',
    instructor: 'Li Wei',
    rating: 4.9,
    views: '25.6K'
  },
  {
    id: 8,
    title: 'Spinal Flexibility Flow',
    description: 'Improve spinal mobility with gentle twists and elongating stretches.',
    duration: '22 min',
    level: 'Intermediate',
    category: 'flexibility',
    instructor: 'Sarah Chen',
    rating: 4.8,
    views: '6.2K'
  },
  {
    id: 9,
    title: 'Mindful Walking Practice',
    description: 'Transform your daily walk into a moving meditation for mental clarity.',
    duration: '12 min',
    level: 'All Levels',
    category: 'meditation',
    instructor: 'Jennifer Liu',
    rating: 4.9,
    views: '10.3K'
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function TutorialLibrary() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory
    const matchesLevel = selectedLevel === 'all' || tutorial.level === selectedLevel
    const matchesSearch = tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesLevel && matchesSearch
  })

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
              Practice Library
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Tutorial Library
            </h1>
            <p className="text-charcoal max-w-2xl">
              Explore our collection of gentle movement practices. Each session is designed 
              to help you find calm, build flexibility, and enhance your overall wellness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-rice-white border-b border-sand/20 sticky top-20 z-30">
        <div className="container-wide">
          <div className="py-4 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
              <input
                type="text"
                placeholder="Search tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-rice-cream border border-sand/30 rounded-lg focus:outline-none focus:border-pine-green text-sm"
              />
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-rice-cream border border-sand/30 rounded-lg focus:outline-none focus:border-pine-green text-sm"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-2 bg-rice-cream border border-sand/30 rounded-lg focus:outline-none focus:border-pine-green text-sm"
              >
                {levels.map(level => (
                  <option key={level.id} value={level.id}>{level.name}</option>
                ))}
              </select>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              className="lg:hidden flex items-center gap-2 text-charcoal"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FiFilter />
              <span className="text-sm">Filters</span>
            </button>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="lg:hidden pb-4 space-y-3"
            >
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 bg-rice-cream border border-sand/30 rounded-lg focus:outline-none focus:border-pine-green text-sm"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-4 py-2 bg-rice-cream border border-sand/30 rounded-lg focus:outline-none focus:border-pine-green text-sm"
              >
                {levels.map(level => (
                  <option key={level.id} value={level.id}>{level.name}</option>
                ))}
              </select>
            </motion.div>
          )}
        </div>
      </section>

      {/* Tutorial Grid */}
      <section className="section-padding">
        <div className="container-wide">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-sm text-stone">
              Showing {filteredTutorials.length} of {tutorials.length} tutorials
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTutorials.map((tutorial, index) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card-elegant group cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-pine-green/10 to-bamboo/10 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <svg 
                    viewBox="0 0 200 100" 
                    className="w-3/4 h-auto text-pine-green/20"
                  >
                    <path 
                      fill="currentColor" 
                      d="M0 100 L30 50 L70 80 L110 30 L150 70 L200 40 L200 100 Z"
                      opacity="0.4"
                    />
                    <path 
                      fill="currentColor" 
                      d="M0 100 L50 60 L100 90 L160 50 L200 70 L200 100 Z"
                      opacity="0.3"
                    />
                  </svg>
                  <div className="absolute inset-0 bg-pine-green/0 group-hover:bg-pine-green/10 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <FiPlayCircle className="w-8 h-8 text-pine-green" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-ink-black/70 text-white text-xs px-2 py-1 rounded">
                    {tutorial.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-ink-black group-hover:text-pine-green transition-colors">
                    {tutorial.title}
                  </h3>
                </div>
                
                <p className="text-stone text-sm mb-4 line-clamp-2">
                  {tutorial.description}
                </p>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="bg-mist text-charcoal px-2 py-1 rounded">
                      {tutorial.level}
                    </span>
                    <span className="text-stone">•</span>
                    <span className="text-stone">{tutorial.instructor}</span>
                  </div>
                  <div className="flex items-center gap-1 text-pine-green">
                    <span>★</span>
                    <span>{tutorial.rating}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-sand/30 text-xs text-stone">
                  {tutorial.views} views
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredTutorials.length === 0 && (
            <div className="text-center py-16">
              <p className="text-stone mb-4">No tutorials match your filters.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedLevel('all')
                  setSearchQuery('')
                }}
                className="btn-secondary text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-pine-green py-16">
        <div className="container-wide text-center">
          <h2 className="text-white mb-4">Ready to Deepen Your Practice?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Join our structured courses for comprehensive programs that guide you through 
            progressive learning journeys.
          </p>
          <a href="/courses" className="bg-white text-pine-green px-8 py-3 rounded-lg font-medium hover:bg-rice-white transition-colors inline-block">
            Explore Courses
          </a>
        </div>
      </section>
    </div>
  )
}
