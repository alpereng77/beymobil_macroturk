# Şehirim PWA Mobile App

Şehir rehberi için geliştirilmiş Progressive Web Application (PWA) mobil web uygulaması.

## 🚀 Özellikler

- ✅ **Çok Dilli Destek**: Türkçe ve İngilizce
- ✅ **PWA (Progressive Web App)**: Offline çalışabilme, install edilebilme
- ✅ **Responsive Tasarım**: Mobil ve tablet uyumlu
- ✅ **Hızlı Performans**: Service Worker caching, lazy loading
- ✅ **Kapsamlı İçerik**: 
  - Firmalar ve kategoriler
  - Haberler
  - Etkinlikler
  - Gezilecek mekanlar
  - Köyler
  - Sayılar
  - Arama ve filtreleme
  - İletişim formu

## 🛠️ Teknolojiler

- **Frontend**: React 18+, Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Routing**: React Router v6
- **i18n**: i18next
- **HTTP Client**: Axios
- **PWA**: Service Worker, Web App Manifest
- **Build Tool**: Vite

## 📋 Gereksinimler

- Node.js 16+
- npm veya yarn

## 🔧 Kurulum

```bash
# Proje dizinine git
cd sehirim-app

# Paketleri yükle
npm install

# Environment variables'ı ayarla
cp .env.example .env

# .env dosyasını düzenle ve API URL'ini ayarla
```

## 🚀 Çalıştırma

### Geliştirme Ortamı

```bash
npm run dev
```

Uygulama http://localhost:5173 adresinde açılacak.

### Production Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 📁 Proje Yapısı

```
src/
├── api/
│   ├── apiClient.js          # Axios instance
│   └── apiServices.js        # API endpoint'leri
├── components/
│   ├── Header.jsx            # Üst navigasyon
│   ├── Navigation.jsx        # Ana menü
│   └── Footer.jsx            # Alt bölüm
├── i18n/
│   ├── i18n.js              # i18n konfigürasyonu
│   └── locales/
│       ├── tr.json          # Türkçe çeviriler
│       └── en.json          # İngilizce çeviriler
├── pages/
│   ├── HomePage.jsx         # Anasayfa
│   ├── EventsPage.jsx       # Etkinlikler
│   ├── FestivalsPage.jsx    # Festivaller
│   ├── PagesPage.jsx        # Sayfalar
│   ├── SearchPage.jsx       # Arama
│   ├── ContactPage.jsx      # İletişim
│   ├── NotFoundPage.jsx     # 404
│   ├── Firms/               # Firma modülü
│   │   ├── FirmCategoriesPage.jsx
│   │   ├── FirmListPage.jsx
│   │   └── FirmDetailPage.jsx
│   ├── Towns/               # Köy modülü
│   │   ├── TownListPage.jsx
│   │   └── TownDetailPage.jsx
│   ├── Travels/             # Mekan modülü
│   │   ├── TravelListPage.jsx
│   │   └── TravelDetailPage.jsx
│   └── News/                # Haber modülü
│       ├── NewsListPage.jsx
│       └── NewsDetailPage.jsx
├── App.jsx                  # Ana bileşen
├── main.jsx                 # Entry point
└── index.css               # Tailwind CSS

public/
├── manifest.json           # PWA manifest
├── sw.js                  # Service Worker
└── icons/                 # Uygulama ikonları
```

## 🔐 Ortam Değişkenleri

```env
# API Sunucusu URL'i
VITE_API_URL=http://localhost:8000/api

# Uygulama Adı
VITE_APP_NAME=Şehirim

# Sürüm
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_PWA=true
VITE_ENABLE_FCM=true
VITE_ENABLE_OFFLINE_MODE=true
```

## 🌐 API Bağlantısı

Uygulama Laravel backend'den aşağıdaki API endpoint'lerini kullanır:

### Firmalar
- `GET /{prefix}/firma-kategorileri` - Kategoriler
- `GET /{prefix}/firma-listesi/{id}` - Kategori firmalar
- `GET /{prefix}/firma-detay/{id}` - Firma detayı
- `GET /firma-fotograflari/{id}` - Firma fotoğrafları

### Köyler
- `GET /{prefix}/koy-listesi` - Köy listesi
- `GET /{prefix}/koy-detay/{id}` - Köy detayı
- `GET /koy-fotograflari/{id}` - Köy fotoğrafları

### Haberler
- `GET /{prefix}/haberler` - Haber listesi
- `GET /{prefix}/haberler/{skip}` - Pagination
- `GET /{prefix}/haber-detay/{id}` - Haber detayı

### Gezilecek Mekanlar
- `GET /{prefix}/gezilecek-mekanlar` - Mekan listesi
- `GET /{prefix}/gezilecek-mekan/{id}` - Mekan detayı
- `GET /gezilecek-mekan-fotograflari/{id}` - Mekan fotoğrafları

### Etkinlikler & Festivaller
- `GET /{prefix}/etkinlikler` - Etkinlik listesi
- `GET /{prefix}/festivals` - Festival listesi

### Sayfalar
- `GET /{prefix}/sayfalar` - Sayfa listesi
- `GET /{prefix}/sayfalar/{id}` - Sayfa detayı

### Arama
- `GET /{prefix}/arama/{query}` - Arama
- `GET /arama-listesi/{prefix}` - Geçmiş aramalar

### İletişim & Bildirimler
- `POST /iletisim-mesaji-gonder` - İletişim mesajı
- `POST /token-gonder` - FCM token

## 📱 PWA Özellikleri

### Kurulum
Kullanıcılar uygulamayı:
- Chrome: Adres çubuğundan "Yükle" seçeneği
- Safari (iOS): "Paylaş" > "Ana Ekrana Ekle"
- Firefox: "Uygulamayı Yükle" menüsü

### Offline Destek
- Service Worker caching
- Network-first stratejisi API çağrıları için
- Cache-first stratejisi statik varlıklar için
- Offline fallback sayfası

### Push Notifications
- FCM entegrasyonu
- Background sync

## 🎨 Tasarım

- **Tailwind CSS**: Utility-first CSS framework
- **Responsive**: Mobile-first approach
- **Mobil Optimizasyon**: Webview uyumlu
- **Dark Mode Ready**: Hazır hale getirilmiş

## 📊 Performance

- Lazy loading images
- Code splitting
- Minification
- Compression
- Caching strategies

## 🐛 Troubleshooting

### API bağlantı hatası
- `.env` dosyasında `VITE_API_URL` kontrol et
- Backend sunucunun çalışıyor olduğundan emin ol
- CORS ayarlarını kontrol et

### Service Worker sorunları
- DevTools > Application > Service Workers
- Cache Storage'ı temizle
- Sayfa yenile (Ctrl+Shift+R)

### i18n sorunları
- Browser language settings kontrol et
- LocalStorage'daki dil seçimi kontrol et
- URL'deki language prefix kontrol et

## 📝 Lisans

© 2024 Şehirim. Tüm hakları saklıdır.

## 🤝 Katkı

Projede iyileştirmeler için pull request gönderebilirsiniz.

## 📞 İletişim

Sorularınız veya önerileriniz için iletişim formunu kullanınız.

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
