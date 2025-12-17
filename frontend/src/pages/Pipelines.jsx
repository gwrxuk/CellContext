import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  GitBranch,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Settings,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ChevronRight,
  Code,
  Cpu,
  HardDrive
} from 'lucide-react'

const pipelines = [
  {
    id: 1,
    name: 'scRNA-seq Standard Preprocessing',
    description: 'Quality control, normalization, and feature selection',
    type: 'Preprocessing',
    status: 'Completed',
    progress: 100,
    runtime: '4h 15m',
    created: '2024-09-10',
    config: { min_genes: 200, max_genes: 5000, max_mt_percent: 20 }
  },
  {
    id: 2,
    name: 'Leiden Clustering Analysis',
    description: 'Cell clustering with multiple resolutions',
    type: 'Clustering',
    status: 'Running',
    progress: 67,
    runtime: '2h 30m',
    created: '2024-09-12',
    config: { algorithm: 'leiden', resolutions: [0.3, 0.5, 0.8, 1.0] }
  },
  {
    id: 3,
    name: 'Multi-sample Integration',
    description: 'Harmony batch correction across samples',
    type: 'Integration',
    status: 'Running',
    progress: 45,
    runtime: '1h 45m',
    created: '2024-09-12',
    config: { method: 'harmony', batch_key: 'sample_id' }
  },
  {
    id: 4,
    name: 'DE Analysis - Tumor vs Normal',
    description: 'Wilcoxon differential expression test',
    type: 'Differential Expression',
    status: 'Completed',
    progress: 100,
    runtime: '45m',
    created: '2024-09-11',
    config: { method: 'wilcoxon', min_fold_change: 1.5 }
  },
  {
    id: 5,
    name: 'Spatial Deconvolution',
    description: 'Cell2Location cell type mapping',
    type: 'Spatial Analysis',
    status: 'Queued',
    progress: 0,
    runtime: '-',
    created: '2024-09-12',
    config: { method: 'cell2location', n_cells_per_location: 30 }
  },
  {
    id: 6,
    name: 'Cell-Cell Communication',
    description: 'CellPhoneDB ligand-receptor analysis',
    type: 'Interaction Analysis',
    status: 'Failed',
    progress: 23,
    runtime: '1h 15m',
    created: '2024-09-10',
    config: { method: 'cellphonedb', iterations: 1000 },
    error: 'Memory allocation error at iteration 234'
  },
  {
    id: 7,
    name: 'Trajectory Inference - EMT',
    description: 'Palantir trajectory analysis',
    type: 'Trajectory',
    status: 'Completed',
    progress: 100,
    runtime: '8h 30m',
    created: '2024-09-08',
    config: { method: 'palantir', root_cell_type: 'Epithelial' }
  },
  {
    id: 8,
    name: 'CNV Inference',
    description: 'InferCNV copy number analysis',
    type: 'CNV Analysis',
    status: 'Queued',
    progress: 0,
    runtime: '-',
    created: '2024-09-12',
    config: { method: 'infercnv', reference_cells: 'immune' }
  }
]

const templates = [
  { id: 1, name: 'Standard Preprocessing', type: 'Preprocessing', icon: '🔧' },
  { id: 2, name: 'Leiden Clustering', type: 'Clustering', icon: '🎯' },
  { id: 3, name: 'Differential Expression', type: 'DE', icon: '📊' },
  { id: 4, name: 'Trajectory Analysis', type: 'Trajectory', icon: '🌳' },
  { id: 5, name: 'Cell Communication', type: 'Interaction', icon: '🔗' },
  { id: 6, name: 'Spatial Mapping', type: 'Spatial', icon: '🗺️' }
]

const StatusIcon = ({ status }) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle2 className="text-cell-400" size={18} />
    case 'Running':
      return <div className="w-4 h-4 border-2 border-bio-400 border-t-transparent rounded-full animate-spin" />
    case 'Queued':
      return <Clock className="text-slate-400" size={18} />
    case 'Failed':
      return <XCircle className="text-red-400" size={18} />
    default:
      return <AlertCircle className="text-amber-400" size={18} />
  }
}

const statusColors = {
  Completed: 'bg-cell-500',
  Running: 'bg-bio-500',
  Queued: 'bg-slate-500',
  Failed: 'bg-red-500'
}

export default function Pipelines() {
  const [selectedPipeline, setSelectedPipeline] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredPipelines = pipelines.filter(p => 
    filterStatus === 'all' || p.status.toLowerCase() === filterStatus.toLowerCase()
  )

  const stats = {
    total: pipelines.length,
    running: pipelines.filter(p => p.status === 'Running').length,
    completed: pipelines.filter(p => p.status === 'Completed').length,
    queued: pipelines.filter(p => p.status === 'Queued').length,
    failed: pipelines.filter(p => p.status === 'Failed').length
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Pipelines</h1>
          <p className="text-slate-400 mt-1">Computational workflows and analysis pipelines</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          New Pipeline
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'text-white' },
          { label: 'Running', value: stats.running, color: 'text-bio-400' },
          { label: 'Completed', value: stats.completed, color: 'text-cell-400' },
          { label: 'Queued', value: stats.queued, color: 'text-slate-400' },
          { label: 'Failed', value: stats.failed, color: 'text-red-400' }
        ].map((stat) => (
          <div key={stat.label} className="stat-card text-center">
            <p className={`text-3xl font-display font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Templates */}
      <div className="chart-container">
        <h3 className="font-semibold mb-4">Quick Start Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {templates.map((template) => (
            <button
              key={template.id}
              className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-cell-500/30 transition-all text-center group"
            >
              <span className="text-2xl mb-2 block">{template.icon}</span>
              <p className="text-sm font-medium group-hover:text-cell-400">{template.name}</p>
              <p className="text-xs text-slate-500">{template.type}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <div className="flex gap-2">
            {['all', 'running', 'completed', 'queued', 'failed'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                  filterStatus === status
                    ? 'bg-cell-500/20 text-cell-400'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Pipeline Cards */}
          <div className="space-y-3">
            {filteredPipelines.map((pipeline, index) => (
              <motion.div
                key={pipeline.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedPipeline(pipeline)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedPipeline?.id === pipeline.id
                    ? 'bg-white/10 border-cell-500/50'
                    : 'bg-white/5 border-white/5 hover:bg-white/8 hover:border-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <StatusIcon status={pipeline.status} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold truncate">{pipeline.name}</h4>
                      <span className={`badge ${
                        pipeline.status === 'Completed' ? 'badge-success' :
                        pipeline.status === 'Running' ? 'badge-info' :
                        pipeline.status === 'Failed' ? 'badge-error' : 'bg-white/10 text-slate-400'
                      }`}>
                        {pipeline.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{pipeline.description}</p>
                    
                    {/* Progress bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pipeline.progress}%` }}
                          className={`h-full rounded-full ${statusColors[pipeline.status]}`}
                        />
                      </div>
                      <span className="text-xs text-slate-500 w-10">{pipeline.progress}%</span>
                    </div>

                    {pipeline.status === 'Failed' && pipeline.error && (
                      <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
                        <AlertCircle size={12} />
                        {pipeline.error}
                      </p>
                    )}
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-slate-400">{pipeline.runtime}</p>
                    <p className="text-xs text-slate-500">{pipeline.created}</p>
                  </div>
                  <ChevronRight className="text-slate-500" size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pipeline Details */}
        <div className="space-y-4">
          {selectedPipeline ? (
            <>
              <div className="chart-container">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Pipeline Details</h3>
                  <StatusIcon status={selectedPipeline.status} />
                </div>
                
                <h4 className="text-lg font-medium mb-2">{selectedPipeline.name}</h4>
                <p className="text-sm text-slate-400 mb-4">{selectedPipeline.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-white/5">
                    <p className="text-xs text-slate-500">Type</p>
                    <p className="font-medium">{selectedPipeline.type}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <p className="text-xs text-slate-500">Runtime</p>
                    <p className="font-mono">{selectedPipeline.runtime}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {selectedPipeline.status === 'Running' && (
                    <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                      <Pause size={16} />
                      Pause
                    </button>
                  )}
                  {selectedPipeline.status === 'Failed' && (
                    <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                      <RotateCcw size={16} />
                      Retry
                    </button>
                  )}
                  {selectedPipeline.status === 'Queued' && (
                    <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                      <Play size={16} />
                      Start
                    </button>
                  )}
                  {selectedPipeline.status === 'Completed' && (
                    <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                      View Results
                    </button>
                  )}
                </div>
              </div>

              {/* Configuration */}
              <div className="chart-container">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Code size={18} className="text-cell-400" />
                  Configuration
                </h3>
                <pre className="p-3 rounded-lg bg-dark-800 text-sm font-mono overflow-x-auto">
                  {JSON.stringify(selectedPipeline.config, null, 2)}
                </pre>
              </div>

              {/* Resources */}
              <div className="chart-container">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Cpu size={18} className="text-bio-400" />
                  Resources
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">CPU Usage</span>
                      <span>78%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full">
                      <div className="h-full w-[78%] bg-bio-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Memory</span>
                      <span>24.5 GB / 64 GB</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full">
                      <div className="h-full w-[38%] bg-dna-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Storage</span>
                      <span>156 GB</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full">
                      <div className="h-full w-[45%] bg-cell-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="chart-container flex flex-col items-center justify-center h-64 text-center">
              <GitBranch className="text-slate-600 mb-4" size={48} />
              <p className="text-slate-400">Select a pipeline to view details</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

