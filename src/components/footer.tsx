import { NavLink } from "react-router-dom";

interface Props {
  b_image: String;
  b_description: String;
  link_title: String;
  policy_title: String;
  social_icon: {
    icon_image: String;
    icon_link: String;
  }[];
  link_list: {
    link_name: String;
    link_url: String;
  }[];
  policy_list: {
    link_name: String;
    link_url: String;
  }[];
}

function Footer_prop({
  b_image,
  b_description,
  link_title,
  policy_title,
  social_icon,
  link_list,
  policy_list,
}: Props) {
  return (
    <>
      <footer className="container">
        <div className="footer-all-content row row-cols-4">
          <div className="footer-img-cont-main text-red">
            <div className="footer-img">
              <NavLink to="/">
                <img src={b_image as string} height="" width=""></img>
              </NavLink>
            </div>
            <div className="footer-description">
              <p>{b_description}</p>
            </div>
            <div className="social-links-all row row-cols-4 pl-4">
              {social_icon.map((social, index) => (
                <div className="single-link" key={index}>
                  <NavLink to={social.icon_link as string}>
                    <img
                      src={social.icon_image as string}
                      height=""
                      width=""
                    ></img>
                  </NavLink>
                </div>
              ))}
            </div>
          </div>
          <div className="categories-links-all">
            <h2>{link_title}</h2>
            <ul className="cat-links-all  text-green-400">
              {link_list.map((cat_link, index) => (
                <li className="cat-single-link" key={index}>
                  <NavLink to={cat_link.link_url as string}>
                    <span>{cat_link.link_name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="categories-links-all">
            <h2>{policy_title}</h2>
            <ul className="cat-links-all">
              {policy_list.map((pol_link, index) => (
                <li className="cat-single-link" key={index}>
                  <NavLink to={pol_link.link_url as string}>
                    <span>{pol_link.link_name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer_prop;
