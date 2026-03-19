import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FiPlayCircle, 
  FiUsers, 
  FiAward, 
  FiHeart,
  FiArrowRight,
  FiCalendar,
  FiStar
} from 'react-icons/fi'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const stats = [
  { number: '50K+', label: 'Active Practitioners', icon: FiUsers },
  { number: '200+', label: 'Gentle Sessions', icon: FiPlayCircle },
  { number: '15+', label: 'Expert Instructors', icon: FiAward },
  { number: '98%', label: 'Stress Relief Rating', icon: FiHeart },
]

const featuredPractices = [
  {
    title: 'Morning Flow',
    description: 'Start your day with gentle movements that awaken your body and calm your mind.',
    duration: '15 min',
    level: 'All Levels',
    image: 'morning-flow'
  },
  {
    title: 'Evening Unwind',
    description: 'Release tension accumulated throughout the day with restorative sequences.',
    duration: '20 min',
    level: 'Beginner',
    image: 'evening-unwind'
  },
  {
    title: 'Desk Relief',
    description: 'Quick exercises designed for professionals working long hours at their desks.',
    duration: '10 min',
    level: 'All Levels',
    image: 'desk-relief'
  },
]

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Sydney, Australia',
    quote: 'These gentle practices have completely transformed my relationship with stress. I feel more centered and energized throughout my day.',
    rating: 5
  },
  {
    name: 'James K.',
    location: 'London, UK',
    quote: 'Finally found movement that respects my body\'s limits while still being challenging. The instructors are incredibly knowledgeable.',
    rating: 5
  },
  {
    name: 'Emma L.',
    location: 'Vancouver, Canada',
    quote: 'The quality of instruction is exceptional. Every session feels like a mini-retreat from the chaos of daily life.',
    rating: 5
  }
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-rice-cream overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 bg-cloud-pattern opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-rice-white to-transparent" />
        
        {/* Decorative Circle */}
        <motion.div 
          className="absolute top-1/4 right-0 w-96 h-96 bg-pine-green/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container-wide relative z-10">
          <motion.div 
            className="max-w-3xl"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block text-pine-green text-sm font-medium tracking-wider uppercase mb-4"
            >
              Gentle Movement for Modern Life
            </motion.span>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-ink-black mb-6"
            >
              Find Your Balance,{' '}
              <span className="text-pine-green">Embrace Your Flow</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-charcoal text-lg md:text-xl mb-8 max-w-2xl leading-relaxed"
            >
              Discover the art of gentle fitness inspired by Eastern wellness traditions. 
              Transform stress into serenity with practices designed for your modern lifestyle.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/tutorials" className="btn-primary text-center flex items-center justify-center gap-2">
                Start Free Practice
                <FiArrowRight />
              </Link>
              <Link to="/courses" className="btn-secondary text-center">
                Explore Courses
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-sand/30"
            >
              <div className="flex items-center gap-2">
                <FiStar className="text-pine-green" />
                <span className="text-sm text-stone">4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <FiUsers className="text-pine-green" />
                <span className="text-sm text-stone">50,000+ Members</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCalendar className="text-pine-green" />
                <span className="text-sm text-stone">New Content Weekly</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-rice-white">
        <div className="container-wide">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3 text-pine-green" />
                <div className="font-display text-3xl md:text-4xl text-ink-black mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-stone">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Practices */}
      <section className="section-padding bg-rice-cream">
        <div className="container-wide">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="text-pine-green text-sm font-medium tracking-wider uppercase"
            >
              Quick Start
            </motion.span>
            <motion.h2 
              variants={fadeInUp}
              className="text-ink-black mt-2 mb-4"
            >
              Gentle Practices for Every Moment
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-charcoal"
            >
              No equipment needed. No experience required. Just press play and begin your journey to wellness.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {featuredPractices.map((practice, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="card-elegant group cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-pine-green/10 to-bamboo/10 rounded-lg mb-6 flex items-center justify-center overflow-hidden relative">
                  {/* Mountain/Wave Illustration */}
                  <svg 
                    viewBox="0 0 200 100" 
                    className="w-3/4 h-auto text-pine-green/30 group-hover:text-pine-green/50 transition-colors duration-500"
                  >
                    <path 
                      fill="currentColor" 
                      d="M0 100 L50 30 L100 70 L150 20 L200 60 L200 100 Z"
                      opacity="0.3"
                    />
                    <path 
                      fill="currentColor" 
                      d="M0 100 L40 50 L90 90 L140 40 L200 80 L200 100 Z"
                      opacity="0.2"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-pine-green/10 flex items-center justify-center group-hover:bg-pine-green/20 transition-colors">
                      <FiPlayCircle className="w-8 h-8 text-pine-green" />
                    </div>
                  </div>
                </div>
                <h3 className="text-ink-black mb-2 group-hover:text-pine-green transition-colors">
                  {practice.title}
                </h3>
                <p className="text-stone text-sm mb-4">
                  {practice.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-stone">
                  <span className="bg-mist px-3 py-1 rounded-full">{practice.duration}</span>
                  <span className="bg-mist px-3 py-1 rounded-full">{practice.level}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/tutorials" className="btn-secondary inline-flex items-center gap-2">
              View All Tutorials
              <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-rice-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.span 
                variants={fadeInUp}
                className="text-pine-green text-sm font-medium tracking-wider uppercase"
              >
                Why Oriental Wellness
              </motion.span>
              <motion.h2 
                variants={fadeInUp}
                className="text-ink-black mt-2 mb-6"
              >
                Movement That Honors Your Body
              </motion.h2>
              <motion.p 
                variants={fadeInUp}
                className="text-charcoal mb-8"
              >
                Our approach blends time-tested Eastern movement philosophies with modern understanding of physical wellness. 
                Every session is crafted to reduce stress, improve flexibility, and cultivate inner calm.
              </motion.p>

              <motion.div variants={fadeInUp} className="space-y-6">
                {[
                  {
                    title: 'Gentle Yet Effective',
                    description: 'Build strength and flexibility without strain or injury risk.'
                  },
                  {
                    title: 'Stress Relief Focused',
                    description: 'Every session incorporates breathing and relaxation techniques.'
                  },
                  {
                    title: 'Expert Guidance',
                    description: 'Learn from certified instructors with decades of experience.'
                  },
                  {
                    title: 'Anywhere, Anytime',
                    description: 'Practice at home, at work, or while traveling. All you need is space to move.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-pine-green/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-pine-green font-medium">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-ink-black mb-1">{item.title}</h4>
                      <p className="text-sm text-stone">{item.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/5] bg-gradient-to-br from-pine-green/5 to-bamboo/5 rounded-2xl p-8 flex items-center justify-center">
                {/* Abstract Wellness Illustration */}
                <svg viewBox="0 0 200 200" className="w-full h-full text-pine-green/20">
                  <circle cx="100" cy="100" r="80" fill="currentColor" opacity="0.1" />
                  <circle cx="100" cy="100" r="60" fill="currentColor" opacity="0.15" />
                  <circle cx="100" cy="100" r="40" fill="currentColor" opacity="0.2" />
                  <path 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    d="M100 20 L100 180 M20 100 L180 100"
                    opacity="0.3"
                  />
                  <path 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1"
                    d="M100 100 L100 40 M100 100 L150 100 M100 100 L70 130"
                    opacity="0.5"
                  />
                </svg>
              </div>
              {/* Floating Card */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pine-green/10 flex items-center justify-center">
                    <FiHeart className="w-6 h-6 text-pine-green" />
                  </div>
                  <div>
                    <div className="font-display text-2xl text-ink-black">50K+</div>
                    <div className="text-sm text-stone">Happy Practitioners</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-rice-cream">
        <div className="container-wide">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="text-pine-green text-sm font-medium tracking-wider uppercase"
            >
              Community Stories
            </motion.span>
            <motion.h2 
              variants={fadeInUp}
              className="text-ink-black mt-2 mb-4"
            >
              What Our Community Says
            </motion.h2>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="card-elegant"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 text-pine-green fill-pine-green" />
                  ))}
                </div>
                <p className="text-charcoal mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pine-green/10 flex items-center justify-center">
                    <span className="text-pine-green font-medium">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-ink-black">{testimonial.name}</div>
                    <div className="text-sm text-stone">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-pine-green">
        <div className="container-wide">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-white mb-6"
            >
              Begin Your Wellness Journey Today
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-white/80 text-lg mb-8"
            >
              Join thousands of practitioners who have discovered the power of gentle movement. 
              Start with free tutorials or dive deeper with guided courses.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link 
                to="/tutorials" 
                className="bg-white text-pine-green px-8 py-4 rounded-lg font-medium hover:bg-rice-white transition-colors inline-flex items-center justify-center gap-2"
              >
                Try Free Tutorials
                <FiArrowRight />
              </Link>
              <Link 
                to="/courses" 
                className="bg-transparent text-white px-8 py-4 rounded-lg font-medium border-2 border-white hover:bg-white/10 transition-colors"
              >
                Explore Courses
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
