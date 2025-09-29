import Header_prop from "./components/header";

import Logo from "./assets/Biobox-Pharma 2.png";

function Header() {
  const header_menu = [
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
  return (
    <>
      <Header_prop
        logo={Logo}
        header_menu={header_menu}
        btn_link="/"
        btn_text="82638 85578"
      />
    </>
  );
}

export default Header;
