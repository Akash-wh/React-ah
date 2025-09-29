import React from "react";
import Header from "../Header-main";
import Footer from "../Footer-main";
import { Outlet } from "react-router-dom";

export default function LayoutWrapper() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
