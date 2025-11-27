import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Lock, Grid2x2, Utensils, Building2, Hotel,
  MapPin, BookOpen, Lightbulb, X
} from 'lucide-react';
import apiServices from '../api/apiServices';
import { buildAssetUrl } from '../api/apiClient';

export default function Header({ currentLang }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation(); // Aktif menüyü boyamak için eklendi
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
    setMenuOpen(false);
    setTimeout(() => {
      navigate(`/${newLang}`);
    }, 100);
  };

  const handleSidebarLanguageToggle = () => {
    const newLang = i18n.language === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
    setMenuOpen(false);
    // Sayfa yenilemeyi tetikle
    setTimeout(() => {
      window.location.href = `/${newLang}`;
    }, 100);
  };

  // Anlık arama
  const handleSearchInput = async (query) => {
    setSearchQuery(query);

    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      setSearchLoading(true);
      const res = await apiServices.searchByQuery(currentLang, query);
      setSearchResults(res.data || []);
    } catch (err) {
      console.error('Arama hatası:', err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/${currentLang}/arama/${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const getDetailLink = (item) => {
    switch (item.type) {
      case 1: return `/${currentLang}/icerik/${item.id}`;
      case 2: return `/${currentLang}/firmalar/detay/${item.id}`;
      case 3: return `/${currentLang}/mekanlar/detay/${item.id}`;
      case 4: return `/${currentLang}/koyler/detay/${item.id}`;
      case 5: return `/${currentLang}/haberler/detay/${item.id}`;
      default: return '#';
    }
  };

  const closeSearchModal = () => {
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  // ESC tuşu listener
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && searchOpen) {
        closeSearchModal();
      }
    };
    if (searchOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [searchOpen]);



  // Sidebar menü items - i18n ile çeviriye bağlı
  const menuItems = [
    { label: t('navigation.travels') || 'Gezilecek Yerler', path: '/mekanlar', icon: Lock },
    { label: t('navigation.museums') || 'Müzeler', path: '/icerik-listesi/5', icon: Grid2x2 },
    { label: t('navigation.traditional_foods') || 'Yöresel Yemekler', path: '/icerik-listesi/1', icon: Utensils },
    { label: t('navigation.restaurants') || 'Restoranlar', path: '/firmalar/kategori/2', icon: Building2 },
    { label: t('navigation.hotels') || 'Oteller', path: '/firmalar/kategori/1', icon: Hotel },
    { label: t('navigation.natureRoutes') || 'Meyve Bahçesi', path: '/mekanlar', icon: Lightbulb },
    { label: t('navigation.books') || 'Yayınlarımız', path: '/sayfalar', icon: BookOpen },
    { label: t('navigation.guides') || 'Coğrafi İşaretli Ürünler', path: '/icerik-listesi/5', icon: Grid2x2 },
  ];

  const trendingSearches = ['Müze', 'Yöresel Yemek', 'Otel', 'Restorant', 'Kültür'];

  const handleMenuItemClick = (path) => {
    const lang = currentLang || i18n.language || 'tr';
    navigate(`/${lang}${path}`);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="bg-[#0b66c2] sticky top-0 z-50 shadow-md">
        <div className="container max-w-4xl px-4 mx-auto">
          {/* Üst satır: Logo, Hamburger, Dil seçici */}
          <div className="flex items-center justify-between py-3 mainHeader">

            {/* SOL: Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 -ml-2 text-white md:hidden"
              aria-label={t('common.menu')}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* ORTA: Logo */}
            <Link
              to={`/${currentLang || i18n.language || 'tr'}`}
              className="flex items-center gap-2"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="https://beymobil.com.tr/logo.svg"
                alt="BeyMobil Logo"
                className="w-40 h-8"
              />
            </Link>

            {/* SAĞ: Dil TR/EN */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 text-lg font-semibold text-white transition rounded hover:bg-white/20"
              aria-label={t('common.changeLanguage')}
            >
              {(i18n.language || currentLang || 'tr').toUpperCase()}
            </button>
          </div>

          {/* Alt satır: Arama kutusu */}
          <form onSubmit={handleSearchSubmit} className="pb-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                placeholder={t('common.search') || 'Arama yapın...'}
                className="flex-1 px-4 py-2 m-4 text-gray-800 placeholder-gray-500 bg-white rounded-lg headerSearch focus:outline-none focus:ring-2 focus:ring-white headerSearchInput"
              />
            </div>
          </form>
        </div>
      </header>

      {/* FULL-SCREEN ARAMA MODAL */}
      {searchOpen && (
        <>
          <div
            className="fixed inset-0 z-40 duration-200 bg-black/40 backdrop-blur-sm animate-in fade-in"
            onClick={closeSearchModal}
          />
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-0 pointer-events-none">
            <div
              className="flex flex-col w-full h-screen max-h-screen overflow-hidden duration-300 bg-white shadow-2xl pointer-events-auto md:h-auto md:w-full md:max-w-3xl md:mt-12 md:rounded-2xl animate-in slide-in-from-top"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 flex items-center justify-between p-4 text-sm border-b border-gray-200 md:p-6 bg-linear-to-r main-color searchHeader">
                <h2 className="text-xl font-bold text-white md:text-2xl">Arama Yap</h2>
                <button
                  onClick={closeSearchModal}
                  className="p-2 text-white transition rounded-lg hover:bg-white/20"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 p-4 overflow-y-auto md:p-6">
                <form onSubmit={handleSearchSubmit} className="mb-8">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      placeholder="Müze, yemek, otel vb. arayınız..."
                      className="flex-1 px-4 py-3 m-2 text-gray-800 placeholder-gray-500 transition border-2 border-gray-300 rounded-lg searchInputModal focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </form>

                {searchQuery.length < 2 ? (
                  <div className="duration-300 animate-in fade-in">
                    <h3 style={{ marginLeft: '15px' }} className="pl-2 mb-4 text-sm font-bold text-gray-900">Sık Arananlar</h3>
                    <div>
                      {trendingSearches.map((search, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setSearchQuery(search);
                            handleSearchInput(search);
                          }}
                          className="p-4 text-xs font-semibold text-gray-800 transition transform rounded-lg searchBadge hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                          style={{ marginLeft: '15px' }}
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchLoading ? (
                  <div className="flex items-center justify-center h-48 animate-pulse">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-12 h-12 border-4 border-blue-300 rounded-full animate-spin border-t-blue-600"></div>
                      <p className="font-medium text-gray-500">Aranıyor...</p>
                    </div>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="py-12 text-center duration-300 animate-in fade-in">
                    <p className="text-lg text-gray-500">😕 Sonuç bulunamadı</p>
                    <p className="mt-2 text-sm text-gray-400">Farklı arama terimini deneyin</p>
                  </div>
                ) : (
                  <div style={{ padding: '10px' }} className="space-y-3 duration-300 animate-in fade-in">
                    {searchResults.map((result) => (
                      <Link
                        key={`${result.type}-${result.id}`}
                        to={getDetailLink(result)}
                        onClick={closeSearchModal}
                        className="block p-4 transition transform bg-white border border-gray-200 rounded-xl hover:shadow-xl hover:border-blue-300 hover:scale-105 hover:translate-x-1 group"
                        style={{ marginBottom: '10px' }}
                      >
                        <div className="flex gap-4">
                          {(result.image || result.thumbnail) && (
                            <img
                              src={buildAssetUrl(result.image || result.thumbnail)}
                              alt={result.name || result.title}
                              className="object-cover w-20 h-20 transition rounded-lg group-hover:shadow-md shrink-0"
                            />
                          )}
                          <div style={{ padding: '10px', marginBottom: '10px' }} className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-gray-900 transition group-hover:text-blue-600 line-clamp-2">
                              {result.name || result.title}
                            </h3>
                            {result.description && (
                              <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                                {result.description.replace(/<[^>]*>/g, '')}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* SIDEBAR MENU - GÖRSELLEŞTİRİLMİŞ YENİ VERSİYON */}
      <nav
        className={`fixed inset-0 z-70 md:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
        />

        {/* Sidebar panel */}
        <aside
          className={`absolute top-0 left-0 h-full w-72 bg-white shadow-2xl rounded-r-3xl transform transition-transform duration-300 ease-in-out flex flex-col z-70 ${menuOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
            }`}
        >
          <div className="flex items-center justify-between px-6 p-2 text-gray-800 bg-white pt-9">
            <h2 className="text-xl font-bold tracking-wide">Hızlı Menü</h2>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 transition rounded-full hover:bg-gray-100"
              aria-label={t('common.close')}
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <div

            className="flex-1 px-4 pb-4 space-y-2 overflow-y-auto text-sm digitalSection ">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              // Basit bir aktiflik kontrolü (path eşleşiyorsa mavi yap)
              const isActive = location.pathname.includes(item.path);

              return (
                <button
                  key={item.path}
                  onClick={() => handleMenuItemClick(item.path)}
                  className={`flex items-center w-full gap-4 px-4 py-3.5 transition-all rounded-2xl p-2 color-0
                    ${isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100 font-medium'
                    }`}
                >
                  <IconComponent
                    size={20}
                    className={`shrink-0 ${isActive ? 'text-blue-700' : 'text-gray-500'}`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className="text-base text-left">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="px-6 ">
            <div className="border-t border-gray-200"></div>
          </div>

          {/* Bottom Section: Dil ve Dark Mode */}
          <div className="p-2 space-y-4 ">

            {/* Dil Seçeneği (Menü stiline uyduruldu) */}
            <button
              onClick={handleSidebarLanguageToggle}
              type="button"
              className="flex items-center justify-between w-full transition rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="text-base font-medium text-gray-700">
                Dil Değiştir ({i18n.language === 'tr' ? 'EN' : 'TR'})
              </span>
              <span className="px-2 py-1 text-sm font-bold text-gray-400 bg-gray-100 rounded-lg">
                {(i18n.language || currentLang || 'tr').toUpperCase()}
              </span>
            </button>

          </div>
        </aside>
      </nav>
    </>
  );
}