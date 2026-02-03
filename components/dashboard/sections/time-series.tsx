'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { time: '00:00', users: 2400, activity: 1200, sessions: 900 },
  { time: '04:00', users: 1398, activity: 1221, sessions: 800 },
  { time: '08:00', users: 9800, activity: 2290, sessions: 2200 },
  { time: '12:00', users: 3908, activity: 2000, sessions: 2210 },
  { time: '16:00', users: 4800, activity: 2181, sessions: 2290 },
  { time: '20:00', users: 3800, activity: 2500, sessions: 2000 },
  { time: '24:00', users: 4300, activity: 2100, sessions: 2100 },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{payload[0].payload.time}</p>
        <p className="text-emerald-400 text-sm">Users: {payload[0].value}</p>
      </div>
    )
  }
  return null
}

export default function TimeSeriesSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
          Time-Series Analysis
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          24-hour activity pattern
        </p>
      </div>

      <div className="h-64 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.72 0.14 170)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="oklch(0.72 0.14 170)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="time" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="users"
              stroke="oklch(0.72 0.14 170)"
              fill="url(#colorUsers)"
              strokeWidth={2}
              animationDuration={800}
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
