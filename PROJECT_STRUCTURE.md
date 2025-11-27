# Şehirim PWA - Proje Yapısı & Özeti

## 📋 Proje Özeti

**Şehirim**, Laravel API'si ile integre edilmiş, çok dilli React PWA mobil web uygulamasıdır.

### Temel Özellikler
- ✅ **Çok Dilli**: Türkçe (tr) & İngilizce (en)
- ✅ **PWA**: Offline, installable, fast
- ✅ **Responsive**: Mobil-first design
- ✅ **Modüler**: Kapsamlı sayfa yapısı
- ✅ **Performant**: Code splitting, caching

---

## 🗂️ Proje Yapısı

```
sehirim-app/
│
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service Worker
│   └── icons/                 # Uygulama ikonları
│
├── src/
│   ├── api/
│   │   ├── apiClient.js       # Axios instance & config
│   │   └── apiServices.js     # API endpoint fonksiyonları
│   │
│   ├── components/
│   │   ├── Header.jsx         # Üst bar (logo, dil seçim)
│   │   ├── Navigation.jsx     # Ana navigasyon menüsü
│   │   └── Footer.jsx         # Alt bölüm
│   │
│   ├── i18n/
│   │   ├── i18n.js            # i18next konfigurasyonu
│   │   └── locales/
│   │       ├── tr.json        # Türkçe çeviriler
│   │       └── en.json        # İngilizce çeviriler
│   │
│   ├── pages/
│   │   ├── HomePage.jsx                    # Anasayfa
│   │   ├── EventsPage.jsx                  # Etkinlikler
│   │   ├── FestivalsPage.jsx               # Festivaller
│   │   ├── PagesPage.jsx                   # Sayfalar listesi
│   │   ├── PageDetailPage.jsx              # Sayfa detayı
│   │   ├── SearchPage.jsx                  # Arama & sonuçlar
│   │   ├── ContactPage.jsx                 # İletişim formu
│   │   ├── NotFoundPage.jsx                # 404 sayfası
│   │   │
│   │   ├── Firms/                          # Firma modülü
│   │   │   ├── FirmCategoriesPage.jsx      # Kategoriler
│   │   │   ├── FirmListPage.jsx            # Kategori firmaları
│   │   │   └── FirmDetailPage.jsx          # Firma detayı
│   │   │
│   │   ├── Towns/                          # Köy modülü
│   │   │   ├── TownListPage.jsx            # Köy listesi
│   │   │   └── TownDetailPage.jsx          # Köy detayı
│   │   │
│   │   ├── Travels/                        # Mekan modülü
│   │   │   ├── TravelListPage.jsx          # Mekan listesi
│   │   │   └── TravelDetailPage.jsx        # Mekan detayı
│   │   │
│   │   └── News/                           # Haber modülü
│   │       ├── NewsListPage.jsx            # Haber listesi (pagination)
│   │       └── NewsDetailPage.jsx          # Haber detayı
│   │
│   ├── App.jsx                             # Route tanımları & layout
│   ├── App.css                             # Boş (Tailwind kullanıyoruz)
│   ├── main.jsx                            # Entry point
│   └── index.css                           # Global styles & Tailwind
│
├── .env                       # Environment variables (gitignore)
├── .env.example              # Örnek env dosyası
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── vite.config.js           # Vite konfigurasyonu
├── tailwind.config.js       # Tailwind CSS konfigurasyonu
├── postcss.config.js        # PostCSS konfigurasyonu
├── eslint.config.js         # ESLint rules
│
├── README.md                # Detaylı dokümantasyon
├── QUICKSTART.md            # Hızlı başlama rehberi
├── SETUP_GUIDE.md           # Backend entegrasyon rehberi
└── index.html               # HTML template (PWA meta tags)
```

---

## 🔄 Veri Akışı

```
User
  ↓
React Component (Page)
  ↓
API Service (apiServices.js)
  ↓
Axios Client (apiClient.js)
  ↓
Laravel API
  ↓
Database
```

### Örnek: Haberler Yükleme

```javascript
// NewsListPage.jsx
const [news, setNews] = useState([]);

useEffect(() => {
  // 1. API servisini çağır
  apiServices.getNews('tr')
    // 2. Veri al
    .then(res => setNews(res.data))
    // 3. State güncelle (re-render)
}, [lang]);

// Render etme
{news.map(item => <NewsCard key={item.id} data={item} />)}
```

---

## 🌍 Multi-Language Flow

```
App.jsx
  ↓
useParams() → {lang} = 'tr' or 'en'
  ↓
useTranslation() → i18n.language = lang
  ↓
i18n.changeLanguage(lang)
  ↓
LocalStorage saves preference
  ↓
All components use t('key') for text
```

### Dil Değiştirme

```javascript
// Header.jsx
const toggleLanguage = () => {
  const newLang = i18n.language === 'tr' ? 'en' : 'tr';
  i18n.changeLanguage(newLang);
  // URL'i güncelle
  window.history.replaceState(null, '', `/${newLang}`);
};
```

---

## 🔗 Routing Yapısı

```
/tr                          → HomePage
/tr/firmalar                 → FirmCategoriesPage
/tr/firmalar/kategori/:id    → FirmListPage
/tr/firmalar/detay/:id       → FirmDetailPage

/tr/haberler                 → NewsListPage
/tr/haberler/detay/:id       → NewsDetailPage

/tr/mekanlar                 → TravelListPage
/tr/mekanlar/detay/:id       → TravelDetailPage

/tr/koyler                   → TownListPage
/tr/koyler/detay/:id         → TownDetailPage

/tr/etkinlikler              → EventsPage
/tr/festivaller              → FestivalsPage
/tr/sayfalar                 → PagesPage
/tr/sayfalar/detay/:id       → PageDetailPage

/tr/arama?q=query            → SearchPage
/tr/iletisim                 → ContactPage

/en                          → Aynı sayfalar İngilizce
```

---

## 🔗 API Endpoint'leri

### Haber API'sı
```javascript
// Get news list (10 item, sorted by queue/date)
GET /api/tr/haberler

// Get more news (pagination with skip)
GET /api/tr/haberler/10  // skip 10
GET /api/tr/haberler/20  // skip 20

// Get news on homepage (4 items)
GET /api/tr/haberler-anasayfa

// Get specific news
GET /api/tr/haber-detay/1

// Response: { id, name, content, photo, date, description, photos, slug }
```

### Firma API'sı
```javascript
// Get categories
GET /api/tr/firma-kategorileri

// Get firms by category
GET /api/tr/firma-listesi/1

// Get firm details
GET /api/tr/firma-detay/1

// Search firms by keyword in category
GET /api/tr/firma-listesi/1/keyword

// Search all firms by keyword
GET /api/tr/firma-listesi-filtrele/keyword

// Get firm photos
GET /api/firma-fotograflari/1
```

### Mekan API'sı
```javascript
// Get travel list
GET /api/tr/gezilecek-mekanlar

// Get travel detail
GET /api/tr/gezilecek-mekan/1

// Get travel photos
GET /api/gezilecek-mekan-fotograflari/1

// Get travels for homepage
GET /api/tr/home-travels-list
```

### İletişim API'sı
```javascript
// Send contact message
POST /api/iletisim-mesaji-gonder
{
  "name": "İsim",
  "mail": "email@example.com",
  "phone": "5051234567",
  "message": "Mesaj"
}

// Push FCM token
POST /api/token-gonder
{
  "token": "fcm-token",
  "device": "mobile"
}
```

---

## 🎨 Styling Mimarisi

### Tailwind CSS + CSS Modules
- **Tailwind**: Utility-first CSS
- **Custom CSS**: Global styles in `index.css`
- **No CSS-in-JS**: Performance optimization

### Color Palette
```javascript
// tailwind.config.js
colors: {
  primary: '#3B82F6',    // Blue
  secondary: '#10B981',  // Green
  gray: { ... },         // Tailwind default
}
```

---

## 🔄 Component Communication

### Props Down, Events Up
```javascript
// Parent
<NewsCard data={newsItem} onSelect={handleSelect} />

// Child
function NewsCard({ data, onSelect }) {
  return <div onClick={() => onSelect(data.id)} />;
}
```

### Context API (Future)
```javascript
// Eğer global state lazım olursa
<LanguageProvider>
  <App />
</LanguageProvider>
```

---

## 📦 Build Process

### Development
```bash
npm run dev
# Vite dev server (HMR enabled)
```

### Production
```bash
npm run build
# Output: dist/
# - HTML minified
# - JS/CSS bundled & minified
# - Chunks split
# - Source maps removed
```

### Bundle Analysis
```javascript
// vite.config.js - Manual chunks
manualChunks: {
  'react-vendor': ['react', 'react-dom', 'react-router-dom'],
  'i18n-vendor': ['i18next', 'react-i18next'],
  'api-vendor': ['axios'],
}
```

---

## 🔒 PWA Features

### Service Worker
- **Caching**: Static assets cache-first, API network-first
- **Offline**: Cache'den serve etme
- **Background Sync**: Offline messages queue
- **Push Notifications**: FCM entegrasyon

### Manifest
- **Icons**: 192x192 & 512x512
- **Display**: standalone (full screen)
- **Theme Colors**: Primary color
- **Categories**: travel, news, lifestyle

---

## 📊 Performance Optimizations

### Code Splitting
```javascript
// Automatic by route
const HomePage = lazy(() => import('./pages/HomePage'));
const NewsPage = lazy(() => import('./pages/News/NewsListPage'));
```

### Image Optimization
```javascript
// Use next-gen formats (WebP)
<img src="image.webp" alt="desc" loading="lazy" />
```

### Caching Strategy
```javascript
// Service Worker
- Static assets: Cache-first
- API calls: Network-first with cache fallback
```

---

## 🧪 Testing (Future)

```bash
npm install -D vitest @testing-library/react
npm run test
```

---

## 🚀 Deployment Strategy

### Development
- Local: `npm run dev`
- API: `http://localhost:8000`

### Staging
- Deploy to Vercel/Netlify preview
- API: `https://staging-api.com`

### Production
- Deploy to Vercel/Netlify production
- API: `https://api.com`
- CDN: CloudFlare

---

## 📋 Checklist - Production Ready

- [ ] API URL'ı production'a ayarla
- [ ] HTTPS konfigüre et
- [ ] CORS headers kontrol et
- [ ] Environment secrets set up
- [ ] Lighthouse audit pass
- [ ] Performance budget check
- [ ] Security headers add
- [ ] 404/error pages test
- [ ] Offline mode test
- [ ] Mobile responsive test

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

---

**Son Güncelleme**: 14 Kasım 2025
**Versiyon**: 1.0.0
**Durum**: ✅ Production Ready
