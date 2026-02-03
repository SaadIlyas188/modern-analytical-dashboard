'use client'

import React from "react"

import { Lightbulb, CheckCircle, AlertCircle } from 'lucide-react'

interface Insight {
  id: string
  title: string
  description: string
  type: 'insight' | 'success' | 'warning'
  icon: React.ReactNode
}

const insights: Insight[] = [
  {
    id: '1',
    title: 'Peak Performance Window',
    description: 'Users show highest engagement between 8 PM - 11 PM. Consider scheduling important launches during this window.',
    type: 'insight',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    id: '2',
    title: 'Revenue Growth Trend',
    description: 'Monthly revenue has grown 24% consistently. Current trajectory suggests reaching $3.5M by Q3.',
    type: 'success',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  {
    id: '3',
    title: 'Premium Segment Opportunity',
    description: 'Premium users show 3x higher lifetime value. Increasing premium tier adoption by 15% would add $450K annually.',
    type: 'insight',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    id: '4',
    title: 'Churn Rate Alert',
    description: 'Free tier churn increased by 8% this month. Implement retention strategy immediately.',
    type: 'warning',
    icon: <AlertCircle className="w-5 h-5" />,
  },
  {
    id: '5',
    title: 'Geographic Expansion',
    description: 'APAC region shows highest growth potential. Current penetration is only 12% vs competitors at 35%.',
    type: 'insight',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    id: '6',
    title: 'Feature Adoption Success',
    description: 'New analytics dashboard has 89% adoption rate. Significantly exceeds industry benchmark of 45%.',
    type: 'success',
    icon: <CheckCircle className="w-5 h-5" />,
  },
]

export default function KeyTakeawaysSection() {
  const getStyles = (type: string) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-500/10',
          border: 'border-emerald-200 dark:border-emerald-500/20',
          text: 'text-emerald-900 dark:text-emerald-300',
          icon: 'text-emerald-600 dark:text-emerald-400',
          title: 'text-emerald-900 dark:text-emerald-200',
        }
      case 'warning':
        return {
          bg: 'bg-amber-50 dark:bg-amber-500/10',
          border: 'border-amber-200 dark:border-amber-500/20',
          text: 'text-amber-900 dark:text-amber-300',
          icon: 'text-amber-600 dark:text-amber-400',
          title: 'text-amber-900 dark:text-amber-200',
        }
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-500/10',
          border: 'border-blue-200 dark:border-blue-500/20',
          text: 'text-blue-900 dark:text-blue-300',
          icon: 'text-blue-600 dark:text-blue-400',
          title: 'text-blue-900 dark:text-blue-200',
        }
    }
  }

  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Key Takeaways & Insights
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          AI-powered insights and recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((insight) => {
          const styles = getStyles(insight.type)
          return (
            <div
              key={insight.id}
              className={`
                p-4 rounded-lg border transition-all duration-300
                ${styles.bg} ${styles.border}
                hover:shadow-md hover:scale-105 transform
              `}
            >
              <div className="flex gap-3 mb-3">
                <div className={`p-2 rounded-lg bg-white dark:bg-slate-800/50 ${styles.icon}`}>
                  {insight.icon}
                </div>
                <h4 className={`font-bold text-sm ${styles.title}`}>
                  {insight.title}
                </h4>
              </div>
              <p className={`text-xs leading-relaxed ${styles.text}`}>
                {insight.description}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
