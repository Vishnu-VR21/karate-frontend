import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="h-screen overflow-hidden bg-[#f4f0e7] text-[#181715]">
      <AdminNavbar
        toggleSidebar={toggleSidebar}
        sidebarOpen={sidebarOpen}
      />

      <div className="relative flex h-[calc(100vh-4rem)] min-h-0">
        <div
          className={`fixed inset-0 top-16 z-40 bg-[#181715]/40 transition-opacity duration-300 md:hidden ${
            sidebarOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          onClick={closeSidebar}
        />

        <div
          className={`fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] transform transition-transform duration-300 ease-in-out md:static md:z-auto md:block md:translate-x-0 ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }`}
        >
          <AdminSidebar />
        </div>

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
          <div className="min-h-full p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}