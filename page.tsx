'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  Shield,
  Zap,
  Lock,
  TrendingUp,
  ArrowRight,
  Check,
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: 'Real-Time Analysis',
      description: 'Instant password strength evaluation with detailed entropy calculations.',
      accent: 'cyan',
    },
    {
      icon: Lock,
      title: 'Crack Time Estimation',
      description: 'Realistic time-to-crack estimates based on computational complexity.',
      accent: 'purple',
    },
    {
      icon: TrendingUp,
      title: 'Smart Generator',
      description: 'Customizable password generation with security best practices.',
      accent: 'pink',
    },
    {
      icon: Shield,
      title: 'Security Insights',
      description: 'Comprehensive analytics dashboard tracking password security trends.',
      accent: 'green',
    },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950/10 to-slate-950">
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"
              animate={{
                x: [0, -50, 0],
                y: [0, -30, 0],
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold tracking-tight"
              >
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  CyberShield
                </span>
                <br />
                <span className="text-slate-100">Password Guardian</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
              >
                Analyze, generate, and understand password security with cutting-edge
                cryptographic analysis and real-time intelligence.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              >
                <Link href="/analyzer">
                  <Button className="cyber-button-primary group">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/generator">
                  <Button className="cyber-button-secondary">
                    Generate Password
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
            {/* Section title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
                Powerful Security Features
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Everything you need to master password security and protect your digital
                identity.
              </p>
            </motion.div>

            {/* Features grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                const accentMap = {
                  cyan: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30',
                  purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30',
                  pink: 'from-pink-500/20 to-pink-600/20 border-pink-500/30',
                  green: 'from-green-500/20 to-green-600/20 border-green-500/30',
                }

                const textColorMap = {
                  cyan: 'text-cyan-400',
                  purple: 'text-purple-400',
                  pink: 'text-pink-400',
                  green: 'text-green-400',
                }

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`glassmorphic-dark p-8 rounded-xl border bg-gradient-to-br ${accentMap[feature.accent as keyof typeof accentMap]} group hover:border-opacity-100 transition-all duration-300`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-slate-900/50 border border-slate-700 group-hover:border-opacity-100 transition-all ${textColorMap[feature.accent as keyof typeof textColorMap]}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-100 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glassmorphic-dark p-12 rounded-2xl border-cyan-500/30 text-center space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
                Ready to Secure Your Passwords?
              </h2>
              <p className="text-lg text-slate-400">
                Start analyzing and generating secure passwords with CyberShield today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/analyzer">
                  <Button className="cyber-button-primary">
                    Start Analysis
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button className="cyber-button-secondary">
                    View Analytics
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  )
}
