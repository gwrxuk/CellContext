"""
Project management endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

router = APIRouter()


class ProjectCreate(BaseModel):
    name: str
    description: str
    cancer_type: str
    research_focus: str


class ProjectResponse(BaseModel):
    id: int
    name: str
    description: str
    status: str
    cancer_type: str
    research_focus: str
    owner: str
    datasets_count: int
    pipelines_count: int
    collaborators: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Mock projects
PROJECTS = [
    {
        "id": 1,
        "name": "Breast Cancer Spatial Atlas",
        "description": "Comprehensive spatial mapping of breast cancer tumor microenvironment to understand therapy response and resistance mechanisms",
        "status": "Active",
        "cancer_type": "Breast Carcinoma",
        "research_focus": "Tumor Microenvironment",
        "owner": "Dr. Wei Chen",
        "datasets_count": 12,
        "pipelines_count": 8,
        "collaborators": 6,
        "created_at": datetime(2024, 1, 15),
        "updated_at": datetime(2024, 9, 10)
    },
    {
        "id": 2,
        "name": "NSCLC Immunotherapy Response",
        "description": "Single-cell characterization of immune cell dynamics in response to checkpoint inhibitor therapy",
        "status": "Active",
        "cancer_type": "Non-Small Cell Lung Cancer",
        "research_focus": "Immunotherapy Response",
        "owner": "Dr. Sarah Tan",
        "datasets_count": 8,
        "pipelines_count": 5,
        "collaborators": 4,
        "created_at": datetime(2024, 3, 20),
        "updated_at": datetime(2024, 9, 8)
    },
    {
        "id": 3,
        "name": "Colorectal Cancer Lineage Tracing",
        "description": "Understanding cell lineage evolution in colorectal cancer from adenoma to carcinoma",
        "status": "Active",
        "cancer_type": "Colorectal Cancer",
        "research_focus": "Cancer Evolution",
        "owner": "Dr. Wei Chen",
        "datasets_count": 15,
        "pipelines_count": 12,
        "collaborators": 8,
        "created_at": datetime(2023, 11, 5),
        "updated_at": datetime(2024, 9, 5)
    },
    {
        "id": 4,
        "name": "Liver Cancer Heterogeneity",
        "description": "Multi-omics profiling of hepatocellular carcinoma to identify therapeutic targets",
        "status": "Active",
        "cancer_type": "Hepatocellular Carcinoma",
        "research_focus": "Drug Target Discovery",
        "owner": "Michael Wong",
        "datasets_count": 6,
        "pipelines_count": 4,
        "collaborators": 3,
        "created_at": datetime(2024, 5, 12),
        "updated_at": datetime(2024, 9, 1)
    },
    {
        "id": 5,
        "name": "Pancreatic Cancer Resistance",
        "description": "Investigating mechanisms of chemotherapy resistance in pancreatic ductal adenocarcinoma",
        "status": "Active",
        "cancer_type": "Pancreatic Ductal Adenocarcinoma",
        "research_focus": "Drug Resistance",
        "owner": "Dr. Sarah Tan",
        "datasets_count": 4,
        "pipelines_count": 3,
        "collaborators": 5,
        "created_at": datetime(2024, 6, 28),
        "updated_at": datetime(2024, 8, 30)
    },
    {
        "id": 6,
        "name": "Pan-Cancer Immune Atlas",
        "description": "Building a comprehensive immune cell atlas across multiple cancer types using public and internal data",
        "status": "Active",
        "cancer_type": "Pan-Cancer",
        "research_focus": "Immune Profiling",
        "owner": "Dr. Wei Chen",
        "datasets_count": 34,
        "pipelines_count": 15,
        "collaborators": 12,
        "created_at": datetime(2023, 8, 10),
        "updated_at": datetime(2024, 9, 12)
    },
    {
        "id": 7,
        "name": "Ovarian Cancer Early Detection",
        "description": "Identifying early biomarkers for high-grade serous ovarian carcinoma detection",
        "status": "Completed",
        "cancer_type": "Ovarian Cancer",
        "research_focus": "Biomarker Discovery",
        "owner": "Lisa Kumar",
        "datasets_count": 10,
        "pipelines_count": 7,
        "collaborators": 4,
        "created_at": datetime(2023, 6, 1),
        "updated_at": datetime(2024, 7, 15)
    },
    {
        "id": 8,
        "name": "GBM Tumor Ecosystem",
        "description": "Mapping the complex cellular ecosystem of glioblastoma multiforme",
        "status": "Planning",
        "cancer_type": "Glioblastoma",
        "research_focus": "Tumor Ecosystem",
        "owner": "Michael Wong",
        "datasets_count": 2,
        "pipelines_count": 0,
        "collaborators": 2,
        "created_at": datetime(2024, 8, 20),
        "updated_at": datetime(2024, 9, 2)
    }
]


@router.get("/", response_model=List[ProjectResponse])
async def get_projects(
    status: Optional[str] = None,
    cancer_type: Optional[str] = None
):
    """Get all projects with optional filtering"""
    filtered = PROJECTS
    
    if status:
        filtered = [p for p in filtered if p["status"].lower() == status.lower()]
    if cancer_type:
        filtered = [p for p in filtered if cancer_type.lower() in p["cancer_type"].lower()]
    
    return filtered


@router.get("/stats")
async def get_project_stats():
    """Get project statistics"""
    return {
        "total_projects": len(PROJECTS),
        "active_projects": len([p for p in PROJECTS if p["status"] == "Active"]),
        "total_datasets": sum(p["datasets_count"] for p in PROJECTS),
        "total_pipelines": sum(p["pipelines_count"] for p in PROJECTS),
        "total_collaborators": len(set(p["owner"] for p in PROJECTS)),
        "by_cancer_type": {
            "Breast": len([p for p in PROJECTS if "breast" in p["cancer_type"].lower()]),
            "Lung": len([p for p in PROJECTS if "lung" in p["cancer_type"].lower()]),
            "Colorectal": len([p for p in PROJECTS if "colorectal" in p["cancer_type"].lower()]),
            "Liver": len([p for p in PROJECTS if "liver" in p["cancer_type"].lower() or "hepato" in p["cancer_type"].lower()]),
            "Other": len([p for p in PROJECTS if not any(x in p["cancer_type"].lower() for x in ["breast", "lung", "colorectal", "liver", "hepato"])])
        }
    }


@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: int):
    """Get project by ID"""
    for project in PROJECTS:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=404, detail="Project not found")


@router.get("/{project_id}/timeline")
async def get_project_timeline(project_id: int):
    """Get project timeline/activity"""
    return {
        "project_id": project_id,
        "events": [
            {"date": "2024-09-10", "type": "analysis", "description": "Completed differential expression analysis"},
            {"date": "2024-09-08", "type": "dataset", "description": "Added 5 new samples from batch 3"},
            {"date": "2024-09-05", "type": "pipeline", "description": "Started Leiden clustering pipeline"},
            {"date": "2024-09-01", "type": "milestone", "description": "Reached 500,000 cells analyzed"},
            {"date": "2024-08-28", "type": "meeting", "description": "Lab meeting presentation"},
            {"date": "2024-08-25", "type": "publication", "description": "Submitted manuscript draft"},
            {"date": "2024-08-20", "type": "collaboration", "description": "New collaborator joined: NCCS"},
            {"date": "2024-08-15", "type": "analysis", "description": "Identified 3 novel cell subtypes"}
        ]
    }


@router.post("/", response_model=ProjectResponse)
async def create_project(project: ProjectCreate):
    """Create a new project"""
    new_project = {
        "id": len(PROJECTS) + 1,
        "name": project.name,
        "description": project.description,
        "status": "Planning",
        "cancer_type": project.cancer_type,
        "research_focus": project.research_focus,
        "owner": "Current User",
        "datasets_count": 0,
        "pipelines_count": 0,
        "collaborators": 1,
        "created_at": datetime.now(),
        "updated_at": datetime.now()
    }
    PROJECTS.append(new_project)
    return new_project

