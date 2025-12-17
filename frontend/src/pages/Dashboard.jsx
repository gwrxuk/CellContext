import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Database,
  Microscope,
  GitBranch,
  Users,
  FileText,
  TrendingUp,
  Activity,
  Dna,
  Layers,
  Map,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  PlayCircle
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const stats = [
  { name: 'Total Datasets', value: '156', change: '+12%', icon: Database, color: 'from-cell-500 to-cell-600' },
  { name: 'Active Pipelines', value: '23', change: '+5', icon: GitBranch, color: 'from-bio-500 to-bio-600' },
  { name: 'Cells Analyzed', value: '3.2M', change: '+450K', icon: Microscope, color: 'from-dna-500 to-dna-600' },
  { name: 'Collaborators', value: '42', change: '+8', icon: Users, color: 'from-amber-500 to-orange-500' },
]

const activityData = [
  { month: 'Jan', datasets: 12, analyses: 45 },
  { month: 'Feb', datasets: 18, analyses: 62 },
  { month: 'Mar', datasets: 15, analyses: 78 },
  { month: 'Apr', datasets: 22, analyses: 95 },
  { month: 'May', datasets: 28, analyses: 120 },
  { month: 'Jun', datasets: 35, analyses: 145 },
  { month: 'Jul', datasets: 42, analyses: 168 },
  { month: 'Aug', datasets: 38, analyses: 185 },
  { month: 'Sep', datasets: 48, analyses: 210 },
]

const cellTypeData = [
  { name: 'T cells', value: 28, color: '#22c55e' },
  { name: 'Tumor', value: 22, color: '#ef4444' },
  { name: 'Macrophages', value: 18, color: '#0ea5e9' },
  { name: 'Fibroblasts', value: 15, color: '#d946ef' },
  { name: 'B cells', value: 10, color: '#f59e0b' },
  { name: 'Other', value: 7, color: '#6b7280' },
]

const recentPipelines = [
  { id: 1, name: 'BRCA Spatial Integration', status: 'completed', progress: 100, time: '2h ago' },
  { id: 2, name: 'NSCLC DE Analysis', status: 'running', progress: 67, time: 'Est. 45min' },
  { id: 3, name: 'CRC Clustering v2', status: 'running', progress: 45, time: 'Est. 1h 20min' },
  { id: 4, name: 'HCC Cell Annotation', status: 'queued', progress: 0, time: 'Queued' },
]

const recentDatasets = [
  { id: 1, name: 'BRCA_Spatial_Cohort_2024', type: 'Spatial', cells: '892K', platform: '10X Visium' },
  { id: 2, name: 'NSCLC_SingleCell_Resistance', type: 'scRNA-seq', cells: '245K', platform: '10X Chromium' },
  { id: 3, name: 'CRC_Immune_Landscape', type: 'Multi-modal', cells: '178K', platform: 'CITE-seq' },
]

const StatusIcon = ({ status }) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="text-cell-400" size={18} />
    case 'running':
      return <PlayCircle className="text-bio-400 animate-pulse" size={18} />
    case 'queued':
      return <Clock className="text-slate-400" size={18} />
    default:
      return <AlertCircle className="text-red-400" size={18} />
  }
}

export default function Dashboard() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isLoaded ? "visible" : "hidden"}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Research Dashboard</h1>
          <p className="text-slate-400 mt-1">Understanding cellular identity in cancer progression</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <FileText size={18} />
            Export Report
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Database size={18} />
            New Dataset
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="stat-card group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm">{stat.name}</p>
                <p className="text-3xl font-display font-bold mt-2">{stat.value}</p>
                <p className="text-cell-400 text-sm mt-1 flex items-center gap-1">
                  <TrendingUp size={14} />
                  {stat.change} this month
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 chart-container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Research Activity</h3>
              <p className="text-slate-500 text-sm">Datasets and analyses over time</p>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cell-500" />
                Datasets
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-bio-500" />
                Analyses
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="colorDatasets" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAnalyses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a24',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                }}
              />
              <Area type="monotone" dataKey="analyses" stroke="#0ea5e9" strokeWidth={2} fill="url(#colorAnalyses)" />
              <Area type="monotone" dataKey="datasets" stroke="#22c55e" strokeWidth={2} fill="url(#colorDatasets)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cell Type Distribution */}
        <div className="chart-container">
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Cell Type Distribution</h3>
            <p className="text-slate-500 text-sm">Across all datasets</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={cellTypeData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {cellTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a24',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {cellTypeData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-400">{item.name}</span>
                <span className="text-white ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Pipelines */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Active Pipelines</h3>
              <p className="text-slate-500 text-sm">Recent computational workflows</p>
            </div>
            <button className="text-cell-400 text-sm hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {recentPipelines.map((pipeline) => (
              <div
                key={pipeline.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors"
              >
                <StatusIcon status={pipeline.status} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{pipeline.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          pipeline.status === 'completed'
                            ? 'bg-cell-500'
                            : pipeline.status === 'running'
                            ? 'bg-bio-500'
                            : 'bg-slate-600'
                        }`}
                        style={{ width: `${pipeline.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 w-12">{pipeline.progress}%</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">{pipeline.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Datasets */}
        <div className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Recent Datasets</h3>
              <p className="text-slate-500 text-sm">Latest uploads and processed data</p>
            </div>
            <button className="text-cell-400 text-sm hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {recentDatasets.map((dataset) => (
              <div
                key={dataset.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors cursor-pointer group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  dataset.type === 'Spatial' ? 'bg-dna-500/20' :
                  dataset.type === 'scRNA-seq' ? 'bg-cell-500/20' : 'bg-bio-500/20'
                }`}>
                  {dataset.type === 'Spatial' ? <Map size={20} className="text-dna-400" /> :
                   dataset.type === 'scRNA-seq' ? <Microscope size={20} className="text-cell-400" /> :
                   <Layers size={20} className="text-bio-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate group-hover:text-cell-400 transition-colors">{dataset.name}</p>
                  <p className="text-sm text-slate-500">{dataset.platform}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm">{dataset.cells}</p>
                  <p className="text-xs text-slate-500">cells</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="chart-container">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Database, label: 'Upload Dataset', desc: 'Add new data', color: 'text-cell-400' },
            { icon: GitBranch, label: 'New Pipeline', desc: 'Start analysis', color: 'text-bio-400' },
            { icon: Dna, label: 'Gene Search', desc: 'Explore markers', color: 'text-dna-400' },
            { icon: FileText, label: 'Generate Report', desc: 'Export results', color: 'text-amber-400' },
          ].map((action) => (
            <button
              key={action.label}
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all text-left group"
            >
              <action.icon className={`${action.color} mb-3 group-hover:scale-110 transition-transform`} size={24} />
              <p className="font-medium">{action.label}</p>
              <p className="text-sm text-slate-500">{action.desc}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

