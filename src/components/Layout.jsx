import { Outlet } from "react-router-dom";

import Cart from "./Cart";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Navbar />
        <Outlet />
      </div>
      <Cart />
    </div>
  );
}

export default Layout;
