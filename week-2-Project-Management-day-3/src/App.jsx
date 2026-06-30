// src/App.jsx
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./components/pages/Dashboard";
import Login from "./components/pages/Login";
import ProjectsPage from "./components/pages/ProjectPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/leads" element={<div className="p-6"><h1 className="text-2xl">Leads Page</h1></div>} />
          <Route path="/team" element={<div className="p-6"><h1 className="text-2xl">Team Page</h1></div>} />
          <Route path="/docs" element={<div className="p-6"><h1 className="text-2xl">Docs Page</h1></div>} />
          <Route path="/help" element={<div className="p-6"><h1 className="text-2xl">Help Page</h1></div>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;