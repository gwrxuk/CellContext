"""
CellContext - Translational Cancer Research Platform
Main FastAPI Application
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database import create_tables
from routers import datasets, pipelines, analysis, projects, users, visualizations


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup"""
    create_tables()
    yield


app = FastAPI(
    title="CellContext API",
    description="Translational Cancer Research Platform for Single-Cell & Spatial Transcriptomics",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(datasets.router, prefix="/api/datasets", tags=["Datasets"])
app.include_router(pipelines.router, prefix="/api/pipelines", tags=["Pipelines"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])
app.include_router(projects.router, prefix="/api/projects", tags=["Projects"])
app.include_router(visualizations.router, prefix="/api/visualizations", tags=["Visualizations"])


@app.get("/")
async def root():
    return {
        "message": "Welcome to CellContext - Translational Cancer Research Platform",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "cellcontext-api"}


@app.get("/api/stats")
async def get_platform_stats():
    """Get platform-wide statistics"""
    return {
        "total_datasets": 156,
        "active_pipelines": 23,
        "completed_analyses": 1247,
        "collaborators": 42,
        "publications": 18,
        "cell_types_identified": 89,
        "spatial_regions_mapped": 2341,
        "public_datasets_integrated": 34
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

