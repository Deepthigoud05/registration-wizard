function ProgressBar({ step }) {
  const progress = (step / 3) * 100;

  return (
    <div>
      <p className="step-text">Step {step} of 3</p>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;