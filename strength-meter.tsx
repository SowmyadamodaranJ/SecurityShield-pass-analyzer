'use client'

import { motion } from 'framer-motion'
import { getStrengthColor, getStrengthGlowClass } from '@/lib/password-analyzer'

interface StrengthMeterProps {
  score: number // 0-4
  strength: string
  animated?: boolean
}

export function StrengthMeter({
  score,
  strength,
  animated = true,
}: StrengthMeterProps) {
  const colors = [
    'from-red-500 to-red-600',
    'from-orange-500 to-orange-600',
    'from-yellow-500 to-yellow-600',
    'from-cyan-500 to-blue-600',
    'from-green-500 to-emerald-600',
  ]

  const glowColors = [
    'shadow-lg shadow-red-500/50',
    'shadow-lg shadow-orange-500/50',
    'shadow-lg shadow-yellow-500/50',
    'shadow-lg shadow-cyan-500/50',
    'shadow-lg shadow-green-500/50',
  ]

  const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong']

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-300">
          Password Strength
        </span>
        <span className={`text-sm font-bold ${
          score === 0 ? 'text-red-400' :
          score === 1 ? 'text-orange-400' :
          score === 2 ? 'text-yellow-400' :
          score === 3 ? 'text-cyan-400' :
          'text-green-400'
        }`}>
          {strength}
        </span>
      </div>

      {/* Strength bars */}
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            initial={animated ? { scaleY: 0 } : { scaleY: index <= score ? 1 : 0.2 }}
            animate={{ scaleY: index <= score ? 1 : 0.2 }}
            transition={{
              duration: 0.3,
              delay: animated ? index * 0.1 : 0,
            }}
            className={`flex-1 h-2 rounded-full bg-gradient-to-r ${colors[index]} ${
              index <= score ? glowColors[index] : ''
            } origin-bottom`}
          />
        ))}
      </div>

      {/* Strength scale */}
      <div className="flex justify-between text-xs text-slate-500 px-1">
        {labels.map((label, index) => (
          <span
            key={label}
            className={`${
              index <= score
                ? index === 0 ? 'text-red-400' :
                  index === 1 ? 'text-orange-400' :
                  index === 2 ? 'text-yellow-400' :
                  index === 3 ? 'text-cyan-400' :
                  'text-green-400'
                : 'text-slate-600'
            } text-xs`}
          >
            {index === 0 ? 'Weak' : index === 1 ? 'Poor' : index === 2 ? 'Fair' : index === 3 ? 'Good' : 'Excellent'}
          </span>
        ))}
      </div>
    </div>
  )
}
