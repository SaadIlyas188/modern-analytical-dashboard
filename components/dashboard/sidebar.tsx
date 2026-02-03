'use client'

import { BarChart3, TrendingUp, Zap, Settings, LogOut, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface SidebarProps {
  open: boolean
}

export default function DashboardSidebar({ open }: SidebarProps) {
  const [active, setActive] = useState('overview')

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trends', label: 'Trends & Patterns', icon: TrendingUp },
    { id: 'performance', label: 'Performance', icon: Zap },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden" />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static
        top-0 left-0 h-screen
        w-64 bg-slate-950 dark:bg-slate-900
        border-r border-slate-800
        z-40
        transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        <div className="p-6">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Nexus</span>
            </div>
            <Button variant="ghost" size="icon" className="lg:hidden text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 mb-8">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`
                    w-full px-4 py-3 rounded-lg flex items-center gap-3
                    transition-all duration-200
                    ${
                      active === item.id
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white border border-blue-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Divider */}
          <div className="h-px bg-slate-800 my-8" />

          {/* Secondary Actions */}
          <div className="space-y-2 mb-8">
            <button className="w-full px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 flex items-center gap-3 transition-all duration-200">
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>
          </div>

          {/* User Info Card */}
          <div className="p-4 rounded-lg bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 mb-4">
            <p className="text-sm text-slate-400 mb-2">Logged in as</p>
            <p className="text-white font-semibold">Alexa Davis</p>
            <p className="text-xs text-slate-500 mt-1">Executive Access</p>
          </div>

          {/* Logout */}
          <button className="w-full px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 flex items-center gap-3 transition-all duration-200 text-sm">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
