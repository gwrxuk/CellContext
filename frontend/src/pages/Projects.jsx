import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FolderKanban,
  Plus,
  Users,
  Database,
  GitBranch,
  Calendar,
  ArrowUpRight,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react'

const projects = [
  {
    id: 1,
    name: 'Breast Cancer Spatial Atlas',
    description: 'Comprehensive spatial mapping of breast cancer tumor microenvironment',
    status: 'Active',
    cancerType: 'Breast Carcinoma',
    focus: 'Tumor Microenvironment',
    owner: 'Dr. Wei Chen',
    datasets: 12,
    pipelines: 8,
    collaborators: 6,
    progress: 75,
    color: '#ef4444',
    updated: '2 hours ago'
  },
  {
    id: 2,
    name: 'NSCLC Immunotherapy Response',
    description: 'Single-cell characterization of immune cell dynamics',
    status: 'Active',
    cancerType: 'Non-Small Cell Lung Cancer',
    focus: 'Immunotherapy Response',
    owner: 'Dr. Sarah Tan',
    datasets: 8,
    pipelines: 5,
    collaborators: 4,
    progress: 60,
    color: '#0ea5e9',
    updated: '1 day ago'
  },
  {
    id: 3,
    name: 'Colorectal Cancer Lineage',
    description: 'Understanding cell lineage evolution in CRC',
    status: 'Active',
    cancerType: 'Colorectal Cancer',
    focus: 'Cancer Evolution',
    owner: 'Dr. Wei Chen',
    datasets: 15,
    pipelines: 12,
    collaborators: 8,
    progress: 85,
    color: '#22c55e',
    updated: '3 days ago'
  },
  {
    id: 4,
    name: 'Liver Cancer Heterogeneity',
    description: 'Multi-omics profiling of HCC',
    status: 'Active',
    cancerType: 'Hepatocellular Carcinoma',
    focus: 'Drug Target Discovery',
    owner: 'Michael Wong',
    datasets: 6,
    pipelines: 4,
    collaborators: 3,
    progress: 45,
    color: '#f59e0b',
    updated: '1 week ago'
  },
  {
    id: 5,
    name: 'Pan-Cancer Immune Atlas',
    description: 'Comprehensive immune cell atlas across cancer types',
    status: 'Active',
    cancerType: 'Pan-Cancer',
    focus: 'Immune Profiling',
    owner: 'Dr. Wei Chen',
    datasets: 34,
    pipelines: 15,
    collaborators: 12,
    progress: 55,
    color: '#d946ef',
    updated: '5 hours ago'
  },
  {
    id: 6,
    name: 'Ovarian Cancer Biomarkers',
    description: 'Early detection biomarker discovery',
    status: 'Completed',
    cancerType: 'Ovarian Cancer',
    focus: 'Biomarker Discovery',
    owner: 'Lisa Kumar',
    datasets: 10,
    pipelines: 7,
    collaborators: 4,
    progress: 100,
    color: '#ec4899',
    updated: '2 months ago'
  },
  {
    id: 7,
    name: 'GBM Tumor Ecosystem',
    description: 'Mapping the glioblastoma cellular ecosystem',
    status: 'Planning',
    cancerType: 'Glioblastoma',
    focus: 'Tumor Ecosystem',
    owner: 'Michael Wong',
    datasets: 2,
    pipelines: 0,
    collaborators: 2,
    progress: 10,
    color: '#6366f1',
    updated: '2 weeks ago'
  },
  {
    id: 8,
    name: 'PDAC Resistance Mechanisms',
    description: 'Investigating chemotherapy resistance in pancreatic cancer',
    status: 'Active',
    cancerType: 'Pancreatic Cancer',
    focus: 'Drug Resistance',
    owner: 'Dr. Sarah Tan',
    datasets: 4,
    pipelines: 3,
    collaborators: 5,
    progress: 30,
    color: '#14b8a6',
    updated: '4 days ago'
  }
]

const statusColors = {
  Active: 'bg-cell-500/20 text-cell-400',
  Completed: 'bg-blue-500/20 text-blue-400',
  Planning: 'bg-amber-500/20 text-amber-400',
  Archived: 'bg-slate-500/20 text-slate-400'
}

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || p.status.toLowerCase() === filterStatus.toLowerCase()
    return matchesSearch && matchesStatus
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Research Projects</h1>
          <p className="text-slate-400 mt-1">Manage and track your research initiatives</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cell-500/20 flex items-center justify-center">
              <FolderKanban className="text-cell-400" size={20} />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">{projects.length}</p>
              <p className="text-sm text-slate-400">Total Projects</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-bio-500/20 flex items-center justify-center">
              <Database className="text-bio-400" size={20} />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">{projects.reduce((a, b) => a + b.datasets, 0)}</p>
              <p className="text-sm text-slate-400">Total Datasets</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-dna-500/20 flex items-center justify-center">
              <GitBranch className="text-dna-400" size={20} />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">{projects.reduce((a, b) => a + b.pipelines, 0)}</p>
              <p className="text-sm text-slate-400">Total Pipelines</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Users className="text-amber-400" size={20} />
            </div>
            <div>
              <p className="text-2xl font-display font-bold">{new Set(projects.map(p => p.owner)).size}</p>
              <p className="text-sm text-slate-400">Project Leads</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'completed', 'planning'].map((status) => (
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
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="stat-card group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            {/* Color bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ backgroundColor: project.color }}
            />

            <div className="flex items-start justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${project.color}20` }}
              >
                {project.cancerType.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${statusColors[project.status]}`}>
                  {project.status}
                </span>
                <button className="p-1 rounded hover:bg-white/10">
                  <MoreVertical size={16} className="text-slate-400" />
                </button>
              </div>
            </div>

            <h3 className="font-semibold text-lg mb-1 group-hover:text-cell-400 transition-colors">
              {project.name}
            </h3>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2">{project.description}</p>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-500">Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${project.progress}%`, backgroundColor: project.color }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-white/5">
                <p className="text-lg font-mono font-bold">{project.datasets}</p>
                <p className="text-xs text-slate-500">Datasets</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-white/5">
                <p className="text-lg font-mono font-bold">{project.pipelines}</p>
                <p className="text-xs text-slate-500">Pipelines</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-white/5">
                <p className="text-lg font-mono font-bold">{project.collaborators}</p>
                <p className="text-xs text-slate-500">Team</p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cell-500 to-bio-500 flex items-center justify-center text-xs font-bold">
                  {project.owner.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-xs text-slate-400">{project.owner}</span>
              </div>
              <span className="text-xs text-slate-500">{project.updated}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Details Modal would go here */}
    </motion.div>
  )
}

