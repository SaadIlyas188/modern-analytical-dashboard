'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Q1', current: 400, previous: 300 },
  { name: 'Q2', current: 300, previous: 200 },
  { name: 'Q3', current: 200, previous: 278 },
  { name: 'Q4', current: 278, previous: 190 },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{payload[0].payload.name}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function ComparativeSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
          Comparative Analysis
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Current vs Previous Year Performance
        </p>
      </div>

      <div className="h-64 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="name" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar
              dataKey="current"
              fill="oklch(0.7 0.18 262)"
              radius={[8, 8, 0, 0]}
              animationDuration={800}
              isAnimationActive={true}
            />
            <Bar
              dataKey="previous"
              fill="oklch(0.75 0.15 200)"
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
