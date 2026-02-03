'use client'

import React from "react"

import { AlertTriangle, Zap, TrendingDown } from 'lucide-react'

interface AnomalyItem {
  id: string
  title: string
  description: string
  severity: 'critical' | 'warning' | 'info'
  icon: React.ReactNode
}

const anomalies: AnomalyItem[] = [
  {
    id: '1',
    title: 'Spike in Error Rate',
    description: 'Error rate increased by 24% in the last hour',
    severity: 'critical',
    icon: <AlertTriangle className="w-4 h-4" />,
  },
  {
    id: '2',
    title: 'Unusual Traffic Pattern',
    description: 'Traffic from unknown region detected',
    severity: 'warning',
    icon: <TrendingDown className="w-4 h-4" />,
  },
  {
    id: '3',
    title: 'API Latency High',
    description: 'Response time elevated by 18%',
    severity: 'warning',
    icon: <Zap className="w-4 h-4" />,
  },
]

export default function AnomaliesSection() {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400'
      case 'warning':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
      default:
        return 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400'
    }
  }

  const getIconStyles = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 text-red-600 dark:text-red-400'
      case 'warning':
        return 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
      default:
        return 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
    }
  }

  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
          Anomalies & Outliers
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Detected irregularities
        </p>
      </div>

      <div className="space-y-3">
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className={`p-4 rounded-lg border transition-all duration-300 ${getSeverityStyles(anomaly.severity)}`}
          >
            <div className="flex gap-3">
              <div className={`p-2 rounded-lg ${getIconStyles(anomaly.severity)}`}>
                {anomaly.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm mb-1">
                  {anomaly.title}
                </h4>
                <p className="text-xs opacity-80">
                  {anomaly.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
