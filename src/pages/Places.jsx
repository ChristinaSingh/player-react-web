import React from "react";

export default function Places() {
  return (
    <>
      <div id="global-loader">
        <div className="loader-img">
          <img alt="Global" className="img-fluid" src="/assets/img/logo.png" style={{ width: "120px" }}/>
        </div>
      </div>
      <div className="main-wrapper">
        <header className="header header-sticky">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg header-nav">
              <div className="navbar-header">
                <a href="javascript:void(0);" id="mobile_btn">
                  <span className="bar-icon">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                </a>
                <a className="navbar-brand logo" href="/">
                  <img alt="Logo" className="img-fluid" src="/assets/img/logo.png" style={{ width: "120px" }}/>
                </a>
              </div>
              <div className="main-menu-wrapper">
                <div className="menu-header">
                  <a className="menu-logo" href="/">
                    <img alt="Logo" className="img-fluid" src="/assets/img/logo.png" style={{ width: "120px" }}/>
                  </a>
                  <a className="menu-close" href="javascript:void(0);" id="menu_close">
                    <i className="fa fa-times"></i>
                  </a>
                </div>
                <ul className="main-nav">
                  <li className="active">
                    <a href="/">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/about">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="/clubs">
                      Clubs
                    </a>
                  </li>
                  <li>
                    <a href="/events">
                      Events
                    </a>
                  </li>
                  <li>
                    <a href="/blogs">
                      Blogs
                    </a>
                  </li>
                  <li>
                    <a href="/contact-us">
                      Contact Us
                    </a>
                  </li>
                  <li className="login-link">
                    <a href="/login">
                      Login
                    </a>
                  </li>
                </ul>
              </div>
              <ul className="nav header-navbar-rht logged-in">
                <li className="nav-item dropdown has-arrow logged-item">
                  <a className="dropdown-toggle nav-link" dataBsToggle="dropdown" href="#">
                    <span className="user-img">
                      <img alt="Darren Elder" className="rounded-circle" src="/assets/img/profiles/avatar-05.jpg" width="31"/>
                    </span>
                  </a>
                  <div className="dropdown-menu dropdown-menu-end">
                    <div className="user-header">
                      <div className="avatar avatar-sm">
                        <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-05.jpg"/>
                      </div>
                      <div className="user-text">
                        <h6>
                          Henriques
                        </h6>
                        <a className="text-profile mb-0" href="/user-profile">
                          Go to Profile
                        </a>
                      </div>
                    </div>
                    <p>
                      <a className="dropdown-item" href="/login">
                        Logout
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        <section className="breadcrumb breadcrumb-list mb-0">
          <span className="primary-right-round"></span>
          <div className="container">
            <ul>
              <li>
                <a href="/">
                  Home
                </a>
              </li>
              <li>
                Places
              </li>
            </ul>
          </div>
        </section>
        <div className="dashboard-section">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="dashboard-menu">
                  <ul>
                    <li>
                      <a href="/activity">
                        <img alt="Icon" src="/assets/img/icons/invoice-icon.svg"/>
                        <span>
                          Activity
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/event">
                        <img alt="Icon" src="/assets/img/icons/booking-icon.svg"/>
                        <span>
                          Events
                        </span>
                      </a>
                    </li>
                    <li>
                      <a className="active" href="/places">
                        <img alt="Icon" src="/assets/img/icons/dashboard-icon.svg"/>
                        <span>
                          Places
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/people">
                        <img alt="Icon" src="/assets/img/icons/profile-icon.svg"/>
                        <span>
                          People
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href="/user-profile">
                        <img alt="Icon" src="/assets/img/icons/chat-icon.svg"/>
                        <span>
                          Profile Setting
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content">
          <div className="container">
            <h3 className="mb-3">
              Places
            </h3>
            <div className="search-bar position-relative mb-3">
              <i className="bi bi-search search-icon"></i>
              <input className="form-control px-5" placeholder="Search places" type="text"/>
            </div>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba"/>
                  <div className="place-info">
                    <div className="place-title">
                      Indore Junction Railway
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Chhoti Gwaltoli, Indore
                    </div>
                    <div className="place-distance">
                      📍 0 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <div className="place-img">
                    No Image
                  </div>
                  <div className="place-info">
                    <div className="place-title">
                      Homeopathy Shop
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Madhumilan Square
                    </div>
                    <div className="place-distance">
                      📍 0 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1600490036275-35f7f5f68b84"/>
                  <div className="place-info">
                    <div className="place-title">
                      Tent House
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Sudama Nagar
                    </div>
                    <div className="place-distance">
                      📍 0 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <div className="place-img">
                    No Image
                  </div>
                  <div className="place-info">
                    <div className="place-title">
                      Yhhy Group Pte. Ltd.
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Singapore
                    </div>
                    <div className="place-distance">
                      📍 0 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"/>
                  <div className="place-info">
                    <div className="place-title">
                      Mos Mos Coffee
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      City Center
                    </div>
                    <div className="place-distance">
                      📍 1.2 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"/>
                  <div className="place-info">
                    <div className="place-title">
                      Hiking Trail
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Green Hills
                    </div>
                    <div className="place-distance">
                      📍 2.8 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"/>
                  <div className="place-info">
                    <div className="place-title">
                      Queen Mary Party Boat
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Riverside
                    </div>
                    <div className="place-distance">
                      📍 4.1 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="place-list-card">
                  <img className="place-img" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"/>
                  <div className="place-info">
                    <div className="place-title">
                      Niagara Falls
                    </div>
                    <div className="place-address">
                      <i className="bi bi-geo-alt-fill text-primary"></i>
                      Tourist Spot
                    </div>
                    <div className="place-distance">
                      📍 3.5 km
                    </div>
                  </div>
                  <div className="place-action">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="footer">
          <div className="container">
            <div className="footer-top">
              <div className="row">
                <div className="col-lg-3 col-md-6">
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">
                      About
                    </h4>
                    <p>
                      Club Orbit keeps you connected, informed, and in control. Whether you’re managing a venue or attending one, you get a single place for events, community, and updates — built to feel fast, clean and modern.
                    </p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6">
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">
                      Quick Links
                    </h4>
                    <ul>
                      <li>
                        <a href="/about">
                          About us
                        </a>
                      </li>
                      <li>
                        <a href="/clubs">
                          Clubs
                        </a>
                      </li>
                      <li>
                        <a href="/events">
                          Events
                        </a>
                      </li>
                      <li>
                        <a href="/blogs">
                          Blogs
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6">
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">
                      Support
                    </h4>
                    <ul>
                      <li>
                        <a href="/contact-us">
                          Contact Us
                        </a>
                      </li>
                      <li>
                        <a href="/faq">
                          Faq
                        </a>
                      </li>
                      <li>
                        <a href="/privacy-policy">
                          Privacy Policy
                        </a>
                      </li>
                      <li>
                        <a href="/terms-condition">
                          Terms & Conditions
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6">
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">
                      Contact us
                    </h4>
                    <div className="footer-address-blk">
                      <div className="footer-call">
                        <span>
                          Toll free Customer Care
                        </span>
                        <p>
                          +XX XXXXX XXXXX
                        </p>
                      </div>
                      <div className="footer-call">
                        <span>
                          Need Live Suppot
                        </span>
                        <p>
                          <a className="__cf_email__" dataCfemail="0d697f686c607e7d627f797e4d68756c607d6168236e6260" href="#">
                            test@mail.com
                          </a>
                        </p>
                      </div>
                    </div>
                    <div className="social-icon">
                      <ul>
                        <li>
                          <a className="facebook" href="javascript:void(0);">
                            <i className="fa fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a className="twitter" href="javascript:void(0);">
                            <i className="fa fa-twitter"></i>
                          </a>
                        </li>
                        <li>
                          <a className="instagram" href="javascript:void(0);">
                            <i className="fa fa-instagram"></i>
                          </a>
                        </li>
                        <li>
                          <a className="linked-in" href="javascript:void(0);">
                            <i className="fa fa-linkedin-in"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6">
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">
                      Download
                    </h4>
                    <ul>
                      <li>
                        <a href="#">
                          <img alt="Apple" src="/assets/img/icons/icon-apple.svg"/>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img alt="Google" src="/assets/img/icons/google-icon.svg"/>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="container">
              <div className="copyright">
                <div className="row align-items-center">
                  <div className="col-md-12">
                    <div className="copyright-text text-center">
                      <p className="mb-0">
                        © 2026 Cluborbit - All rights reserved.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
