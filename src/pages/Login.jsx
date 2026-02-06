import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    // Original template submitted to activity.html
    navigate("/activity");
  }

  const prevent = (e) => e.preventDefault();

  return (
    <>
      <div id="global-loader">
        <div className="loader-img">
          <img
            alt="Global"
            className="img-fluid"
            src="/assets/img/logo.png"
            style={{ width: 120 }}
          />
        </div>
      </div>

      {/* Main Wrapper */}
      <div className="main-wrapper">
        {/* Header */}
        <header className="header header-sticky">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg header-nav">
              <div className="navbar-header">
                <a href="#" id="mobile_btn" onClick={prevent}>
                  <span className="bar-icon">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                </a>

                <Link className="navbar-brand logo" to="/">
                  <img
                    alt="Logo"
                    className="img-fluid"
                    src="/assets/img/logo.png"
                    style={{ width: 120 }}
                  />
                </Link>
              </div>

              <div className="main-menu-wrapper">
                <div className="menu-header">
                  <Link className="menu-logo" to="/">
                    <img
                      alt="Logo"
                      className="img-fluid"
                      src="/assets/img/logo.png"
                      style={{ width: 120 }}
                    />
                  </Link>
                  <a className="menu-close" href="#" id="menu_close" onClick={prevent}>
                    <i className="fa fa-times"></i>
                  </a>
                </div>

                <ul className="main-nav">
                  <li className="active">
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/about">About Us</Link>
                  </li>
                  <li>
                    <Link to="/clubs">Clubs</Link>
                  </li>
                  <li>
                    <Link to="/events">Events</Link>
                  </li>
                  <li>
                    <Link to="/blogs">Blogs</Link>
                  </li>
                  <li>
                    <Link to="/contact-us">Contact Us</Link>
                  </li>
                  <li className="login-link">
                    <Link to="/signup">Sign Up</Link>
                  </li>
                  <li className="login-link">
                    <Link to="/login">Sign In</Link>
                  </li>
                </ul>
              </div>

              <ul className="nav header-navbar-rht">
                <li className="nav-item">
                  <div className="nav-link btn btn-white log-register">
                    <Link to="/login">
                      <span>
                        <i className="feather-users"></i>
                      </span>
                      Login
                    </Link>
                  </div>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        {/* /Header */}

        {/* about-area */}
        <section className="section pt-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-12">
                <div className="card login-card glass-card">
                  <div className="row g-0">
                    {/* Left Info Section */}
                    <div className="col-md-6 login-left d-flex flex-column justify-content-center">
                      <h2 className="text-dark">Welcome To Us!</h2>
                      <p className="mt-3 f-4 text-dark">
                        Login to access your dashboard, manage your account, and continue where you
                        left off.
                      </p>
                      <img src="/assets/img/login.png" alt="Login" />
                    </div>

                    {/* Login Form */}
                    <div className="col-md-6 login-right">
                      <h3 className="mb-4 fw-semibold">Login</h3>

                      <form onSubmit={onSubmit}>
                        <div className="mb-3">
                          <label className="form-label" htmlFor="login_email">
                            Email address
                          </label>
                          <input
                            id="login_email"
                            className="form-control"
                            placeholder="Enter your email"
                            type="email"
                            autoComplete="email"
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label" htmlFor="login_password">
                            Password
                          </label>
                          <input
                            id="login_password"
                            className="form-control"
                            placeholder="Enter your password"
                            type="password"
                            autoComplete="current-password"
                            required
                          />
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              id="remember_me"
                              type="checkbox"
                            />
                            <label className="form-check-label" htmlFor="remember_me">
                              Remember me
                            </label>
                          </div>
                          <a className="text-decoration-none" href="#" onClick={prevent}>
                            Forgot password?
                          </a>
                        </div>

                        <button className="btn btn-primary w-100 mb-3" type="submit">
                          Login
                        </button>
                      </form>

                      <div className="divider">or</div>

                      {/* Social Login */}
                      <div className="d-grid gap-2">
                        <button className="social-btn btn-danger border-0" type="button">
                          <i className="bi bi-google me-2"></i> Login with Google
                        </button>
                      </div>

                      <p className="text-center mt-4">
                        Don’t have an account?{" "}
                        <Link className="text-decoration-none fw-semibold" to="/signup">
                          Sign up
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* about-area-end */}

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            {/* Footer Top */}
            <div className="footer-top">
              <div className="row">
                <div className="col-lg-3 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">About</h4>
                    <p>
                      Club Orbit keeps you connected, informed, and in control. Whether you’re
                      managing a venue or attending one, you get a single place for events,
                      community, and updates — built to feel fast, clean and modern.
                    </p>
                  </div>
                  {/* /Footer Widget */}
                </div>

                <div className="col-lg-2 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">Quick Links</h4>
                    <ul>
                      <li>
                        <Link to="/about">About us</Link>
                      </li>
                      <li>
                        <Link to="/clubs">Clubs</Link>
                      </li>
                      <li>
                        <Link to="/events">Events</Link>
                      </li>
                      <li>
                        <Link to="/blogs">Blogs</Link>
                      </li>
                    </ul>
                  </div>
                  {/* /Footer Widget */}
                </div>

                <div className="col-lg-2 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">Support</h4>
                    <ul>
                      <li>
                        <Link to="/contact-us">Contact Us</Link>
                      </li>
                      <li>
                        <Link to="/faq">Faq</Link>
                      </li>
                      <li>
                        <Link to="/privacy-policy">Privacy Policy</Link>
                      </li>
                      <li>
                        <Link to="/terms-condition">Terms &amp; Conditions</Link>
                      </li>
                    </ul>
                  </div>
                  {/* /Footer Widget */}
                </div>

                <div className="col-lg-3 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">Contact us</h4>
                    <div className="footer-address-blk">
                      <div className="footer-call">
                        <span>Toll free Customer Care</span>
                        <p>+XX XXXXX XXXXX</p>
                      </div>
                      <div className="footer-call">
                        <span>Need Live Suppot</span>
                        <p>
                          <a
                            className="__cf_email__"
                            data-cfemail="0d697f686c607e7d627f797e4d68756c607d6168236e6260"
                            href="#"
                            onClick={prevent}
                          >
                            test@mail.com
                          </a>
                        </p>
                      </div>
                    </div>
                    <div className="social-icon">
                      <ul>
                        <li>
                          <a className="facebook" href="#" onClick={prevent}>
                            <i className="fa fa-facebook-f"></i>{" "}
                          </a>
                        </li>
                        <li>
                          <a className="twitter" href="#" onClick={prevent}>
                            <i className="fa fa-twitter"></i>{" "}
                          </a>
                        </li>
                        <li>
                          <a className="instagram" href="#" onClick={prevent}>
                            <i className="fa fa-instagram"></i>
                          </a>
                        </li>
                        <li>
                          <a className="linked-in" href="#" onClick={prevent}>
                            <i className="fa fa-linkedin-in"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  {/* /Footer Widget */}
                </div>

                <div className="col-lg-2 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h4 className="footer-title">Download</h4>
                    <ul>
                      <li>
                        <a href="#" onClick={prevent}>
                          <img alt="Apple" src="/assets/img/icons/icon-apple.svg" />
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={prevent}>
                          <img alt="Google" src="/assets/img/icons/google-icon.svg" />
                        </a>
                      </li>
                    </ul>
                  </div>
                  {/* /Footer Widget */}
                </div>
              </div>
            </div>
            {/* /Footer Top */}
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="container">
              {/* Copyright */}
              <div className="copyright">
                <div className="row align-items-center">
                  <div className="col-md-12">
                    <div className="copyright-text text-center">
                      <p className="mb-0">© 2026 Cluborbit - All rights reserved.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Copyright */}
            </div>
          </div>
          {/* /Footer Bottom */}
        </footer>
        {/* /Footer */}
      </div>
      {/* /Main Wrapper */}
    </>
  );
}
