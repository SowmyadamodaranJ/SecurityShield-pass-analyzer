'use client'

import React, { useState, forwardRef } from 'react'
import { Eye, EyeOff, Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  showToggle?: boolean
  showCopy?: boolean
  onCopy?: () => void
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      className,
      showToggle = true,
      showCopy = true,
      onCopy,
      value,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
      if (value && typeof value === 'string') {
        navigator.clipboard.writeText(value)
        setCopied(true)
        onCopy?.()
        setTimeout(() => setCopied(false), 2000)
      }
    }

    return (
      <div className="relative">
        <input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          value={value}
          className={cn(
            'flex h-10 w-full rounded-md border border-cyan-500/30 bg-slate-900/50 px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 pr-20',
            className
          )}
          {...props}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
          {showCopy && (
            <button
              type="button"
              onClick={handleCopy}
              className="p-1 hover:text-cyan-400 text-slate-400 transition-colors"
              title="Copy password"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          )}
          {showToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 hover:text-cyan-400 text-slate-400 transition-colors"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>
    )
  }
)

PasswordInput.displayName = 'PasswordInput'

export default PasswordInput
