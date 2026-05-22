function Step3({ formData, setStep, setSubmitted }) {

  const handleSubmit = () => {
    console.log(formData);
    setSubmitted(true);
  };

  return (
    <div>
      <h2>Review & Submit</h2>

      <div className="summary">

        <p>
          <strong>First Name:</strong> {formData.firstName}
        </p>

        <p>
          <strong>Last Name:</strong> {formData.lastName}
        </p>

        <p>
          <strong>Date of Birth:</strong> {formData.dob}
        </p>

        <p>
          <strong>Email:</strong> {formData.email}
        </p>

      </div>

      <div className="button-group">

        <button onClick={() => setStep(2)}>
          Back
        </button>

        <button onClick={handleSubmit}>
          Submit
        </button>

      </div>
    </div>
  );
}

export default Step3;