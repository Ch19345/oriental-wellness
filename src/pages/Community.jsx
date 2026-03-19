import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiMessageCircle, 
  FiHeart, 
  FiShare2,
  FiBookmark,
  FiUsers,
  FiCalendar,
  FiMapPin,
  FiClock,
  FiImage
} from 'react-icons/fi'

const communityPosts = [
  {
    id: 1,
    author: 'Emma Thompson',
    location: 'Melbourne, Australia',
    avatar: 'ET',
    time: '2 hours ago',
    content: 'Just completed the 30-day morning flow challenge! The difference in my energy levels is incredible. Highly recommend starting with just 10 minutes each day. 🌅',
    likes: 47,
    comments: 12,
    image: null,
    tags: ['Morning Routine', 'Challenge Complete']
  },
  {
    id: 2,
    author: 'David Chen',
    location: 'Toronto, Canada',
    avatar: 'DC',
    time: '5 hours ago',
    content: 'After 3 months of consistent practice, I finally feel the mind-body connection that instructors always talk about. It\'s like discovering a hidden language your body speaks.',
    likes: 89,
    comments: 24,
    image: true,
    tags: ['Progress', 'Mindfulness']
  },
  {
    id: 3,
    author: 'Sophie Williams',
    location: 'London, UK',
    avatar: 'SW',
    time: '8 hours ago',
    content: 'For anyone struggling with consistency - I\'ve found practicing at the same time every day creates a natural rhythm. Mine is right before breakfast. What\'s your preferred practice time?',
    likes: 34,
    comments: 31,
    image: null,
    tags: ['Tips', 'Consistency']
  },
  {
    id: 4,
    author: 'Marcus Johnson',
    location: 'Los Angeles, USA',
    avatar: 'MJ',
    time: '1 day ago',
    content: 'The Evening Unwind session has completely changed my sleep quality. Falling asleep faster and waking up more refreshed. Has anyone else experienced this?',
    likes: 156,
    comments: 42,
    image: true,
    tags: ['Evening Practice', 'Sleep']
  }
]

const events = [
  {
    id: 1,
    title: 'Global Wellness Day Live Session',
    date: 'March 21, 2026',
    time: '10:00 AM PST',
    attendees: 342,
    type: 'Live Stream'
  },
  {
    id: 2,
    title: 'Beginner Q&A with Sarah Chen',
    date: 'March 23, 2026',
    time: '6:00 PM GMT',
    attendees: 128,
    type: 'Workshop'
  },
  {
    id: 3,
    title: 'Spring Renewal 7-Day Challenge',
    date: 'March 25, 2026',
    time: 'Daily at 7:00 AM Local',
    attendees: 891,
    type: 'Challenge'
  }
]

const groups = [
  { name: 'Morning Practitioners', members: 1243, description: 'Early risers who practice before dawn' },
  { name: 'Desk Warriors', members: 892, description: 'Office workers incorporating wellness breaks' },
  { name: 'Over 50s Wellness', members: 756, description: 'Mature practitioners sharing experiences' },
  { name: 'Anxiety Relief Community', members: 2104, description: 'Support for stress and anxiety management' }
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function Community() {
  const [activeTab, setActiveTab] = useState('feed')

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
              Connect & Share
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Community
            </h1>
            <p className="text-charcoal max-w-2xl">
              Join thousands of practitioners worldwide. Share your journey, ask questions, 
              and find inspiration from others on the path to wellness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-rice-white border-b border-sand/20 sticky top-20 z-30">
        <div className="container-wide">
          <div className="flex gap-8 overflow-x-auto">
            {[
              { id: 'feed', label: 'Community Feed' },
              { id: 'events', label: 'Events' },
              { id: 'groups', label: 'Groups' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-pine-green text-pine-green'
                    : 'border-transparent text-stone hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {activeTab === 'feed' && (
                <div className="space-y-6">
                  {/* Create Post */}
                  <div className="card-elegant">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-pine-green/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-pine-green font-medium text-sm">You</span>
                      </div>
                      <div className="flex-1">
                        <textarea
                          placeholder="Share your practice experience..."
                          rows={3}
                          className="w-full bg-transparent border border-sand/30 rounded-lg p-3 text-sm focus:outline-none focus:border-pine-green resize-none"
                        />
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex gap-4">
                            <button className="text-stone hover:text-pine-green transition-colors">
                              <FiImage size={18} />
                            </button>
                          </div>
                          <button className="btn-primary text-sm py-2">
                            Post
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Posts */}
                  {communityPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card-elegant"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-pine-green flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-medium text-sm">{post.avatar}</span>
                        </div>
                        <div>
                          <div className="font-medium text-ink-black">{post.author}</div>
                          <div className="text-xs text-stone flex items-center gap-2">
                            <FiMapPin size={12} />
                            {post.location}
                            <span>•</span>
                            {post.time}
                          </div>
                        </div>
                      </div>

                      <p className="text-charcoal mb-4">{post.content}</p>

                      {post.image && (
                        <div className="aspect-video bg-gradient-to-br from-pine-green/10 to-bamboo/10 rounded-lg mb-4 flex items-center justify-center">
                          <svg viewBox="0 0 200 100" className="w-1/2 h-auto text-pine-green/20">
                            <path fill="currentColor" d="M0 100 L50 30 L100 70 L150 20 L200 50 L200 100 Z" opacity="0.3" />
                            <path fill="currentColor" d="M0 100 L40 50 L90 90 L140 40 L200 70 L200 100 Z" opacity="0.2" />
                          </svg>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs bg-mist text-stone px-2 py-1 rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-sand/30">
                        <div className="flex items-center gap-6">
                          <button className="flex items-center gap-2 text-stone hover:text-pine-green transition-colors text-sm">
                            <FiHeart /> {post.likes}
                          </button>
                          <button className="flex items-center gap-2 text-stone hover:text-pine-green transition-colors text-sm">
                            <FiMessageCircle /> {post.comments}
                          </button>
                          <button className="flex items-center gap-2 text-stone hover:text-pine-green transition-colors text-sm">
                            <FiShare2 />
                          </button>
                        </div>
                        <button className="text-stone hover:text-pine-green transition-colors">
                          <FiBookmark />
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  <div className="text-center">
                    <button className="btn-secondary text-sm">
                      Load More Posts
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'events' && (
                <div className="space-y-6">
                  {events.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card-elegant"
                    >
                      <div className="flex items-start gap-6">
                        <div className="w-16 h-16 bg-pine-green/10 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                          <span className="text-pine-green font-medium">Mar</span>
                          <span className="text-ink-black text-xl font-display">
                            {event.date.split(' ')[1].replace(',', '')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-medium text-ink-black mb-1">{event.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-stone">
                                <span className="flex items-center gap-1">
                                  <FiClock size={14} /> {event.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <FiUsers size={14} /> {event.attendees} attending
                                </span>
                              </div>
                            </div>
                            <span className="bg-pine-green/10 text-pine-green text-xs px-3 py-1 rounded-full whitespace-nowrap">
                              {event.type}
                            </span>
                          </div>
                          <div className="mt-4 flex items-center gap-4">
                            <button className="btn-primary text-sm py-2">
                              RSVP Now
                            </button>
                            <button className="btn-secondary text-sm py-2">
                              Add to Calendar
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === 'groups' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {groups.map((group, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="card-elegant cursor-pointer hover:border-pine-green"
                    >
                      <h3 className="font-medium text-ink-black mb-1">{group.name}</h3>
                      <p className="text-sm text-stone mb-4">{group.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-stone flex items-center gap-1">
                          <FiUsers size={14} /> {group.members.toLocaleString()} members
                        </span>
                        <button className="btn-secondary text-xs py-1.5 px-4">
                          Join
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="card-elegant bg-pine-green text-white">
                <h3 className="font-medium mb-4">Community Stats</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/70">Total Members</span>
                    <span className="font-medium">50,284</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Active Today</span>
                    <span className="font-medium">3,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Posts This Week</span>
                    <span className="font-medium">1,203</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Countries</span>
                    <span className="font-medium">87</span>
                  </div>
                </div>
              </div>

              {/* Upcoming Event Banner */}
              <div className="card-elegant">
                <h3 className="font-medium text-ink-black mb-4">Next Event</h3>
                <div className="bg-rice-cream rounded-lg p-4">
                  <div className="flex items-center gap-2 text-pine-green text-sm mb-2">
                    <FiCalendar size={14} />
                    <span>March 21, 2026</span>
                  </div>
                  <h4 className="font-medium text-ink-black mb-2">Global Wellness Day</h4>
                  <p className="text-sm text-stone mb-4">
                    Join us for a special live session celebrating wellness worldwide.
                  </p>
                  <button className="btn-primary w-full text-sm">
                    Set Reminder
                  </button>
                </div>
              </div>

              {/* Popular Topics */}
              <div className="card-elegant">
                <h3 className="font-medium text-ink-black mb-4">Popular Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {['Morning Routine', 'Stress Relief', 'Flexibility', 'Sleep', 
                    'Mindfulness', 'Beginner Tips', 'Progress Pics', 'Motivation'
                  ].map((topic, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-mist text-charcoal px-3 py-1.5 rounded-full cursor-pointer hover:bg-pine-green hover:text-white transition-colors"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Community Guidelines */}
              <div className="card-elegant border-pine-green/20">
                <h3 className="font-medium text-ink-black mb-3">Community Guidelines</h3>
                <ul className="text-sm text-stone space-y-2">
                  <li>• Be respectful and supportive</li>
                  <li>• Share authentic experiences</li>
                  <li>• No medical advice or claims</li>
                  <li>• Celebrate all progress levels</li>
                  <li>• Ask questions freely</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
