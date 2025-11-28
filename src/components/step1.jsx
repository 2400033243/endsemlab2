import "./Step1.css";

export default function Step1({ formData, setFormData, next }) {
  return (
    <div className="card">
      <h3>Step 1: Enter Details</h3>

      <label>Name:</label>
      <input
        name="name"
        value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
        className="input-field"
      />

      <label>Email:</label>
      <input
        name="email"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
        className="input-field"
      />

      <button onClick={next} className="primary-btn">Next</button>
    </div>
  );
}
