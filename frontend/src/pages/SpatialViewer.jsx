import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Map,
  Layers,
  Eye,
  EyeOff,
  Settings,
  Download,
  ZoomIn,
  ZoomOut,
  Move,
  Crosshair,
  Palette,
  Grid3X3,
  CircleDot
} from 'lucide-react'

// Generate spatial spots
const generateSpots = (count = 1500) => {
  const spots = []
  const gridSize = Math.ceil(Math.sqrt(count))
  
  for (let i = 0; i < count; i++) {
    const gridX = i % gridSize
    const gridY = Math.floor(i / gridSize)
    const x = gridX * 18 + (Math.random() - 0.5) * 4 + 50
    const y = gridY * 18 + (Math.random() - 0.5) * 4 + 50
    
    // Create tumor region in center
    const centerDist = Math.sqrt(Math.pow(x - 400, 2) + Math.pow(y - 350, 2))
    const inTumor = centerDist < 180
    const inMargin = centerDist >= 180 && centerDist < 250
    
    spots.push({
      id: i,
      x,
      y,
      region: inTumor ? 'Tumor' : (inMargin ? 'Margin' : 'Stroma'),
      nGenes: Math.floor(Math.random() * 3000 + 1500),
      totalCounts: Math.floor(Math.random() * 15000 + 5000),
      cellTypes: {
        'Tumor cells': inTumor ? 0.4 + Math.random() * 0.4 : Math.random() * 0.1,
        'T cells': 0.05 + Math.random() * 0.15,
        'Macrophages': 0.05 + Math.random() * 0.1,
        'Fibroblasts': inTumor ? Math.random() * 0.15 : 0.2 + Math.random() * 0.3,
        'Endothelial': 0.02 + Math.random() * 0.08
      },
      expression: {
        'MKI67': inTumor ? 2 + Math.random() * 3 : Math.random() * 0.5,
        'CD3E': 0.5 + Math.random() * 2.5,
        'COL1A1': inTumor ? Math.random() * 1.5 : 2 + Math.random() * 3,
        'EPCAM': inTumor ? 3 + Math.random() * 3 : Math.random(),
        'PECAM1': 0.5 + Math.random() * 2,
        'CD68': 0.3 + Math.random() * 2,
        'VEGFA': 1 + Math.random() * 3
      }
    })
  }
  return spots
}

const genes = ['MKI67', 'CD3E', 'COL1A1', 'EPCAM', 'PECAM1', 'CD68', 'VEGFA', 'PDGFRA', 'ACTA2', 'KRT19']
const cellTypeOptions = ['Tumor cells', 'T cells', 'Macrophages', 'Fibroblasts', 'Endothelial']

// Color scales
const getExpressionColor = (value, max = 5) => {
  const normalized = Math.min(value / max, 1)
  const r = Math.floor(normalized * 255)
  const g = Math.floor((1 - normalized) * 50)
  const b = Math.floor((1 - normalized) * 100 + normalized * 50)
  return `rgb(${r}, ${g}, ${b})`
}

const getCellTypeColor = (proportion) => {
  const normalized = Math.min(proportion, 1)
  const r = Math.floor(34 + normalized * 200)
  const g = Math.floor(197 - normalized * 100)
  const b = Math.floor(94 + normalized * 50)
  return `rgb(${r}, ${g}, ${b})`
}

const regionColors = {
  'Tumor': '#ef4444',
  'Margin': '#f59e0b',
  'Stroma': '#22c55e'
}

export default function SpatialViewer() {
  const [spots] = useState(() => generateSpots(1500))
  const [colorMode, setColorMode] = useState('region') // region, gene, cellType
  const [selectedGene, setSelectedGene] = useState('MKI67')
  const [selectedCellType, setSelectedCellType] = useState('Tumor cells')
  const [zoom, setZoom] = useState(1)
  const [showSpots, setShowSpots] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [selectedSpot, setSelectedSpot] = useState(null)
  const [spotSize, setSpotSize] = useState(6)

  const getSpotColor = (spot) => {
    switch (colorMode) {
      case 'gene':
        return getExpressionColor(spot.expression[selectedGene])
      case 'cellType':
        return getCellTypeColor(spot.cellTypes[selectedCellType])
      case 'region':
      default:
        return regionColors[spot.region]
    }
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
          <h1 className="text-3xl font-display font-bold">Spatial Transcriptomics</h1>
          <p className="text-slate-400 mt-1">High-resolution tissue mapping and analysis</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Layers size={18} />
            Deconvolution
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Control Panel */}
        <div className="space-y-4">
          {/* Color Mode */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Palette size={18} className="text-dna-400" />
              Visualization Mode
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setColorMode('region')}
                className={`w-full px-4 py-2.5 rounded-lg text-left text-sm transition-colors ${
                  colorMode === 'region'
                    ? 'bg-dna-500/20 text-dna-400 border border-dna-500/30'
                    : 'bg-white/5 hover:bg-white/10 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Grid3X3 size={16} />
                  Tissue Regions
                </div>
              </button>
              <button
                onClick={() => setColorMode('gene')}
                className={`w-full px-4 py-2.5 rounded-lg text-left text-sm transition-colors ${
                  colorMode === 'gene'
                    ? 'bg-dna-500/20 text-dna-400 border border-dna-500/30'
                    : 'bg-white/5 hover:bg-white/10 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CircleDot size={16} />
                  Gene Expression
                </div>
              </button>
              <button
                onClick={() => setColorMode('cellType')}
                className={`w-full px-4 py-2.5 rounded-lg text-left text-sm transition-colors ${
                  colorMode === 'cellType'
                    ? 'bg-dna-500/20 text-dna-400 border border-dna-500/30'
                    : 'bg-white/5 hover:bg-white/10 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Layers size={16} />
                  Cell Type Proportion
                </div>
              </button>
            </div>
          </div>

          {/* Gene/CellType Selection */}
          {colorMode === 'gene' && (
            <div className="chart-container">
              <h3 className="font-semibold mb-4">Select Gene</h3>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {genes.map((gene) => (
                  <button
                    key={gene}
                    onClick={() => setSelectedGene(gene)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-sm font-mono transition-colors ${
                      selectedGene === gene
                        ? 'bg-cell-500/20 text-cell-400'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    {gene}
                  </button>
                ))}
              </div>
            </div>
          )}

          {colorMode === 'cellType' && (
            <div className="chart-container">
              <h3 className="font-semibold mb-4">Select Cell Type</h3>
              <div className="space-y-1">
                {cellTypeOptions.map((ct) => (
                  <button
                    key={ct}
                    onClick={() => setSelectedCellType(ct)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                      selectedCellType === ct
                        ? 'bg-bio-500/20 text-bio-400'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    {ct}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* View Settings */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Settings size={18} className="text-cell-400" />
              Display Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-400 mb-2 block">Zoom</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                  >
                    <ZoomOut size={16} />
                  </button>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full">
                    <div
                      className="h-full bg-cell-500 rounded-full"
                      style={{ width: `${(zoom - 0.5) * 100}%` }}
                    />
                  </div>
                  <button
                    onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                  >
                    <ZoomIn size={16} />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-400 mb-2 block">Spot Size: {spotSize}px</label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={spotSize}
                  onChange={(e) => setSpotSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSpots}
                  onChange={(e) => setShowSpots(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm">Show spots</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={(e) => setShowLabels(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm">Show region labels</span>
              </label>
            </div>
          </div>

          {/* Legend */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Legend</h3>
            {colorMode === 'region' && (
              <div className="space-y-2">
                {Object.entries(regionColors).map(([region, color]) => (
                  <div key={region} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded" style={{ backgroundColor: color }} />
                    <span className="text-sm">{region}</span>
                    <span className="text-xs text-slate-500 ml-auto">
                      {spots.filter(s => s.region === region).length}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {colorMode === 'gene' && (
              <div>
                <div className="text-sm mb-2">{selectedGene} Expression</div>
                <div className="h-4 rounded-lg" style={{
                  background: 'linear-gradient(to right, rgb(0, 50, 100), rgb(128, 25, 75), rgb(255, 0, 50))'
                }} />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            )}
            {colorMode === 'cellType' && (
              <div>
                <div className="text-sm mb-2">{selectedCellType} %</div>
                <div className="h-4 rounded-lg" style={{
                  background: 'linear-gradient(to right, rgb(34, 197, 94), rgb(234, 97, 144))'
                }} />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Spatial Plot */}
        <div className="lg:col-span-2 chart-container">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Tissue Section</h3>
            <span className="text-sm text-slate-400">{spots.length.toLocaleString()} spots</span>
          </div>

          <div className="relative bg-dark-800 rounded-xl overflow-hidden" style={{ height: '550px' }}>
            {/* Tissue background simulation */}
            <div className="absolute inset-0 opacity-20">
              <div
                className="absolute rounded-full"
                style={{
                  left: '35%',
                  top: '40%',
                  width: '360px',
                  height: '360px',
                  background: 'radial-gradient(circle, rgba(239,68,68,0.3) 0%, transparent 70%)'
                }}
              />
            </div>

            <svg
              width="100%"
              height="100%"
              viewBox="0 0 800 700"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            >
              {/* Grid */}
              <defs>
                <pattern id="spatialGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="800" height="700" fill="url(#spatialGrid)" />

              {/* Spots */}
              {showSpots && spots.map((spot) => (
                <circle
                  key={spot.id}
                  cx={spot.x}
                  cy={spot.y}
                  r={selectedSpot?.id === spot.id ? spotSize + 2 : spotSize}
                  fill={getSpotColor(spot)}
                  opacity={0.8}
                  stroke={selectedSpot?.id === spot.id ? 'white' : 'none'}
                  strokeWidth={2}
                  className="cursor-pointer transition-all duration-150"
                  onClick={() => setSelectedSpot(spot)}
                />
              ))}

              {/* Region Labels */}
              {showLabels && (
                <>
                  <text x="400" y="350" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
                    Tumor Core
                  </text>
                  <text x="550" y="200" textAnchor="middle" fill="#f59e0b" fontSize="12">
                    Margin
                  </text>
                  <text x="150" y="150" textAnchor="middle" fill="#22c55e" fontSize="12">
                    Stroma
                  </text>
                </>
              )}
            </svg>

            {/* Scale bar */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <div className="w-16 h-1 bg-white rounded" />
              <span className="text-xs text-slate-400">100 μm</span>
            </div>
          </div>

          {/* Selected Spot Info */}
          {selectedSpot && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold">Spot {selectedSpot.id}</h4>
                <button
                  onClick={() => setSelectedSpot(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Region</p>
                  <p className="font-medium" style={{ color: regionColors[selectedSpot.region] }}>
                    {selectedSpot.region}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Genes Detected</p>
                  <p className="font-mono">{selectedSpot.nGenes.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-500">Total UMIs</p>
                  <p className="font-mono">{selectedSpot.totalCounts.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-500">{selectedGene}</p>
                  <p className="font-mono">{selectedSpot.expression[selectedGene].toFixed(2)}</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-slate-500 text-sm mb-2">Cell Type Composition</p>
                <div className="flex gap-1 h-4 rounded overflow-hidden">
                  {Object.entries(selectedSpot.cellTypes).map(([ct, prop]) => (
                    <div
                      key={ct}
                      style={{ width: `${prop * 100}%` }}
                      className="h-full"
                      title={`${ct}: ${(prop * 100).toFixed(1)}%`}
                    >
                      <div className="h-full bg-gradient-to-r from-cell-500 to-bio-500" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Stats & Analysis */}
        <div className="space-y-4">
          {/* Region Statistics */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Region Statistics</h3>
            <div className="space-y-3">
              {Object.entries(regionColors).map(([region, color]) => {
                const regionSpots = spots.filter(s => s.region === region)
                const avgGenes = Math.floor(regionSpots.reduce((a, b) => a + b.nGenes, 0) / regionSpots.length)
                return (
                  <div key={region} className="p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                      <span className="font-medium text-sm">{region}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-slate-500">Spots</p>
                        <p className="font-mono">{regionSpots.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Avg Genes</p>
                        <p className="font-mono">{avgGenes.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Quick Analysis */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Spatial Analysis</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2.5 rounded-lg bg-dna-500/20 text-dna-400 text-sm hover:bg-dna-500/30 transition-colors text-left">
                Run Deconvolution
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Spatial Clustering
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Neighborhood Analysis
              </button>
              <button className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-sm hover:bg-white/10 transition-colors text-left">
                Ligand-Receptor
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

