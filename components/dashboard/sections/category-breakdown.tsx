'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { category: 'A', value: 340 },
  { category: 'B', value: 280 },
  { category: 'C', value: 420 },
  { category: 'D', value: 290 },
  { category: 'E', value: 360 },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">Category {payload[0].payload.category}</p>
        <p className="text-cyan-400 text-sm">{payload[0].value} units</p>
      </div>
    )
  }
  return null
}

export default function CategoryBreakdownSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
          Category Breakdown
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Distribution across segments
        </p>
      </div>

      <div className="h-48 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="category" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              fill="oklch(0.65 0.15 200)"
              radius={[8, 8, 0, 0]}
              animationDuration={800}
              isAnimationActive={true}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
