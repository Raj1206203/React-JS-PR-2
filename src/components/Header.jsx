import React from "react";
import './Header.css'

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg  position-fixed top-0 start-0 end-0 z-1 ">
      <div className="container ">
        <a className="navbar-brand fs-3 fw-bold  text-white " href="javascript:void(0)">
          Coffee
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fs-5 fw-medium " >
            <li className="nav-item ">
              <a className="nav-link text-white"  href="javascript:void(0)">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="javascript:void(0)">
                Menu
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="javascript:void(0)">
                Reviews
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
