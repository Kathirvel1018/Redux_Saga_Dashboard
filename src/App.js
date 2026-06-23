import { useState } from "react";
import "./App.css";
import PatientList    from "./components/PatientList";
import PatientForm    from "./components/PatientForm";
import PatientDetails from "./components/PatientDetails";

function App() {
  const [activeTab,       setActiveTab]       = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);

  const handleSelectPatient = (id) => {
    setSelectedPatient(id);
    setActiveTab("list");
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="header-title"> Healthcare Doctor Dashboard</h1>
          <p className="header-subtitle">Hospital Management System — Redux Saga</p>
        </div>
        <nav className="nav">
          <button
            className={`tab-btn ${activeTab === "list" ? "active" : ""}`}
            onClick={() => { setActiveTab("list"); setSelectedPatient(null); }}
          >
            Patient List
          </button>
          <button
            className={`tab-btn ${activeTab === "form" ? "active" : ""}`}
            onClick={() => { setActiveTab("form"); setSelectedPatient(null); }}
          >
            ➕ Register Patient
          </button>
        </nav>
      </header>

      <main className="main">
        {activeTab === "list" && !selectedPatient && (
          <PatientList onSelectPatient={handleSelectPatient} />
        )}
        {activeTab === "list" && selectedPatient && (
          <PatientDetails patientId={selectedPatient} onBack={() => setSelectedPatient(null)} />
        )}
        {activeTab === "form" && <PatientForm />}
      </main>

      <footer className="footer">
        Task 017 · React + Redux + Redux-Saga · Healthcare Dashboard
      </footer>
    </div>
  );
}

export default App;
