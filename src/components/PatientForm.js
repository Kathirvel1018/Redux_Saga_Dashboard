import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SUBMIT_PATIENT_FORM, FLUSH_OFFLINE_QUEUE } from "../redux/actions";

function PatientForm() {
  const dispatch     = useDispatch();
  const offlineQueue = useSelector((s) => s.offlineQueue);
  const formStatus   = useSelector((s) => s.formStatus);

  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [form, setForm] = useState({ name: "", age: "", disease: "", doctor: "" });

  useEffect(() => {
    const goOnline  = () => { setIsOnline(true); dispatch({ type: FLUSH_OFFLINE_QUEUE }); };
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online",  goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online",  goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, [dispatch]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: SUBMIT_PATIENT_FORM, payload: form });
    setForm({ name: "", age: "", disease: "", doctor: "" });
  };

  return (
    <div className="pf-container">
      <h2 className="pf-heading">Register Patient</h2>

      <div className={`net-badge ${isOnline ? "online" : "offline"}`}>
        {isOnline ? "🟢 Online" : "🔴 Offline — form will be queued"}
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Patient Name</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Enter patient name" required />
            </div>
            <div className="form-field">
              <label className="form-label">Age</label>
              <input className="form-input" name="age" type="number" value={form.age} onChange={handleChange} placeholder="e.g. 42" required />
            </div>
            <div className="form-field">
              <label className="form-label">Disease</label>
              <input className="form-input" name="disease" value={form.disease} onChange={handleChange} placeholder="Primary diagnosis" required />
            </div>
            <div className="form-field">
              <label className="form-label">Doctor Assigned</label>
              <input className="form-input" name="doctor" value={form.doctor} onChange={handleChange} placeholder="Assigned doctor" required />
            </div>
          </div>
          <button type="submit" className="submit-btn">Register Patient</button>
        </form>
      </div>

      {formStatus === "success" && <div className="alert success">✅ Patient registered successfully!</div>}

      {offlineQueue.length > 0 && (
        <div className="queue-panel">
          <div className="queue-heading">📋 Offline Queue — {offlineQueue.length} pending</div>
          {offlineQueue.map((item, i) => (
            <div key={i} className="queue-row">
              <span className="queue-idx">#{i + 1}</span>
              <span><strong>{item.name}</strong> · {item.disease} · Age {item.age}</span>
            </div>
          ))}
          <p className="queue-note">Will auto-submit when network is restored.</p>
        </div>
      )}
    </div>
  );
}

export default PatientForm;
