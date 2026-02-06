import React from "react";

export default function ViewClub() {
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
        <div className="content">
          <div className="club-header">
            <div className="container mt-4">
              <div className="d-flex justify-content-between mb-3">
                <h3 className="fw-bold">
                  View Club
                </h3>
                <div>
                  <a className="btn btn-sm btn-primary" href="/activity">
                    <i className="bi bi-arrow-left"></i>
                    Back To Activity
                  </a>
                </div>
              </div>
              <div className="banner-box">
                <div className="club-logo">
                  Logo
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <h2 className="club-name">
                  Yhhy Group Pte. Ltd.
                </h2>
                <div className="stats-card mt-4">
                  <div className="row">
                    <div className="col stat-box">
                      <h4>
                        1
                      </h4>
                      <small>
                        Members
                      </small>
                    </div>
                    <div className="col stat-box">
                      <h4>
                        0
                      </h4>
                      <small>
                        Past Events
                      </small>
                    </div>
                    <div className="col stat-box">
                      <h4>
                        0
                      </h4>
                      <small>
                        Upcoming
                      </small>
                    </div>
                  </div>
                </div>
                <div className="row text-center mt-4 g-3">
                  <div className="col">
                    <div className="action-btn">
                      <i className="bi bi-person-plus"></i>
                    </div>
                    <small>
                      Add Group
                    </small>
                  </div>
                  <div className="col">
                    <div className="action-btn">
                      <i className="bi bi-chat-dots"></i>
                    </div>
                    <small>
                      Chat
                    </small>
                  </div>
                  <div className="col">
                    <div className="action-btn">
                      <i className="bi bi-share"></i>
                    </div>
                    <small>
                      Share
                    </small>
                  </div>
                  <div className="col">
                    <div className="action-btn">
                      <i className="bi bi-file-earmark-pdf"></i>
                    </div>
                    <small>
                      PDF
                    </small>
                  </div>
                </div>
                <div className="section-card mt-4">
                  <h5 className="fw-bold mb-3">
                    About
                  </h5>
                  <p className="text-muted">
                    Yhhy Group Pte. Ltd. stands at the intersection of innovation and responsibility, delivering integrated lifestyle, hospitality, and property solutions across Asia...
                  </p>
                  <button className="btn btn-outline-secondary rounded-pill btn-sm">
                    More
                  </button>
                </div>
                <div className="section-card d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-3">
                    <i className="bi bi-people fs-4 text-warning"></i>
                    <span className="fw-semibold">
                      Members
                    </span>
                  </div>
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="section-card map-box mt-3">
                  <h4 className="mb-3">
                    Location Map
                  </h4>
                  <iframe src="https://maps.google.com/maps?q=Singapore&t=&z=12&ie=UTF8&iwloc=&output=embed"></iframe>
                  <p className="mt-3 mb-0">
                    <i className="bi bi-geo-alt text-warning"></i>
                    8 Kaki Bukit Rd 2, #02 16, Singapore 417841
                  </p>
                </div>
                <div className="section-card">
                  <h4 className="mb-3">
                    Activities
                  </h4>
                  <div className="d-flex flex-wrap gap-2">
                    <div className="tag">
                      summer camps
                    </div>
                    <div className="tag">
                      fitness
                    </div>
                    <div className="tag">
                      hiking
                    </div>
                    <div className="tag">
                      art classes
                    </div>
                    <div className="tag">
                      tennis
                    </div>
                    <div className="tag">
                      cooking classes
                    </div>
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
