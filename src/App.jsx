import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Programs from "./pages/Programs.jsx";
import Program from "./pages/Program.jsx";
import Coaches from "./pages/Coaches.jsx";
import Coach from "./pages/Coach.jsx";
import Pricing from "./pages/Pricing.jsx";
import Schedule from "./pages/Schedule.jsx";
import Visit from "./pages/Visit.jsx";
import { useLang } from "./hooks/useLang.jsx";
import "./styles/chrome.css";
import "./styles/pages.css";

export default function App() {
  const { t } = useLang();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <a className="skip" href="#main">{t.common.skip}</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:id" element={<Program />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/coaches/:id" element={<Coach />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
