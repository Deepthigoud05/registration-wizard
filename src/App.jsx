import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import ProgressBar from "./components/ProgressBar";
import Success from "./components/Success";
import "./index.css";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
   const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return <Success />;
  }

  return (
    <div className="container">
      <div className="card">
        <ProgressBar step={step} />

        {step === 1 && (
          <Step1
            formData={formData}
            setFormData={setFormData}
            setStep={setStep}
          />
        )}

        {step === 2 && (
          <Step2
          formData={formData}
            setFormData={setFormData}
            setStep={setStep}
          />
        )}

        {step === 3 && (
          <Step3
            formData={formData}
            setStep={setStep}
            setSubmitted={setSubmitted}
          />
        )}
      </div>
    </div>
  );
}

export default App;