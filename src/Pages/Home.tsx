import React from "react";
import Hero from "../hero-banner";
import Cards from "../components/grid-card";
import ProductType from "../components/product-type";
import ChooseUs from "../components/choose-us";
import Certificate from "../components/certifications";
import BusinessOpp from "../components/business-opportunity";
import AboutCard from "../components/about-flex";

// import files

import banner from "./assets/assets/Banner 1 (1).png";

import img1 from "./assets/assets/Container (1).png";
import img2 from "./assets/assets/Container (2).png";
import img3 from "./assets/assets/Container (3).png";
import img4 from "./assets/assets/Container (4).png";
import img5 from "./assets/assets/Container (5).png";
import aboutimg from "./assets/assets/Group 37178.png";
import noteimg from "./assets/assets/aboutbg.webp";

import p_img1 from "./assets/assets/Group 18.png";
import p_img2 from "./assets/assets/Group 19.png";
import p_img3 from "./assets/assets/Group 20.png";
import p_img4 from "./assets/assets/Group 21.png";
import p_img5 from "./assets/assets/Group 22.png";
import p_img6 from "./assets/assets/Group 23.png";
import p_img7 from "./assets/assets/Group 24.png";
import p_img8 from "./assets/assets/Group 25.png";

import b_img1 from "./assets/assets/Group 27.png";
import b_img2 from "./assets/assets/Group 28.png";
import b_img3 from "./assets/assets/Group 31.png";

import c_img1 from "./assets/assets/Group 33.png";
import c_img2 from "./assets/assets/Group 37.png";
import c_img3 from "./assets/assets/Group 37179.png";
import c_img4 from "./assets/assets/Group 37180.png";
import c_img5 from "./assets/assets/Group 37181.png";
import c_img6 from "./assets/assets/ah.png";

import bus_img from "./assets/assets/Group 37183.png";
import bus_icon1 from "./assets/assets/Vector (2).png";
import bus_icon2 from "../assets/Group 18.png";

export default function Home() {
  const images = [img1, img2, img3, img4, img5];

  const bullets = [
    "High-Quality Products",
    "Marketing & Promotional Support",
    "Third-Party Manufacturing",
    "Monopoly Rights",
    "Affordable Pricing",
  ];

  const product_images = [
    p_img1,
    p_img2,
    p_img3,
    p_img4,
    p_img5,
    p_img6,
    p_img7,
    p_img8,
  ];

  const choose_images = [b_img1, b_img2, b_img3];

  const cer_images = [c_img1, c_img2, c_img3, c_img4, c_img5, c_img6];

  const icon_ah = [
    {
      icon: bus_icon1,
      i_text: "Patient Centered Care",
      i_description:
        "We work day and night to solve the problems that can help them move forward for those who is seeking answers!",
    },

    {
      icon: bus_icon2,
      i_text: "Quality Improvement",
      i_description:
        "Our team typically processes High Quality Standard Product Innovation.",
    },
  ];

  return (
    <div>
      <Hero image={banner} />

      <Cards
        heading="Product Categories"
        description="From everyday health concerns to complex therapeutic needs, our product categories are designed to deliver trust and results. Covering General, Cardiac, Diabetic, Gynae, Ortho & more – we ensure complete care under one trusted name."
        images={images}
      />

      <AboutCard
        image={aboutimg}
        heading="About Us"
        description="Biobox Pharma, emphasizing its mission to provide high-quality pharmaceutical products and its dedication to improving healthcare outcomes."
        bullets={bullets}
        note_image={noteimg}
        note_text="While we believe we are more than just numbers, the depth of our laboratories is pretty impressive."
      />

      <ProductType
        heading="Product Types"
        description="Our Products Reflect Our Promise of Purity. Crafted with Care, Backed by Science. Trusted by Professionals, Preferred by Patients."
        images={product_images}
      />

      <ChooseUs
        heading="Why Choose Us"
        description="Choose BioBox Pharma for high-quality, affordable, and innovative pharmaceutical products manufactured in WHO-GMP-certified facilities. We offer monopoly-based PCD franchise opportunities."
        b_images={choose_images}
      />

      <Certificate
        heading="Our Certification"
        description="Our Product Manufactured At International Standard, Plant Have All Certification Required To Match International Standard."
        c_images={cer_images}
      />

      <BusinessOpp
        heading="PCD Business Opportunity"
        description="Partner with Biobox Pharma and unlock growth opportunities with our PCD Pharma Franchise. Get exclusive monopoly rights, premium quality products, and unmatched support to help you build a successful pharma business."
        image={bus_img}
        icon={icon_ah}
      />
    </div>
  );
}
