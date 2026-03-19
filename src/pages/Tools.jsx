import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FiActivity, 
  FiClock, 
  FiWind, 
  FiMusic,
  FiHeart,
  FiPlay,
  FiPause,
  FiRotateCcw,
  FiCheck
} from 'react-icons/fi'

const tools = [
  {
    id: 'breathing',
    icon: FiWind,
    name: 'Guided Breathing',
    description: 'Synchronized breathing patterns for relaxation and focus.',
    color: 'pine-green'
  },
  {
    id: 'timer',
    icon: FiClock,
    name: 'Practice Timer',
    description: 'Customizable timer with gentle interval chimes.',
    color: 'pine-green'
  },
  {
    id: 'streak',
    icon: FiActivity,
    name: 'Streak Tracker',
    description: 'Track your daily practice consistency.',
    color: 'pine-green'
  },
  {
    id: 'sounds',
    icon: FiMusic,
    name: 'Ambient Sounds',
    description: 'Nature sounds and gentle melodies for practice.',
    color: 'pine-green'
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

// Breathing Exercise Component
function BreathingTool() {
  const [phase, setPhase] = useState('inhale')
  const [isActive, setIsActive] = useState(false)
  const [duration, setDuration] = useState(5)

  const phases = {
    inhale: { text: 'Inhale', scale: 1.5, duration: duration },
    hold: { text: 'Hold', scale: 1.5, duration: duration },
    exhale: { text: 'Exhale', scale: 1, duration: duration }
  }

  return (
    <div className="card-elegant">
      <h3 className="font-medium text-ink-black mb-4 flex items-center gap-2">
        <FiWind /> Guided Breathing
      </h3>
      
      <div className="text-center py-12">
        <div className="relative w-48 h-48 mx-auto">
          <motion.div
            className="absolute inset-0 rounded-full bg-pine-green/10"
            animate={{
              scale: isActive ? phases[phase].scale : 1,
            }}
            transition={{
              duration: duration,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute inset-4 rounded-full bg-pine-green/20"
            animate={{
              scale: isActive ? phases[phase].scale * 0.9 : 0.9,
            }}
            transition={{
              duration: duration,
              ease: 'easeInOut'
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-display text-pine-green">
              {isActive ? phases[phase].text : 'Start'}
            </span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setIsActive(!isActive)}
            className="btn-primary flex items-center gap-2"
          >
            {isActive ? <FiPause /> : <FiPlay />}
            {isActive ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setIsActive(false)
              setPhase('inhale')
            }}
            className="btn-secondary"
          >
            <FiRotateCcw />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-sand/30">
        <span className="text-sm text-stone">Breaths per cycle:</span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDuration(Math.max(3, duration - 1))}
            className="w-8 h-8 rounded-full bg-rice-cream flex items-center justify-center hover:bg-mist"
          >
            -
          </button>
          <span className="w-8 text-center">{duration}</span>
          <button
            onClick={() => setDuration(Math.min(8, duration + 1))}
            className="w-8 h-8 rounded-full bg-rice-cream flex items-center justify-center hover:bg-mist"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

// Practice Timer Component
function TimerTool() {
  const [minutes, setMinutes] = useState(15)
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)

  const presets = [5, 10, 15, 20, 30]

  return (
    <div className="card-elegant">
      <h3 className="font-medium text-ink-black mb-4 flex items-center gap-2">
        <FiClock /> Practice Timer
      </h3>

      <div className="text-center py-8">
        <div className="font-display text-6xl text-ink-black mb-8">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {presets.map(min => (
            <button
              key={min}
              onClick={() => setMinutes(min)}
              className={`px-4 py-2 rounded-full text-sm ${
                minutes === min
                  ? 'bg-pine-green text-white'
                  : 'bg-rice-cream text-charcoal hover:bg-mist'
              }`}
            >
              {min} min
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsActive(!isActive)}
            className="btn-primary flex items-center gap-2"
          >
            {isActive ? <FiPause /> : <FiPlay />}
            {isActive ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setIsActive(false)
              setSeconds(0)
            }}
            className="btn-secondary"
          >
            <FiRotateCcw />
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-sand/30">
        <label className="flex items-center gap-3 text-sm text-stone">
          <input type="checkbox" className="w-4 h-4 accent-pine-green" />
          Enable interval chimes every 5 minutes
        </label>
      </div>
    </div>
  )
}

// Streak Tracker Component
function StreakTool() {
  const currentStreak = 12
  const longestStreak = 28
  const thisMonth = 18

  const days = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    completed: i < 18
  }))

  return (
    <div className="card-elegant">
      <h3 className="font-medium text-ink-black mb-4 flex items-center gap-2">
        <FiActivity /> Practice Streak
      </h3>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-pine-green/5 rounded-lg">
          <div className="text-2xl font-display text-pine-green">{currentStreak}</div>
          <div className="text-xs text-stone">Current Streak</div>
        </div>
        <div className="text-center p-4 bg-pine-green/5 rounded-lg">
          <div className="text-2xl font-display text-pine-green">{longestStreak}</div>
          <div className="text-xs text-stone">Best Streak</div>
        </div>
        <div className="text-center p-4 bg-pine-green/5 rounded-lg">
          <div className="text-2xl font-display text-pine-green">{thisMonth}</div>
          <div className="text-xs text-stone">This Month</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-stone mb-3">
          <span>March 2026</span>
          <span>60% completion</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="text-center text-xs text-stone py-1">
              {day}
            </div>
          ))}
          {days.map((d, i) => (
            <div
              key={i}
              className={`aspect-square rounded flex items-center justify-center text-xs ${
                d.completed
                  ? 'bg-pine-green text-white'
                  : 'bg-rice-cream text-stone'
              }`}
            >
              {d.completed ? <FiCheck size={12} /> : d.day}
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-sand/30">
        <p className="text-sm text-stone">
          {currentStreak > 0 ? (
            <span className="text-pine-green flex items-center gap-2">
              <FiHeart /> You're on a {currentStreak}-day streak! Keep it up.
            </span>
          ) : (
            'Start your streak today with any practice session!'
          )}
        </p>
      </div>
    </div>
  )
}

// Ambient Sounds Component
function SoundsTool() {
  const [activeSound, setActiveSound] = useState(null)

  const sounds = [
    { id: 'rain', name: 'Gentle Rain', icon: '🌧️' },
    { id: 'forest', name: 'Forest', icon: '🌲' },
    { id: 'river', name: 'Flowing Water', icon: '💧' },
    { id: 'wind', name: 'Soft Wind', icon: '🍃' },
    { id: 'fire', name: 'Crackling Fire', icon: '🔥' },
    { id: 'birds', name: 'Morning Birds', icon: '🐦' },
  ]

  return (
    <div className="card-elegant">
      <h3 className="font-medium text-ink-black mb-4 flex items-center gap-2">
        <FiMusic /> Ambient Sounds
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {sounds.map(sound => (
          <button
            key={sound.id}
            onClick={() => setActiveSound(activeSound === sound.id ? null : sound.id)}
            className={`p-4 rounded-lg flex flex-col items-center gap-2 transition-colors ${
              activeSound === sound.id
                ? 'bg-pine-green text-white'
                : 'bg-rice-cream text-charcoal hover:bg-mist'
            }`}
          >
            <span className="text-2xl">{sound.icon}</span>
            <span className="text-sm">{sound.name}</span>
          </button>
        ))}
      </div>

      {activeSound && (
        <div className="mt-6 pt-6 border-t border-sand/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-stone">
              Now Playing: {sounds.find(s => s.id === activeSound)?.name}
            </span>
            <div className="flex items-center gap-3">
              <input 
                type="range" 
                min="0" 
                max="100" 
                defaultValue="50"
                className="w-24 accent-pine-green"
              />
              <button 
                onClick={() => setActiveSound(null)}
                className="btn-secondary text-xs py-1 px-3"
              >
                Stop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Tools() {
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
              Your Wellness Companion
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Practice Tools
            </h1>
            <p className="text-charcoal max-w-2xl">
              Enhance your practice with our carefully designed tools. 
              Track progress, time your sessions, and create the perfect environment for wellness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BreathingTool />
            <TimerTool />
            <StreakTool />
            <SoundsTool />
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 bg-rice-white">
        <div className="container-wide">
          <h2 className="text-ink-black text-center mb-12">More Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-4">
                <FiActivity className="w-8 h-8 text-pine-green" />
              </div>
              <h3 className="font-medium text-ink-black mb-2">Practice Planner</h3>
              <p className="text-sm text-stone mb-4">
                Schedule your weekly practice sessions and get reminders.
              </p>
              <button className="btn-secondary text-sm">
                Coming Soon
              </button>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-4">
                <FiHeart className="w-8 h-8 text-pine-green" />
              </div>
              <h3 className="font-medium text-ink-black mb-2">Wellness Journal</h3>
              <p className="text-sm text-stone mb-4">
                Log your mood, energy levels, and practice reflections.
              </p>
              <button className="btn-secondary text-sm">
                Coming Soon
              </button>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-pine-green/10 flex items-center justify-center mx-auto mb-4">
                <FiClock className="w-8 h-8 text-pine-green" />
              </div>
              <h3 className="font-medium text-ink-black mb-2">Goal Tracker</h3>
              <p className="text-sm text-stone mb-4">
                Set wellness goals and track your progress over time.
              </p>
              <button className="btn-secondary text-sm">
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
