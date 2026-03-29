import { Outlet } from "react-router-dom";
// import Navbar from "@/components/common/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      {/* <Navbar /> */}

      {/* Page Content */}
      <main className="p-4 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
