import React, { useState } from "react";
import BmiForm from "./components/BmiForm";
import ResultCard from "./components/ResultCard";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <BmiForm onResult={setResult} />
      {result && <ResultCard result={result} />}
    </div>
  );
}
