import "./Step2.css";

export default function Step2({ formData, back }) {
  return (
    <div className="card">
      <h3>Step 2: Summary</h3>

      <p><strong>Name:</strong> {formData.name}</p>
      <p><strong>Email:</strong> {formData.email}</p>

      <button onClick={back} className="secondary-btn">Back</button>
    </div>
  );
}

