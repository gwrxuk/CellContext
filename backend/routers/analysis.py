"""
Analysis endpoints for single-cell and spatial data
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import random
import math

router = APIRouter()


# Generate mock UMAP data
def generate_umap_data(n_cells: int = 5000, n_clusters: int = 12):
    """Generate realistic mock UMAP coordinates with clusters"""
    cells = []
    cell_types = [
        "T cells CD4+", "T cells CD8+", "NK cells", "B cells", 
        "Macrophages", "Monocytes", "Dendritic cells", "Fibroblasts",
        "Epithelial", "Endothelial", "Tumor cells", "Cancer stem cells"
    ]
    
    # Generate cluster centers
    centers = [(random.uniform(-8, 8), random.uniform(-8, 8)) for _ in range(n_clusters)]
    
    for i in range(n_cells):
        cluster = i % n_clusters
        center = centers[cluster]
        # Add noise around cluster center
        x = center[0] + random.gauss(0, 1.2)
        y = center[1] + random.gauss(0, 1.2)
        
        cells.append({
            "id": f"cell_{i}",
            "x": round(x, 3),
            "y": round(y, 3),
            "cluster": cluster,
            "cell_type": cell_types[cluster % len(cell_types)],
            "sample": f"sample_{i % 8 + 1}",
            "condition": "Tumor" if i % 3 == 0 else "Normal",
            "expression": {
                "CD3E": round(random.uniform(0, 5), 2) if cluster < 3 else round(random.uniform(0, 1), 2),
                "CD8A": round(random.uniform(0, 5), 2) if cluster == 1 else round(random.uniform(0, 0.5), 2),
                "CD4": round(random.uniform(0, 5), 2) if cluster == 0 else round(random.uniform(0, 0.5), 2),
                "EPCAM": round(random.uniform(0, 6), 2) if cluster >= 8 else round(random.uniform(0, 0.3), 2),
                "PTPRC": round(random.uniform(2, 5), 2) if cluster < 7 else round(random.uniform(0, 1), 2)
            }
        })
    
    return cells


def generate_spatial_data(n_spots: int = 2000):
    """Generate mock spatial transcriptomics data"""
    spots = []
    
    for i in range(n_spots):
        x = (i % 50) * 100 + random.uniform(-20, 20)
        y = (i // 50) * 100 + random.uniform(-20, 20)
        
        # Create spatial patterns
        distance_from_center = math.sqrt((x - 2500)**2 + (y - 2000)**2)
        in_tumor = distance_from_center < 1500
        
        spots.append({
            "id": f"spot_{i}",
            "x": round(x, 2),
            "y": round(y, 2),
            "barcode": f"ACGT{''.join(random.choices('ACGT', k=12))}",
            "region": "Tumor" if in_tumor else "Stroma",
            "n_genes": random.randint(1500, 4500),
            "total_counts": random.randint(5000, 25000),
            "cell_types": {
                "Tumor cells": round(random.uniform(0.4, 0.8), 2) if in_tumor else round(random.uniform(0, 0.1), 2),
                "Fibroblasts": round(random.uniform(0.1, 0.3), 2),
                "T cells": round(random.uniform(0.05, 0.2), 2),
                "Macrophages": round(random.uniform(0.05, 0.15), 2),
                "Endothelial": round(random.uniform(0.02, 0.1), 2)
            },
            "expression": {
                "MKI67": round(random.uniform(0, 4), 2) if in_tumor else round(random.uniform(0, 0.5), 2),
                "CD3E": round(random.uniform(0.5, 3), 2),
                "COL1A1": round(random.uniform(1, 5), 2) if not in_tumor else round(random.uniform(0, 2), 2),
                "EPCAM": round(random.uniform(2, 6), 2) if in_tumor else round(random.uniform(0, 1), 2),
                "VEGFA": round(random.uniform(0.5, 4), 2)
            }
        })
    
    return spots


@router.get("/umap")
async def get_umap_data(
    dataset_id: Optional[int] = 1,
    n_cells: int = 5000,
    color_by: str = "cluster"
):
    """Get UMAP embedding data for visualization"""
    return {
        "dataset_id": dataset_id,
        "n_cells": n_cells,
        "color_by": color_by,
        "cells": generate_umap_data(n_cells)
    }


@router.get("/spatial")
async def get_spatial_data(
    dataset_id: Optional[int] = 1,
    n_spots: int = 2000
):
    """Get spatial transcriptomics data for visualization"""
    return {
        "dataset_id": dataset_id,
        "n_spots": n_spots,
        "tissue_image": "/placeholder_tissue.png",
        "spots": generate_spatial_data(n_spots)
    }


@router.get("/cell-types")
async def get_cell_type_composition():
    """Get cell type composition across samples"""
    cell_types = [
        "T cells CD4+", "T cells CD8+", "NK cells", "B cells", 
        "Macrophages", "Monocytes", "Dendritic cells", "Fibroblasts",
        "Epithelial", "Endothelial", "Tumor cells", "Cancer stem cells"
    ]
    
    samples = [f"Sample_{i}" for i in range(1, 9)]
    
    composition = []
    for sample in samples:
        for ct in cell_types:
            composition.append({
                "sample": sample,
                "cell_type": ct,
                "percentage": round(random.uniform(1, 25), 2),
                "count": random.randint(100, 5000)
            })
    
    return {
        "cell_types": cell_types,
        "samples": samples,
        "composition": composition
    }


@router.get("/de-genes")
async def get_differential_expression(
    comparison: str = "Tumor_vs_Normal",
    n_genes: int = 50
):
    """Get differentially expressed genes"""
    gene_names = [
        "MKI67", "TOP2A", "PCNA", "CDK1", "CCNB1", "MCM2", "MCM5",
        "CD3E", "CD8A", "CD4", "GZMA", "GZMB", "PRF1", "IFNG",
        "CD68", "CD163", "CSF1R", "MARCO", "MRC1", "MSR1",
        "EPCAM", "KRT19", "KRT8", "CDH1", "MUC1", "CLDN4",
        "COL1A1", "COL3A1", "FN1", "ACTA2", "FAP", "PDGFRA",
        "PECAM1", "VWF", "CDH5", "VEGFA", "VEGFR2", "KDR",
        "MS4A1", "CD19", "CD79A", "CD79B", "IGHG1", "IGKC",
        "TP53", "KRAS", "EGFR", "BRAF", "PIK3CA", "AKT1"
    ]
    
    genes = []
    for i, gene in enumerate(gene_names[:n_genes]):
        log_fc = random.uniform(-4, 4)
        pval = 10 ** random.uniform(-50, -1)
        
        genes.append({
            "gene": gene,
            "log2_fold_change": round(log_fc, 3),
            "p_value": pval,
            "adjusted_p_value": min(pval * n_genes, 1),
            "avg_expression": round(random.uniform(0.5, 8), 2),
            "pct_1": round(random.uniform(10, 90), 1),
            "pct_2": round(random.uniform(10, 90), 1),
            "significant": abs(log_fc) > 1 and pval < 0.05
        })
    
    # Sort by absolute fold change
    genes.sort(key=lambda x: abs(x["log2_fold_change"]), reverse=True)
    
    return {
        "comparison": comparison,
        "n_genes": len(genes),
        "n_upregulated": len([g for g in genes if g["log2_fold_change"] > 1 and g["significant"]]),
        "n_downregulated": len([g for g in genes if g["log2_fold_change"] < -1 and g["significant"]]),
        "genes": genes
    }


@router.get("/gene-expression/{gene}")
async def get_gene_expression(gene: str, dataset_id: int = 1):
    """Get expression data for a specific gene across cells/clusters"""
    clusters = list(range(12))
    cell_types = [
        "T cells CD4+", "T cells CD8+", "NK cells", "B cells", 
        "Macrophages", "Monocytes", "Dendritic cells", "Fibroblasts",
        "Epithelial", "Endothelial", "Tumor cells", "Cancer stem cells"
    ]
    
    expression_data = []
    for i, (cluster, ct) in enumerate(zip(clusters, cell_types)):
        # Generate expression values (varying by gene and cluster)
        base_expr = hash(gene + ct) % 5
        values = [max(0, base_expr + random.gauss(0, 1)) for _ in range(100)]
        
        expression_data.append({
            "cluster": cluster,
            "cell_type": ct,
            "mean_expression": round(sum(values) / len(values), 3),
            "median_expression": round(sorted(values)[50], 3),
            "pct_expressed": round(len([v for v in values if v > 0.5]) / len(values) * 100, 1),
            "values": [round(v, 2) for v in values[:20]]  # Sample values
        })
    
    return {
        "gene": gene,
        "dataset_id": dataset_id,
        "expression": expression_data
    }


@router.get("/pathways")
async def get_pathway_enrichment():
    """Get pathway enrichment analysis results"""
    pathways = [
        {"name": "Cell Cycle", "category": "Cell Biology", "genes": 156, "enrichment_score": 3.2, "pvalue": 1e-15},
        {"name": "DNA Replication", "category": "Cell Biology", "genes": 89, "enrichment_score": 2.8, "pvalue": 1e-12},
        {"name": "Immune Response", "category": "Immunology", "genes": 234, "enrichment_score": 2.5, "pvalue": 1e-10},
        {"name": "T Cell Activation", "category": "Immunology", "genes": 78, "enrichment_score": 2.3, "pvalue": 1e-9},
        {"name": "Antigen Processing", "category": "Immunology", "genes": 45, "enrichment_score": 2.1, "pvalue": 1e-8},
        {"name": "Oxidative Phosphorylation", "category": "Metabolism", "genes": 112, "enrichment_score": 1.9, "pvalue": 1e-7},
        {"name": "Glycolysis", "category": "Metabolism", "genes": 67, "enrichment_score": 1.8, "pvalue": 1e-6},
        {"name": "EMT", "category": "Cancer", "genes": 198, "enrichment_score": 2.7, "pvalue": 1e-11},
        {"name": "Angiogenesis", "category": "Cancer", "genes": 134, "enrichment_score": 2.2, "pvalue": 1e-8},
        {"name": "Apoptosis", "category": "Cell Biology", "genes": 145, "enrichment_score": 1.7, "pvalue": 1e-5}
    ]
    
    return {
        "analysis_type": "GSEA",
        "database": "MSigDB Hallmark",
        "n_pathways": len(pathways),
        "pathways": pathways
    }


@router.get("/cell-interactions")
async def get_cell_interactions():
    """Get cell-cell interaction analysis results"""
    cell_types = [
        "Tumor cells", "T cells CD8+", "Macrophages", "Fibroblasts", 
        "NK cells", "Dendritic cells", "Endothelial"
    ]
    
    interactions = []
    for i, source in enumerate(cell_types):
        for j, target in enumerate(cell_types):
            if i != j:
                n_interactions = random.randint(5, 150)
                if n_interactions > 30:
                    interactions.append({
                        "source": source,
                        "target": target,
                        "n_interactions": n_interactions,
                        "top_pairs": [
                            {"ligand": "CCL5", "receptor": "CCR5", "score": round(random.uniform(0.5, 1), 3)},
                            {"ligand": "CXCL12", "receptor": "CXCR4", "score": round(random.uniform(0.3, 0.9), 3)},
                            {"ligand": "CD274", "receptor": "PDCD1", "score": round(random.uniform(0.2, 0.8), 3)}
                        ]
                    })
    
    return {
        "method": "CellPhoneDB",
        "cell_types": cell_types,
        "n_significant": len(interactions),
        "interactions": interactions
    }


@router.get("/survival")
async def get_survival_analysis():
    """Get survival analysis data"""
    # Generate Kaplan-Meier curves
    time_points = list(range(0, 61, 6))
    
    high_risk = []
    low_risk = []
    
    survival_high = 1.0
    survival_low = 1.0
    
    for t in time_points:
        # High risk group has worse survival
        survival_high *= random.uniform(0.85, 0.95)
        survival_low *= random.uniform(0.92, 0.99)
        
        high_risk.append({"time": t, "survival": round(survival_high, 3), "at_risk": max(10, 50 - t)})
        low_risk.append({"time": t, "survival": round(survival_low, 3), "at_risk": max(15, 55 - t)})
    
    return {
        "analysis": "Kaplan-Meier",
        "stratification": "Gene signature score",
        "log_rank_pvalue": 0.0023,
        "hazard_ratio": 2.34,
        "ci_lower": 1.56,
        "ci_upper": 3.51,
        "groups": {
            "high_risk": {"n": 45, "events": 28, "curve": high_risk},
            "low_risk": {"n": 52, "events": 15, "curve": low_risk}
        }
    }

