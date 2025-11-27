import { BrowserRouter as Router, Routes, Route, useParams, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';

// Pages
import HomePage from './pages/HomePage';
import FirmCategoriesPage from './pages/Firms/FirmCategoriesPage';
import FirmListPage from './pages/Firms/FirmListPage';
import FirmDetailPage from './pages/Firms/FirmDetailPage';
import TownListPage from './pages/Towns/TownListPage';
import TownDetailPage from './pages/Towns/TownDetailPage';
import TravelListPage from './pages/Travels/TravelListPage';
import TravelDetailPage from './pages/Travels/TravelDetailPage';
import NewsListPage from './pages/News/NewsListPage';
import NewsDetailPage from './pages/News/NewsDetailPage';
import EventsPage from './pages/EventsPage';
import FestivalsPage from './pages/FestivalsPage';
import PagesPage from './pages/PagesPage';
import PageDetailPage from './pages/PageDetailPage';
import ContentListPage from './pages/ContentListPage';
import ContentDetailPage from './pages/ContentDetailPage';
import SearchPage from './pages/SearchPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// Wrapper component to handle language prefix in URL
function AppContent() {
  const { lang } = useParams();
  const location = useLocation();
  const { i18n } = useTranslation();
  const [pageKey, setPageKey] = useState(0);

  useEffect(() => {
    const currentLang = lang || 'tr';
    if (currentLang !== i18n.language) {
      i18n.changeLanguage(currentLang);
    }
  }, [lang, i18n]);

  // Her route değişiminde sayfa animasyonunu trigger et
  useEffect(() => {
    setPageKey(prev => prev + 1);
    // Sayfanın en üstüne git
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const currentLang = lang || 'tr';

  // Navigation sadece anasayfada (/tr veya /tr/) gösterilsin
  const isHomePage = location.pathname === `/${currentLang}` || location.pathname === `/${currentLang}/`;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 mainProject">
      <Header currentLang={currentLang} />
      {isHomePage && <Navigation currentLang={currentLang} />}

      <main key={pageKey} className="grow container mx-auto px-4 py-6 max-w-4xl pb-20 mainpageSwiper page-enter s">
        <Routes>
          <Route path="/" element={<HomePage lang={currentLang} />} />

          {/* Firmalar */}
          <Route path="/firmalar" element={<FirmCategoriesPage lang={currentLang} />} />
          <Route path="/firmalar/kategori/:categoryId" element={<FirmListPage lang={currentLang} />} />
          <Route path="/firmalar/detay/:firmId" element={<FirmDetailPage lang={currentLang} />} />

          {/* Köyler */}
          <Route path="/koyler" element={<TownListPage lang={currentLang} />} />
          <Route path="/koyler/detay/:townId" element={<TownDetailPage lang={currentLang} />} />

          {/* Gezilecek Mekanlar */}
          <Route path="/mekanlar" element={<TravelListPage lang={currentLang} />} />
          <Route path="/mekanlar/detay/:travelId" element={<TravelDetailPage lang={currentLang} />} />

          {/* Haberler */}
          <Route path="/haberler" element={<NewsListPage lang={currentLang} />} />
          <Route path="/haberler/detay/:newsId" element={<NewsDetailPage lang={currentLang} />} />

          {/* Etkinlikler */}
          <Route path="/etkinlikler" element={<EventsPage lang={currentLang} />} />

          {/* Festivaller */}
          <Route path="/festivaller" element={<FestivalsPage lang={currentLang} />} />

          {/* Sayfalar */}
          <Route path="/sayfalar" element={<PagesPage lang={currentLang} />} />
          <Route path="/sayfalar/detay/:pageId" element={<PageDetailPage lang={currentLang} />} />

          {/* İçerik Kategorileri */}
          <Route path="/icerik-listesi/:categoryId" element={<ContentListPage lang={currentLang} />} />
          <Route path="/icerik/:contentId" element={<ContentDetailPage lang={currentLang} />} />

          {/* Arama */}
          <Route path="/arama" element={<SearchPage lang={currentLang} />} />
          <Route path="/arama/:query" element={<SearchPage lang={currentLang} />} />

          {/* İletişim */}
          <Route path="/iletisim" element={<ContactPage lang={currentLang} />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage lang={currentLang} />} />
        </Routes>
      </main>

      {/* Mobile bottom nav */}
      <div className="md:hidden">
        <MobileNav currentLang={currentLang} />
      </div>

      <Footer currentLang={currentLang} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/:lang/*" element={<AppContent />} />
        <Route path="*" element={<Navigate to="/tr" replace />} />
      </Routes>
    </Router>
  );
}

export default App;