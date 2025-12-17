"""
Visualization data endpoints
"""

from fastapi import APIRouter
from typing import List, Optional
import random
import math

router = APIRouter()


@router.get("/heatmap")
async def get_heatmap_data(
    n_genes: int = 50,
    n_clusters: int = 12
):
    """Get gene expression heatmap data"""
    genes = [
        "CD3E", "CD4", "CD8A", "FOXP3", "IL2RA",
        "NCAM1", "KLRD1", "GZMB", "PRF1", "IFNG",
        "CD19", "MS4A1", "CD79A", "IGHG1", "IGKC",
        "CD14", "CD68", "CD163", "CSF1R", "MARCO",
        "ITGAX", "CD1C", "CLEC9A", "XCR1", "CCR7",
        "COL1A1", "COL3A1", "ACTA2", "FAP", "PDGFRA",
        "EPCAM", "KRT19", "CDH1", "MUC1", "CLDN4",
        "PECAM1", "VWF", "CDH5", "FLT1", "KDR",
        "MKI67", "TOP2A", "PCNA", "CDK1", "CCNB1",
        "TP53", "KRAS", "EGFR", "BRAF", "PIK3CA"
    ][:n_genes]
    
    clusters = [f"C{i}" for i in range(n_clusters)]
    cluster_names = [
        "T cells CD4+", "T cells CD8+", "Tregs", "NK cells",
        "B cells", "Plasma", "Macrophages", "Monocytes",
        "DCs", "Fibroblasts", "Epithelial", "Endothelial"
    ][:n_clusters]
    
    data = []
    for i, gene in enumerate(genes):
        row = []
        for j, cluster in enumerate(clusters):
            # Create patterns based on gene-cluster relationships
            base_value = (hash(gene + cluster) % 100) / 25
            value = max(0, base_value + random.gauss(0, 0.5))
            row.append(round(value, 2))
        data.append(row)
    
    return {
        "genes": genes,
        "clusters": clusters,
        "cluster_names": cluster_names,
        "data": data,
        "color_scale": "viridis"
    }


@router.get("/dotplot")
async def get_dotplot_data():
    """Get dot plot data for marker genes"""
    markers = {
        "T cells": ["CD3E", "CD4", "CD8A", "FOXP3"],
        "NK cells": ["NCAM1", "KLRD1", "GZMB"],
        "B cells": ["CD19", "MS4A1", "CD79A"],
        "Myeloid": ["CD14", "CD68", "ITGAX"],
        "Stromal": ["COL1A1", "ACTA2", "PECAM1"],
        "Epithelial": ["EPCAM", "KRT19", "CDH1"]
    }
    
    cell_types = [
        "T cells CD4+", "T cells CD8+", "Tregs", "NK cells",
        "B cells", "Plasma", "Macrophages", "DCs",
        "Fibroblasts", "Epithelial", "Endothelial", "Tumor"
    ]
    
    data = []
    for category, genes in markers.items():
        for gene in genes:
            for ct in cell_types:
                # Create meaningful patterns
                is_marker = (
                    (category == "T cells" and "T cell" in ct) or
                    (category == "NK cells" and ct == "NK cells") or
                    (category == "B cells" and ct in ["B cells", "Plasma"]) or
                    (category == "Myeloid" and ct in ["Macrophages", "DCs"]) or
                    (category == "Stromal" and ct in ["Fibroblasts", "Endothelial"]) or
                    (category == "Epithelial" and ct in ["Epithelial", "Tumor"])
                )
                
                if is_marker:
                    expr = random.uniform(2, 5)
                    pct = random.uniform(50, 95)
                else:
                    expr = random.uniform(0, 1.5)
                    pct = random.uniform(5, 30)
                
                data.append({
                    "gene": gene,
                    "cell_type": ct,
                    "category": category,
                    "mean_expression": round(expr, 2),
                    "pct_expressed": round(pct, 1)
                })
    
    return {
        "markers": markers,
        "cell_types": cell_types,
        "data": data
    }


@router.get("/violin")
async def get_violin_data(gene: str = "CD3E"):
    """Get violin plot data for a gene across cell types"""
    cell_types = [
        "T cells CD4+", "T cells CD8+", "Tregs", "NK cells",
        "B cells", "Macrophages", "Fibroblasts", "Epithelial", "Tumor"
    ]
    
    data = []
    for ct in cell_types:
        # Generate distribution based on expected expression
        is_t_cell_marker = gene in ["CD3E", "CD4", "CD8A"]
        is_expressed = is_t_cell_marker and "T cell" in ct
        
        if is_expressed:
            values = [max(0, random.gauss(3, 1)) for _ in range(100)]
        else:
            values = [max(0, random.gauss(0.5, 0.5)) for _ in range(100)]
        
        data.append({
            "cell_type": ct,
            "gene": gene,
            "values": [round(v, 2) for v in values],
            "mean": round(sum(values) / len(values), 2),
            "median": round(sorted(values)[50], 2),
            "min": round(min(values), 2),
            "max": round(max(values), 2)
        })
    
    return {
        "gene": gene,
        "data": data
    }


@router.get("/trajectory")
async def get_trajectory_data():
    """Get trajectory/pseudotime data"""
    n_cells = 2000
    
    # Generate trajectory with branches
    cells = []
    for i in range(n_cells):
        # Main trajectory
        pseudotime = random.uniform(0, 1)
        
        # Bifurcation at 0.4
        if pseudotime > 0.4:
            branch = random.choice(["branch_1", "branch_2"])
            if branch == "branch_1":
                x = -4 + pseudotime * 8 + random.gauss(0, 0.5)
                y = 2 * math.sin(pseudotime * 3) + random.gauss(0, 0.3)
            else:
                x = -4 + pseudotime * 8 + random.gauss(0, 0.5)
                y = -2 * math.sin(pseudotime * 3) + random.gauss(0, 0.3)
        else:
            branch = "root"
            x = -4 + pseudotime * 8 + random.gauss(0, 0.5)
            y = random.gauss(0, 0.3)
        
        cells.append({
            "id": f"cell_{i}",
            "x": round(x, 3),
            "y": round(y, 3),
            "pseudotime": round(pseudotime, 3),
            "branch": branch,
            "state": "Progenitor" if pseudotime < 0.3 else ("Intermediate" if pseudotime < 0.6 else "Terminal")
        })
    
    return {
        "n_cells": n_cells,
        "method": "Palantir",
        "cells": cells,
        "branches": ["root", "branch_1", "branch_2"],
        "terminal_states": ["Terminal_1", "Terminal_2"]
    }


@router.get("/spatial-features")
async def get_spatial_features(gene: str = "MKI67"):
    """Get spatial feature data for a gene"""
    n_spots = 1000
    spots = []
    
    for i in range(n_spots):
        x = (i % 32) * 50 + random.uniform(-10, 10)
        y = (i // 32) * 50 + random.uniform(-10, 10)
        
        # Create spatial pattern - higher in center
        distance = math.sqrt((x - 800)**2 + (y - 800)**2)
        is_tumor = distance < 600
        
        if gene in ["MKI67", "TOP2A", "PCNA"]:
            # Proliferation markers - high in tumor
            expr = random.uniform(2, 5) if is_tumor else random.uniform(0, 1)
        elif gene in ["COL1A1", "COL3A1"]:
            # Stromal markers - high outside tumor
            expr = random.uniform(0, 1.5) if is_tumor else random.uniform(2, 5)
        else:
            expr = random.uniform(0, 4)
        
        spots.append({
            "id": f"spot_{i}",
            "x": round(x, 2),
            "y": round(y, 2),
            "expression": round(expr, 2),
            "region": "Tumor" if is_tumor else "Stroma"
        })
    
    return {
        "gene": gene,
        "n_spots": n_spots,
        "spots": spots,
        "color_scale": "inferno"
    }


@router.get("/network")
async def get_interaction_network():
    """Get cell-cell interaction network data"""
    cell_types = [
        "Tumor", "T cells CD8+", "T cells CD4+", "Tregs",
        "Macrophages M1", "Macrophages M2", "DCs", "Fibroblasts"
    ]
    
    nodes = [{"id": ct, "group": i % 4, "size": random.randint(20, 50)} for i, ct in enumerate(cell_types)]
    
    links = []
    for i, source in enumerate(cell_types):
        for j, target in enumerate(cell_types):
            if i < j and random.random() > 0.3:
                links.append({
                    "source": source,
                    "target": target,
                    "value": random.randint(5, 50),
                    "type": random.choice(["activating", "inhibiting", "neutral"])
                })
    
    return {
        "nodes": nodes,
        "links": links
    }


@router.get("/qc-metrics")
async def get_qc_metrics(dataset_id: int = 1):
    """Get QC metrics for a dataset"""
    n_samples = 8
    samples = []
    
    for i in range(n_samples):
        samples.append({
            "sample_id": f"Sample_{i + 1}",
            "n_cells": random.randint(5000, 25000),
            "median_genes": random.randint(1500, 4000),
            "median_umis": random.randint(5000, 20000),
            "median_mt_pct": round(random.uniform(2, 15), 1),
            "doublet_rate": round(random.uniform(2, 8), 1),
            "cells_filtered": random.randint(100, 2000),
            "pass_qc": random.choice([True, True, True, False])
        })
    
    return {
        "dataset_id": dataset_id,
        "samples": samples,
        "thresholds": {
            "min_genes": 200,
            "max_genes": 5000,
            "max_mt_pct": 20,
            "max_doublet_score": 0.25
        }
    }

