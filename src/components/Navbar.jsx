import { useState } from "react";
import { Link } from "react-router-dom";
import { MenuItems } from "./MenuItems";
import "./NavbarStyles.css";

function Navbar() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(!clicked);
  };

  const closeMenu = () => {
    setClicked(false);
  };

  return (
    <nav className="NavbarItems">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        Trippy
      </Link>

      <div className="menu-icons" onClick={handleClick}>
        <i className={clicked ? "fas fa-times" : "fas fa-bars"}></i>
      </div>

      <ul className={clicked ? "nav-menu active" : "nav-menu"}>
        {MenuItems.map((item, index) => (
          <li key={index}>
            <Link
              className={item.cName}
              to={item.url}
              onClick={closeMenu}
            >
              {item.icon ? <i className={item.icon}></i> : null}
              {item.title}
            </Link>
          </li>
        ))}
        <li>
          <Link className="nav-signup" to="/contact" onClick={closeMenu}>
            Sign Up
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
