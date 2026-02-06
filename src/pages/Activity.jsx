import React from "react";

export default function Activity() {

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
      <a href="/login">Login</a>
      </li>
      </ul>
      </div>
      <ul className="nav header-navbar-rht logged-in">

      <li className="nav-item dropdown has-arrow logged-item">
      <a className="dropdown-toggle nav-link" data-bs-toggle="dropdown" href="#">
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
      <h6>Henriques</h6>
      <a className="text-profile mb-0" href="/user-profile">Go to Profile</a>
      </div>
      </div>
      <p><a className="dropdown-item" href="/login">Logout</a></p>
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
      <li><a href="/">Home</a></li>
      <li>Activity Feed</li>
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
      <a className="active" href="/activity">
      <img alt="Icon" src="/assets/img/icons/invoice-icon.svg"/>
      <span>Activity</span>
      </a>
      </li>
      <li>
      <a href="/event">
      <img alt="Icon" src="/assets/img/icons/booking-icon.svg"/>
      <span>Events</span>
      </a>
      </li>
      <li>
      <a href="/places">
      <img alt="Icon" src="/assets/img/icons/dashboard-icon.svg"/>
      <span>Places</span>
      </a>
      </li>
      <li>
      <a href="/people">
      <img alt="Icon" src="/assets/img/icons/profile-icon.svg"/>
      <span>People</span>
      </a>
      </li>
      <li>
      <a href="/user-profile">
      <img alt="Icon" src="/assets/img/icons/chat-icon.svg"/>
      <span>Profile Setting</span>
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

      <div className="row g-3">

      <div className="col-lg-8">

      <div className="card search-card p-3 mb-4">
      <div className="d-flex align-items-center gap-3">
      <i className="bi bi-search text-muted fs-5"></i>
      <input className="form-control border-0 shadow-none" placeholder="Search places, events, activities..." type="text"/>
      <button className="btn btn-light rounded-circle">
      <i className="bi bi-sliders"></i>
      </button>
      </div>
      </div>

      <div className="row g-4 mb-4">
      <div className="col-md-6">
      <div className="action-card text-center">
      <div className="icon-circle mb-2">
      <i className="bi bi-plus-lg"></i>
      </div>
      <h6 className="fw-semibold mb-0">Add Club</h6>
      </div>
      </div>
      <div className="col-md-6">
      <div className="action-card text-center">
      <a href="/add-activity"> <div className="icon-circle mb-2">
      <i className="bi bi-plus-lg"></i>
      </div>
      <h6 className="fw-semibold mb-0">Add Activity</h6>
      </a>
      </div>
      </div>
      </div>

      <div className="card p-4 mb-4">
      <div className="d-flex align-items-center gap-3">
      <img className="avatar" src="https://randomuser.me/api/portraits/women/44.jpg"/>
      <div>
      <div className="fw-semibold">Anna Mary</div>
      <small className="text-muted">Royal Canadian Youth Club · 8h ago</small>
      </div>
      </div>
      <p className="mt-3">
                      🚀 Big announcement!  
                      Our youth development program is expanding with new mentors,
                      events, and opportunities across multiple cities.
                  </p>
      <img className="feed-img" src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"/>
      <div className="d-flex justify-content-between text-muted mt-3">
      <span>❤️ 128 Likes</span>
      <span>💬 34 Comments</span>
      </div>
      <hr/>
      <div className="d-flex justify-content-around">
      <div className="feed-action"><i className="bi bi-heart"></i> Like</div>
      <div className="feed-action"><i className="bi bi-chat"></i> Comment</div>
      <div className="feed-action"><i className="bi bi-share"></i> Share</div>
      </div>
      </div>

      <div className="card p-4 mb-4">
      <div className="d-flex align-items-center gap-3">
      <img className="avatar" src="https://randomuser.me/api/portraits/men/32.jpg"/>
      <div>
      <div className="fw-semibold">Ruchi Shah</div>
      <small className="text-muted">1 day ago</small>
      </div>
      </div>
      <p className="mt-3">
                      Flashy success is built on boring consistency.  
                      Keep learning. Keep showing up. The results will follow 💪
                  </p>
      <div className="d-flex justify-content-around text-muted mt-3">
      <span>❤️ 210</span>
      <span>💬 41</span>
      <span>🔁 Share</span>
      </div>
      </div>
      </div>

      <div className="col-lg-4 d-none d-lg-block">
      <h6 className="fw-bold mb-3">🔥 Trending Clubs</h6>

      <div className="card p-4 mb-4">
      <div className="mb-3">
      <img className="trending-img mb-2" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"/>
      <div className="d-flex justify-content-between">
      <div>
      <div className="fw-semibold">CodeCrafters </div>
      <div><small className="text-muted">12K Members</small></div>
      </div>
      <div><a className="btn p-2 btn-primary" href="/view-club">View <i className="bi bi-arrow-right"></i></a></div>
      </div>
      </div>
      </div>
      <div className="card p-4 mb-4">
      <div>
      <img className="trending-img mb-2" src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"/>
      <div className="d-flex justify-content-between">
      <div>
      <div className="fw-semibold">Creative Academy</div>
      <div><small className="text-muted">9.4K Members</small></div>
      </div>
      <div><a className="btn p-2 btn-primary" href="/view-club">View <i className="bi bi-arrow-right"></i></a></div>
      </div>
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
    </>
  );
}
