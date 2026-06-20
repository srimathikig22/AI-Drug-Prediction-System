import random
import statistics
from flask import Flask, request, jsonify
from predict import predict_drug
# app.py (VERY TOP)

import random
import numpy as np

random.seed(42)
np.random.seed(42)


app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return "Drug Discovery AI Service Running"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    runs = []

    for i in range(3):
        r = predict_drug(data)

        # add slight variation (simulate model randomness)
        noise = random.uniform(-0.02, 0.02)
        score = max(0.0, min(1.0, r["score"] + noise))

        runs.append(score)

    avg_score = statistics.mean(runs)
    consistency = max(runs) - min(runs)

    if avg_score > 0.75:
        final_label = "GOOD"
    elif avg_score > 0.55:
        final_label = "MODERATE"
    else:
        final_label = "BAD"

    # AUTO SUGGEST
    suggested_drug = ""
    disease_target = ""

    if final_label == "GOOD":
        if avg_score > 0.9:
            suggested_drug = "Cancer Drug Candidate"
            disease_target = "Oncology"
        elif avg_score > 0.8:
            suggested_drug = "Antiviral Drug"
            disease_target = "Virus"
        else:
            suggested_drug = "Antibacterial Drug"
            disease_target = "Bacteria"

    result = {
        "final_result": final_label,
        "confidence": round(avg_score, 3),
        "consistency_score": round(consistency, 3),
        "runs": runs,
        "suggested_drug": suggested_drug,
        "disease_target": disease_target
    }

    return jsonify(result)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=True)
