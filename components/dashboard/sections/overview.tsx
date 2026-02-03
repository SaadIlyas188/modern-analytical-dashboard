'use client'

import React from "react"

import { ArrowUp, ArrowDown, Activity, Target, TrendingUp, Users } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string
  change: number
  icon: React.ReactNode
  gradient: string
}

function KPICard({ title, value, change, icon, gradient }: KPICardProps) {
  const isPositive = change >= 0

  return (
    <div className={`
      p-6 rounded-xl
      bg-white dark:bg-slate-800/50
      border border-slate-200 dark:border-slate-700/50
      backdrop-blur-xl
      shadow-sm hover:shadow-md
      transition-all duration-300
      hover:border-slate-300 dark:hover:border-slate-600
      group relative overflow-hidden
    `}>
      {/* Gradient Background */}
      <div className={`
        absolute inset-0 opacity-0 group-hover:opacity-5
        transition-opacity duration-300 ${gradient}
      `} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`
            p-3 rounded-lg ${gradient}
            shadow-lg group-hover:shadow-xl
            transition-all duration-300
          `}>
            <div className="text-white opacity-90">
              {icon}
            </div>
          </div>
          <div className={`
            flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold
            ${isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/10 text-red-600 dark:text-red-400'}
          `}>
            {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        </div>

        <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
          {title}
        </h3>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">
          {value}
        </p>
      </div>
    </div>
  )
}

export default function OverviewSection() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Business Overview
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Key performance indicators and real-time metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Revenue"
          value="$2.45M"
          change={12}
          icon={<Target className="w-6 h-6" />}
          gradient="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <KPICard
          title="Active Users"
          value="48.2K"
          change={8}
          icon={<Users className="w-6 h-6" />}
          gradient="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <KPICard
          title="Conversion Rate"
          value="3.8%"
          change={-2}
          icon={<Activity className="w-6 h-6" />}
          gradient="bg-gradient-to-br from-cyan-500 to-cyan-600"
        />
        <KPICard
          title="Engagement Score"
          value="8.9/10"
          change={5}
          icon={<TrendingUp className="w-6 h-6" />}
          gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
        />
      </div>
    </div>
  )
}
