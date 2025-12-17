import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Datasets from './pages/Datasets'
import SingleCell from './pages/SingleCell'
import SpatialViewer from './pages/SpatialViewer'
import Pipelines from './pages/Pipelines'
import Projects from './pages/Projects'
import Analysis from './pages/Analysis'
import Collaboration from './pages/Collaboration'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="datasets" element={<Datasets />} />
          <Route path="single-cell" element={<SingleCell />} />
          <Route path="spatial" element={<SpatialViewer />} />
          <Route path="pipelines" element={<Pipelines />} />
          <Route path="projects" element={<Projects />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="collaboration" element={<Collaboration />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

