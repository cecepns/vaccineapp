import React from 'react';
import { Routes, Route, useSearchParams } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PatientForm from './pages/PatientForm';
import PatientView from './pages/PatientView';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

const HomeOrPatientView = () => {
  const [searchParams] = useSearchParams();
  if (searchParams.has('t')) {
    return <PatientView />;
  }
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Root route: public PatientView when ?t=... is present, otherwise protected Dashboard */}
        <Route index element={<HomeOrPatientView />} />

        {/* Public routes */}
        <Route path="login" element={<Login />} />
        <Route path="pasien/:slug" element={<PatientView />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="add-patient" element={<PatientForm />} />
          <Route path="edit-patient/:id" element={<PatientForm />} />
        </Route>

        {/* 404 route */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;