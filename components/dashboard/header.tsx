'use client';

import { Menu, Filter, Calendar, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface HeaderProps {
  onMenuClick: () => void
}

export default function DashboardHeader({ onMenuClick }: HeaderProps) {
  const [dateRange, setDateRange] = useState('Last 30 days')

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="px-8 py-4 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden">
            <Menu className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Executive Dashboard</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Date Range Selector */}
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <Calendar className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <select defaultValue="Last 30 days" className="text-sm font-medium bg-transparent border-none outline-none text-slate-900 dark:text-white cursor-pointer">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last year</option>
              <option>Custom range</option>
            </select>
          </div>

          {/* Filter Button */}
          <Button
            variant="outline"
            size="sm"
            className="gap-2 hidden sm:flex border-slate-200 dark:border-slate-700 bg-transparent"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>

          {/* Profile */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 hover:shadow-lg transition-shadow"
          >
            <span className="text-white font-semibold text-sm">AD</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
