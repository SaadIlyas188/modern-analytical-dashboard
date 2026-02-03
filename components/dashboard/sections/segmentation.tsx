'use client'

import React from "react"

import { Users, DollarSign, TrendingUp, Award } from 'lucide-react'

interface Segment {
  id: string
  name: string
  count: number
  percentage: number
  icon: React.ReactNode
  color: string
  trend: number
}

const segments: Segment[] = [
  {
    id: '1',
    name: 'Premium Users',
    count: 1250,
    percentage: 28,
    icon: <Award className="w-5 h-5" />,
    color: 'from-purple-500 to-purple-600',
    trend: 12,
  },
  {
    id: '2',
    name: 'Active Users',
    count: 2840,
    percentage: 58,
    icon: <Users className="w-5 h-5" />,
    color: 'from-blue-500 to-blue-600',
    trend: 8,
  },
  {
    id: '3',
    name: 'High Value',
    count: 890,
    percentage: 18,
    icon: <DollarSign className="w-5 h-5" />,
    color: 'from-emerald-500 to-emerald-600',
    trend: 15,
  },
  {
    id: '4',
    name: 'Growth Segment',
    count: 2200,
    percentage: 45,
    icon: <TrendingUp className="w-5 h-5" />,
    color: 'from-cyan-500 to-cyan-600',
    trend: 22,
  },
]

export default function SegmentationSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          User / Entity Segmentation
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Customer segments and distribution
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {segments.map((segment) => (
          <div
            key={segment.id}
            className="p-4 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700/30 dark:to-slate-800/30 border border-slate-200 dark:border-slate-600/30 hover:shadow-md transition-all duration-300 group"
          >
            <div className={`
              p-3 rounded-lg mb-3 w-fit
              bg-gradient-to-br ${segment.color}
              group-hover:shadow-lg transition-shadow
            `}>
              <div className="text-white">
                {segment.icon}
              </div>
            </div>

            <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">
              {segment.name}
            </h4>

            <div className="space-y-2">
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {segment.count.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {segment.percentage}% of total
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-600/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 dark:text-slate-400">Growth</span>
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    +{segment.trend}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
