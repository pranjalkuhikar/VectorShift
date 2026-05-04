from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

def check_is_dag(nodes, edges):
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        src, tgt = edge['source'], edge['target']
        if src in adj:
            adj[src].append(tgt)

    visited = set()
    rec_stack = set()

    def has_cycle(u):
        visited.add(u)
        rec_stack.add(u)

        for v in adj.get(u, []):
            if v not in visited:
                if has_cycle(v): return True
            elif v in rec_stack:
                return True

        rec_stack.remove(u)
        return False

    for node in nodes:
        if node['id'] not in visited:
            if has_cycle(node['id']): return False
    return True

@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: Pipeline = Body(...)):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    is_dag = check_is_dag(pipeline.nodes, pipeline.edges)
    
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
