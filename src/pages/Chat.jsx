import React from "react";

export default function Chat() {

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
      <li>People</li>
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
      <a className="active" href="/people">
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
      <div className="row">
      <div className="col-md-12">
      <div className="chat-window">

      <div className="chat-cont-right">
      <div className="chat-header">
      <a className="back-user-list" href="javascript:void(0)" id="back_user_list">
      <i className="feather-chevrons-left"></i>
      </a>
      <div className="media">
      <div className="media-img-wrap">
      <div className="avatar avatar-online">
      <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-02.jpg"/>
      </div>
      </div>
      <div className="media-body">
      <div className="user-name">User Name</div>
      </div>
      </div>
      <div className="chat-options">
      <div className="dropdown dropdown-action table-drop-action">
      <a aria-expanded="false" className="action-icon dropdown-toggle" data-bs-toggle="dropdown" href="#"><i className="fa fa-ellipsis-v"></i></a>
      <div className="dropdown-menu dropdown-menu-end">
      <a className="dropdown-item" href="javascript:void(0);"><i className="feather feather-archive"></i>Achive</a>
      <a className="dropdown-item" href="javascript:void(0);"><i className="feather feather-mic-off"></i>Muted</a>
      <a className="dropdown-item" href="javascript:void(0);"><i className="feather feather-trash"></i>Delete</a>
      </div>
      </div>
      </div>
      </div>
      <div className="chat-body">
      <div className="chat-scroll">
      <ul className="list-unstyled">
      <li className="media sent read-chat">
      <div className="media-body">
      <div className="msg-box">
      <div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing. </p>
      <ul className="chat-msg-info">
      <li>
      <div className="chat-time">
      <span>8:30 AM</span>
      <span className="msg-seen"><i className="fa fa-check"></i></span>
      </div>
      </li>
      </ul>
      </div>
      </div>
      </div>
      <div className="avatar">
      <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-02.jpg"/>
      </div>
      </li>
      <li className="media received">
      <div className="avatar">
      <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-03.jpg"/>
      </div>
      <div className="media-body">
      <div className="msg-box">
      <div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing. </p>
      <p>Ok?</p>
      <ul className="chat-msg-info">
      <li>
      <div className="chat-time">
      <span>8:30 AM</span>
      <span className="msg-seen"><i className="fa fa-check"></i></span>
      </div>
      </li>
      </ul>
      </div>
      </div>
      </div>
      </li>
      <li className="chat-date">Today</li>
      <li className="media received">
      <div className="avatar">
      <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-03.jpg"/>
      </div>
      <div className="media-body">
      <div className="msg-box">
      <div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing. </p>
      <ul className="chat-msg-info">
      <li>
      <div className="chat-time">
      <span>8:30 AM</span>
      <span className="msg-seen"><i className="fa fa-check"></i></span>
      </div>
      </li>
      </ul>
      </div>
      </div>
      </div>
      </li>
      <li className="media sent">
      <div className="media-body">
      <div className="msg-box">
      <div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing. </p>
      <div className="chat-msg-actions dropdown">
      <a aria-expanded="false" aria-haspopup="true" data-toggle="dropdown" href="#">
      <i className="fe fe-elipsis-v"></i>
      </a>
      <div className="dropdown-menu dropdown-menu-right">
      <a className="dropdown-item" href="#">Delete</a>
      </div>
      </div>
      <ul className="chat-msg-info">
      <li>
      <div className="chat-time">
      <span>8:30 AM</span>
      <span className="msg-seen"><i className="fa fa-check"></i></span>
      </div>
      </li>
      </ul>
      </div>
      </div>
      </div>
      <div className="avatar">
      <img alt="User" className="avatar-img rounded-circle" src="/assets/img/profiles/avatar-02.jpg"/>
      </div>
      </li>
      </ul>
      </div>
      </div>
      <div className="chat-footer">
      <div className="form-custom">
      <div className="input-group-prepend">
      <i className="feather-paperclip"></i>
      </div>
      <div className="send-blk">
      <input className="input-msg-send form-control" placeholder="Type something" type="text"/>
      <div className="input-group-append">
      <button className="btn msg-send-btn" type="button"><i className="feather-send"></i></button>
      </div>
      </div>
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

      </div>
    </>
  );
}
