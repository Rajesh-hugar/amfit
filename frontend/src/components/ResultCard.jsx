import React from "react";

export default function ResultCard({ result }) {
  return (
    <div className="result">
      <h2>Result</h2>
      <p>
        BMI: <strong>{result.bmi}</strong>
      </p>
      <p>
        Category: <strong>{result.category}</strong>
      </p>
      {result.message && <p>{result.message}</p>}
    </div>
  );
}
