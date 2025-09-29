import { useState } from "react";
import banner from "./assets/Banner 1 (1).png";
import img1 from "./assets/Container (1).png";
import img2 from "./assets/Container (2).png";
import img3 from "./assets/Container (3).png";
import img4 from "./assets/Container (4).png";
import img5 from "./assets/Container (5).png";
import aboutimg from "./assets/Group 37178.png";
import noteimg from "./assets/aboutbg.webp";

import p_img1 from "./assets/Group 18.png";
import p_img2 from "./assets/Group 19.png";
import p_img3 from "./assets/Group 20.png";
import p_img4 from "./assets/Group 21.png";
import p_img5 from "./assets/Group 22.png";
import p_img6 from "./assets/Group 23.png";
import p_img7 from "./assets/Group 24.png";
import p_img8 from "./assets/Group 25.png";

import b_img1 from "./assets/Group 27.png";
import b_img2 from "./assets/Group 28.png";
import b_img3 from "./assets/Group 31.png";

import c_img1 from "./assets/Group 33.png";
import c_img2 from "./assets/Group 37.png";
import c_img3 from "./assets/Group 37179.png";
import c_img4 from "./assets/Group 37180.png";
import c_img5 from "./assets/Group 37181.png";
import c_img6 from "./assets/ah.png";

import bus_img from "./assets/Group 37183.png";
import bus_icon1 from "./assets/Vector (2).png";
import bus_icon2 from "./assets/Vector (3).png";

import "./App.css";
import Hero from "./hero-banner";
import Cards from "./components/grid-card";
import AboutCard from "./components/about-flex";

import ProductType from "./components/product-type";
import ChooseUs from "./components/choose-us";
import Certificate from "./components/certifications";
import BusinessOpp from "./components/business-opportunity";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Footer from "./Footer-main";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Products from "./Pages/Products";
import Contact from "./Pages/Contact";
import LayoutWrapper from "./components/LayoutWrapper";
import Home from "./Pages/Home";
import Error from "./components/Error";

export function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <LayoutWrapper />,
      errorElement: <Error />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/services",
          element: <Services />,
        },
        {
          path: "/all",
          element: <Products />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  return (
    <>
      <div>
        <RouterProvider router={router} />
      </div>
    </>
  );
}
