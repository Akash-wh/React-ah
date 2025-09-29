import React from "react";
import ProductType from "../components/product-type";

import p_img1 from "./assets/assets/Group 18.png";
import p_img2 from "./assets/assets/Group 19.png";
import p_img3 from "./assets/assets/Group 20.png";
import p_img4 from "./assets/assets/Group 21.png";
import p_img5 from "./assets/assets/Group 22.png";
import p_img6 from "./assets/assets/Group 23.png";
import p_img7 from "./assets/assets/Group 24.png";
import p_img8 from "./assets/assets/Group 25.png";
import AboutBanner from "./AboutUs/banner";

import CeoBanner from "../assets/ceo.webp";
import MeetCeo from "./AboutUs/MeetCeo";
import Crud from "./AboutUs/Crud";

export default function About() {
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

  return (
    <div>
      <AboutBanner image={p_img1} />

      <MeetCeo
        image={p_img4}
        tag="Meet Our CEO"
        heading="Mr. Gulshan Rawat"
        description="BioBox, an ISO 9001-certified company, is led by Mr. Gulshan Rawat (Managing Director), who brings over 24 years of expertise in the pharmaceutical industry. Under his guidance, we have emerged as a prominent player in this highly competitive sector, driven by a commitment to quality and excellence in delivering the best products to our clients. As a , our diverse product portfolio spans key therapeutic areas, including anti-infectives, nutritional supplements, gastrointestinal health, pain management, cardiovascular and diabetes care, dermatology, urology , and the central nervous system (CNS)."
      />
      <ProductType
        heading="Benefits Of Partner With Us"
        description="Partner with Biobox and enjoy exclusive monopoly rights, comprehensive marketing support, free gifts for doctors, and 24/7 customer assistance to boost your pharmaceutical business."
        images={product_images}
      />

      {/* <Crud label="Add Name" button="Submit" /> */}
    </div>
  );
}
