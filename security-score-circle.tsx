'use client'

import { motion } from 'framer-motion'

interface SecurityScoreCircleProps {
  score: number // 0-4
  strength: string
  entropy?: number
  size?: 'sm' | 'md' | 'lg'
}

export function SecurityScoreCircle({
  score,
  strength,
  entropy = 0,
  size = 'md',
}: SecurityScoreCircleProps) {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
  }

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-3xl',
    lg: 'text-5xl',
  }

  const labelSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  const colors = [
    { bg: 'from-red-500 to-red-600', text: 'text-red-400' },
    { bg: 'from-orange-500 to-orange-600', text: 'text-orange-400' },
    { bg: 'from-yellow-500 to-yellow-600', text: 'text-yellow-400' },
    { bg: 'from-cyan-500 to-blue-600', text: 'text-cyan-400' },
    { bg: 'from-green-500 to-emerald-600', text: 'text-green-400' },
  ]

  const currentColor = colors[score]
  const radius = 45
  const circumference = 2 * Math.PI * radius
  const offset = circumference - ((score + 1) / 5) * circumference

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`${sizeClasses[size]} relative`}>
        <motion.svg
          className="w-full h-full"
          viewBox="0 0 120 120"
          initial={{ rotate: -90 }}
          animate={{ rotate: -90 }}
        >
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-700"
          />

          {/* Progress circle */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={currentColor.text}
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient
              id="gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={`hsl(${[0, 30, 50, 180, 120][score]}, 100%, 50%)`} />
              <stop offset="100%" stopColor={`hsl(${[0, 30, 50, 200, 140][score]}, 100%, 50%)`} />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`${textSizeClasses[size]} font-bold ${currentColor.text}`}
          >
            {score + 1}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`${labelSizeClasses[size]} text-slate-400`}
          >
            / 5
          </motion.div>
        </div>
      </div>

      {/* Info below circle */}
      <div className="text-center space-y-1">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`${labelSizeClasses[size]} font-semibold ${currentColor.text}`}
        >
          {strength}
        </motion.p>
        {entropy > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs text-slate-400"
          >
            Entropy: {entropy} bits
          </motion.p>
        )}
      </div>
    </div>
  )
}
