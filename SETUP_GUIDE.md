# Şehirim PWA Mobile App - Tamamlama Rehberi

Bu rehber, React PWA uygulamasını Laravel backend'inize nasıl bağlayacağınızı adım adım açıklamaktadır.

## 1️⃣ Backend Konfigürasyonu (Laravel)

### CORS Ayarları

`config/cors.php` dosyasını açın ve aşağıdakileri ekleyin:

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:5174', 'http://localhost:3000', 'http://localhost:8000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => true,
```

### Environment Dosyası

`.env` dosyasında CORS etkinleştirin:

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5174
```

## 2️⃣ Frontend Konfigürasyonu (React)

### API URL Ayarları

`.env` dosyasını düzenleyin:

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Şehirim
VITE_ENABLE_PWA=true
```

### Production için

```env
VITE_API_URL=https://your-domain.com/api
```

## 3️⃣ Geliştirme Ortamında Çalıştırma

### Terminal 1: Laravel Backend

```bash
cd your-laravel-project
php artisan serve
# http://localhost:8000
```

### Terminal 2: React Frontend

```bash
cd sehirim-app
npm run dev
# http://localhost:5174
```

## 4️⃣ Production Build

### Backend (Laravel)

```bash
# Production ortamında çalıştır
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend (React)

```bash
npm run build
# dist/ klasörü oluşacak
```

#### Build Çıktısını Sunma

**Seçenek 1: Laravel'de Serve Etme**

```php
// routes/web.php
Route::get('/{path?}', function () {
    return file_get_contents(public_path('index.html'));
})->where('path', '.*')->name('spa');
```

**Seçenek 2: Ayrı Sunucuda**

```bash
# dist klasörünü bir web sunucusunda host et
npx serve -s dist -l 3000
```

## 5️⃣ Veri Bağlantısı Örneği

API servisiniz artık otomatik olarak şu endpoint'leri çağıracaktır:

```javascript
// Firma listesi
GET /api/tr/firma-kategorileri
GET /api/tr/firma-listesi/1
GET /api/tr/firma-detay/1

// Haberler
GET /api/tr/haberler
GET /api/tr/haber-detay/1

// İletişim
POST /api/iletisim-mesaji-gonder
{
  "name": "İsim",
  "mail": "email@example.com",
  "phone": "5051234567",
  "message": "Mesaj içeriği"
}
```

## 6️⃣ Mobil Webview Entegrasyonu

### Android (WebView)

```kotlin
val webView = WebView(context)
webView.settings.apply {
    javaScriptEnabled = true
    domStorageEnabled = true
    databaseEnabled = true
}
webView.loadUrl("http://localhost:5174/tr")
// veya
webView.loadUrl("https://your-domain.com/tr")
```

### iOS (WKWebView)

```swift
let webView = WKWebView()
let request = URLRequest(url: URL(string: "http://localhost:5174/tr")!)
webView.load(request)
// veya
webView.load(URLRequest(url: URL(string: "https://your-domain.com/tr")!))
```

## 7️⃣ PWA Özellikleri Kontrolü

### Chrome DevTools

1. F12 açın
2. Application tab
3. Service Workers: Registered olması lazım
4. Manifest: manifest.json listelenmelidir
5. Storage: IndexedDB ve Cache depolanacak

### Offline Test

```javascript
// DevTools > Network > Offline seç
// Uygulama yine çalışacak
```

## 8️⃣ Push Notifications (FCM)

### Firebase Ayarları

1. Firebase Console'da proje oluşturun
2. Web SDK konfigürasyonunu alın
3. Token'ı backend'e gönderin:

```javascript
// services/fcm.js
export async function registerFCM() {
  const messaging = firebase.messaging();
  const token = await messaging.getToken();
  
  await apiServices.pushFcmToken(token, 'mobile');
  
  messaging.onMessage((payload) => {
    // Bildirimi göster
  });
}
```

## 9️⃣ Performance Optimizasyonu

### Lighthouse Raporu

```bash
# Lighthouse çalıştır
npm audit
npm run build -- --report
```

### Build Boyutu Azaltma

```javascript
// vite.config.js
import { analyzeMetafile } from 'esbuild';

export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'i18n': ['i18next', 'react-i18next'],
        }
      }
    },
    chunkSizeWarningLimit: 1000,
  }
}
```

## 🔟 Deployment

### Vercel

```bash
# vercel.json
{
  "env": {
    "VITE_API_URL": "@api_url"
  },
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### Netlify

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔐 Güvenlik Kontrol Listesi

- [ ] HTTPS kullanmak
- [ ] CORS doğru yapılandırılmış
- [ ] API rate limiting
- [ ] Input validation
- [ ] XSS koruması
- [ ] CSRF token (form'da)
- [ ] Hassas verileri localStorage'da saklamama
- [ ] Service Worker scope kontrolü

## 🐛 Common Issues & Solutions

### "API Not Responding"

```bash
# Kontrol et:
1. Backend çalışıyor mu? http://localhost:8000
2. CORS headers doğru mu?
3. VITE_API_URL doğru mu?
```

### "Service Worker Not Registering"

```javascript
// HTTPS veya localhost gerekli
// Production'da https olmalı
```

### "Offline Mode Çalışmıyor"

```javascript
// sw.js cache strategy kontrol et
// DevTools > Application > Cache Storage
```

## 📊 Performans Metrikleri

- First Contentful Paint: < 3s
- Largest Contentful Paint: < 4s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

## 🎯 İleri Özellikleri

- [ ] Lazy loading resimleri
- [ ] Code splitting
- [ ] Database caching (IndexedDB)
- [ ] Background sync
- [ ] Share API
- [ ] Geolocation
- [ ] Camera/Gallery access
- [ ] Dark mode

## 📚 Kaynaklar

- [MDN PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [React Router v6](https://reactrouter.com/)
- [i18next Docs](https://www.i18next.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

## 📞 Destek

Sorun yaşıyorsanız:
1. Console hataları kontrol edin (F12)
2. Network tab'ında API çağrılarını izleyin
3. README.md'deki Troubleshooting bölümüne bakın
