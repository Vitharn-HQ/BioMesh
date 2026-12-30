> **Lab demonstration — not production.** Illustrative research-dashboard UI; no validated biological simulation. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# BioMesh
# Collaborative Protein Folding Simulation Dashboard

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)](https://reactjs.org)
[![Bio](https://img.shields.io/badge/Bio-Computing-cyan?style=for-the-badge&logo=dna)](https://biopython.org)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

> Accelerating drug discovery through collaborative protein folding

## 🌟 Overview

BioMesh is a distributed collaborative platform for protein structure prediction and folding simulations. It harnesses distributed computing resources and machine learning to accelerate research in computational biology and drug discovery.

## ✨ Features

- **Distributed Computing**: Harness global computing resources
- **Multiple Algorithms**: MD, Monte Carlo, and ML-based prediction
- **Real-time Simulation**: Live folding progress monitoring
- **Collaborative Research**: Multi-institution project sharing
- **GPU Acceleration**: High-performance computing integration
- **Structure Validation**: Automated quality assessment
- **Drug Discovery**: Direct therapeutic application
- **Open Science**: Public and private project modes

## 🏗️ Architecture

```mermaid
graph TB
    A[Researchers] --> B[Job Submission]
    B --> C[Distributed Computing]
    C --> D[Simulation Engine]
    D --> E[Folding Algorithms]
    E --> F[Results Analysis]
    F --> G[Structure Visualization]
    
    H[GPU Clusters] --> C
    I[Volunteer Computing] --> C
    J[ML Models] --> E
    
    K[Collaboration Layer] --> B
    L[Database Integration] --> F
    
    M[Public Databases] --> B
    N[Private Vaults] --> B
    
    style A fill:#06b6d4
    style C fill:#8b5cf6
    style E fill:#3b82f6
    style G fill:#22c55e
```

## 🚀 Quick Start

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8008`

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3008`

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Speedup | 10-100x |
| Active Simulations | 24 |
| Contributors | 156 |
| FLOPS/sec | 2.4 Peta |
| Structures Solved | 1,247 |

## 🔧 API Endpoints

- `GET /` - System status
- `GET /health` - Health check
- `POST /protein/register` - Register protein sequence
- `GET /proteins` - List all proteins
- `POST /simulation/start` - Start folding simulation
- `POST /simulation/{job_id}/update` - Update simulation progress
- `GET /simulation/{job_id}` - Get simulation details
- `GET /simulations` - List all simulations
- `POST /contributor/add` - Add contributor
- `GET /contributors` - List all contributors
- `GET /metrics` - System performance metrics

## 🧬 Use Cases

- **Drug Discovery**: Target structure prediction
- **Enzyme Design**: Catalytic mechanism optimization
- **Antibody Engineering**: Stability improvement
- **Membrane Proteins**: GPCR structure determination
- **Academic Research**: Open science collaboration

## 🔒 Privacy Features

- **Encrypted Data**: Secure sequence transmission
- **Private Projects**: Confidential target protection
- **Access Controls**: Granular permission management
- **Data Ownership**: Researcher-controlled data
- **Compliance**: Regulatory standard adherence

## 📈 Scientific Impact

- **Speed**: 10-100x faster than traditional methods
- **Collaboration**: Multi-institution research enabled
- **Discovery**: Novel structures identified
- **Publications**: Multiple peer-reviewed papers
- **Patents**: Therapeutic applications filed

## 📚 Documentation

Detailed academic abstract available in [docs/Abstract.md](docs/Abstract.md)

## 🤝 Contributing

Contributions welcome! Please review our guidelines before submitting.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Folding@home project
- AlphaFold team
- Computational biology community

---

Folding the future of medicine together
