// src/components/layout/Layout.jsx
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout() {
  // Check if user is logged in
  const user = localStorage.getItem('user');
  
  useEffect(() => {
    console.log('Layout rendered, user:', user);
  }, [user]);

  // If no user, redirect to login
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;