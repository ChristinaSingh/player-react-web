import React from "react";

export default function Signup() {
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
                    <a href="/signup">
                      Sign Up
                    </a>
                  </li>
                  <li className="login-link">
                    <a href="/login">
                      Sign In
                    </a>
                  </li>
                </ul>
              </div>
              <ul className="nav header-navbar-rht">
                <li className="nav-item">
                  <div className="nav-link btn btn-white log-register">
                    <a href="/login">
                      <span>
                        <i className="feather-users"></i>
                      </span>
                      Login
                    </a>
                  </div>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        <section className="section pt-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-12">
                <div className="card login-card glass-card">
                  <div className="row g-0">
                    <div className="col-md-6 login-left d-flex flex-column justify-content-center">
                      <h2 className="text-dark">
                        Welcome To Us!
                      </h2>
                      <p className="mt-3 f-4 text-dark">
                        Create your account to access your dashboard, manage your account, and continue where you left off.
                      </p>
                      <img src="/assets/img/login.png"/>
                    </div>
                    <div className="col-md-6 login-right">
                      <h3 className="mb-4 fw-semibold">
                        Sign Up
                      </h3>
                      <form action="activity.html">
                        <div className="mb-3">
                          <label className="form-label">
                            Email address
                          </label>
                          <input className="form-control" placeholder="Enter your email" type="email"/>
                        </div>
                        <div className="row">
                          <div className="mb-3 col-lg-6">
                            <label className="form-label">
                              First name
                            </label>
                            <input className="form-control" placeholder="First Name" type="text"/>
                          </div>
                          <div className="mb-3 col-lg-6">
                            <label className="form-label">
                              Last name
                            </label>
                            <input className="form-control" placeholder="First Name" type="text"/>
                          </div>
                        </div>
                        <div className="row">
                          <div className="mb-3 col-lg-6">
                            <label className="form-label">
                              Password
                            </label>
                            <input className="form-control" placeholder="Enter your password" type="password"/>
                          </div>
                          <div className="mb-3 col-lg-6">
                            <label className="form-label">
                              Confirm Password
                            </label>
                            <input className="form-control" placeholder="Confirm password" type="password"/>
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">
                            Gender
                          </label>
                          <select className="form-control">
                            <option>
                              Male
                            </option>
                            <option>
                              Female
                            </option>
                          </select>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <div className="form-check">
                            <input className="form-check-input" type="checkbox"/>
                            <label className="form-check-label">
                              I Accepts
                              <a href="#">
                                terms and condition
                              </a>
                            </label>
                          </div>
                        </div>
                        <button className="btn btn-primary w-100 mb-3" type="submit">
                          Sign Up
                        </button>
                      </form>
                      <div className="divider">
                        or
                      </div>
                      <div className="d-grid gap-2">
                        <button className="social-btn btn-danger border-0">
                          <i className="bi bi-google me-2"></i>
                          Signup with Google
                        </button>
                      </div>
                      <p className="text-center mt-4">
                        If you have an account.
                        <a className="text-decoration-none fw-semibold" href="/login">
                          Login
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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
