import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import all pages
import HomePage from "./pages/HomePage";
import CitizenLoginPage from "./pages/CitizenLoginPage";
import CitizenRegisterPage from "./pages/CitizenRegisterPage";
import DoctorLoginPage from "./pages/DoctorLoginpage";
import NewRegistrationPage from "./pages/NewRegistrationPage";
import UpdateRecordPage from "./pages/UpdateRecordPage";
import ViewRecordPage from "./pages/ViewRecordPage";
import CitizenPage from "./pages/CitizenPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/citizen-login" element={<CitizenLoginPage />} />
        <Route path="/citizen-register" element={<CitizenRegisterPage />} />
        <Route path="/doctor-login" element={<DoctorLoginPage />} />
        <Route path="/new-registration" element={<NewRegistrationPage />} />
        <Route path="/update-record" element={<UpdateRecordPage />} />
        <Route path="/view-record" element={<ViewRecordPage />} />
        <Route path="/citizen-page" element={<CitizenPage />} />
      </Routes>
    </Router>
  );
}

export default App;
