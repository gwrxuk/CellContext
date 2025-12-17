# CellContext - Translational Cancer Research Platform

A comprehensive bioinformatics platform for analyzing single-cell and spatial transcriptomics data to understand cancer initiation, progression, and therapeutic response.

## 🧬 Features

### Single-Cell Analysis
- Cellular heterogeneity mapping
- Gene expression visualization
- Cell type clustering and annotation
- Differential expression analysis

### Spatial Transcriptomics
- High-resolution tissue mapping
- Spatial gene expression patterns
- Cell-cell interaction analysis
- Neighborhood composition analysis

### Computational Pipelines
- Automated preprocessing workflows
- Quality control metrics
- Batch effect correction
- Integration with Scanpy, Seurat, and other tools

### Multi-Omics Integration
- Clinical data integration
- Public dataset connections (GEO, TCGA, etc.)
- Outcome prediction models
- Survival analysis

### Database Management
- Processed dataset repository
- Project organization
- Access control for stakeholders
- Version tracking

### Collaboration
- Lab meeting integration
- Presentation tools
- Manuscript tracking
- Mentorship resources

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### Installation

1. **Clone and setup backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2. **Setup frontend:**
```bash
cd frontend
npm install
```

3. **Run the application:**

Backend:
```bash
cd backend
uvicorn main:app --reload --port 8000
```

Frontend:
```bash
cd frontend
npm run dev
```

4. **Access the application:**
Open http://localhost:5173 in your browser

## 📁 Project Structure

```
HealthManagement/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Database models
│   ├── routers/             # API endpoints
│   ├── services/            # Business logic
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   └── services/        # API services
│   └── package.json
└── README.md
```

## 🔬 Supported Analysis Types

- **scRNA-seq**: 10X Genomics, Smart-seq2, Drop-seq
- **Spatial**: Visium, MERFISH, Xenium, CosMx
- **Multi-modal**: CITE-seq, Multiome ATAC+RNA

## 📊 Visualization Tools

- UMAP/t-SNE embeddings
- Violin plots
- Dot plots
- Spatial feature plots
- Heatmaps
- Trajectory analysis

## 🤝 Contributing

This platform supports collaboration between wet-lab and computational scientists. Contact the lab for access and contribution guidelines.

## 📄 License

Internal use - SingHealth & Academia collaboration

