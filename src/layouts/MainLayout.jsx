import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div>
      <header className="bg-base-100 shadow-sm mb-6">
        <Navbar />
      </header>
      <Outlet></Outlet>
    </div>
  );
};

export default MainLayout;
