import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FiClock, 
  FiCheck, 
  FiStar, 
  FiUsers,
  FiArrowRight,
  FiPlay
} from 'react-icons/fi'

const courses = [
  {
    id: 1,
    title: 'Gentle Foundations',
    subtitle: 'Your First Steps into Eastern Movement',
    description: 'Perfect for complete beginners. Build body awareness, learn basic breathing techniques, and establish a sustainable wellness routine.',
    duration: '6 weeks',
    sessions: 12,
    level: 'Beginner',
    price: 79,
    originalPrice: 99,
    features: [
      '12 structured video sessions',
      'Downloadable practice guides',
      'Private community access',
      'Certificate of completion',
      'Lifetime access'
    ],
    instructor: {
      name: 'Sarah Chen',
      title: 'Senior Instructor',
      experience: '15 years'
    },
    rating: 4.9,
    students: 2847,
    popular: true
  },
  {
    id: 2,
    title: 'Stress to Serenity',
    subtitle: 'A Complete Stress Management Program',
    description: 'Transform your relationship with stress through progressive movement practices, breathing techniques, and mindfulness exercises.',
    duration: '8 weeks',
    sessions: 24,
    level: 'All Levels',
    price: 129,
    originalPrice: 159,
    features: [
      '24 in-depth video lessons',
      'Daily practice calendar',
      'Stress assessment toolkit',
      'Audio-only sessions for travel',
      '1-on-1 check-in with instructor',
      'Lifetime access'
    ],
    instructor: {
      name: 'Li Wei',
      title: 'Master Practitioner',
      experience: '20 years'
    },
    rating: 5.0,
    students: 1923,
    featured: true
  },
  {
    id: 3,
    title: 'Flexible Body, Calm Mind',
    subtitle: 'Deepen Your Practice',
    description: 'For those ready to progress beyond basics. Explore flowing sequences that enhance flexibility while cultivating mental clarity.',
    duration: '10 weeks',
    sessions: 20,
    level: 'Intermediate',
    price: 149,
    originalPrice: 189,
    features: [
      '20 progressive sessions',
      'Advanced breathing techniques',
      'Movement combinations',
      'Personalized feedback',
      'Community challenges',
      'Lifetime access'
    ],
    instructor: {
      name: 'Michael Wong',
      title: 'Movement Specialist',
      experience: '12 years'
    },
    rating: 4.8,
    students: 1456
  },
  {
    id: 4,
    title: 'Daily Rituals',
    subtitle: 'Morning & Evening Wellness Routines',
    description: 'Create sustainable daily practices with short, effective routines designed for busy modern lives.',
    duration: '4 weeks',
    sessions: 28,
    level: 'All Levels',
    price: 59,
    originalPrice: 79,
    features: [
      '28 daily sessions (15-20 min each)',
      'Morning awakening sequences',
      'Evening wind-down practices',
      'Weekly reflection prompts',
      'Habit tracking tools',
      'Lifetime access'
    ],
    instructor: {
      name: 'Jennifer Liu',
      title: 'Wellness Coach',
      experience: '10 years'
    },
    rating: 4.9,
    students: 3102
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function CourseCenter() {
  const [hoveredCourse, setHoveredCourse] = useState(null)

  return (
    <div className="min-h-screen bg-rice-cream">
      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-rice-white">
        <div className="container-wide">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <span className="text-pine-green text-sm font-medium tracking-wider uppercase">
              Structured Learning
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Course Center
            </h1>
            <p className="text-charcoal text-lg">
              Transform your wellness journey with comprehensive programs designed by 
              expert instructors. Each course guides you through progressive learning 
              for lasting results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Course */}
      <section className="py-12 bg-rice-white border-b border-sand/20">
        <div className="container-wide">
          {courses.filter(c => c.featured).map(course => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-pine-green to-pine-dark rounded-2xl p-8 md:p-12 text-white relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg viewBox="0 0 400 200" className="w-full h-full">
                  <path 
                    fill="currentColor" 
                    d="M0 200 L50 100 L100 150 L200 50 L300 120 L400 60 L400 200 Z"
                    className="text-white"
                  />
                </svg>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-4">
                    Most Popular
                  </span>
                  <h2 className="text-white text-3xl md:text-4xl mb-2">{course.title}</h2>
                  <p className="text-white/80 text-lg mb-4">{course.subtitle}</p>
                  <p className="text-white/70 mb-6">{course.description}</p>

                  <div className="flex flex-wrap items-center gap-6 mb-8">
                    <div className="flex items-center gap-2">
                      <FiClock className="text-white/60" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiPlay className="text-white/60" />
                      <span>{course.sessions} sessions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiUsers className="text-white/60" />
                      <span>{course.students.toLocaleString()} students</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiStar className="text-white fill-white" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-end gap-4 mb-8">
                    <span className="text-4xl font-display">${course.price}</span>
                    <span className="text-white/50 line-through text-xl">${course.originalPrice}</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      Save ${course.originalPrice - course.price}
                    </span>
                  </div>

                  <button className="bg-white text-pine-green px-8 py-4 rounded-lg font-medium hover:bg-rice-white transition-colors inline-flex items-center gap-2">
                    Enroll Now
                    <FiArrowRight />
                  </button>
                </div>

                <div className="hidden lg:block">
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <h3 className="text-lg font-medium mb-4">What You'll Get</h3>
                    <ul className="space-y-3">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <FiCheck className="text-bamboo flex-shrink-0" />
                          <span className="text-white/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-xl font-display">
                        {course.instructor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium">{course.instructor.name}</div>
                      <div className="text-white/60 text-sm">
                        {course.instructor.title} • {course.instructor.experience} experience
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* All Courses */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="text-ink-black mb-12">All Courses</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.filter(c => !c.featured).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-elegant relative"
                onMouseEnter={() => setHoveredCourse(course.id)}
                onMouseLeave={() => setHoveredCourse(null)}
              >
                {course.popular && (
                  <span className="absolute top-4 right-4 bg-pine-green text-white text-xs px-3 py-1 rounded-full">
                    Popular
                  </span>
                )}

                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <h3 className="text-xl text-ink-black mb-1">{course.title}</h3>
                    <p className="text-stone text-sm">{course.subtitle}</p>
                  </div>

                  <p className="text-charcoal text-sm mb-6 flex-grow">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-stone">
                    <span className="flex items-center gap-1">
                      <FiClock /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiPlay /> {course.sessions} sessions
                    </span>
                    <span className="bg-mist px-2 py-0.5 rounded">
                      {course.level}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-6 text-sm">
                    <span className="bg-mist text-charcoal px-2 py-1 rounded">
                      {course.instructor.name}
                    </span>
                    <span className="flex items-center gap-1 text-pine-green">
                      <FiStar className="fill-pine-green" /> {course.rating}
                    </span>
                    <span className="text-stone">
                      {course.students.toLocaleString()} students
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-sand/30">
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-display text-ink-black">${course.price}</span>
                      <span className="text-stone line-through">${course.originalPrice}</span>
                    </div>
                    <button className="btn-primary text-sm">
                      View Course
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-rice-white">
        <div className="container-wide">
          <h2 className="text-ink-black text-center mb-12">Compare All Courses</h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-sand/30">
                  <th className="text-left py-4 px-4 text-stone font-normal">Feature</th>
                  {courses.map(course => (
                    <th key={course.id} className="text-center py-4 px-4">
                      <span className="text-ink-black font-medium">{course.title}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Duration</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4 text-charcoal">
                      {course.duration}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Sessions</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4 text-charcoal">
                      {course.sessions}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Level</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4 text-charcoal">
                      {course.level}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Price</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4">
                      <span className="text-pine-green font-medium">${course.price}</span>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Lifetime Access</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4">
                      <FiCheck className="w-5 h-5 mx-auto text-pine-green" />
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-sand/20">
                  <td className="py-4 px-4 text-stone">Certificate</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4">
                      <FiCheck className="w-5 h-5 mx-auto text-pine-green" />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 text-stone">Community Access</td>
                  {courses.map(course => (
                    <td key={course.id} className="text-center py-4 px-4">
                      <FiCheck className="w-5 h-5 mx-auto text-pine-green" />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-16 bg-rice-cream">
        <div className="container-narrow text-center">
          <div className="w-16 h-16 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-pine-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-ink-black mb-4">30-Day Satisfaction Guarantee</h2>
          <p className="text-charcoal max-w-xl mx-auto">
            Not satisfied with your course? We offer a full refund within 30 days of purchase, 
            no questions asked. Your wellness journey should feel right for you.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-rice-white">
        <div className="container-narrow">
          <h2 className="text-ink-black text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'How long do I have access to a course?',
                a: 'All courses come with lifetime access. Once enrolled, you can revisit the content anytime, as many times as you like.'
              },
              {
                q: 'Do I need any special equipment?',
                a: 'Most practices require no equipment at all. Some optional sessions may suggest a yoga mat or cushion for comfort, but these are not required.'
              },
              {
                q: 'Are the courses suitable for complete beginners?',
                a: 'Absolutely! We have courses specifically designed for beginners. Look for courses marked "Beginner" or "All Levels" in the course catalog.'
              },
              {
                q: 'Can I download the videos for offline viewing?',
                a: 'Yes, all our courses include downloadable video and audio files so you can practice anywhere, even without internet access.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and Apple Pay. All transactions are securely processed through Stripe.'
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-sand/30 pb-6">
                <h3 className="font-medium text-ink-black mb-2">{faq.q}</h3>
                <p className="text-stone text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
