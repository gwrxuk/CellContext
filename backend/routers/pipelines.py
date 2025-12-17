"""
Pipeline management endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

router = APIRouter()


class PipelineCreate(BaseModel):
    name: str
    description: str
    pipeline_type: str
    config: Dict[str, Any]
    project_id: Optional[int] = None


class PipelineResponse(BaseModel):
    id: int
    name: str
    description: str
    pipeline_type: str
    config: Dict[str, Any]
    status: str
    progress: int
    created_at: datetime
    started_at: Optional[datetime]
    completed_at: Optional[datetime]

    class Config:
        from_attributes = True


# Mock pipelines
PIPELINES = [
    {
        "id": 1,
        "name": "scRNA-seq Standard Preprocessing",
        "description": "Quality control, normalization, and feature selection for single-cell RNA-seq",
        "pipeline_type": "Preprocessing",
        "config": {
            "min_genes": 200,
            "max_genes": 5000,
            "max_mt_percent": 20,
            "normalization": "scanpy",
            "n_top_genes": 2000
        },
        "status": "Completed",
        "progress": 100,
        "created_at": datetime(2024, 8, 10),
        "started_at": datetime(2024, 8, 10, 10, 30),
        "completed_at": datetime(2024, 8, 10, 14, 45)
    },
    {
        "id": 2,
        "name": "Leiden Clustering Analysis",
        "description": "Cell clustering using Leiden algorithm with multiple resolutions",
        "pipeline_type": "Clustering",
        "config": {
            "algorithm": "leiden",
            "resolutions": [0.3, 0.5, 0.8, 1.0, 1.5],
            "n_neighbors": 15,
            "n_pcs": 50
        },
        "status": "Running",
        "progress": 67,
        "created_at": datetime(2024, 9, 5),
        "started_at": datetime(2024, 9, 5, 9, 0),
        "completed_at": None
    },
    {
        "id": 3,
        "name": "Differential Expression - Tumor vs Normal",
        "description": "Identify differentially expressed genes between tumor and normal cells",
        "pipeline_type": "Differential Expression",
        "config": {
            "method": "wilcoxon",
            "groups": ["Tumor", "Normal"],
            "min_fold_change": 1.5,
            "max_pval": 0.05,
            "correction": "benjamini-hochberg"
        },
        "status": "Completed",
        "progress": 100,
        "created_at": datetime(2024, 8, 28),
        "started_at": datetime(2024, 8, 28, 11, 0),
        "completed_at": datetime(2024, 8, 28, 15, 30)
    },
    {
        "id": 4,
        "name": "Spatial Deconvolution",
        "description": "Cell type deconvolution for Visium spatial transcriptomics",
        "pipeline_type": "Spatial Analysis",
        "config": {
            "method": "cell2location",
            "reference": "internal_scRNA",
            "n_cells_per_location": 30,
            "detection_alpha": 20
        },
        "status": "Queued",
        "progress": 0,
        "created_at": datetime(2024, 9, 8),
        "started_at": None,
        "completed_at": None
    },
    {
        "id": 5,
        "name": "Multi-sample Integration",
        "description": "Integrate multiple samples using Harmony batch correction",
        "pipeline_type": "Integration",
        "config": {
            "method": "harmony",
            "batch_key": "sample_id",
            "n_pcs": 30,
            "theta": 2.0
        },
        "status": "Running",
        "progress": 45,
        "created_at": datetime(2024, 9, 6),
        "started_at": datetime(2024, 9, 6, 14, 0),
        "completed_at": None
    },
    {
        "id": 6,
        "name": "Trajectory Inference - EMT",
        "description": "Infer epithelial-mesenchymal transition trajectory",
        "pipeline_type": "Trajectory",
        "config": {
            "method": "palantir",
            "root_cell_type": "Epithelial",
            "terminal_states": ["Mesenchymal", "Hybrid"],
            "n_components": 10
        },
        "status": "Completed",
        "progress": 100,
        "created_at": datetime(2024, 8, 20),
        "started_at": datetime(2024, 8, 20, 8, 0),
        "completed_at": datetime(2024, 8, 20, 16, 30)
    },
    {
        "id": 7,
        "name": "Cell-Cell Communication",
        "description": "Analyze ligand-receptor interactions using CellPhoneDB",
        "pipeline_type": "Interaction Analysis",
        "config": {
            "method": "cellphonedb",
            "iterations": 1000,
            "threshold": 0.1,
            "database": "cellphonedb_v4"
        },
        "status": "Failed",
        "progress": 23,
        "created_at": datetime(2024, 9, 2),
        "started_at": datetime(2024, 9, 2, 10, 0),
        "completed_at": datetime(2024, 9, 2, 11, 15)
    },
    {
        "id": 8,
        "name": "CNV Inference",
        "description": "Infer copy number variations from scRNA-seq data",
        "pipeline_type": "CNV Analysis",
        "config": {
            "method": "infercnv",
            "reference_cells": "immune",
            "cutoff": 0.1,
            "window_size": 101
        },
        "status": "Queued",
        "progress": 0,
        "created_at": datetime(2024, 9, 9),
        "started_at": None,
        "completed_at": None
    }
]


@router.get("/", response_model=List[PipelineResponse])
async def get_pipelines(
    pipeline_type: Optional[str] = None,
    status: Optional[str] = None
):
    """Get all pipelines with optional filtering"""
    filtered = PIPELINES
    
    if pipeline_type:
        filtered = [p for p in filtered if p["pipeline_type"].lower() == pipeline_type.lower()]
    if status:
        filtered = [p for p in filtered if p["status"].lower() == status.lower()]
    
    return filtered


@router.get("/stats")
async def get_pipeline_stats():
    """Get pipeline statistics"""
    return {
        "total": len(PIPELINES),
        "by_status": {
            "Queued": len([p for p in PIPELINES if p["status"] == "Queued"]),
            "Running": len([p for p in PIPELINES if p["status"] == "Running"]),
            "Completed": len([p for p in PIPELINES if p["status"] == "Completed"]),
            "Failed": len([p for p in PIPELINES if p["status"] == "Failed"])
        },
        "by_type": {
            "Preprocessing": len([p for p in PIPELINES if p["pipeline_type"] == "Preprocessing"]),
            "Clustering": len([p for p in PIPELINES if p["pipeline_type"] == "Clustering"]),
            "Differential Expression": len([p for p in PIPELINES if p["pipeline_type"] == "Differential Expression"]),
            "Spatial Analysis": len([p for p in PIPELINES if p["pipeline_type"] == "Spatial Analysis"]),
            "Integration": len([p for p in PIPELINES if p["pipeline_type"] == "Integration"]),
            "Trajectory": len([p for p in PIPELINES if p["pipeline_type"] == "Trajectory"])
        }
    }


@router.get("/templates")
async def get_pipeline_templates():
    """Get available pipeline templates"""
    return [
        {
            "id": "preprocessing_standard",
            "name": "Standard Preprocessing",
            "description": "QC, normalization, and HVG selection",
            "type": "Preprocessing",
            "default_config": {
                "min_genes": 200,
                "max_genes": 5000,
                "max_mt_percent": 20
            }
        },
        {
            "id": "clustering_leiden",
            "name": "Leiden Clustering",
            "description": "Graph-based clustering with Leiden algorithm",
            "type": "Clustering",
            "default_config": {
                "algorithm": "leiden",
                "resolution": 1.0,
                "n_neighbors": 15
            }
        },
        {
            "id": "de_wilcoxon",
            "name": "Differential Expression (Wilcoxon)",
            "description": "Wilcoxon rank-sum test for DE analysis",
            "type": "Differential Expression",
            "default_config": {
                "method": "wilcoxon",
                "min_fold_change": 1.5,
                "max_pval": 0.05
            }
        },
        {
            "id": "spatial_cell2loc",
            "name": "Spatial Deconvolution",
            "description": "Cell2Location for cell type mapping",
            "type": "Spatial Analysis",
            "default_config": {
                "method": "cell2location",
                "n_cells_per_location": 30
            }
        },
        {
            "id": "integration_harmony",
            "name": "Harmony Integration",
            "description": "Batch correction using Harmony",
            "type": "Integration",
            "default_config": {
                "method": "harmony",
                "n_pcs": 30
            }
        }
    ]


@router.get("/{pipeline_id}", response_model=PipelineResponse)
async def get_pipeline(pipeline_id: int):
    """Get pipeline by ID"""
    for pipeline in PIPELINES:
        if pipeline["id"] == pipeline_id:
            return pipeline
    raise HTTPException(status_code=404, detail="Pipeline not found")


@router.post("/", response_model=PipelineResponse)
async def create_pipeline(pipeline: PipelineCreate):
    """Create a new pipeline"""
    new_pipeline = {
        "id": len(PIPELINES) + 1,
        "name": pipeline.name,
        "description": pipeline.description,
        "pipeline_type": pipeline.pipeline_type,
        "config": pipeline.config,
        "status": "Queued",
        "progress": 0,
        "created_at": datetime.now(),
        "started_at": None,
        "completed_at": None
    }
    PIPELINES.append(new_pipeline)
    return new_pipeline


@router.post("/{pipeline_id}/start")
async def start_pipeline(pipeline_id: int):
    """Start a pipeline"""
    for pipeline in PIPELINES:
        if pipeline["id"] == pipeline_id:
            pipeline["status"] = "Running"
            pipeline["started_at"] = datetime.now()
            return {"message": "Pipeline started", "pipeline_id": pipeline_id}
    raise HTTPException(status_code=404, detail="Pipeline not found")

