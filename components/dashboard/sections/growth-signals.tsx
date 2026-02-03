'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { day: 'Mon', organic: 400, paid: 240, referral: 240 },
  { day: 'Tue', organic: 500, paid: 298, referral: 221 },
  { day: 'Wed', organic: 600, paid: 200, referral: 229 },
  { day: 'Thu', organic: 700, paid: 208, referral: 200 },
  { day: 'Fri', organic: 750, paid: 250, referral: 210 },
  { day: 'Sat', organic: 800, paid: 300, referral: 220 },
  { day: 'Sun', organic: 820, paid: 310, referral: 250 },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{payload[0].payload.day}</p>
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

export default function GrowthSignalsSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Growth & Decline Signals
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Multi-channel performance trends
        </p>
      </div>

      <div className="h-72 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="day" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="organic"
              stroke="oklch(0.7 0.18 262)"
              strokeWidth={2}
              dot={{ fill: 'oklch(0.7 0.18 262)', r: 4 }}
              animationDuration={800}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="paid"
              stroke="oklch(0.75 0.15 200)"
              strokeWidth={2}
              dot={{ fill: 'oklch(0.75 0.15 200)', r: 4 }}
              animationDuration={800}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="referral"
              stroke="oklch(0.72 0.14 170)"
              strokeWidth={2}
              dot={{ fill: 'oklch(0.72 0.14 170)', r: 4 }}
              animationDuration={800}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
