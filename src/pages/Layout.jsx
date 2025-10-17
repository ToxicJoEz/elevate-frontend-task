import React from "react";
import Navbar from "@/components/Navbar";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

export default function Layout() {
  return (
    <div className="Layout ">
      <div className="page-content">
        <Navbar />
        <main>
          <Outlet />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3500,
            }}
          />
        </main>
      </div>
    </div>
  );
}
