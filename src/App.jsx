import { Routes, Route } from "react-router-dom";

import Navbar from "./component/Common/Navbar";
import Footer from "./component/Common/Footer";

import HomePage from "./component/Home/HomePage";
import AboutUsPage from "./component/AboutUs/AboutUsPage";
import ContactUsPage from "./component/ContactUs/ContactUsPage";
import PortfolioPage from "./component/Portfolio/PortfolioPage";
import { useDarkMode, useScrollToTop } from "./hooks/Common";

export default function App() {
  const [darkMode, setDarkMode] = useDarkMode(false);
  useScrollToTop();

  return (
    <div className="min-h-screen w-full bg-[var(--theme-app-bg)] text-gray-900 transition-colors duration-300 dark:text-white">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/welcome" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>

      <Footer />
    </div>

  );
}
