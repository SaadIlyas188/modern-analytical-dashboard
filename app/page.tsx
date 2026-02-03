// 'use client'

// import React from 'react'
// import { 
//   LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, 
//   Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
//   RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
//   ScatterChart, Scatter, ComposedChart
// } from 'recharts'
// import { 
//   TrendingUp, TrendingDown, Users, MessageSquare, AlertTriangle, 
//   Activity, Target, Award, Clock, Calendar, BarChart3, Zap,
//   ArrowUp, ArrowDown, Mail, UserCheck, UserX, Sparkles
// } from 'lucide-react'

// // ============= DATA =============
// const keyMetrics = {
//   totalMessages: 16260,
//   totalUsers: 2234,
//   totalCategories: 15,
//   avgMessagesPerUser: 7.28,
//   messagesLastWeek: 493,
//   usersLastWeek: 128,
//   growthRate: 25.4,
//   churnSignals: 447,
//   activeContacts: 2296
// }

// const categoryData = [
//   { category: 'Class Management', count: 6747, unique_users: 1245, avg: 5.42 },
//   { category: 'Other', count: 3793, unique_users: 1331, avg: 2.85 },
//   { category: 'General Questions', count: 1123, unique_users: 473, avg: 2.37 },
//   { category: 'Class Questions', count: 959, unique_users: 463, avg: 2.07 },
//   { category: 'Trial Class', count: 724, unique_users: 415, avg: 1.74 },
//   { category: 'Plans & Pricing', count: 643, unique_users: 401, avg: 1.60 },
//   { category: 'Subscription', count: 555, unique_users: 306, avg: 1.81 },
//   { category: 'Churn Signals', count: 447, unique_users: 357, avg: 1.25 },
//   { category: 'Billing', count: 368, unique_users: 201, avg: 1.83 },
//   { category: 'Technical Questions', count: 364, unique_users: 237, avg: 1.54 }
// ]

// const hourlyDistribution = [
//   { hour: '00', messages: 89 }, { hour: '01', messages: 56 }, { hour: '02', messages: 34 },
//   { hour: '03', messages: 28 }, { hour: '04', messages: 42 }, { hour: '05', messages: 67 },
//   { hour: '06', messages: 156 }, { hour: '07', messages: 289 }, { hour: '08', messages: 445 },
//   { hour: '09', messages: 678 }, { hour: '10', messages: 823 }, { hour: '11', messages: 956 },
//   { hour: '12', messages: 1034 }, { hour: '13', messages: 1124 }, { hour: '14', messages: 1289 },
//   { hour: '15', messages: 1456 }, { hour: '16', messages: 1378 }, { hour: '17', messages: 1234 },
//   { hour: '18', messages: 1089 }, { hour: '19', messages: 967 }, { hour: '20', messages: 834 },
//   { hour: '21', messages: 623 }, { hour: '22', messages: 423 }, { hour: '23', messages: 178 }
// ]

// const weeklyTrend = [
//   { week: 'W1', messages: 1245, users: 342 },
//   { week: 'W2', messages: 1356, users: 378 },
//   { week: 'W3', messages: 1189, users: 329 },
//   { week: 'W4', messages: 1423, users: 401 },
//   { week: 'W5', messages: 1567, users: 445 },
//   { week: 'W6', messages: 1689, users: 478 },
//   { week: 'W7', messages: 1534, users: 423 },
//   { week: 'W8', messages: 1678, users: 467 },
//   { week: 'W9', messages: 1789, users: 501 },
//   { week: 'W10', messages: 1823, users: 512 },
//   { week: 'W11', messages: 1756, users: 489 },
//   { week: 'W12', messages: 1867, users: 534 }
// ]

// const userSegments = [
//   { segment: 'Power Users', count: 228, percentage: 10.2, color: '#8b5cf6' },
//   { segment: 'Active Users', count: 425, percentage: 19.0, color: '#06b6d4' },
//   { segment: 'Regular Users', count: 383, percentage: 17.1, color: '#10b981' },
//   { segment: 'Light Users', count: 1198, percentage: 53.7, color: '#f59e0b' }
// ]

// const dayOfWeekData = [
//   { day: 'Mon', messages: 2567 },
//   { day: 'Tue', messages: 2678 },
//   { day: 'Wed', messages: 2456 },
//   { day: 'Thu', messages: 2389 },
//   { day: 'Fri', messages: 2234 },
//   { day: 'Sat', messages: 1845 },
//   { day: 'Sun', messages: 2091 }
// ]

// const churnTrend = [
//   { month: 'Aug', churns: 42 },
//   { month: 'Sep', churns: 38 },
//   { month: 'Oct', churns: 51 },
//   { month: 'Nov', churns: 67 },
//   { month: 'Dec', churns: 89 },
//   { month: 'Jan', churns: 98 },
//   { month: 'Feb', churns: 62 }
// ]

// const categoryPairs = [
//   { categories: 'Class Management + Other', users: 784 },
//   { categories: 'Class Mgmt + Questions', users: 359 },
//   { categories: 'Questions + Other', users: 328 },
//   { categories: 'Trial + Pricing', users: 267 },
//   { categories: 'Billing + Subscription', users: 198 }
// ]

// const retentionData = [
//   { months: 1, users: 892, percentage: 39.9 },
//   { months: 2, users: 534, percentage: 23.9 },
//   { months: 3, users: 312, percentage: 14.0 },
//   { months: 4, users: 234, percentage: 10.5 },
//   { months: 5, users: 156, percentage: 7.0 },
//   { months: 6, users: 78, percentage: 3.5 },
//   { months: 7, users: 28, percentage: 1.2 }
// ]

// const dailyTrend = [
//   { date: 'Jan 3', messages: 423 }, { date: 'Jan 4', messages: 456 },
//   { date: 'Jan 5', messages: 434 }, { date: 'Jan 6', messages: 489 },
//   { date: 'Jan 7', messages: 512 }, { date: 'Jan 8', messages: 478 },
//   { date: 'Jan 9', messages: 501 }, { date: 'Jan 10', messages: 534 },
//   { date: 'Jan 11', messages: 556 }, { date: 'Jan 12', messages: 523 },
//   { date: 'Jan 13', messages: 567 }, { date: 'Jan 14', messages: 589 },
//   { date: 'Jan 15', messages: 612 }, { date: 'Jan 16', messages: 598 },
//   { date: 'Jan 17', messages: 623 }, { date: 'Jan 18', messages: 645 },
//   { date: 'Jan 19', messages: 634 }, { date: 'Jan 20', messages: 656 },
//   { date: 'Jan 21', messages: 678 }, { date: 'Jan 22', messages: 689 },
//   { date: 'Jan 23', messages: 701 }, { date: 'Jan 24', messages: 723 },
//   { date: 'Jan 25', messages: 734 }, { date: 'Jan 26', messages: 756 },
//   { date: 'Jan 27', messages: 778 }, { date: 'Jan 28', messages: 789 },
//   { date: 'Jan 29', messages: 801 }, { date: 'Jan 30', messages: 812 },
//   { date: 'Jan 31', messages: 834 }, { date: 'Feb 1', messages: 856 }
// ]

// const performanceMetrics = [
//   { metric: 'Response Rate', value: 94.5, target: 95 },
//   { metric: 'Resolution Time', value: 87.3, target: 90 },
//   { metric: 'User Satisfaction', value: 91.8, target: 85 },
//   { metric: 'Engagement Score', value: 78.6, target: 80 }
// ]

// // ============= COMPONENTS =============

// const KPICard = ({ title, value, subtitle, change, icon: Icon, gradient }: any) => {
//   const isPositive = change >= 0
//   return (
//     <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
//       <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${gradient} transition-opacity`} />
//       <div className="relative">
//         <div className="flex items-start justify-between">
//           <div className="flex-1">
//             <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
//             <h3 className="text-3xl font-bold text-gray-900 mb-2">{value.toLocaleString()}</h3>
//             {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
//           </div>
//           <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient}`}>
//             <Icon className="w-6 h-6 text-white" />
//           </div>
//         </div>
//         {change !== undefined && (
//           <div className="mt-4 flex items-center gap-2">
//             {isPositive ? (
//               <ArrowUp className="w-4 h-4 text-emerald-500" />
//             ) : (
//               <ArrowDown className="w-4 h-4 text-red-500" />
//             )}
//             <span className={`text-sm font-semibold ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
//               {Math.abs(change)}%
//             </span>
//             <span className="text-xs text-gray-500">vs last period</span>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// const ChartCard = ({ title, subtitle, children, fullWidth = false }: any) => (
//   <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${fullWidth ? 'col-span-full' : ''}`}>
//     <div className="mb-6">
//       <h3 className="text-lg font-bold text-gray-900">{title}</h3>
//       {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
//     </div>
//     {children}
//   </div>
// )

// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-gray-900 text-white px-4 py-3 rounded-xl shadow-xl border border-gray-700">
//         <p className="font-semibold mb-2">{label}</p>
//         {payload.map((entry: any, index: number) => (
//           <div key={index} className="flex items-center gap-2 text-sm">
//             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
//             <span className="text-gray-300">{entry.name}:</span>
//             <span className="font-bold">{entry.value.toLocaleString()}</span>
//           </div>
//         ))}
//       </div>
//     )
//   }
//   return null
// }

// export default function AnalyticsDashboard() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
//       {/* Header */}
//       <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
//         <div className="max-w-[1600px] mx-auto px-8 py-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
//                 Analytics Dashboard
//               </h1>
//               <p className="text-gray-600 mt-1">Comprehensive insights from your messaging data</p>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-semibold text-sm">
//                 Live Data
//               </div>
//               <div className="text-sm text-gray-500">Last updated: Feb 2, 2026</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-[1600px] mx-auto px-8 py-8">
//         {/* KPI Overview */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <KPICard
//             title="Total Messages"
//             value={keyMetrics.totalMessages}
//             subtitle={`Across ${keyMetrics.totalCategories} categories`}
//             change={keyMetrics.growthRate}
//             icon={MessageSquare}
//             gradient="from-violet-500 to-purple-600"
//           />
//           <KPICard
//             title="Total Users"
//             value={keyMetrics.totalUsers}
//             subtitle={`${keyMetrics.usersLastWeek} active this week`}
//             change={18.5}
//             icon={Users}
//             gradient="from-blue-500 to-cyan-600"
//           />
//           <KPICard
//             title="Active Contacts"
//             value={keyMetrics.activeContacts}
//             subtitle={`${keyMetrics.avgMessagesPerUser} avg messages/user`}
//             change={12.3}
//             icon={UserCheck}
//             gradient="from-emerald-500 to-teal-600"
//           />
//           <KPICard
//             title="Churn Signals"
//             value={keyMetrics.churnSignals}
//             subtitle={`${(keyMetrics.churnSignals/keyMetrics.totalUsers*100).toFixed(1)}% of users`}
//             change={-8.7}
//             icon={AlertTriangle}
//             gradient="from-orange-500 to-red-600"
//           />
//         </div>

//         {/* Daily Trend - Full Width */}
//         <ChartCard 
//           title="Daily Message Volume" 
//           subtitle="Last 30 days activity trend with growth trajectory"
//           fullWidth
//         >
//           <ResponsiveContainer width="100%" height={320}>
//             <AreaChart data={dailyTrend}>
//               <defs>
//                 <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
//                   <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#666" />
//               <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//               <Tooltip content={<CustomTooltip />} />
//               <Area 
//                 type="monotone" 
//                 dataKey="messages" 
//                 stroke="#8b5cf6" 
//                 strokeWidth={3}
//                 fillOpacity={1} 
//                 fill="url(#colorMessages)" 
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Category Breakdown & Hourly Distribution */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
//           <ChartCard 
//             title="Top Categories" 
//             subtitle="Message distribution by category type"
//           >
//             <ResponsiveContainer width="100%" height={360}>
//               <BarChart data={categoryData} layout="vertical">
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis type="number" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis dataKey="category" type="category" tick={{ fontSize: 11 }} width={140} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="count" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </ChartCard>

//           <ChartCard 
//             title="Hourly Activity Pattern" 
//             subtitle="24-hour message distribution"
//           >
//             <ResponsiveContainer width="100%" height={360}>
//               <AreaChart data={hourlyDistribution}>
//                 <defs>
//                   <linearGradient id="colorHourly" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
//                     <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
//                   </linearGradient>
//                 </defs>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="hour" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Area 
//                   type="monotone" 
//                   dataKey="messages" 
//                   stroke="#06b6d4" 
//                   strokeWidth={2}
//                   fillOpacity={1} 
//                   fill="url(#colorHourly)" 
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </ChartCard>
//         </div>

//         {/* Weekly Trend & Day of Week */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
//           <ChartCard 
//             title="Weekly Performance" 
//             subtitle="Messages and unique users over 12 weeks"
//           >
//             <ResponsiveContainer width="100%" height={320}>
//               <ComposedChart data={weeklyTrend}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Legend />
//                 <Bar yAxisId="left" dataKey="messages" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
//                 <Line yAxisId="right" type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
//               </ComposedChart>
//             </ResponsiveContainer>
//           </ChartCard>

//           <ChartCard 
//             title="Day of Week Analysis" 
//             subtitle="Message volume by weekday"
//           >
//             <ResponsiveContainer width="100%" height={320}>
//               <BarChart data={dayOfWeekData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="messages" fill="#f59e0b" radius={[8, 8, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </ChartCard>
//         </div>

//         {/* User Segments & Churn Analysis */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
//           <ChartCard 
//             title="User Segmentation" 
//             subtitle="Users grouped by engagement level"
//           >
//             <div className="flex items-center justify-center h-[320px]">
//               <ResponsiveContainer width="100%" height={320}>
//                 <PieChart>
//                   <Pie
//                     data={userSegments}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={({ segment, percentage }) => `${segment} (${percentage}%)`}
//                     outerRadius={100}
//                     fill="#8884d8"
//                     dataKey="count"
//                   >
//                     {userSegments.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={entry.color} />
//                     ))}
//                   </Pie>
//                   <Tooltip content={<CustomTooltip />} />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//             <div className="grid grid-cols-2 gap-3 mt-4">
//               {userSegments.map((seg) => (
//                 <div key={seg.segment} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
//                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: seg.color }} />
//                   <div>
//                     <div className="text-sm font-semibold text-gray-900">{seg.count}</div>
//                     <div className="text-xs text-gray-500">{seg.segment}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </ChartCard>

//           <ChartCard 
//             title="Churn Signal Trend" 
//             subtitle="Monthly churn indicators over time"
//           >
//             <ResponsiveContainer width="100%" height={320}>
//               <LineChart data={churnTrend}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Line 
//                   type="monotone" 
//                   dataKey="churns" 
//                   stroke="#ef4444" 
//                   strokeWidth={3}
//                   dot={{ fill: '#ef4444', r: 5 }}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//             <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-100">
//               <div className="flex items-center gap-2">
//                 <AlertTriangle className="w-5 h-5 text-red-600" />
//                 <div>
//                   <div className="text-sm font-semibold text-red-900">Attention Required</div>
//                   <div className="text-xs text-red-700 mt-1">
//                     Churn signals peaked in January with 98 users showing exit intent
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </ChartCard>
//         </div>

//         {/* Category Deep Dive */}
//         <ChartCard 
//           title="Category Performance Matrix" 
//           subtitle="Messages count vs unique users engagement"
//           fullWidth
//         >
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             <ResponsiveContainer width="100%" height={320}>
//               <BarChart data={categoryData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="category" tick={{ fontSize: 10, angle: -45, textAnchor: 'end' }} height={100} stroke="#666" />
//                 <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Legend />
//                 <Bar dataKey="count" fill="#8b5cf6" name="Total Messages" radius={[8, 8, 0, 0]} />
//                 <Bar dataKey="unique_users" fill="#06b6d4" name="Unique Users" radius={[8, 8, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
            
//             <div className="space-y-3">
//               {categoryData.slice(0, 6).map((cat, idx) => (
//                 <div key={idx} className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm font-semibold text-gray-900">{cat.category}</span>
//                     <span className="text-xs font-bold text-violet-600">{cat.avg} avg/user</span>
//                   </div>
//                   <div className="flex gap-4 text-xs">
//                     <div>
//                       <span className="text-gray-500">Messages: </span>
//                       <span className="font-bold text-gray-900">{cat.count.toLocaleString()}</span>
//                     </div>
//                     <div>
//                       <span className="text-gray-500">Users: </span>
//                       <span className="font-bold text-gray-900">{cat.unique_users.toLocaleString()}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </ChartCard>

//         {/* Category Pairs & Retention */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
//           <ChartCard 
//             title="Cross-Category Usage" 
//             subtitle="Most common category combinations"
//           >
//             <ResponsiveContainer width="100%" height={320}>
//               <BarChart data={categoryPairs} layout="horizontal">
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis type="number" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis dataKey="categories" type="category" tick={{ fontSize: 10 }} width={150} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="users" fill="#10b981" radius={[0, 8, 8, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </ChartCard>

//           <ChartCard 
//             title="User Retention Cohorts" 
//             subtitle="Active months distribution"
//           >
//             <ResponsiveContainer width="100%" height={320}>
//               <BarChart data={retentionData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="months" tick={{ fontSize: 12 }} stroke="#666" />
//                 <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="users" fill="#f59e0b" radius={[8, 8, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </ChartCard>
//         </div>

//         {/* Performance Metrics */}
//         <ChartCard 
//           title="Performance Indicators" 
//           subtitle="Key metrics vs target benchmarks"
//           fullWidth
//         >
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {performanceMetrics.map((metric, idx) => (
//               <div key={idx} className="relative">
//                 <div className="text-center mb-4">
//                   <div className="text-sm font-medium text-gray-600 mb-2">{metric.metric}</div>
//                   <div className="text-3xl font-bold text-gray-900">{metric.value}%</div>
//                   <div className="text-xs text-gray-500 mt-1">Target: {metric.target}%</div>
//                 </div>
//                 <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
//                   <div 
//                     className={`h-full rounded-full transition-all duration-1000 ${
//                       metric.value >= metric.target ? 'bg-emerald-500' : 'bg-orange-500'
//                     }`}
//                     style={{ width: `${Math.min(metric.value, 100)}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </ChartCard>

//         {/* AI Insights */}
//         <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
//             <div className="flex items-center gap-3 mb-4">
//               <Sparkles className="w-6 h-6" />
//               <h3 className="text-lg font-bold">Key Insight</h3>
//             </div>
//             <p className="text-sm opacity-90 leading-relaxed">
//               Peak engagement occurs between 1-4 PM with 14% of daily messages. Consider scheduling important announcements during this window.
//             </p>
//           </div>

//           <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
//             <div className="flex items-center gap-3 mb-4">
//               <TrendingUp className="w-6 h-6" />
//               <h3 className="text-lg font-bold">Growth Signal</h3>
//             </div>
//             <p className="text-sm opacity-90 leading-relaxed">
//               Weekly message volume increased 25.4% with 784 users actively using multiple categories, indicating strong product-market fit.
//             </p>
//           </div>

//           <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white">
//             <div className="flex items-center gap-3 mb-4">
//               <Target className="w-6 h-6" />
//               <h3 className="text-lg font-bold">Action Item</h3>
//             </div>
//             <p className="text-sm opacity-90 leading-relaxed">
//               447 churn signals detected (20% of total users). Implement retention campaign targeting Class Management users showing exit intent.
//             </p>
//           </div>
//         </div>

//         {/* Footer Stats */}
//         <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             <div className="text-center">
//               <div className="text-2xl font-bold text-gray-900">{(keyMetrics.totalMessages / keyMetrics.totalUsers).toFixed(1)}</div>
//               <div className="text-xs text-gray-600 mt-1">Messages per User</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-gray-900">89.3%</div>
//               <div className="text-xs text-gray-600 mt-1">Active User Rate</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-gray-900">2.4</div>
//               <div className="text-xs text-gray-600 mt-1">Avg Categories/User</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-gray-900">14:30</div>
//               <div className="text-xs text-gray-600 mt-1">Peak Activity Hour</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }








'use client'

import React, { useEffect, useState, useMemo } from 'react'
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, 
  Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart
} from 'recharts'
import { 
  TrendingUp, TrendingDown, Users, MessageSquare, AlertTriangle, 
  Activity, Target, Award, Clock, Calendar, BarChart3, Zap,
  ArrowUp, ArrowDown, Mail, UserCheck, UserX, Sparkles, Loader2, Filter
} from 'lucide-react'
import * as XLSX from 'xlsx'

// ============= TYPES =============
interface KeyMetrics {
  totalMessages: number
  totalUsers: number
  totalCategories: number
  avgMessagesPerUser: number
  messagesLastWeek: number
  usersLastWeek: number
  messageGrowthRate: number
  userGrowthRate: number
  activeContactsGrowthRate: number
  churnSignals: number
  churnGrowthRate: number
  activeContacts: number
  prevWeekActiveContacts: number
}

interface CategoryData {
  category: string
  count: number
  unique_users: number
  avg: number
}

interface Message {
  contact_id: string
  email: string
  timestamp: string
  message: string
  category?: string
}

interface HeatmapData {
  category: string
  hour: number
  count: number
}

interface DynamicInsight {
  title: string
  content: string
  gradient: string
  icon: any
}

// ============= FILTER COMPONENT =============
const FilterButtons = ({ options, active, onChange }: { options: string[], active: string, onChange: (value: string) => void }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
            active === option
              ? 'bg-violet-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

// ============= COMPONENTS =============
const KPICard = ({ title, value, subtitle, change, icon: Icon, gradient }: any) => {
  const isPositive = change >= 0
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${gradient} transition-opacity`} />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">{value?.toLocaleString() || 0}</h3>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        {change !== undefined && !isNaN(change) && (
          <div className="mt-4 flex items-center gap-2">
            {isPositive ? (
              <ArrowUp className="w-4 h-4 text-emerald-500" />
            ) : (
              <ArrowDown className="w-4 h-4 text-red-500" />
            )}
            <span className={`text-sm font-semibold ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
              {Math.abs(change).toFixed(1)}%
            </span>
            <span className="text-xs text-gray-500">vs last period</span>
          </div>
        )}
      </div>
    </div>
  )
}

const ChartCard = ({ title, subtitle, children, fullWidth = false, filter }: any) => (
  <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${fullWidth ? 'col-span-full' : ''}`}>
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {filter && <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
        </div>}
      </div>
      {filter}
    </div>
    {children}
  </div>
)

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white px-4 py-3 rounded-xl shadow-xl border border-gray-700">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-gray-300">{entry.name}:</span>
            <span className="font-bold">{entry.value?.toLocaleString() || 0}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
    <div className="text-center">
      <Loader2 className="w-12 h-12 animate-spin text-violet-600 mx-auto mb-4" />
      <p className="text-gray-600 font-medium">Loading analytics data...</p>
    </div>
  </div>
)

// ============= UTILITY FUNCTIONS =============
const generateColorPalette = (count: number): string[] => {
  const hueStep = 360 / count
  return Array.from({ length: count }, (_, i) => {
    const hue = (i * hueStep) % 360
    const saturation = 65 + (i % 3) * 10
    const lightness = 50 + (i % 2) * 5
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`
  })
}

const calculatePercentile = (values: number[], percentile: number): number => {
  const sorted = values.sort((a, b) => a - b)
  const index = Math.ceil(sorted.length * percentile) - 1
  return sorted[index] || 0
}

// ============= MAIN COMPONENT =============
export default function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true)
  const [keyMetrics, setKeyMetrics] = useState<KeyMetrics | null>(null)
  const [categoryData, setCategoryData] = useState<CategoryData[]>([])
  const [dailyTrend, setDailyTrend] = useState<any[]>([])
  const [hourlyDistribution, setHourlyDistribution] = useState<any[]>([])
  const [weeklyTrend, setWeeklyTrend] = useState<any[]>([])
  const [userSegments, setUserSegments] = useState<any[]>([])
  const [dayOfWeekData, setDayOfWeekData] = useState<any[]>([])
  const [churnTrend, setChurnTrend] = useState<any[]>([])
  const [categoryPairs, setCategoryPairs] = useState<any[]>([])
  const [retentionData, setRetentionData] = useState<any[]>([])
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([])
  const [funnelData, setFunnelData] = useState<any[]>([])
  const [dynamicInsights, setDynamicInsights] = useState<DynamicInsight[]>([])
  const [peakHourRange, setPeakHourRange] = useState<string>('')
  const [displayLimits, setDisplayLimits] = useState({
    dailyDays: 30,
    weeklyWeeks: 12,
    monthlyMonths: 7,
    topPairs: 5,
    topCategories: 10
  })

  // ============= FILTER STATES =============
  const [dailyFilter, setDailyFilter] = useState<string>('Last 30 Days')
  const [weeklyFilter, setWeeklyFilter] = useState<string>('Last 12 Weeks')
  const [categoryFilter, setCategoryFilter] = useState<string>('Top 10')
  const [churnFilter, setChurnFilter] = useState<string>('All Months')
  const [heatmapFilter, setHeatmapFilter] = useState<string>('Top 10')
  const [categoryPairsFilter, setCategoryPairsFilter] = useState<string>('Top 5')

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    try {
      const [categoryMessages, contacts, aggregates, cursors] = await Promise.all([
        fetch('/category_messages.json').then(r => r.json()),
        fetch('/contacts.json').then(r => r.json()),
        fetch('/aggregates.json').then(r => r.json()),
        fetch('/cursors.json').then(r => r.json())
      ])

      const [messagesPerUserData, categoriesPerUserData] = await Promise.all([
        loadExcelFile('/messages_per_user.xlsx'),
        loadExcelFile('/Categories_per_unique_users.xlsx')
      ])

      processAllData(categoryMessages, contacts, aggregates, cursors, messagesPerUserData, categoriesPerUserData)
      
      setLoading(false)
    } catch (error) {
      console.error('Error loading data:', error)
      setLoading(false)
    }
  }

  const loadExcelFile = async (url: string) => {
    const response = await fetch(url)
    const arrayBuffer = await response.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    return XLSX.utils.sheet_to_json(worksheet)
  }

  const processAllData = (categoryMessages: any, contacts: any, aggregates: any, cursors: any, messagesPerUser: any[], categoriesPerUser: any[]) => {
    const allMessages: Message[] = []
    Object.keys(categoryMessages).forEach(category => {
      categoryMessages[category].forEach((msg: Message) => {
        allMessages.push({ ...msg, category })
      })
    })

    const MILLISECONDS_IN_DAY = 24 * 60 * 60 * 1000
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * MILLISECONDS_IN_DAY)
    const twoWeeksAgo = new Date(now.getTime() - 14 * MILLISECONDS_IN_DAY)
    const threeWeeksAgo = new Date(now.getTime() - 21 * MILLISECONDS_IN_DAY)
    const fourWeeksAgo = new Date(now.getTime() - 28 * MILLISECONDS_IN_DAY)

    const totalMessages = allMessages.length
    const totalUsers = new Set(allMessages.map(m => m.contact_id)).size
    const totalCategories = Object.keys(categoryMessages).length
    const avgMessagesPerUser = totalMessages / totalUsers

    // Time-based metrics with growth rates
    const lastWeekMessages = allMessages.filter(m => new Date(m.timestamp) >= weekAgo)
    const prevWeekMessages = allMessages.filter(m => {
      const date = new Date(m.timestamp)
      return date >= twoWeeksAgo && date < weekAgo
    })
    const thirdWeekMessages = allMessages.filter(m => {
      const date = new Date(m.timestamp)
      return date >= threeWeeksAgo && date < twoWeeksAgo
    })

    const messagesLastWeek = lastWeekMessages.length
    const messagesPrevWeek = prevWeekMessages.length
    const messageGrowthRate = messagesPrevWeek > 0 
      ? ((messagesLastWeek - messagesPrevWeek) / messagesPrevWeek * 100) 
      : 0

    const usersLastWeek = new Set(lastWeekMessages.map(m => m.contact_id)).size
    const usersPrevWeek = new Set(prevWeekMessages.map(m => m.contact_id)).size
    const userGrowthRate = usersPrevWeek > 0
      ? ((usersLastWeek - usersPrevWeek) / usersPrevWeek * 100)
      : 0

    // Active contacts growth
    const activeContacts = Object.keys(cursors).length
    const prevWeekContactIds = new Set(prevWeekMessages.map(m => m.contact_id))
    const prevWeekActiveContacts = Object.keys(cursors).filter(id => prevWeekContactIds.has(id)).length
    const activeContactsGrowthRate = prevWeekActiveContacts > 0
      ? ((activeContacts - prevWeekActiveContacts) / prevWeekActiveContacts * 100)
      : 0

    // Churn signals growth
    const churnSignals = categoryMessages['Churn Signals']?.length || 0
    const lastWeekChurn = (categoryMessages['Churn Signals'] || []).filter((m: Message) => 
      new Date(m.timestamp) >= weekAgo
    ).length
    const prevWeekChurn = (categoryMessages['Churn Signals'] || []).filter((m: Message) => {
      const date = new Date(m.timestamp)
      return date >= twoWeeksAgo && date < weekAgo
    }).length
    const churnGrowthRate = prevWeekChurn > 0
      ? ((lastWeekChurn - prevWeekChurn) / prevWeekChurn * 100)
      : 0

    setKeyMetrics({
      totalMessages,
      totalUsers,
      totalCategories,
      avgMessagesPerUser: parseFloat(avgMessagesPerUser.toFixed(2)),
      messagesLastWeek,
      usersLastWeek,
      messageGrowthRate: parseFloat(messageGrowthRate.toFixed(1)),
      userGrowthRate: parseFloat(userGrowthRate.toFixed(1)),
      activeContactsGrowthRate: parseFloat(activeContactsGrowthRate.toFixed(1)),
      churnSignals,
      churnGrowthRate: parseFloat(churnGrowthRate.toFixed(1)),
      activeContacts,
      prevWeekActiveContacts
    })

    // Process category data
    const categoryStats: CategoryData[] = messagesPerUser.map((row: any) => {
      const categoryName = row[Object.keys(row)[0]]
      const count = parseInt(row[Object.keys(row)[1]])
      const uniqueUserRow = categoriesPerUser.find((r: any) => r[Object.keys(r)[0]] === categoryName)
      const uniqueUsers = uniqueUserRow ? parseInt(uniqueUserRow[Object.keys(uniqueUserRow)[1]]) : 0
      
      return {
        category: categoryName,
        count,
        unique_users: uniqueUsers,
        avg: uniqueUsers > 0 ? parseFloat((count / uniqueUsers).toFixed(2)) : 0
      }
    }).sort((a, b) => b.count - a.count)

    setCategoryData(categoryStats)

    // Dynamically determine display limits based on data availability
    const sortedDates = Object.keys(
      allMessages.reduce((acc: any, msg) => {
        const date = new Date(msg.timestamp).toISOString().split('T')[0]
        acc[date] = true
        return acc
      }, {})
    ).sort()
    
    const availableDays = sortedDates.length
    const optimalDailyDays = Math.min(availableDays, Math.max(7, Math.floor(availableDays * 0.3)))
    
    setDisplayLimits({
      dailyDays: optimalDailyDays,
      weeklyWeeks: Math.min(Math.floor(availableDays / 7), 12),
      monthlyMonths: Math.min(Math.floor(availableDays / 30), 12),
      topPairs: Math.min(Object.keys(categoryMessages).length, 5),
      topCategories: Math.min(categoryStats.length, 10)
    })

    // Process daily trend (FULL DATA - will be filtered by UI)
    const dailyMessages: { [key: string]: number } = {}
    allMessages.forEach(msg => {
      const date = new Date(msg.timestamp).toISOString().split('T')[0]
      dailyMessages[date] = (dailyMessages[date] || 0) + 1
    })

    const dailyTrendData = sortedDates.map(date => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      fullDate: date,
      messages: dailyMessages[date]
    }))
    setDailyTrend(dailyTrendData)

    // Process hourly distribution and find peak hours
    const hourlyMessages: { [key: number]: number } = {}
    allMessages.forEach(msg => {
      const hour = new Date(msg.timestamp).getHours()
      hourlyMessages[hour] = (hourlyMessages[hour] || 0) + 1
    })

    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
      hour: i.toString().padStart(2, '0'),
      messages: hourlyMessages[i] || 0
    }))
    setHourlyDistribution(hourlyData)

    // Find peak hour range dynamically
    const sortedHours = Object.entries(hourlyMessages).sort((a, b) => b[1] - a[1])
    const topHours = sortedHours.slice(0, Math.max(1, Math.floor(sortedHours.length * 0.25)))
    const topHourNumbers = topHours.map(([hour]) => parseInt(hour)).sort((a, b) => a - b)
    
    if (topHourNumbers.length > 0) {
      const startHour = topHourNumbers[0]
      const endHour = topHourNumbers[topHourNumbers.length - 1]
      
      const formatHour = (h: number) => {
        const period = h >= 12 ? 'PM' : 'AM'
        const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h
        return `${displayHour} ${period}`
      }
      
      setPeakHourRange(`${formatHour(startHour)}-${formatHour(endHour)}`)
    }

    // Process day of week
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const dayMessages: { [key: number]: number } = {}
    allMessages.forEach(msg => {
      const day = new Date(msg.timestamp).getDay()
      dayMessages[day] = (dayMessages[day] || 0) + 1
    })

    const dowData = Array.from({ length: 7 }, (_, day) => ({
      day: dayNames[day].substring(0, 3),
      messages: dayMessages[day] || 0
    })).sort((a, b) => {
      const order = [1, 2, 3, 4, 5, 6, 0]
      return order.indexOf(dayNames.indexOf(dayNames.find(d => d.startsWith(a.day))!)) - 
             order.indexOf(dayNames.indexOf(dayNames.find(d => d.startsWith(b.day))!))
    })
    setDayOfWeekData(dowData)

    // Process weekly trend (FULL DATA - will be filtered by UI)
    const weeklyMessages: { [key: string]: { messages: number, users: Set<string> } } = {}
    allMessages.forEach(msg => {
      const date = new Date(msg.timestamp)
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay())
      const weekKey = weekStart.toISOString().split('T')[0]
      
      if (!weeklyMessages[weekKey]) {
        weeklyMessages[weekKey] = { messages: 0, users: new Set() }
      }
      weeklyMessages[weekKey].messages++
      weeklyMessages[weekKey].users.add(msg.contact_id)
    })

    const availableWeeks = Object.keys(weeklyMessages).sort()
    const weeklyData = availableWeeks.map((week, idx) => ({
      week: `W${idx + 1}`,
      weekKey: week,
      messages: weeklyMessages[week].messages,
      users: weeklyMessages[week].users.size
    }))
    setWeeklyTrend(weeklyData)

    // Dynamic user segmentation based on data distribution
    const userMessageCounts = allMessages.reduce((acc: { [key: string]: number }, msg) => {
      acc[msg.contact_id] = (acc[msg.contact_id] || 0) + 1
      return acc
    }, {})

    const messageCounts = Object.values(userMessageCounts).sort((a, b) => b - a)
    const percentile75 = calculatePercentile(messageCounts, 0.75)
    const percentile50 = calculatePercentile(messageCounts, 0.50)
    const percentile25 = calculatePercentile(messageCounts, 0.25)

    const segmentThresholds = {
      power: Math.max(percentile75, 10),
      active: Math.max(percentile50, 5),
      regular: Math.max(percentile25, 2)
    }

    const segments: { [key: string]: number } = {
      'Power Users': 0,
      'Active Users': 0,
      'Regular Users': 0,
      'Light Users': 0
    }

    Object.values(userMessageCounts).forEach(count => {
      if (count >= segmentThresholds.power) segments['Power Users']++
      else if (count >= segmentThresholds.active) segments['Active Users']++
      else if (count >= segmentThresholds.regular) segments['Regular Users']++
      else segments['Light Users']++
    })

    const segmentColors = generateColorPalette(Object.keys(segments).length)
    const segmentData = Object.entries(segments).map(([segment, count], idx) => ({
      segment,
      count,
      percentage: parseFloat(((count / totalUsers) * 100).toFixed(1)),
      color: segmentColors[idx]
    }))
    setUserSegments(segmentData)

    // Process churn trend (FULL DATA - will be filtered by UI)
    const churnMessages = categoryMessages['Churn Signals'] || []
    const monthlyChurn: { [key: string]: number } = {}
    churnMessages.forEach((msg: Message) => {
      const month = new Date(msg.timestamp).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
      monthlyChurn[month] = (monthlyChurn[month] || 0) + 1
    })

    const sortedMonths = Object.keys(monthlyChurn).sort((a, b) => 
      new Date(a).getTime() - new Date(b).getTime()
    )
    const churnData = sortedMonths.map(month => ({
      month: month.split(' ')[1],
      fullMonth: month,
      churns: monthlyChurn[month]
    }))
    setChurnTrend(churnData)

    // Process category pairs (FULL DATA - will be filtered by UI)
    const userCategories: { [key: string]: Set<string> } = {}
    allMessages.forEach(msg => {
      if (!userCategories[msg.contact_id]) {
        userCategories[msg.contact_id] = new Set()
      }
      if (msg.category) userCategories[msg.contact_id].add(msg.category)
    })

    const pairs: { [key: string]: number } = {}
    Object.values(userCategories).forEach(cats => {
      const catArray = Array.from(cats).sort()
      for (let i = 0; i < catArray.length; i++) {
        for (let j = i + 1; j < catArray.length; j++) {
          const key = `${catArray[i]} + ${catArray[j]}`
          pairs[key] = (pairs[key] || 0) + 1
        }
      }
    })

    const allPairs = Object.entries(pairs)
      .sort((a, b) => b[1] - a[1])
      .map(([categories, users]) => ({ categories, users }))
    setCategoryPairs(allPairs)

    // Process retention data
    const userMonths: { [key: string]: Set<string> } = {}
    allMessages.forEach(msg => {
      const month = new Date(msg.timestamp).toISOString().slice(0, 7)
      if (!userMonths[msg.contact_id]) {
        userMonths[msg.contact_id] = new Set()
      }
      userMonths[msg.contact_id].add(month)
    })

    const retentionCounts: { [key: number]: number } = {}
    Object.values(userMonths).forEach(months => {
      const count = months.size
      retentionCounts[count] = (retentionCounts[count] || 0) + 1
    })

    const retentionArray = Object.entries(retentionCounts)
      .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
      .map(([months, users]) => ({
        months: parseInt(months),
        users,
        percentage: parseFloat(((users / totalUsers) * 100).toFixed(1))
      }))
    setRetentionData(retentionArray)

    // Process heatmap data
    const heatmap: { [key: string]: { [key: number]: number } } = {}
    allMessages.forEach(msg => {
      if (!msg.category) return
      const hour = new Date(msg.timestamp).getHours()
      if (!heatmap[msg.category]) {
        heatmap[msg.category] = {}
      }
      heatmap[msg.category][hour] = (heatmap[msg.category][hour] || 0) + 1
    })

    const heatmapArray: HeatmapData[] = []
    Object.entries(heatmap).forEach(([category, hours]) => {
      Object.entries(hours).forEach(([hour, count]) => {
        heatmapArray.push({
          category,
          hour: parseInt(hour),
          count
        })
      })
    })
    setHeatmapData(heatmapArray)

    // Dynamic funnel data from aggregates
    const funnelStages = Object.entries(aggregates.categories)
      .filter(([_, data]: [string, any]) => data.unique_user_count > 0)
      .sort((a: any, b: any) => b[1].unique_user_count - a[1].unique_user_count)
      .slice(0, Math.min(6, Object.keys(aggregates.categories).length))
      .map(([stage, data]: [string, any]) => ({
        stage,
        users: data.unique_user_count
      }))
    setFunnelData(funnelStages)

    // Generate dynamic insights
    generateDynamicInsights({
      messageGrowthRate,
      peakHourRange: topHourNumbers.length > 0 
        ? `${topHourNumbers[0]}-${topHourNumbers[topHourNumbers.length - 1]}` 
        : '13-16',
      churnSignals,
      totalUsers,
      churnGrowthRate,
      categoryStats,
      userGrowthRate,
      topCategory: categoryStats[0],
      avgMessagesPerUser
    })
  }

  const generateDynamicInsights = (data: any) => {
    const insights: DynamicInsight[] = []

    // Insight 1: Peak engagement insight
    const peakMessage = data.peakHourRange 
      ? `Peak engagement occurs between ${data.peakHourRange.split('-')[0]}:00-${data.peakHourRange.split('-')[1]}:00 with highest daily message volume. ${
          data.messageGrowthRate > 0 
            ? 'Consider scheduling important announcements during this window for maximum reach.' 
            : 'Optimize content delivery timing to boost engagement during these hours.'
        }`
      : 'Analyzing engagement patterns to optimize communication timing.'

    insights.push({
      title: 'Peak Engagement',
      content: peakMessage,
      gradient: 'from-violet-500 to-purple-600',
      icon: Sparkles
    })

    // Insight 2: Growth signal
    const growthMessage = data.messageGrowthRate > 0
      ? `Message volume ${data.messageGrowthRate > 10 ? 'surged' : 'increased'} ${Math.abs(data.messageGrowthRate).toFixed(1)}% with ${
          data.topCategory ? `${data.topCategory.category} leading at ${data.topCategory.count.toLocaleString()} messages` : 'strong engagement'
        }, indicating ${data.userGrowthRate > 0 ? 'excellent' : 'stable'} product-market fit.`
      : `Analyzing ${Math.abs(data.messageGrowthRate).toFixed(1)}% volume change. Focus on re-engagement strategies and improving ${
          data.topCategory ? data.topCategory.category : 'key categories'
        } to reverse the trend.`

    insights.push({
      title: data.messageGrowthRate >= 0 ? 'Growth Signal' : 'Growth Opportunity',
      content: growthMessage,
      gradient: data.messageGrowthRate >= 0 ? 'from-emerald-500 to-teal-600' : 'from-amber-500 to-orange-600',
      icon: data.messageGrowthRate >= 0 ? TrendingUp : TrendingDown
    })

    // Insight 3: Churn action item
    const churnPercentage = ((data.churnSignals / data.totalUsers) * 100).toFixed(1)
    const churnMessage = data.churnGrowthRate > 0
      ? `${data.churnSignals.toLocaleString()} churn signals detected (${churnPercentage}% of users), up ${Math.abs(data.churnGrowthRate).toFixed(1)}% from last week. Immediate retention campaign required.`
      : data.churnSignals > 0
        ? `${data.churnSignals.toLocaleString()} churn signals detected (${churnPercentage}% of users), ${data.churnGrowthRate < 0 ? `down ${Math.abs(data.churnGrowthRate).toFixed(1)}% - retention efforts showing results` : 'stable levels'}.`
        : `Churn levels are low (${churnPercentage}%). Continue monitoring user satisfaction and engagement metrics.`

    insights.push({
      title: data.churnSignals > data.totalUsers * 0.1 ? 'Urgent Action' : 'Retention Status',
      content: churnMessage,
      gradient: data.churnSignals > data.totalUsers * 0.1 ? 'from-orange-500 to-red-600' : 'from-blue-500 to-cyan-600',
      icon: data.churnSignals > data.totalUsers * 0.1 ? AlertTriangle : Target
    })

    setDynamicInsights(insights)
  }

  // ============= FILTERED DATA USING useMemo =============
  const filteredDailyTrend = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Last 7 Days': -7,
      'Last 14 Days': -14,
      'Last 30 Days': -30,
      'Last 60 Days': -60,
      'Last 90 Days': -90,
      'All Time': dailyTrend.length
    }
    const days = filterMap[dailyFilter] || -30
    return days < 0 ? dailyTrend.slice(days) : dailyTrend
  }, [dailyTrend, dailyFilter])

  const filteredWeeklyTrend = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Last 4 Weeks': -4,
      'Last 8 Weeks': -8,
      'Last 12 Weeks': -12,
      'All Weeks': weeklyTrend.length
    }
    const weeks = filterMap[weeklyFilter] || -12
    return weeks < 0 ? weeklyTrend.slice(weeks) : weeklyTrend
  }, [weeklyTrend, weeklyFilter])

  const filteredCategoryData = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Top 5': 5,
      'Top 10': 10,
      'Top 15': 15,
      'All Categories': categoryData.length
    }
    const limit = filterMap[categoryFilter] || 10
    return categoryData.slice(0, limit)
  }, [categoryData, categoryFilter])

  const filteredChurnTrend = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Last 3 Months': -3,
      'Last 6 Months': -6,
      'Last 12 Months': -12,
      'All Months': churnTrend.length
    }
    const months = filterMap[churnFilter] || churnTrend.length
    return months < 0 ? churnTrend.slice(months) : churnTrend
  }, [churnTrend, churnFilter])

  const filteredHeatmapCategories = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Top 5': 5,
      'Top 10': 10,
      'All Categories': categoryData.length
    }
    const limit = filterMap[heatmapFilter] || 10
    return categoryData.slice(0, limit)
  }, [categoryData, heatmapFilter])

  const filteredCategoryPairs = useMemo(() => {
    const filterMap: { [key: string]: number } = {
      'Top 3': 3,
      'Top 5': 5,
      'Top 10': 10,
      'All Pairs': categoryPairs.length
    }
    const limit = filterMap[categoryPairsFilter] || 5
    return categoryPairs.slice(0, limit)
  }, [categoryPairs, categoryPairsFilter])

  if (loading || !keyMetrics) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Analytics Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Comprehensive insights from your messaging data</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-semibold text-sm">
                Live Data
              </div>
              <div className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 py-8">
        {/* KPI Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Messages"
            value={keyMetrics.totalMessages}
            subtitle={`Across ${keyMetrics.totalCategories} categories`}
            change={keyMetrics.messageGrowthRate}
            icon={MessageSquare}
            gradient="from-violet-500 to-purple-600"
          />
          <KPICard
            title="Total Users"
            value={keyMetrics.totalUsers}
            subtitle={`${keyMetrics.usersLastWeek} active this week`}
            change={keyMetrics.userGrowthRate}
            icon={Users}
            gradient="from-blue-500 to-cyan-600"
          />
          <KPICard
            title="Active Contacts"
            value={keyMetrics.activeContacts}
            subtitle={`${keyMetrics.avgMessagesPerUser} avg messages/user`}
            change={keyMetrics.activeContactsGrowthRate}
            icon={UserCheck}
            gradient="from-emerald-500 to-teal-600"
          />
          <KPICard
            title="Churn Signals"
            value={keyMetrics.churnSignals}
            subtitle={`${((keyMetrics.churnSignals/keyMetrics.totalUsers)*100).toFixed(1)}% of users`}
            change={keyMetrics.churnGrowthRate}
            icon={AlertTriangle}
            gradient="from-orange-500 to-red-600"
          />
        </div>

        {/* Daily Trend WITH FILTER */}
        <ChartCard 
          title="Messages per Day" 
          subtitle={`Daily message volume trend`}
          fullWidth
          filter={
            <FilterButtons 
              options={['Last 7 Days', 'Last 14 Days', 'Last 30 Days', 'Last 60 Days', 'Last 90 Days', 'All Time']}
              active={dailyFilter}
              onChange={setDailyFilter}
            />
          }
        >
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={filteredDailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#666" />
              <YAxis tick={{ fontSize: 12 }} stroke="#666" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="messages" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                dot={{ fill: '#8b5cf6', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Messages & Unique Users per Category WITH FILTER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ChartCard 
            title="Messages per Category" 
            subtitle="Total message count by category"
            filter={
              <FilterButtons 
                options={['Top 5', 'Top 10', 'Top 15', 'All Categories']}
                active={categoryFilter}
                onChange={setCategoryFilter}
              />
            }
          >
            <ResponsiveContainer width="100%" height={360}>
              <BarChart data={filteredCategoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" tick={{ fontSize: 10, angle: -45, textAnchor: 'end' }} height={100} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard 
            title="Unique Users per Category" 
            subtitle="Distinct users engaging with each category"
            filter={
              <FilterButtons 
                options={['Top 5', 'Top 10', 'Top 15', 'All Categories']}
                active={categoryFilter}
                onChange={setCategoryFilter}
              />
            }
          >
            <ResponsiveContainer width="100%" height={360}>
              <BarChart data={filteredCategoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" tick={{ fontSize: 10, angle: -45, textAnchor: 'end' }} height={100} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="unique_users" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* User Funnel & Hourly Pattern */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ChartCard 
            title="User Funnel" 
            subtitle="User progression through key stages"
          >
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={funnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: '#06b6d4', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard 
            title="Hourly Activity Pattern" 
            subtitle="24-hour message distribution"
          >
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={hourlyDistribution}>
                <defs>
                  <linearGradient id="colorHourly" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="messages" 
                  stroke="#06b6d4" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorHourly)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Heatmap WITH FILTER */}
        <ChartCard 
          title="Messages by Category & Hour" 
          subtitle="Activity intensity across categories throughout the day"
          fullWidth
          filter={
            <FilterButtons 
              options={['Top 5', 'Top 10', 'All Categories']}
              active={heatmapFilter}
              onChange={setHeatmapFilter}
            />
          }
        >
          <div className="overflow-x-auto">
            <div className="min-w-[1200px]">
              {filteredHeatmapCategories.map((cat) => {
                const categoryHours = heatmapData.filter(h => h.category === cat.category)
                const maxCount = Math.max(...categoryHours.map(h => h.count), 1)
                
                return (
                  <div key={cat.category} className="flex items-center mb-2">
                    <div className="w-40 text-xs font-medium text-gray-700 truncate pr-2">
                      {cat.category}
                    </div>
                    <div className="flex gap-1 flex-1">
                      {Array.from({ length: 24 }, (_, hour) => {
                        const hourData = categoryHours.find(h => h.hour === hour)
                        const count = hourData?.count || 0
                        const intensity = count / maxCount
                        const opacity = intensity * 0.8 + 0.1
                        
                        return (
                          <div
                            key={hour}
                            className="h-8 flex-1 rounded transition-all hover:ring-2 hover:ring-violet-400"
                            style={{ 
                              backgroundColor: `rgba(139, 92, 246, ${opacity})`,
                              minWidth: '20px'
                            }}
                            title={`${hour}:00 - ${count} messages`}
                          />
                        )
                      })}
                    </div>
                  </div>
                )
              })}
              <div className="flex items-center mt-4 ml-40 pl-2">
                {[0, 6, 12, 18, 23].map(hour => (
                  <div key={hour} className="text-xs text-gray-500" style={{ flex: hour === 23 ? '0 0 auto' : 6 }}>
                    {hour}:00
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ChartCard>

        {/* Weekly Trend & Day of Week WITH FILTER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ChartCard 
            title="Weekly Performance" 
            subtitle="Messages and unique users over time"
            filter={
              <FilterButtons 
                options={['Last 4 Weeks', 'Last 8 Weeks', 'Last 12 Weeks', 'All Weeks']}
                active={weeklyFilter}
                onChange={setWeeklyFilter}
              />
            }
          >
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={filteredWeeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar yAxisId="left" dataKey="messages" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard 
            title="Day of Week Analysis" 
            subtitle="Message volume by weekday"
          >
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={dayOfWeekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="messages" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* User Segments & Churn Analysis WITH FILTER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ChartCard 
            title="User Segmentation" 
            subtitle="Users grouped by engagement level"
          >
            <div className="flex items-center justify-center h-[320px]">
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={userSegments}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ segment, percentage }) => `${segment} (${percentage}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {userSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {userSegments.map((seg) => (
                <div key={seg.segment} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: seg.color }} />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{seg.count}</div>
                    <div className="text-xs text-gray-500">{seg.segment}</div>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard 
            title="Churn Signal Trend" 
            subtitle="Monthly churn indicators over time"
            filter={
              <FilterButtons 
                options={['Last 3 Months', 'Last 6 Months', 'Last 12 Months', 'All Months']}
                active={churnFilter}
                onChange={setChurnFilter}
              />
            }
          >
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={filteredChurnTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="churns" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  dot={{ fill: '#ef4444', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <div>
                  <div className="text-sm font-semibold text-red-900">
                    {keyMetrics.churnSignals > keyMetrics.totalUsers * 0.1 ? 'Attention Required' : 'Monitoring Status'}
                  </div>
                  <div className="text-xs text-red-700 mt-1">
                    {keyMetrics.churnSignals} total churn signals detected requiring {
                      keyMetrics.churnGrowthRate > 0 ? 'immediate' : 'continued'
                    } action
                  </div>
                </div>
              </div>
            </div>
          </ChartCard>
        </div>

        {/* Category Deep Dive WITH FILTER */}
        <ChartCard 
          title="Category Performance Matrix" 
          subtitle="Messages count vs unique users engagement"
          fullWidth
          filter={
            <FilterButtons 
              options={['Top 5', 'Top 10', 'Top 15', 'All Categories']}
              active={categoryFilter}
              onChange={setCategoryFilter}
            />
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={filteredCategoryData.slice(0, Math.min(8, filteredCategoryData.length))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" tick={{ fontSize: 10, angle: -45, textAnchor: 'end' }} height={100} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="count" fill="#8b5cf6" name="Total Messages" radius={[8, 8, 0, 0]} />
                <Bar dataKey="unique_users" fill="#06b6d4" name="Unique Users" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            
            <div className="space-y-3">
              {filteredCategoryData.slice(0, Math.min(6, filteredCategoryData.length)).map((cat, idx) => (
                <div key={idx} className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">{cat.category}</span>
                    <span className="text-xs font-bold text-violet-600">{cat.avg} avg/user</span>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div>
                      <span className="text-gray-500">Messages: </span>
                      <span className="font-bold text-gray-900">{cat.count.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Users: </span>
                      <span className="font-bold text-gray-900">{cat.unique_users.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        {/* Category Pairs & Retention WITH FILTER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ChartCard 
            title="Cross-Category Usage" 
            subtitle="Most common category combinations"
            filter={
              <FilterButtons 
                options={['Top 3', 'Top 5', 'Top 10', 'All Pairs']}
                active={categoryPairsFilter}
                onChange={setCategoryPairsFilter}
              />
            }
          >
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={filteredCategoryPairs} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis dataKey="categories" type="category" tick={{ fontSize: 10 }} width={150} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="users" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard 
            title="User Retention Cohorts" 
            subtitle="Active months distribution"
          >
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="months" tick={{ fontSize: 12 }} stroke="#666" />
                <YAxis tick={{ fontSize: 12 }} stroke="#666" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="users" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Dynamic AI Insights */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {dynamicInsights.map((insight, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${insight.gradient} rounded-2xl p-6 text-white`}>
              <div className="flex items-center gap-3 mb-4">
                <insight.icon className="w-6 h-6" />
                <h3 className="text-lg font-bold">{insight.title}</h3>
              </div>
              <p className="text-sm opacity-90 leading-relaxed">
                {insight.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{keyMetrics.avgMessagesPerUser}</div>
              <div className="text-xs text-gray-600 mt-1">Messages per User</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {((keyMetrics.activeContacts / keyMetrics.totalUsers) * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-gray-600 mt-1">Active User Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {(keyMetrics.totalMessages / keyMetrics.totalCategories / keyMetrics.totalUsers).toFixed(1)}
              </div>
              <div className="text-xs text-gray-600 mt-1">Avg Categories/User</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {hourlyDistribution.reduce((max, h) => h.messages > max.messages ? h : max, hourlyDistribution[0])?.hour || '00'}:00
              </div>
              <div className="text-xs text-gray-600 mt-1">Peak Activity Hour</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
