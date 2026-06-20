import torch
import torch.nn as nn
import torch.nn.functional as F

# Simple GNN layer (message passing)
class GNNLayer(nn.Module):
    def __init__(self, in_features, out_features):
        super(GNNLayer, self).__init__()
        self.linear = nn.Linear(in_features, out_features)

    def forward(self, x, adj):
        h = torch.matmul(adj, x)  # aggregate neighbor features
        h = self.linear(h)
        return F.relu(h)

# Full GNN Model
class GNNModel(nn.Module):
    def __init__(self, num_features):
        super(GNNModel, self).__init__()
        self.gnn1 = GNNLayer(num_features, 16)
        self.gnn2 = GNNLayer(16, 8)
        self.fc = nn.Linear(8, 1)

    def forward(self, x, adj):
        h = self.gnn1(x, adj)
        h = self.gnn2(h, adj)
        h = torch.mean(h, dim=0)  # global pooling
        out = torch.sigmoid(self.fc(h))
        return out
