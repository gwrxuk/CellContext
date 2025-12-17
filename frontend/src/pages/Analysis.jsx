import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3,
  TrendingUp,
  Activity,
  Dna,
  Target,
  Network,
  LineChart,
  PieChart
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell, LineChart as ReLineChart, Line } from 'recharts'

// Mock DE genes
const deGenes = [
  { gene: 'MKI67', log2fc: 3.45, pval: 1e-45, avgExpr: 4.2, pct1: 78, pct2: 12 },
  { gene: 'TOP2A', log2fc: 3.21, pval: 1e-42, avgExpr: 3.8, pct1: 72, pct2: 15 },
  { gene: 'PCNA', log2fc: 2.89, pval: 1e-38, avgExpr: 3.5, pct1: 68, pct2: 18 },
  { gene: 'CDK1', log2fc: 2.67, pval: 1e-35, avgExpr: 3.2, pct1: 65, pct2: 14 },
  { gene: 'CCNB1', log2fc: 2.45, pval: 1e-32, avgExpr: 2.9, pct1: 62, pct2: 16 },
  { gene: 'CD3E', log2fc: -2.34, pval: 1e-30, avgExpr: 2.8, pct1: 15, pct2: 72 },
  { gene: 'GZMB', log2fc: -2.12, pval: 1e-28, avgExpr: 2.5, pct1: 12, pct2: 65 },
  { gene: 'CD8A', log2fc: -1.98, pval: 1e-25, avgExpr: 2.3, pct1: 10, pct2: 58 },
  { gene: 'COL1A1', log2fc: -1.87, pval: 1e-22, avgExpr: 3.1, pct1: 22, pct2: 68 },
  { gene: 'ACTA2', log2fc: -1.65, pval: 1e-18, avgExpr: 2.7, pct1: 25, pct2: 62 }
]

// Mock volcano plot data
const volcanoData = Array.from({ length: 200 }, () => ({
  x: (Math.random() - 0.5) * 8,
  y: -Math.log10(Math.random() * 0.05),
  significant: Math.random() > 0.7
}))

// Mock pathway data
const pathwayData = [
  { name: 'Cell Cycle', score: 3.2, pval: -Math.log10(1e-15), genes: 156 },
  { name: 'DNA Replication', score: 2.8, pval: -Math.log10(1e-12), genes: 89 },
  { name: 'Immune Response', score: 2.5, pval: -Math.log10(1e-10), genes: 234 },
  { name: 'EMT', score: 2.7, pval: -Math.log10(1e-11), genes: 198 },
  { name: 'Glycolysis', score: 1.8, pval: -Math.log10(1e-6), genes: 67 },
  { name: 'Angiogenesis', score: 2.2, pval: -Math.log10(1e-8), genes: 134 }
]

// Mock survival data
const survivalData = [
  { time: 0, high: 1, low: 1 },
  { time: 6, high: 0.92, low: 0.98 },
  { time: 12, high: 0.78, low: 0.95 },
  { time: 18, high: 0.65, low: 0.90 },
  { time: 24, high: 0.52, low: 0.85 },
  { time: 30, high: 0.42, low: 0.80 },
  { time: 36, high: 0.35, low: 0.75 },
  { time: 48, high: 0.28, low: 0.68 },
  { time: 60, high: 0.22, low: 0.62 }
]

const analysisTypes = [
  { id: 'de', name: 'Differential Expression', icon: BarChart3, color: 'text-cell-400' },
  { id: 'pathway', name: 'Pathway Analysis', icon: Network, color: 'text-bio-400' },
  { id: 'survival', name: 'Survival Analysis', icon: Activity, color: 'text-dna-400' },
  { id: 'correlation', name: 'Gene Correlation', icon: TrendingUp, color: 'text-amber-400' }
]

export default function Analysis() {
  const [activeAnalysis, setActiveAnalysis] = useState('de')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Analysis Tools</h1>
          <p className="text-slate-400 mt-1">Statistical analysis and visualization</p>
        </div>
      </div>

      {/* Analysis Type Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {analysisTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveAnalysis(type.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl whitespace-nowrap transition-all ${
              activeAnalysis === type.id
                ? 'bg-white/10 border border-cell-500/30'
                : 'bg-white/5 hover:bg-white/8 border border-transparent'
            }`}
          >
            <type.icon size={18} className={type.color} />
            <span>{type.name}</span>
          </button>
        ))}
      </div>

      {/* Differential Expression */}
      {activeAnalysis === 'de' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Volcano Plot */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Volcano Plot</h3>
            <p className="text-sm text-slate-400 mb-4">Tumor vs Normal - 2,847 significant genes</p>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart>
                <XAxis
                  dataKey="x"
                  name="log2 Fold Change"
                  domain={[-4, 4]}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <YAxis
                  dataKey="y"
                  name="-log10(p-value)"
                  domain={[0, 'auto']}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a24',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Scatter data={volcanoData} fill="#22c55e">
                  {volcanoData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.significant ? (entry.x > 0 ? '#ef4444' : '#0ea5e9') : '#475569'}
                      opacity={entry.significant ? 0.8 : 0.3}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                Upregulated
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                Downregulated
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-500" />
                Not significant
              </span>
            </div>
          </div>

          {/* Top DE Genes */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Top Differentially Expressed Genes</h3>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Gene</th>
                    <th>log2FC</th>
                    <th>P-value</th>
                    <th>% Tumor</th>
                    <th>% Normal</th>
                  </tr>
                </thead>
                <tbody>
                  {deGenes.map((gene) => (
                    <tr key={gene.gene}>
                      <td className="font-mono font-medium">{gene.gene}</td>
                      <td>
                        <span className={gene.log2fc > 0 ? 'text-red-400' : 'text-blue-400'}>
                          {gene.log2fc > 0 ? '+' : ''}{gene.log2fc.toFixed(2)}
                        </span>
                      </td>
                      <td className="font-mono text-xs">{gene.pval.toExponential(1)}</td>
                      <td>{gene.pct1}%</td>
                      <td>{gene.pct2}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Pathway Analysis */}
      {activeAnalysis === 'pathway' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Pathway Enrichment</h3>
            <p className="text-sm text-slate-400 mb-4">MSigDB Hallmark gene sets</p>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={pathwayData} layout="vertical">
                <XAxis type="number" tickLine={false} axisLine={{ stroke: '#334155' }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a24',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="pval" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3 className="font-semibold mb-4">Enriched Pathways</h3>
            <div className="space-y-3">
              {pathwayData.map((pathway, index) => (
                <div
                  key={pathway.name}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{pathway.name}</span>
                    <span className="text-xs text-slate-400">{pathway.genes} genes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-bio-500 to-cell-500 rounded-full"
                        style={{ width: `${(pathway.score / 4) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono w-12">
                      {pathway.score.toFixed(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Survival Analysis */}
      {activeAnalysis === 'survival' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 chart-container">
            <h3 className="font-semibold mb-4">Kaplan-Meier Survival Curve</h3>
            <p className="text-sm text-slate-400 mb-4">Stratified by gene signature score</p>
            <ResponsiveContainer width="100%" height={350}>
              <ReLineChart data={survivalData}>
                <XAxis
                  dataKey="time"
                  label={{ value: 'Time (months)', position: 'bottom', fill: '#64748b' }}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  tick={{ fill: '#64748b' }}
                />
                <YAxis
                  domain={[0, 1]}
                  label={{ value: 'Survival Probability', angle: -90, position: 'insideLeft', fill: '#64748b' }}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  tick={{ fill: '#64748b' }}
                  tickFormatter={(v) => v.toFixed(1)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a24',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="stepAfter"
                  dataKey="high"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                  name="High Risk"
                />
                <Line
                  type="stepAfter"
                  dataKey="low"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={false}
                  name="Low Risk"
                />
              </ReLineChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-red-500" />
                High Risk (n=45)
              </span>
              <span className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-green-500" />
                Low Risk (n=52)
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="chart-container">
              <h3 className="font-semibold mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-sm text-slate-400">Log-rank p-value</p>
                  <p className="text-2xl font-mono font-bold text-cell-400">0.0023</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-sm text-slate-400">Hazard Ratio</p>
                  <p className="text-2xl font-mono font-bold">2.34</p>
                  <p className="text-xs text-slate-500">95% CI: 1.56 - 3.51</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-sm text-slate-400">Median Survival</p>
                  <div className="flex gap-4 mt-1">
                    <div>
                      <p className="text-sm text-red-400">High: 18 mo</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-400">Low: 48 mo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="chart-container">
              <h3 className="font-semibold mb-4">Risk Groups</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">High Risk Events</span>
                  <span className="font-mono">28 / 45</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Low Risk Events</span>
                  <span className="font-mono">15 / 52</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Correlation Analysis */}
      {activeAnalysis === 'correlation' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Gene Correlation Matrix</h3>
            <p className="text-sm text-slate-400 mb-4">Top marker genes correlation</p>
            <div className="grid grid-cols-6 gap-1">
              {['CD3E', 'CD8A', 'GZMB', 'EPCAM', 'MKI67', 'COL1A1'].map((gene1, i) =>
                ['CD3E', 'CD8A', 'GZMB', 'EPCAM', 'MKI67', 'COL1A1'].map((gene2, j) => {
                  const corr = i === j ? 1 : (Math.random() - 0.3) * 1.5
                  const normalizedCorr = Math.max(-1, Math.min(1, corr))
                  const color = normalizedCorr > 0
                    ? `rgba(34, 197, 94, ${Math.abs(normalizedCorr)})`
                    : `rgba(239, 68, 68, ${Math.abs(normalizedCorr)})`
                  return (
                    <div
                      key={`${gene1}-${gene2}`}
                      className="aspect-square rounded flex items-center justify-center text-xs font-mono cursor-pointer hover:ring-1 hover:ring-white/50"
                      style={{ backgroundColor: color }}
                      title={`${gene1} vs ${gene2}: ${normalizedCorr.toFixed(2)}`}
                    >
                      {normalizedCorr.toFixed(1)}
                    </div>
                  )
                })
              )}
            </div>
            <div className="flex justify-between mt-4">
              {['CD3E', 'CD8A', 'GZMB', 'EPCAM', 'MKI67', 'COL1A1'].map(gene => (
                <span key={gene} className="text-xs text-slate-400 -rotate-45 origin-center">{gene}</span>
              ))}
            </div>
          </div>

          <div className="chart-container">
            <h3 className="font-semibold mb-4">Gene Search</h3>
            <p className="text-sm text-slate-400 mb-4">Find correlated genes</p>
            <input
              type="text"
              placeholder="Enter gene symbol..."
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50 mb-4"
            />
            <div className="space-y-2">
              {[
                { gene: 'CD8B', corr: 0.92 },
                { gene: 'GZMA', corr: 0.87 },
                { gene: 'PRF1', corr: 0.84 },
                { gene: 'IFNG', corr: 0.78 },
                { gene: 'CXCL13', corr: 0.71 }
              ].map(item => (
                <div key={item.gene} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="font-mono">{item.gene}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cell-500 rounded-full"
                        style={{ width: `${item.corr * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono w-12">{item.corr.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

