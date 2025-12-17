"""
Database configuration and models
"""

from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text, Float, Boolean, ForeignKey, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime

DATABASE_URL = "sqlite:///./cellcontext.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True)
    name = Column(String(255))
    role = Column(String(50))  # admin, researcher, collaborator, student
    institution = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)
    
    projects = relationship("Project", back_populates="owner")
    datasets = relationship("Dataset", back_populates="owner")


class Project(Base):
    __tablename__ = "projects"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    description = Column(Text)
    status = Column(String(50))  # active, completed, archived
    cancer_type = Column(String(100))
    research_focus = Column(String(255))
    owner_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    owner = relationship("User", back_populates="projects")
    datasets = relationship("Dataset", back_populates="project")
    pipelines = relationship("Pipeline", back_populates="project")


class Dataset(Base):
    __tablename__ = "datasets"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    description = Column(Text)
    data_type = Column(String(50))  # scRNA-seq, spatial, multi-modal
    platform = Column(String(100))  # 10X, Visium, MERFISH, etc.
    tissue_type = Column(String(100))
    cancer_type = Column(String(100))
    sample_count = Column(Integer)
    cell_count = Column(Integer)
    gene_count = Column(Integer)
    file_path = Column(String(500))
    file_size = Column(Float)  # in GB
    status = Column(String(50))  # raw, processed, analyzed
    quality_score = Column(Float)
    project_id = Column(Integer, ForeignKey("projects.id"))
    owner_id = Column(Integer, ForeignKey("users.id"))
    extra_metadata = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    project = relationship("Project", back_populates="datasets")
    owner = relationship("User", back_populates="datasets")
    analyses = relationship("Analysis", back_populates="dataset")
    
    # Note: Using 'extra_metadata' instead of 'metadata' as it's reserved in SQLAlchemy


class Pipeline(Base):
    __tablename__ = "pipelines"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    description = Column(Text)
    pipeline_type = Column(String(100))  # preprocessing, clustering, DE, integration
    config = Column(JSON)
    status = Column(String(50))  # draft, running, completed, failed
    progress = Column(Integer, default=0)
    project_id = Column(Integer, ForeignKey("projects.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    started_at = Column(DateTime)
    completed_at = Column(DateTime)
    error_log = Column(Text)
    
    project = relationship("Project", back_populates="pipelines")


class Analysis(Base):
    __tablename__ = "analyses"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    analysis_type = Column(String(100))  # clustering, DE, trajectory, spatial
    parameters = Column(JSON)
    results = Column(JSON)
    status = Column(String(50))
    dataset_id = Column(Integer, ForeignKey("datasets.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime)
    
    dataset = relationship("Dataset", back_populates="analyses")


class CellType(Base):
    __tablename__ = "cell_types"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    markers = Column(JSON)
    description = Column(Text)
    lineage = Column(String(100))
    tissue_specificity = Column(String(255))


class Publication(Base):
    __tablename__ = "publications"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500))
    authors = Column(Text)
    journal = Column(String(255))
    doi = Column(String(100))
    abstract = Column(Text)
    status = Column(String(50))  # draft, submitted, published
    project_ids = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)


def create_tables():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

