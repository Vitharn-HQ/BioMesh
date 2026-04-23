from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime
import numpy as np

app = FastAPI(title="BioMesh Simulation Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProteinStructure(BaseModel):
    protein_id: str
    name: str
    sequence: str
    length: int

class SimulationJob(BaseModel):
    job_id: str
    protein_id: str
    algorithm: str
    status: str
    progress: float
    energy: float
    rmsd: float

class Contributor(BaseModel):
    contributor_id: str
    name: str
    institution: str
    contributions: int

class FoldingEngine:
    def __init__(self):
        self.proteins = {}
        self.simulations = {}
        self.contributors = {}
        
    def register_protein(self, protein: ProteinStructure):
        self.proteins[protein.protein_id] = protein.dict()
        return protein.protein_id
    
    def start_simulation(self, job: SimulationJob) -> str:
        job.status = "running"
        job.progress = 0.0
        self.simulations[job.job_id] = job.dict()
        return job.job_id
    
    def update_simulation(self, job_id: str, progress: float, energy: float, rmsd: float):
        if job_id not in self.simulations:
            raise HTTPException(status_code=404, detail="Simulation not found")
        
        self.simulations[job_id]["progress"] = progress
        self.simulations[job_id]["energy"] = energy
        self.simulations[job_id]["rmsd"] = rmsd
        
        if progress >= 100:
            self.simulations[job_id]["status"] = "completed"
        
        return {"status": "updated"}
    
    def add_contributor(self, contributor: Contributor):
        self.contributors[contributor.contributor_id] = contributor.dict()
        return contributor.contributor_id

folding_engine = FoldingEngine()

@app.on_event("startup")
async def startup_event():
    folding_engine.register_protein(ProteinStructure(
        protein_id="P001",
        name="COVID-19 Spike",
        sequence="MFVFLVLLPLVSSQCVNLTTRTQLPPAYTNSFTRGVYYPDKVFRSSVLHSTQDLFLPPFN",
        length=1273
    ))
    folding_engine.add_contributor(Contributor(
        contributor_id="C001",
        name="Dr. Sarah Chen",
        institution="MIT",
        contributions=245
    ))

@app.get("/")
async def root():
    return {
        "name": "BioMesh Simulation Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Collaborative protein folding simulation system"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/protein/register")
async def register_protein(protein: ProteinStructure):
    protein_id = folding_engine.register_protein(protein)
    return {"protein_id": protein_id, "status": "registered"}

@app.get("/proteins")
async def get_proteins():
    return {"proteins": list(folding_engine.proteins.values())}

@app.post("/simulation/start")
async def start_simulation(job: SimulationJob):
    job_id = folding_engine.start_simulation(job)
    return {"job_id": job_id, "status": "started"}

@app.post("/simulation/{job_id}/update")
async def update_simulation(job_id: str, progress: float, energy: float, rmsd: float):
    return folding_engine.update_simulation(job_id, progress, energy, rmsd)

@app.get("/simulation/{job_id}")
async def get_simulation(job_id: str):
    if job_id not in folding_engine.simulations:
        raise HTTPException(status_code=404, detail="Simulation not found")
    return folding_engine.simulations[job_id]

@app.get("/simulations")
async def get_simulations():
    return {"simulations": list(folding_engine.simulations.values())}

@app.post("/contributor/add")
async def add_contributor(contributor: Contributor):
    contributor_id = folding_engine.add_contributor(contributor)
    return {"contributor_id": contributor_id, "status": "added"}

@app.get("/contributors")
async def get_contributors():
    return {"contributors": list(folding_engine.contributors.values())}

@app.get("/metrics")
async def get_metrics():
    total_contributions = sum(c["contributions"] for c in folding_engine.contributors.values())
    
    return {
        "total_proteins": len(folding_engine.proteins),
        "active_simulations": sum(1 for s in folding_engine.simulations.values() if s["status"] == "running"),
        "completed_simulations": sum(1 for s in folding_engine.simulations.values() if s["status"] == "completed"),
        "total_contributors": len(folding_engine.contributors),
        "total_contributions": total_contributions,
        "flops_per_second": "2.4P"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8008)
