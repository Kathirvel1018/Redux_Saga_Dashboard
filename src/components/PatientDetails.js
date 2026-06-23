import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FETCH_PATIENT_DETAILS, CLEAR_PATIENT_DETAILS } from "../redux/actions";

function PatientDetails({ patientId, onBack }) {
  const dispatch       = useDispatch();
  const currentPatient = useSelector((s) => s.currentPatient);
  const loading        = useSelector((s) => s.loading);

  useEffect(() => {
    dispatch({ type: FETCH_PATIENT_DETAILS, payload: patientId });
    return () => { dispatch({ type: CLEAR_PATIENT_DETAILS }); };
  }, [patientId, dispatch]);

  return (
    <div className="pd-container">
      <button className="back-btn" onClick={onBack}>← Back to Patient List</button>
      <h2 className="pd-heading">Patient Details</h2>

      {loading && <p className="pd-loading"><span className="spinner" /> Loading details…</p>}

      {currentPatient && (
        <div className="detail-card">
          <div className="detail-card-header">
            <div className="detail-avatar">{currentPatient.name.charAt(0)}</div>
            <div>
              <div className="detail-name">{currentPatient.name}</div>
              <div className="detail-id">Patient ID #{patientId}</div>
            </div>
          </div>
          <table className="detail-table">
            <tbody>
              {[
                ["Name",    currentPatient.name],
                ["Email",   currentPatient.email],
                ["Phone",   currentPatient.phone],
                ["Website", currentPatient.website],
                ["Company", currentPatient.company?.name],
                ["City",    currentPatient.address?.city],
              ].map(([label, value]) => (
                <tr key={label} className="detail-row">
                  <td className="detail-label">{label}</td>
                  <td className="detail-value">{value || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PatientDetails;
