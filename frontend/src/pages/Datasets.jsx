import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Database,
  Search,
  Filter,
  Download,
  Eye,
  MoreVertical,
  Microscope,
  Map,
  Layers,
  Plus,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react'

const datasets = [
  {
    id: 1,
    name: 'BRCA_Spatial_Cohort_2024',
    description: 'Spatial transcriptomics of breast cancer tumor microenvironment',
    type: 'Spatial',
    platform: '10X Visium',
    tissue: 'Breast',
    cancer: 'Breast Carcinoma',
    samples: 45,
    cells: 892340,
    genes: 18420,
    status: 'Analyzed',
    quality: 94.2,
    size: '128.5 GB',
    created: '2024-06-15'
  },
  {
    id: 2,
    name: 'NSCLC_SingleCell_Resistance',
    description: 'Single-cell RNA-seq studying therapeutic resistance in NSCLC',
    type: 'scRNA-seq',
    platform: '10X Chromium',
    tissue: 'Lung',
    cancer: 'NSCLC',
    samples: 32,
    cells: 245000,
    genes: 22341,
    status: 'Processing',
    quality: 91.8,
    size: '85.2 GB',
    created: '2024-07-22'
  },
  {
    id: 3,
    name: 'CRC_Immune_Landscape',
    description: 'Multi-modal analysis of colorectal cancer immune microenvironment',
    type: 'Multi-modal',
    platform: 'CITE-seq',
    tissue: 'Colon',
    cancer: 'Colorectal Adenocarcinoma',
    samples: 28,
    cells: 178500,
    genes: 19875,
    status: 'Analyzed',
    quality: 96.1,
    size: '156.8 GB',
    created: '2024-05-08'
  },
  {
    id: 4,
    name: 'HCC_Progression_Atlas',
    description: 'Hepatocellular carcinoma progression from early to advanced stages',
    type: 'scRNA-seq',
    platform: '10X Chromium',
    tissue: 'Liver',
    cancer: 'Hepatocellular Carcinoma',
    samples: 56,
    cells: 412000,
    genes: 21456,
    status: 'Analyzed',
    quality: 93.5,
    size: '198.4 GB',
    created: '2024-04-12'
  },
  {
    id: 5,
    name: 'PDAC_Spatial_Niche',
    description: 'Spatial mapping of pancreatic ductal adenocarcinoma tumor niches',
    type: 'Spatial',
    platform: 'Xenium',
    tissue: 'Pancreas',
    cancer: 'PDAC',
    samples: 24,
    cells: 1250000,
    genes: 480,
    status: 'Processing',
    quality: 89.7,
    size: '342.1 GB',
    created: '2024-08-03'
  },
  {
    id: 6,
    name: 'GBM_Tumor_Evolution',
    description: 'Longitudinal single-cell study of glioblastoma evolution',
    type: 'scRNA-seq',
    platform: 'Smart-seq2',
    tissue: 'Brain',
    cancer: 'Glioblastoma',
    samples: 18,
    cells: 45600,
    genes: 24892,
    status: 'Raw',
    quality: 88.4,
    size: '45.6 GB',
    created: '2024-09-01'
  },
  {
    id: 7,
    name: 'OV_HGSOC_Multiome',
    description: 'Multiome ATAC+RNA of high-grade serous ovarian carcinoma',
    type: 'Multi-modal',
    platform: '10X Multiome',
    tissue: 'Ovary',
    cancer: 'High-Grade Serous Ovarian',
    samples: 22,
    cells: 134500,
    genes: 21234,
    status: 'Analyzed',
    quality: 95.3,
    size: '178.9 GB',
    created: '2024-03-28'
  },
  {
    id: 8,
    name: 'TCGA_Integration_Panel',
    description: 'Integrated public TCGA data across multiple cancer types',
    type: 'Bulk RNA-seq',
    platform: 'Public Data',
    tissue: 'Multiple',
    cancer: 'Pan-Cancer',
    samples: 11000,
    cells: 0,
    genes: 20531,
    status: 'Processed',
    quality: 92.0,
    size: '856.2 GB',
    created: '2024-01-10'
  }
]

const TypeIcon = ({ type }) => {
  switch (type) {
    case 'Spatial':
      return <Map className="text-dna-400" size={20} />
    case 'scRNA-seq':
      return <Microscope className="text-cell-400" size={20} />
    case 'Multi-modal':
      return <Layers className="text-bio-400" size={20} />
    default:
      return <Database className="text-slate-400" size={20} />
  }
}

const StatusBadge = ({ status }) => {
  const config = {
    Analyzed: { bg: 'bg-cell-500/20', text: 'text-cell-400', icon: CheckCircle2 },
    Processing: { bg: 'bg-bio-500/20', text: 'text-bio-400', icon: Clock },
    Raw: { bg: 'bg-amber-500/20', text: 'text-amber-400', icon: AlertCircle },
    Processed: { bg: 'bg-dna-500/20', text: 'text-dna-400', icon: CheckCircle2 }
  }
  const { bg, text, icon: Icon } = config[status] || config.Raw
  
  return (
    <span className={`badge ${bg} ${text}`}>
      <Icon size={12} className="mr-1" />
      {status}
    </span>
  )
}

export default function Datasets() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const filteredDatasets = datasets.filter(dataset => {
    const matchesSearch = dataset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dataset.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || dataset.type === filterType
    const matchesStatus = filterStatus === 'all' || dataset.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K'
    return num.toString()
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
          <h1 className="text-3xl font-display font-bold">Datasets</h1>
          <p className="text-slate-400 mt-1">Manage and explore your research data</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Upload size={18} />
            Upload Dataset
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Datasets', value: datasets.length, icon: Database },
          { label: 'Total Cells', value: formatNumber(datasets.reduce((a, b) => a + b.cells, 0)), icon: Microscope },
          { label: 'Total Samples', value: datasets.reduce((a, b) => a + b.samples, 0), icon: Layers },
          { label: 'Storage Used', value: '1.9 TB', icon: Database }
        ].map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <stat.icon className="text-cell-400" size={20} />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search datasets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50 transition-colors"
          />
        </div>
        
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50"
        >
          <option value="all">All Types</option>
          <option value="scRNA-seq">scRNA-seq</option>
          <option value="Spatial">Spatial</option>
          <option value="Multi-modal">Multi-modal</option>
          <option value="Bulk RNA-seq">Bulk RNA-seq</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50"
        >
          <option value="all">All Status</option>
          <option value="Raw">Raw</option>
          <option value="Processing">Processing</option>
          <option value="Processed">Processed</option>
          <option value="Analyzed">Analyzed</option>
        </select>

        <div className="flex rounded-xl border border-white/10 overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-white/10' : 'bg-white/5'}`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-2 ${viewMode === 'list' ? 'bg-white/10' : 'bg-white/5'}`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Dataset Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDatasets.map((dataset, index) => (
            <motion.div
              key={dataset.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="stat-card group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  dataset.type === 'Spatial' ? 'bg-dna-500/20' :
                  dataset.type === 'scRNA-seq' ? 'bg-cell-500/20' :
                  dataset.type === 'Multi-modal' ? 'bg-bio-500/20' : 'bg-slate-500/20'
                }`}>
                  <TypeIcon type={dataset.type} />
                </div>
                <StatusBadge status={dataset.status} />
              </div>

              <h3 className="font-semibold text-lg mb-1 group-hover:text-cell-400 transition-colors truncate">
                {dataset.name}
              </h3>
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">{dataset.description}</p>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <p className="text-lg font-mono font-bold">{dataset.samples}</p>
                  <p className="text-xs text-slate-500">Samples</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <p className="text-lg font-mono font-bold">{formatNumber(dataset.cells)}</p>
                  <p className="text-xs text-slate-500">Cells</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <p className="text-lg font-mono font-bold">{formatNumber(dataset.genes)}</p>
                  <p className="text-xs text-slate-500">Genes</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{dataset.platform}</span>
                  <span className="text-xs text-slate-600">•</span>
                  <span className="text-xs text-slate-500">{dataset.size}</span>
                </div>
                <div className="flex gap-1">
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <Eye size={16} className="text-slate-400" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <Download size={16} className="text-slate-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="chart-container overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Dataset</th>
                <th>Type</th>
                <th>Platform</th>
                <th>Samples</th>
                <th>Cells</th>
                <th>Status</th>
                <th>Quality</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDatasets.map((dataset) => (
                <tr key={dataset.id} className="hover:bg-white/5 cursor-pointer">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        dataset.type === 'Spatial' ? 'bg-dna-500/20' :
                        dataset.type === 'scRNA-seq' ? 'bg-cell-500/20' : 'bg-bio-500/20'
                      }`}>
                        <TypeIcon type={dataset.type} />
                      </div>
                      <div>
                        <p className="font-medium">{dataset.name}</p>
                        <p className="text-xs text-slate-500">{dataset.tissue}</p>
                      </div>
                    </div>
                  </td>
                  <td>{dataset.type}</td>
                  <td>{dataset.platform}</td>
                  <td className="font-mono">{dataset.samples}</td>
                  <td className="font-mono">{formatNumber(dataset.cells)}</td>
                  <td><StatusBadge status={dataset.status} /></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cell-500 rounded-full"
                          style={{ width: `${dataset.quality}%` }}
                        />
                      </div>
                      <span className="text-xs">{dataset.quality}%</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded hover:bg-white/10">
                        <Eye size={14} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-white/10">
                        <Download size={14} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-white/10">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  )
}

