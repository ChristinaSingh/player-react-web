import React from "react";

export default function Home() {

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
      <a className="menu-close" href="javascript:void(0);" id="menu_close"> <i className="fa fa-times"></i></a>
      </div>
      <ul className="main-nav">
      <li className="active"><a href="/">Home</a></li>
      <li><a href="/about">About Us</a></li>
      <li><a href="/clubs">Clubs</a></li>
      <li><a href="/events">Events</a></li>
      <li><a href="/blogs">Blogs</a></li>
      <li><a href="/contact-us">Contact Us</a></li>
      <li className="login-link">
      <a href="/signup">Sign Up</a>
      </li>
      <li className="login-link">
      <a href="/login">Sign In</a>
      </li>
      </ul>
      </div>
      <ul className="nav header-navbar-rht">
      <li className="nav-item">
      <div className="nav-link btn btn-white log-register">
      <a href="/login"><span><i className="feather-users"></i></span>Login</a>
      </div>
      </li>
      </ul>
      </nav>
      </div>
      </header>
      <section className="hero">
      <div className="bg-overlay">
      <div className="container">
      <div className="row align-items-center min-vh-100">
      <div className="col-lg-8 hero-left">
      <img className="mb-4 pt-5" src="/assets/img/logo.png" style={{ width: "180px" }}/>
      <h1>
                Your gateway to events, members,<br/>
                and real-time discovery.
              </h1>
      <p>
                Club Orbit is a sleek mobile experience for venues and members.
                Discover places, connect with people, and stay in sync with what's happening —
                from your neighborhood to anywhere in the world.
              </p>
      <div className="d-flex gap-3 mt-4 align-items-center mb-4">
      <a className="btn-orbit-primary">Get early access</a>
      <a className="btn-orbit-outline">Contact support</a>
      </div>
      <div className="hero-pills mt-4 d-flex flex-wrap">
      <span>Live social maps</span>
      <span>Events &amp; discovery</span>
      <span>Messaging &amp; groups</span>
      <span>Venue tools</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </section>
      <section className="why-section py-5">
      <div className="container">
      <small className="why-label">WHY CLUB ORBIT</small>
      <h2 className="why-title">Search anywhere. Connect everywhere.</h2>
      <div className="row g-4 mt-4">
      <div className="col-lg-6">
      <div className="glass-card h-100">
      <p className="why-text">
                  Club Orbit keeps you connected, informed, and in control.
                  Whether you're managing a venue or attending one, you get a
                  single place for events, community, and updates — built to feel
                  fast, clean, and modern.
                </p>
      <div className="row g-3 mt-4">
      <div className="col-md-6">
      <div className="mini-card">
      <div className="icon-circle">
                        🌐
                      </div>
      <div>
      <h6>Global discovery</h6>
      <p>
                          Start a network from any location and find what matches your vibe.
                        </p>
      </div>
      </div>
      </div>
      <div className="col-md-6">
      <div className="mini-card">
      <div className="icon-circle lightning">
                        ⚡
                      </div>
      <div>
      <h6>Real-time updates</h6>
      <p>
                          Stay synced with the people and places you care about, instantly.
                        </p>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      <div className="col-lg-6">
      <div className="glass-card h-100">
      <h5 className="mb-3">What you can do</h5>
      <ul className="why-list">
      <li>Connect with people who share your interests</li>
      <li>Discover local events, activities, and hidden gems</li>
      <li>Support and engage with nearby businesses</li>
      <li>Explore nightlife, sports, and family-friendly fun</li>
      <li>Navigate real-time social maps and discovery feeds</li>
      <li>Empower businesses to connect directly with members</li>
      </ul>
      <p className="muted mt-3">
                  Whether you're out to explore or in charge of the experience,
                  Club Orbit puts the power of community in your pocket.
                </p>
      <div className="d-flex justify-content-between align-items-center">
      <span className="small muted">Join the beta and help shape what we build next.</span>
      <a className="join-link text-white" href="#">Join →</a>
      </div>
      </div>
      </div>
      </div>
      </div>
      </section>
      <section className="preview">
      <div className="container">
      <small className="label">PREVIEW</small>
      <h2>A clean experience, built for speed</h2>
      <div className="row g-4 mt-4">
      <div className="col-md-3"><div className="phone">
      <h6 className="muted text-center">Activity Feed</h6>
      <img src="/assets/img/home_preview.png"/></div></div>
      <div className="col-md-3"><div className="phone">
      <h6 className="muted text-center">Event Calendar</h6>
      <img src="/assets/img/event_preview.png"/></div></div>
      <div className="col-md-3"><div className="phone">
      <h6 className="muted text-center">Chat With Friends</h6><img src="/assets/img/chat_preview.png"/></div></div>
      <div className="col-md-3"><div className="phone">
      <h6 className="muted text-center">Club Details</h6>
      <img src="/assets/img/club_preview.png"/></div></div>
      </div>
      </div>
      </section>
      <section className="cta-wrap">
      <div className="container">
      <div className="cta-card">
      <div className="row align-items-center">
      <div className="col-lg-7">
      <small className="cta-label">EARLY ACCESS</small>
      <h3>Be among the first to try Club Orbit</h3>
      <p>
                  Sign up as a tester and we’ll invite you as soon as
                  your platform is available.
                </p>
      </div>
      <div className="col-lg-5 text-lg-end mt-3 mt-lg-0">
      <div className="d-inline-flex gap-3">
      <a className="btn-orbit-primary">Join the beta</a>
      <a className="btn-orbit-outline">Email us</a>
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
      <h4 className="footer-title">About</h4>
      <p>Club Orbit keeps you connected, informed, and in control. Whether you’re managing a venue or attending one, you get a single place for events, community, and updates — built to feel fast, clean and modern.</p>
      </div>
      </div>
      <div className="col-lg-2 col-md-6">
      <div className="footer-widget footer-menu">
      <h4 className="footer-title">Quick Links</h4>
      <ul>
      <li>
      <a href="/about">About us</a>
      </li>
      <li>
      <a href="/clubs">Clubs</a>
      </li>
      <li>
      <a href="/events">Events</a>
      </li>
      <li>
      <a href="/blogs">Blogs</a>
      </li>
      </ul>
      </div>
      </div>
      <div className="col-lg-2 col-md-6">
      <div className="footer-widget footer-menu">
      <h4 className="footer-title">Support</h4>
      <ul>
      <li>
      <a href="/contact-us">Contact Us</a>
      </li>
      <li>
      <a href="/faq">Faq</a>
      </li>
      <li>
      <a href="/privacy-policy">Privacy Policy</a>
      </li>
      <li>
      <a href="/terms-condition">Terms &amp; Conditions</a>
      </li>
      </ul>
      </div>
      </div>
      <div className="col-lg-3 col-md-6">
      <div className="footer-widget footer-menu">
      <h4 className="footer-title">Contact us</h4>
      <div className="footer-address-blk">
      <div className="footer-call">
      <span>Toll free Customer Care</span>
      <p>+XX XXXXX XXXXX</p>
      </div>
      <div className="footer-call">
      <span>Need Live Suppot</span>
      <p><a className="__cf_email__" data-cfemail="0d697f686c607e7d627f797e4d68756c607d6168236e6260" href="#">test@mail.com</a></p>
      </div>
      </div>
      <div className="social-icon">
      <ul>
      <li>
      <a className="facebook" href="javascript:void(0);"><i className="fa fa-facebook-f"></i> </a>
      </li>
      <li>
      <a className="twitter" href="javascript:void(0);"><i className="fa fa-twitter"></i> </a>
      </li>
      <li>
      <a className="instagram" href="javascript:void(0);"><i className="fa fa-instagram"></i></a>
      </li>
      <li>
      <a className="linked-in" href="javascript:void(0);"><i className="fa fa-linkedin-in"></i></a>
      </li>
      </ul>
      </div>
      </div>
      </div>
      <div className="col-lg-2 col-md-6">
      <div className="footer-widget footer-menu">
      <h4 className="footer-title">Download</h4>
      <ul>
      <li>
      <a href="#"><img alt="Apple" src="/assets/img/icons/icon-apple.svg"/></a>
      </li>
      <li>
      <a href="#"><img alt="Google" src="/assets/img/icons/google-icon.svg"/></a>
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
      <p className="mb-0">© 2026 Cluborbit  - All rights reserved.</p>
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
