"""
Dataset management endpoints
"""

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

router = APIRouter()


class DatasetCreate(BaseModel):
    name: str
    description: str
    data_type: str
    platform: str
    tissue_type: str
    cancer_type: str
    project_id: Optional[int] = None


class DatasetResponse(BaseModel):
    id: int
    name: str
    description: str
    data_type: str
    platform: str
    tissue_type: str
    cancer_type: str
    sample_count: int
    cell_count: int
    gene_count: int
    status: str
    quality_score: float
    file_size: float
    created_at: datetime

    class Config:
        from_attributes = True


# Mock datasets for demo
DATASETS = [
    {
        "id": 1,
        "name": "BRCA_Spatial_Cohort_2024",
        "description": "Spatial transcriptomics of breast cancer tumor microenvironment - 45 patient samples",
        "data_type": "Spatial",
        "platform": "10X Visium",
        "tissue_type": "Breast",
        "cancer_type": "Breast Carcinoma",
        "sample_count": 45,
        "cell_count": 892340,
        "gene_count": 18420,
        "status": "Analyzed",
        "quality_score": 94.2,
        "file_size": 128.5,
        "created_at": datetime(2024, 6, 15)
    },
    {
        "id": 2,
        "name": "NSCLC_SingleCell_Resistance",
        "description": "Single-cell RNA-seq studying therapeutic resistance in non-small cell lung cancer",
        "data_type": "scRNA-seq",
        "platform": "10X Chromium",
        "tissue_type": "Lung",
        "cancer_type": "NSCLC",
        "sample_count": 32,
        "cell_count": 245000,
        "gene_count": 22341,
        "status": "Processing",
        "quality_score": 91.8,
        "file_size": 85.2,
        "created_at": datetime(2024, 7, 22)
    },
    {
        "id": 3,
        "name": "CRC_Immune_Landscape",
        "description": "Multi-modal analysis of colorectal cancer immune microenvironment",
        "data_type": "Multi-modal",
        "platform": "CITE-seq",
        "tissue_type": "Colon",
        "cancer_type": "Colorectal Adenocarcinoma",
        "sample_count": 28,
        "cell_count": 178500,
        "gene_count": 19875,
        "status": "Analyzed",
        "quality_score": 96.1,
        "file_size": 156.8,
        "created_at": datetime(2024, 5, 8)
    },
    {
        "id": 4,
        "name": "HCC_Progression_Atlas",
        "description": "Hepatocellular carcinoma progression from early to advanced stages",
        "data_type": "scRNA-seq",
        "platform": "10X Chromium",
        "tissue_type": "Liver",
        "cancer_type": "Hepatocellular Carcinoma",
        "sample_count": 56,
        "cell_count": 412000,
        "gene_count": 21456,
        "status": "Analyzed",
        "quality_score": 93.5,
        "file_size": 198.4,
        "created_at": datetime(2024, 4, 12)
    },
    {
        "id": 5,
        "name": "PDAC_Spatial_Niche",
        "description": "Spatial mapping of pancreatic ductal adenocarcinoma tumor niches",
        "data_type": "Spatial",
        "platform": "Xenium",
        "tissue_type": "Pancreas",
        "cancer_type": "Pancreatic Ductal Adenocarcinoma",
        "sample_count": 24,
        "cell_count": 1250000,
        "gene_count": 480,
        "status": "Processing",
        "quality_score": 89.7,
        "file_size": 342.1,
        "created_at": datetime(2024, 8, 3)
    },
    {
        "id": 6,
        "name": "GBM_Tumor_Evolution",
        "description": "Longitudinal single-cell study of glioblastoma evolution under treatment",
        "data_type": "scRNA-seq",
        "platform": "Smart-seq2",
        "tissue_type": "Brain",
        "cancer_type": "Glioblastoma",
        "sample_count": 18,
        "cell_count": 45600,
        "gene_count": 24892,
        "status": "Raw",
        "quality_score": 88.4,
        "file_size": 45.6,
        "created_at": datetime(2024, 9, 1)
    },
    {
        "id": 7,
        "name": "OV_HGSOC_Multiome",
        "description": "Multiome ATAC+RNA of high-grade serous ovarian carcinoma",
        "data_type": "Multi-modal",
        "platform": "10X Multiome",
        "tissue_type": "Ovary",
        "cancer_type": "High-Grade Serous Ovarian",
        "sample_count": 22,
        "cell_count": 134500,
        "gene_count": 21234,
        "status": "Analyzed",
        "quality_score": 95.3,
        "file_size": 178.9,
        "created_at": datetime(2024, 3, 28)
    },
    {
        "id": 8,
        "name": "TCGA_Integration_Panel",
        "description": "Integrated public TCGA data across multiple cancer types for benchmarking",
        "data_type": "Bulk RNA-seq",
        "platform": "Public Data",
        "tissue_type": "Multiple",
        "cancer_type": "Pan-Cancer",
        "sample_count": 11000,
        "cell_count": 0,
        "gene_count": 20531,
        "status": "Processed",
        "quality_score": 92.0,
        "file_size": 856.2,
        "created_at": datetime(2024, 1, 10)
    }
]


@router.get("/", response_model=List[DatasetResponse])
async def get_datasets(
    data_type: Optional[str] = Query(None),
    cancer_type: Optional[str] = Query(None),
    status: Optional[str] = Query(None)
):
    """Get all datasets with optional filtering"""
    filtered = DATASETS
    
    if data_type:
        filtered = [d for d in filtered if d["data_type"].lower() == data_type.lower()]
    if cancer_type:
        filtered = [d for d in filtered if cancer_type.lower() in d["cancer_type"].lower()]
    if status:
        filtered = [d for d in filtered if d["status"].lower() == status.lower()]
    
    return filtered


@router.get("/stats")
async def get_dataset_stats():
    """Get aggregated dataset statistics"""
    total_cells = sum(d["cell_count"] for d in DATASETS)
    total_samples = sum(d["sample_count"] for d in DATASETS)
    
    return {
        "total_datasets": len(DATASETS),
        "total_cells": total_cells,
        "total_samples": total_samples,
        "by_type": {
            "scRNA-seq": len([d for d in DATASETS if d["data_type"] == "scRNA-seq"]),
            "Spatial": len([d for d in DATASETS if d["data_type"] == "Spatial"]),
            "Multi-modal": len([d for d in DATASETS if d["data_type"] == "Multi-modal"]),
            "Bulk RNA-seq": len([d for d in DATASETS if d["data_type"] == "Bulk RNA-seq"])
        },
        "by_status": {
            "Raw": len([d for d in DATASETS if d["status"] == "Raw"]),
            "Processing": len([d for d in DATASETS if d["status"] == "Processing"]),
            "Processed": len([d for d in DATASETS if d["status"] == "Processed"]),
            "Analyzed": len([d for d in DATASETS if d["status"] == "Analyzed"])
        }
    }


@router.get("/{dataset_id}", response_model=DatasetResponse)
async def get_dataset(dataset_id: int):
    """Get dataset by ID"""
    for dataset in DATASETS:
        if dataset["id"] == dataset_id:
            return dataset
    raise HTTPException(status_code=404, detail="Dataset not found")


@router.post("/", response_model=DatasetResponse)
async def create_dataset(dataset: DatasetCreate):
    """Create a new dataset"""
    new_dataset = {
        "id": len(DATASETS) + 1,
        "name": dataset.name,
        "description": dataset.description,
        "data_type": dataset.data_type,
        "platform": dataset.platform,
        "tissue_type": dataset.tissue_type,
        "cancer_type": dataset.cancer_type,
        "sample_count": 0,
        "cell_count": 0,
        "gene_count": 0,
        "status": "Raw",
        "quality_score": 0.0,
        "file_size": 0.0,
        "created_at": datetime.now()
    }
    DATASETS.append(new_dataset)
    return new_dataset

