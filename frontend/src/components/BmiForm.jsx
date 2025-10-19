import React, { useState } from "react";
import { postBmi } from "../services/api";

function classify(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obesity";
}

export default function BmiForm({ onResult }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      setError("Please enter valid positive numbers for weight and height.");
      return;
    }

    const heightM = h / 100;
    const bmiValue = +(w / (heightM * heightM)).toFixed(2);
    const payload = { bmi: bmiValue, category: classify(bmiValue), weight: w, height_cm: h };

    setLoading(true);
    try {
      const apiResult = await postBmi({ weight: w, height_cm: h }).catch(() => null);
      onResult(apiResult ?? payload);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        Weight (kg)
        <input
          type="number"
          step="any"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="e.g. 70"
        />
      </label>

      <label>
        Height (cm)
        <input
          type="number"
          step="any"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="e.g. 175"
        />
      </label>

      {error && <div className="error">{error}</div>}

      <button type="submit" disabled={loading}>
        {loading ? "Calculating..." : "Calculate BMI"}
      </button>
    </form>
  );
}
