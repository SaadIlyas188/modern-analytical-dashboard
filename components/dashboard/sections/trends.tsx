'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', revenue: 1200, users: 2400, engagement: 6.2 },
  { month: 'Feb', revenue: 1900, users: 2210, engagement: 6.8 },
  { month: 'Mar', revenue: 2100, users: 2290, engagement: 7.1 },
  { month: 'Apr', revenue: 2600, users: 2000, engagement: 7.5 },
  { month: 'May', revenue: 2450, users: 2181, engagement: 8.1 },
  { month: 'Jun', revenue: 2900, users: 2500, engagement: 8.5 },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-4 shadow-xl">
        <p className="text-white font-semibold">{payload[0].payload.month}</p>
        <p className="text-blue-400 text-sm">Revenue: ${payload[0].value}K</p>
      </div>
    )
  }
  return null
}

export default function TrendsSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
          Trends & Patterns
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Revenue trend over the last 6 months
        </p>
      </div>

      <div className="h-64 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.55 0.2 262)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="oklch(0.55 0.2 262)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="month" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="oklch(0.55 0.2 262)"
              strokeWidth={3}
              dot={{ fill: 'oklch(0.55 0.2 262)', r: 5 }}
              activeDot={{ r: 7, fill: 'oklch(0.55 0.2 262)' }}
              animationDuration={800}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
