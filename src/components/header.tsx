import { NavLink } from "react-router-dom";

interface Props {
  logo: String;
  btn_text: String;
  btn_link: String;
  header_menu: {
    link_name: String;
    link_url: String;
  }[];
}

function Header_prop({ logo, btn_text, btn_link, header_menu }: Props) {
  return (
    <>
      <div className="container">
        <div className="header-all-content grid-rows-3">
          <div className="header-logo-main">
            <NavLink to="/">
              <img src={logo as string} height="" width=""></img>
            </NavLink>
          </div>
          <ul className="header-menu-main flex  justify-between">
            {header_menu.map((item, index) => (
              <li className="header-single-item" key={index}>
                <NavLink
                  to={item.link_url as string}
                  className={({ isActive }) =>
                    isActive ? "active_ah" : "link_ah"
                  }
                >
                  <span>{item.link_name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header-support-btn">
            <NavLink to={btn_link as string}>
              <span className="support-ah">{btn_text}</span>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header_prop;
