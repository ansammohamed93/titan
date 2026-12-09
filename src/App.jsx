import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useLang } from "./hooks/useLang.jsx";
import Home from "./pages/Home.jsx";
import Programs from "./pages/Programs.jsx";
import Program from "./pages/Program.jsx";
import Coaches from "./pages/Coaches.jsx";
import Coach from "./pages/Coach.jsx";
import Pricing from "./pages/Pricing.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";
import "./styles/chrome.css";
import "./styles/pages.css";

export default function App() {
  const { t } = useLang();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        {t.common.skip}
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/:id" element={<Program />} />
        <Route path="/coaches" element={<Coaches />} />
        <Route path="/coaches/:id" element={<Coach />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}
