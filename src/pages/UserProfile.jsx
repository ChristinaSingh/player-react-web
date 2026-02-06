import React from "react";

export default function UserProfile() {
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
                User Profile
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
                      <a href="/places">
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
                      <a className="active" href="/user-profile">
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
            <div className="coach-court-list profile-court-list">
              <ul className="nav">
                <li>
                  <a className="active" href="/user-profile">
                    Profile
                  </a>
                </li>
                <li>
                  <a href="/user-setting-password">
                    Change Password
                  </a>
                </li>
              </ul>
            </div>
            <div className="row">
              <div className="col-sm-12">
                <div className="profile-detail-group">
                  <div className="card">
                    <form>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="file-upload-text">
                            <div className="file-upload">
                              <img alt="Upload" className="img-fluid" src="/assets/img/icons/img-icon.svg"/>
                              <p>
                                Upload Photo
                              </p>
                              <span>
                                <i className="feather-edit-3"></i>
                                <input id="file-input" type="file"/>
                              </span>
                            </div>
                            <h5>
                              Upload a logo with a minimum size of 150 * 150 pixels (JPG, PNG, SVG).
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space">
                            <label className="form-label">
                              Name
                            </label>
                            <input className="form-control" id="name" placeholder="Enter Name" type="text"/>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space">
                            <label className="form-label">
                              Email
                            </label>
                            <input className="form-control" id="email" placeholder="Enter Email Address" type="email"/>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space">
                            <label className="form-label">
                              Phone Number
                            </label>
                            <input className="form-control" id="phone" placeholder="Enter Phone Number" type="text"/>
                          </div>
                        </div>
                        <div className="col-lg-12 col-md-12">
                          <div className="info-about">
                            <label className="form-label" htmlFor="comments">
                              Information about You
                            </label>
                            <textarea className="form-control" id="comments" placeholder="About" rows="3"></textarea>
                          </div>
                        </div>
                        <div className="address-form-head">
                          <h4>
                            Address
                          </h4>
                        </div>
                        <div className="col-lg-12 col-md-12">
                          <div className="input-space">
                            <label className="form-label">
                              Address
                            </label>
                            <input className="form-control" id="address" placeholder="Enter Address" type="text"/>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space">
                            <label className="form-label">
                              State
                            </label>
                            <input className="form-control" id="state" placeholder="Enter State" type="text"/>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space">
                            <label className="form-label">
                              City
                            </label>
                            <input className="form-control" id="city" placeholder="Enter City" type="text"/>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                          <div className="input-space">
                            <label className="form-label">
                              Country
                            </label>
                            <select className="select">
                              <option>
                                Country
                              </option>
                              <option>
                                Texas
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="input-space mb-0">
                            <label className="form-label">
                              Zipcode
                            </label>
                            <input className="form-control" id="zipcode" placeholder="Enter Zipcode" type="text"/>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="save-changes text-end">
                    <a className="btn btn-primary reset-profile" href="javascript:;">
                      Reset
                    </a>
                    <a className="btn btn-secondary save-profile" href="javascript:;">
                      Save Change
                    </a>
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
