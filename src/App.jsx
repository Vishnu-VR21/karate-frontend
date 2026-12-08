import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import LoadingScreen from "./components/landing/LoadingScreen";
import LandingLayout from "./components/landing/LandingLayout";
import Home from "./components/landing/pages/Home";
import About from "./components/landing/pages/About";
import AboutUs from "./components/landing/pages/AboutUs";
import ContactUs from "./components/landing/pages/ContactUs";
import Katas from "./components/landing/pages/Katas";
import Gallery from "./components/landing/pages/Gallery";
import AssociateMembers from "./components/landing/pages/AssociateMembers";
import Affiliation from "./components/landing/pages/Affiliation";

import AdminLogin from "./components/landing/AdminLogin";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./components/admin/pages/AdminDashboard";
import ViewContact from "./components/admin/pages/ViewContact";
import AddKata from "./components/admin/pages/AddKata";
import ManageKatas from "./components/admin/pages/ManageKatas";
import AddGallery from "./components/admin/pages/AddGallery";
import ManageGallery from "./components/admin/pages/ManageGallery";
import AddAffiliation from "./components/admin/pages/AddAffiliation";
import ManageAffiliation from "./components/admin/pages/ManageAffiliation";
import AddContent from "./components/admin/pages/AddContent";
import ManageContent from "./components/admin/pages/ManageContent";
import AddMember from "./components/admin/pages/AddMember";
import ManageMembers from "./components/admin/pages/ManageMembers";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about_us" element={<AboutUs />} />
          <Route path="/contact_us" element={<ContactUs />} />
          <Route path="/katas" element={<Katas />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/associate_members" element={<AssociateMembers />} />
          <Route path="/affiliation" element={<Affiliation />} />
        </Route>
        <Route path="/admin_login" element={<AdminLogin />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin_dashboard" element={<AdminDashboard />} />
          <Route path="/contacts" element={<ViewContact />} />
          <Route path="/add_kata" element={<AddKata />} />
          <Route path="/manage_katas" element={<ManageKatas />} />
          <Route path="/add_gallery" element={<AddGallery />} />
          <Route path="/manage_gallery" element={<ManageGallery />} />
          <Route path="/add_member" element={<AddMember />} />
          <Route path="/manage_members" element={<ManageMembers />} />
          <Route path="/add_content" element={<AddContent />} />
          <Route path="/manage_content" element={<ManageContent />} />
          <Route path="/add_affiliation" element={<AddAffiliation />} />
          <Route path="/manage_affiliation" element={<ManageAffiliation />} />
        </Route>
      </Routes>

      <Toaster position="top-right" />
    </Router>
  );
}
