import Footer_prop from "./components/footer";
import Logo from "./assets/Biobox-Pharma 2.png";

import Facebook from "./assets/Symbol (1).png";
import Twitter from "./assets/Symbol (2).png";
import Instagram from "./assets/Symbol (3).png";
import Linkedin from "./assets/Symbol (4).png";
function Footer() {
  const so = [
    {
      icon_image: Facebook,
      icon_link: "/",
    },
    {
      icon_image: Twitter,
      icon_link: "/",
    },
    {
      icon_image: Instagram,
      icon_link: "/",
    },
    {
      icon_image: Linkedin,
      icon_link: "/",
    },
  ];
  const cat_links = [
    {
      link_name: "About Us",
      link_url: "/about",
    },
    {
      link_name: "Our Products",
      link_url: "/all",
    },
    {
      link_name: "Our Services",
      link_url: "/services",
    },
    {
      link_name: "Contact Us",
      link_url: "/contact",
    },
  ];
  const pol_links = [
    {
      link_name: "Shipping Policy",
      link_url: "/shipping-policy",
    },
    {
      link_name: "Return Policy",
      link_url: "/return-policy",
    },
    {
      link_name: "Privacy Policy",
      link_url: "/privacy-policy",
    },
    {
      link_name: "Terms of Service",
      link_url: "/terms-of-service",
    },
  ];

  return (
    <>
      <Footer_prop
        b_image={Logo}
        b_description="BioBox Pharma for high-quality, affordable, and innovative pharmaceutical products manufactured in WHO-GMP-certified facilities. We offer monopoly-based PCD franchise opportunities."
        social_icon={so}
        link_title="Quick Links"
        link_list={cat_links}
        policy_title="Categories"
        policy_list={pol_links}
      />
    </>
  );
}

export default Footer;
