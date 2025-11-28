import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  return (
    <div className="app-container">
      <h2>Student Registration</h2>

      {step === 1 && (
        <Step1
          formData={formData}
          setFormData={setFormData}
          next={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Step2
          formData={formData}
          back={() => setStep(1)}
        />
      )}
    </div>
  );
}
