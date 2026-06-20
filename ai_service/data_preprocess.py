import numpy as np


def molecule_to_graph_from_lines(lines):
    nodes = {}
    edges = []

    for line in lines:
        if not line.strip():
            continue
        pair, bond = line.split(",")
        a, b = pair.split("-")

        if a not in nodes:
            nodes[a] = len(nodes)
        if b not in nodes:
            nodes[b] = len(nodes)

        edges.append((nodes[a], nodes[b]))

    num_nodes = len(nodes)

       x = np.ones((num_nodes, 5), dtype=np.float32)

    adj = np.zeros((num_nodes, num_nodes), dtype=np.float32)
    for i, j in edges:
        adj[i][j] = 1
        adj[j][i] = 1

   
    for i in range(num_nodes):
        adj[i][i] = 1

    return x, adj
