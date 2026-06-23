import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FETCH_PATIENTS, SET_PAGE } from "../redux/actions";

const PER_PAGE = 5;

function PatientList({ onSelectPatient }) {
  const dispatch    = useDispatch();
  const patients    = useSelector((s) => s.patients);
  const currentPage = useSelector((s) => s.currentPage);
  const loading     = useSelector((s) => s.loading);
  const error       = useSelector((s) => s.error);

  useEffect(() => {
    dispatch({ type: FETCH_PATIENTS });
  }, [dispatch]);

  const totalPages = Math.ceil(patients.length / PER_PAGE);
  const start      = (currentPage - 1) * PER_PAGE;
  const visible    = patients.slice(start, start + PER_PAGE);

  if (loading) return <p className="pl-loading"><span className="spinner" /> Loading patients…</p>;
  if (error)   return <p className="pl-error">{error}</p>;

  return (
    <div className="pl-container">
      <div className="pl-header">
        <h2 className="pl-heading">Patient List</h2>
        <span className="pl-cache-badge">📦 {patients.length} cached in Redux</span>
      </div>
      <p className="pl-hint">
        Showing <strong>{visible.length}</strong> of <strong>{patients.length}</strong> patients
      </p>

      {visible.map((p) => (
        <div key={p.id} className="patient-card" onClick={() => onSelectPatient(p.id)}>
          <div className="patient-card-left">
            <div className="patient-avatar">{p.name.charAt(0)}</div>
            <div>
              <div className="patient-name">{p.name}</div>
              <div className="patient-meta">{p.email}</div>
              <div className="patient-meta">{p.phone}</div>
            </div>
          </div>
          <span className="view-btn">View Details →</span>
        </div>
      ))}

      <div className="pagination">
        <button
          className="page-btn"
          onClick={() => dispatch({ type: SET_PAGE, payload: currentPage - 1 })}
          disabled={currentPage === 1}
        >
          ← Prev
        </button>
        <span className="page-info">Page {currentPage} / {totalPages}</span>
        <button
          className="page-btn"
          onClick={() => dispatch({ type: SET_PAGE, payload: currentPage + 1 })}
          disabled={currentPage >= totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default PatientList;
