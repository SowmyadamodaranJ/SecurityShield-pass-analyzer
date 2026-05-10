'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  description?: string
  accent?: 'cyan' | 'purple' | 'pink' | 'green'
  animated?: boolean
}

export function StatsCard({
  icon: Icon,
  label,
  value,
  description,
  accent = 'cyan',
  animated = true,
}: StatsCardProps) {
  const accentClasses = {
    cyan: 'text-cyan-400 shadow-glow border-cyan-500/30',
    purple: 'text-purple-400 shadow-glow-purple border-purple-500/30',
    pink: 'text-pink-400 shadow-glow-pink border-pink-500/30',
    green: 'text-lime-400 shadow-glow-green border-lime-500/30',
  }

  const iconBgClasses = {
    cyan: 'bg-cyan-500/10 border-cyan-500/30',
    purple: 'bg-purple-500/10 border-purple-500/30',
    pink: 'bg-pink-500/10 border-pink-500/30',
    green: 'bg-lime-500/10 border-lime-500/30',
  }

  return (
    <motion.div
      initial={animated ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`glassmorphic-dark p-6 border ${accentClasses[accent]} rounded-xl`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`p-3 rounded-lg border ${iconBgClasses[accent]}`}
        >
          <Icon className={`h-6 w-6 ${accentClasses[accent].split(' ')[0]}`} />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <motion.p
            initial={animated ? { scale: 0.8, opacity: 0 } : { scale: 1, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className={`text-2xl font-bold ${accentClasses[accent].split(' ')[0]} mt-1 truncate`}
          >
            {value}
          </motion.p>
          {description && (
            <p className="text-xs text-slate-500 mt-2">{description}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
