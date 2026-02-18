from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

# Add CORS middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """
    Checks if the graph defined by nodes and edges is a Directed Acyclic Graph (DAG).
    Uses Depth First Search (DFS) for cycle detection.
    """
    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge['source']
        target = edge['target']
        if source in adj_list and target in adj_list: # Ensure valid nodes
            adj_list[source].append(target)
    
    # 0 = unvisited, 1 = visiting, 2 = visited
    state = {node['id']: 0 for node in nodes}

    def has_cycle(node_id):
        state[node_id] = 1 # Mark as visiting
        for neighbor in adj_list[node_id]:
            if state[neighbor] == 1: # Found a cycle
                return True
            if state[neighbor] == 0:
                if has_cycle(neighbor):
                    return True
        state[node_id] = 2 # Mark as visited
        return False

    for node in nodes:
        if state[node['id']] == 0:
            if has_cycle(node['id']):
                return False # Cycle detected, not a DAG
    
    return True # No cycles found

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag_status = is_dag(pipeline.nodes, pipeline.edges)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': dag_status
    }
