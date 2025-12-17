import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Database,
  Microscope,
  Map,
  GitBranch,
  FolderKanban,
  BarChart3,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  Dna,
  Sparkles
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Datasets', href: '/datasets', icon: Database },
  { name: 'Single-Cell', href: '/single-cell', icon: Microscope },
  { name: 'Spatial Viewer', href: '/spatial', icon: Map },
  { name: 'Pipelines', href: '/pipelines', icon: GitBranch },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Analysis', href: '/analysis', icon: BarChart3 },
  { name: 'Collaboration', href: '/collaboration', icon: Users },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-dark-900 grid-bg">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cell-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-bio-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-dna-500/10 rounded-full blur-3xl" />
      </div>

      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl glass"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || mobileMenuOpen) && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed left-0 top-0 h-full w-72 z-40 glass border-r border-white/5 ${
              mobileMenuOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Logo */}
            <div className="p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cell-500 to-bio-500 flex items-center justify-center shadow-lg glow-green">
                  <Dna className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-display font-bold gradient-text">CellContext</h1>
                  <p className="text-xs text-slate-500">Translational Research</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'nav-active text-cell-400'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <item.icon
                      size={20}
                      className={`transition-colors ${isActive ? 'text-cell-400' : 'text-slate-500 group-hover:text-cell-400'}`}
                    />
                    <span className="font-medium">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="ml-auto"
                      >
                        <ChevronRight size={16} className="text-cell-400" />
                      </motion.div>
                    )}
                  </NavLink>
                )
              })}
            </nav>

            {/* Bottom section */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
              <div className="glass rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dna-500 to-bio-500 flex items-center justify-center">
                    <Sparkles size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Analysis Ready</p>
                    <p className="text-xs text-slate-500">2 pipelines completed</p>
                  </div>
                </div>
                <button className="w-full btn-primary text-sm">View Results</button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : ''}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass border-b border-white/5">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:block p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Menu size={20} className="text-slate-400" />
              </button>
              
              {/* Search */}
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search datasets, genes, projects..."
                  className="w-64 lg:w-96 pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50 transition-colors placeholder:text-slate-600"
                />
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs bg-white/5 rounded text-slate-500">⌘K</kbd>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                <Bell size={20} className="text-slate-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-cell-500 rounded-full" />
              </button>

              {/* Settings */}
              <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                <Settings size={20} className="text-slate-400" />
              </button>

              {/* User */}
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cell-500 to-bio-500 flex items-center justify-center text-sm font-bold">
                  WC
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium">Dr. Wei Chen</p>
                  <p className="text-xs text-slate-500">Principal Investigator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6 relative">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

