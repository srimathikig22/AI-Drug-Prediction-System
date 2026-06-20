import os
import numpy as np

def predict_drug(data):

    uploads_dir = os.path.abspath("../server/uploads")

    if not os.path.exists(uploads_dir):
        return {"score": 0.3, "status": "BAD", "effectiveness": "Low"}

    files = sorted(
        os.listdir(uploads_dir),
        key=lambda x: os.path.getmtime(os.path.join(uploads_dir, x))
    )

    if not files:
        return {"score": 0.3, "status": "BAD", "effectiveness": "Low"}

    latest_file = os.path.join(uploads_dir, files[-1])

    with open(latest_file, "r") as f:
        lines = f.read().splitlines()[1:]

    bond_values = []
    atom_types = set()

    for l in lines:
        parts = l.split(",")
        if len(parts) < 2:
            continue

        atom = parts[0]
        try:
            bond = float(parts[1])
        except:
            bond = 1

        bond_values.append(bond)

        for a in atom.split("-"):
            atom_types.add(a)

    if len(bond_values) == 0:
        score = 0.3
    else:
        avg_bond = np.mean(bond_values)
        max_bond = max(bond_values)
        diversity = len(atom_types)

        score = (
            avg_bond * 0.5 +
            max_bond * 0.3 +
            diversity * 0.2
        ) / 5

    score = min(score, 0.98)

    
    if score >= 0.75:
        status = "GOOD"
        effectiveness = "High"
    elif score >= 0.55:
        status = "MODERATE"
        effectiveness = "Medium"
    else:
        status = "BAD"
        effectiveness = "Low"

    return {
        "score": round(score, 3),
        "status": status,
        "effectiveness": effectiveness
    }
