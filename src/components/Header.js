import { Link } from "react-router-dom";
import "./Header.css";

const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

const Header = () => {
  return (
    <nav className="navbar">
      <div className="logo">My Dashboard</div>

      <ul className="nav-links">
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/onboard-form">Onboard Form</Link>
        </li>
        <li>
          <Link to="/onboard-data">Onboard Data</Link>
        </li>        
      </ul>
      <button className="btn btn-danger mt-3" onClick={logout}>
        Logout
      </button>
    </nav>
  );
};

export default Header;
