import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();
  const isPatientDetail = location.pathname.startsWith('/pasien/');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {!isPatientDetail && <Navbar />}
      <main className="flex-grow w-full">
        <Outlet />
      </main>
      {!isPatientDetail && <Footer />}
    </div>
  );
};

export default Layout;