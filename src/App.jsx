import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { loadLegacyScripts } from "./lib/loadLegacyScripts";

import Home from "./pages/Home";
import Activity from "./pages/Activity";
import AddActivity from "./pages/AddActivity";
import Chat from "./pages/Chat";
import Event from "./pages/Event";
import Login from "./pages/Login";
import People from "./pages/People";
import Places from "./pages/Places";
import Signup from "./pages/Signup";
import UserProfile from "./pages/UserProfile";
import UserSettingPassword from "./pages/UserSettingPassword";
import ViewClub from "./pages/ViewClub";

import Placeholder from "./pages/Placeholder";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }) {
  // Keep the back-to-top element stable across routes.
  return (
    <>
      {children}
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"></path>
        </svg>
      </div>
    </>
  );
}

function RoutesWithInit() {
  const location = useLocation();

  useEffect(() => {
    // Ensure legacy JS libraries are loaded, then init current route's DOM.
    loadLegacyScripts()
      .then(() => {
        if (typeof window.__clubOrbitSpaInit === "function") window.__clubOrbitSpaInit();
      })
      .catch(() => {
        // Ignore; page still renders statically.
      });
  }, [location.pathname]);

  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/activity" element={<Activity />} />
        <Route path="/add-activity" element={<AddActivity />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/event" element={<Event />} />
        <Route path="/login" element={<Login />} />
        <Route path="/people" element={<People />} />
        <Route path="/places" element={<Places />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/user-setting-password" element={<UserSettingPassword />} />
        <Route path="/view-club" element={<ViewClub />} />

        {/* referenced but missing in source zip */}
        <Route path="/about" element={<Placeholder title="About" />} />
        <Route path="/blogs" element={<Placeholder title="Blogs" />} />
        <Route path="/clubs" element={<Placeholder title="Clubs" />} />
        <Route path="/contact-us" element={<Placeholder title="Contact Us" />} />
        <Route path="/events" element={<Placeholder title="Events" />} />
        <Route path="/faq" element={<Placeholder title="FAQ" />} />
        <Route path="/privacy-policy" element={<Placeholder title="Privacy Policy" />} />
        <Route path="/register" element={<Placeholder title="Register" />} />
        <Route path="/terms-condition" element={<Placeholder title="Terms & Conditions" />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutesWithInit />
    </BrowserRouter>
  );
}
