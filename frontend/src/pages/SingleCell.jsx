import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Microscope,
  Layers,
  Settings,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Palette,
  Info,
  Play,
  Search,
  ChevronDown
} from 'lucide-react'

// Generate mock UMAP data
const generateCells = (count = 3000) => {
  const cellTypes = [
    { name: 'T cells CD4+', color: '#22c55e', center: [-4, 2] },
    { name: 'T cells CD8+', color: '#16a34a', center: [-3, 4] },
    { name: 'NK cells', color: '#84cc16', center: [-5, 0] },
    { name: 'B cells', color: '#0ea5e9', center: [2, 4] },
    { name: 'Plasma cells', color: '#06b6d4', center: [3, 5] },
    { name: 'Macrophages', color: '#d946ef', center: [0, -3] },
    { name: 'Monocytes', color: '#a855f7', center: [-1, -4] },
    { name: 'Dendritic cells', color: '#ec4899', center: [1, -2] },
    { name: 'Fibroblasts', color: '#f59e0b', center: [5, 0] },
    { name: 'Epithelial', color: '#ef4444', center: [4, -4] },
    { name: 'Endothelial', color: '#f97316', center: [6, 2] },
    { name: 'Tumor cells', color: '#dc2626', center: [3, -2] },
  ]

  const cells = []
  for (let i = 0; i < count; i++) {
    const typeIndex = i % cellTypes.length
    const cellType = cellTypes[typeIndex]
    const x = cellType.center[0] + (Math.random() - 0.5) * 3
    const y = cellType.center[1] + (Math.random() - 0.5) * 3
    cells.push({
      id: i,
      x,
      y,
      type: cellType.name,
      color: cellType.color,
      cluster: typeIndex,
      sample: `Sample_${(i % 8) + 1}`,
      condition: i % 3 === 0 ? 'Tumor' : 'Normal'
    })
  }
  return { cells, cellTypes }
}

const geneList = [
  'CD3E', 'CD4', 'CD8A', 'FOXP3', 'IL2RA', 'NCAM1', 'KLRD1', 'GZMB', 'PRF1',
  'CD19', 'MS4A1', 'CD79A', 'CD14', 'CD68', 'CD163', 'ITGAX', 'CD1C',
  'COL1A1', 'ACTA2', 'EPCAM', 'KRT19', 'PECAM1', 'VWF', 'MKI67', 'TOP2A'
]

export default function SingleCell() {
  const [data] = useState(() => generateCells(3000))
  const [colorBy, setColorBy] = useState('cellType')
  const [selectedGene, setSelectedGene] = useState('CD3E')
  const [zoom, setZoom] = useState(1)
  const [selectedCell, setSelectedCell] = useState(null)
  const [hoveredCell, setHoveredCell] = useState(null)
  const [showLabels, setShowLabels] = useState(true)
  const [geneSearch, setGeneSearch] = useState('')

  const filteredGenes = geneList.filter(g => 
    g.toLowerCase().includes(geneSearch.toLowerCase())
  )

  // Calculate cluster centers for labels
  const clusterCenters = useMemo(() => {
    const centers = {}
    data.cellTypes.forEach((ct, idx) => {
      const clusterCells = data.cells.filter(c => c.cluster === idx)
      const avgX = clusterCells.reduce((a, b) => a + b.x, 0) / clusterCells.length
      const avgY = clusterCells.reduce((a, b) => a + b.y, 0) / clusterCells.length
      centers[ct.name] = { x: avgX, y: avgY, color: ct.color }
    })
    return centers
  }, [data])

  // Transform coordinates for SVG
  const transformX = (x) => ((x + 8) / 16) * 600
  const transformY = (y) => ((y + 8) / 16) * 500

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Single-Cell Analysis</h1>
          <p className="text-slate-400 mt-1">UMAP embedding and cell type visualization</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            Export Plot
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Play size={18} />
            Run Analysis
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Control Panel */}
        <div className="space-y-4">
          {/* Color By */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Palette size={18} className="text-cell-400" />
              Color By
            </h3>
            <div className="space-y-2">
              {['cellType', 'cluster', 'sample', 'condition'].map((option) => (
                <button
                  key={option}
                  onClick={() => setColorBy(option)}
                  className={`w-full px-4 py-2.5 rounded-lg text-left text-sm transition-colors ${
                    colorBy === option
                      ? 'bg-cell-500/20 text-cell-400 border border-cell-500/30'
                      : 'bg-white/5 hover:bg-white/10 border border-transparent'
                  }`}
                >
                  {option === 'cellType' ? 'Cell Type' :
                   option === 'cluster' ? 'Cluster' :
                   option === 'sample' ? 'Sample' : 'Condition'}
                </button>
              ))}
            </div>
          </div>

          {/* Gene Expression */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Microscope size={18} className="text-bio-400" />
              Gene Expression
            </h3>
            <div className="relative mb-3">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search genes..."
                value={geneSearch}
                onChange={(e) => setGeneSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50"
              />
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {filteredGenes.map((gene) => (
                <button
                  key={gene}
                  onClick={() => setSelectedGene(gene)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm font-mono transition-colors ${
                    selectedGene === gene
                      ? 'bg-bio-500/20 text-bio-400'
                      : 'hover:bg-white/5'
                  }`}
                >
                  {gene}
                </button>
              ))}
            </div>
          </div>

          {/* View Controls */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Settings size={18} className="text-dna-400" />
              View Controls
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
              >
                <ZoomOut size={18} />
              </button>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full">
                <div
                  className="h-full bg-cell-500 rounded-full transition-all"
                  style={{ width: `${(zoom - 0.5) * 100}%` }}
                />
              </div>
              <button
                onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
              >
                <ZoomIn size={18} />
              </button>
            </div>
            <button
              onClick={() => setZoom(1)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm flex items-center justify-center gap-2"
            >
              <RotateCcw size={14} />
              Reset View
            </button>
            <label className="flex items-center gap-3 mt-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="w-4 h-4 rounded bg-white/10 border-white/20"
              />
              <span className="text-sm">Show labels</span>
            </label>
          </div>
        </div>

        {/* UMAP Plot */}
        <div className="lg:col-span-2 chart-container">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">UMAP Embedding</h3>
            <span className="text-sm text-slate-400">{data.cells.length.toLocaleString()} cells</span>
          </div>
          
          <div className="relative bg-dark-800 rounded-xl overflow-hidden" style={{ height: '500px' }}>
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 600 500"
              className="cursor-crosshair"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            >
              {/* Grid */}
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="600" height="500" fill="url(#grid)" />
              
              {/* Cells */}
              {data.cells.map((cell) => (
                <circle
                  key={cell.id}
                  cx={transformX(cell.x)}
                  cy={transformY(cell.y)}
                  r={hoveredCell === cell.id ? 5 : 3}
                  fill={cell.color}
                  opacity={hoveredCell === cell.id ? 1 : 0.7}
                  className="umap-dot cursor-pointer"
                  onMouseEnter={() => setHoveredCell(cell.id)}
                  onMouseLeave={() => setHoveredCell(null)}
                  onClick={() => setSelectedCell(cell)}
                />
              ))}

              {/* Labels */}
              {showLabels && Object.entries(clusterCenters).map(([name, pos]) => (
                <g key={name}>
                  <rect
                    x={transformX(pos.x) - name.length * 3.5}
                    y={transformY(pos.y) - 10}
                    width={name.length * 7}
                    height={16}
                    fill="rgba(0,0,0,0.7)"
                    rx={4}
                  />
                  <text
                    x={transformX(pos.x)}
                    y={transformY(pos.y)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="500"
                  >
                    {name}
                  </text>
                </g>
              ))}
            </svg>

            {/* Axes labels */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-slate-500">UMAP 1</div>
            <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-slate-500 -rotate-90">UMAP 2</div>
          </div>

          {/* Selected Cell Info */}
          {selectedCell && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: selectedCell.color }}
                    />
                    <span className="font-semibold">{selectedCell.type}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                    <div>
                      <p className="text-slate-500">Cluster</p>
                      <p className="font-mono">{selectedCell.cluster}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Sample</p>
                      <p className="font-mono">{selectedCell.sample}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Condition</p>
                      <p className="font-mono">{selectedCell.condition}</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ×
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Legend & Stats */}
        <div className="space-y-4">
          {/* Cell Type Legend */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Cell Types</h3>
            <div className="space-y-2">
              {data.cellTypes.map((ct) => {
                const count = data.cells.filter(c => c.type === ct.name).length
                const pct = ((count / data.cells.length) * 100).toFixed(1)
                return (
                  <div key={ct.name} className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: ct.color }}
                    />
                    <span className="text-sm flex-1 truncate">{ct.name}</span>
                    <span className="text-xs text-slate-500 font-mono">{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Statistics */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Info size={18} className="text-cell-400" />
              Statistics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Total Cells</span>
                <span className="font-mono">{data.cells.length.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Cell Types</span>
                <span className="font-mono">{data.cellTypes.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Samples</span>
                <span className="font-mono">8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Conditions</span>
                <span className="font-mono">2</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Genes Detected</span>
                <span className="font-mono">18,420</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2.5 rounded-lg bg-cell-500/20 text-cell-400 text-sm hover:bg-cell-500/30 transition-colors text-left">
                Differential Expression
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Pathway Analysis
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Cell Interactions
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Export Markers
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

