import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen.jsx";
import InfoBar from "./components/InfoBar.jsx";
import MainNav from "./components/MainNav.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import ChatBox from "./components/ChatBox.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import LandingPage from "./screens/LandingPage.jsx";
import LandingPageAlt from "./screens/LandingPageAlt.jsx";
import AboutPage from "./screens/pages/AboutPage.jsx";
import ServicesPage from "./screens/pages/ServicesPage.jsx";
import GalleryPage from "./screens/pages/GalleryPage.jsx";
import FaqPage from "./screens/pages/FaqPage.jsx";
import YachtsPage from "./screens/pages/YachtsPage.jsx";
import YachtDetailPage from "./screens/pages/YachtDetailPage.jsx";
import DestinationsPage from "./screens/pages/DestinationsPage.jsx";
import DestinationDetailPage from "./screens/pages/DestinationDetailPage.jsx";
import BlogPage from "./screens/pages/BlogPage.jsx";
import BlogDetailPage from "./screens/pages/BlogDetailPage.jsx";
import ContactPage from "./screens/pages/ContactPage.jsx";
import NotFoundPage from "./screens/pages/NotFoundPage.jsx";

// Scroll ke atas setiap pindah halaman
function ResetScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <LoadingScreen />
      <ResetScroll />
      <InfoBar />
      <MainNav />
      {/* key = pathname supaya animasi transisi halaman jalan tiap pindah */}
      <main key={location.pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/alternate" element={<LandingPageAlt />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/yachts" element={<YachtsPage />} />
          <Route path="/yachts/:yachtSlug" element={<YachtDetailPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:destinationSlug" element={<DestinationDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:postSlug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
      <ChatBox />
      <ScrollToTop />
    </>
  );
}
