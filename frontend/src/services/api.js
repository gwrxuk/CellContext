/**
 * API Service for CellContext Platform
 */

const API_BASE = '/api'

class ApiService {
  async fetch(endpoint, options = {}) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    })
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    return response.json()
  }

  // Health check
  async healthCheck() {
    return this.fetch('/health')
  }

  // Platform stats
  async getStats() {
    return this.fetch('/stats')
  }

  // Datasets
  async getDatasets(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/datasets${queryString ? `?${queryString}` : ''}`)
  }

  async getDataset(id) {
    return this.fetch(`/datasets/${id}`)
  }

  async getDatasetStats() {
    return this.fetch('/datasets/stats')
  }

  async createDataset(data) {
    return this.fetch('/datasets', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Pipelines
  async getPipelines(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/pipelines${queryString ? `?${queryString}` : ''}`)
  }

  async getPipeline(id) {
    return this.fetch(`/pipelines/${id}`)
  }

  async getPipelineStats() {
    return this.fetch('/pipelines/stats')
  }

  async getPipelineTemplates() {
    return this.fetch('/pipelines/templates')
  }

  async createPipeline(data) {
    return this.fetch('/pipelines', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async startPipeline(id) {
    return this.fetch(`/pipelines/${id}/start`, {
      method: 'POST'
    })
  }

  // Analysis
  async getUmapData(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/analysis/umap${queryString ? `?${queryString}` : ''}`)
  }

  async getSpatialData(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/analysis/spatial${queryString ? `?${queryString}` : ''}`)
  }

  async getCellTypeComposition() {
    return this.fetch('/analysis/cell-types')
  }

  async getDifferentialExpression(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/analysis/de-genes${queryString ? `?${queryString}` : ''}`)
  }

  async getGeneExpression(gene, datasetId) {
    return this.fetch(`/analysis/gene-expression/${gene}?dataset_id=${datasetId}`)
  }

  async getPathwayEnrichment() {
    return this.fetch('/analysis/pathways')
  }

  async getCellInteractions() {
    return this.fetch('/analysis/cell-interactions')
  }

  async getSurvivalAnalysis() {
    return this.fetch('/analysis/survival')
  }

  // Projects
  async getProjects(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/projects${queryString ? `?${queryString}` : ''}`)
  }

  async getProject(id) {
    return this.fetch(`/projects/${id}`)
  }

  async getProjectStats() {
    return this.fetch('/projects/stats')
  }

  async getProjectTimeline(id) {
    return this.fetch(`/projects/${id}/timeline`)
  }

  async createProject(data) {
    return this.fetch('/projects', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Users
  async getUsers() {
    return this.fetch('/users')
  }

  async getUser(id) {
    return this.fetch(`/users/${id}`)
  }

  async createUser(data) {
    return this.fetch('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Visualizations
  async getHeatmapData(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.fetch(`/visualizations/heatmap${queryString ? `?${queryString}` : ''}`)
  }

  async getDotplotData() {
    return this.fetch('/visualizations/dotplot')
  }

  async getViolinData(gene) {
    return this.fetch(`/visualizations/violin?gene=${gene}`)
  }

  async getTrajectoryData() {
    return this.fetch('/visualizations/trajectory')
  }

  async getSpatialFeatures(gene) {
    return this.fetch(`/visualizations/spatial-features?gene=${gene}`)
  }

  async getNetworkData() {
    return this.fetch('/visualizations/network')
  }

  async getQCMetrics(datasetId) {
    return this.fetch(`/visualizations/qc-metrics?dataset_id=${datasetId}`)
  }
}

export const api = new ApiService()
export default api

