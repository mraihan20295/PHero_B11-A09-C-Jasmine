import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen  flex flex-col">
      <header className="bg-base-100 shadow-sm mb-6">
        <Navbar />
      </header>
      <main className="relative grow">
        <Outlet></Outlet>
      </main>
      <div className="bg-base-200">
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
