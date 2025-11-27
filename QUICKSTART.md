# Şehirim PWA - Hızlı Başlama Rehberi

## 🚀 30 Saniyede Başla

### 1. Proje Kurulumu

```bash
cd sehirim-app
npm install
```

### 2. Geliştirme Sunucusu

```bash
npm run dev
```

**Sonuç**: http://localhost:5174 (veya 5173)

### 3. Laravel Backend'i Başlat (başka terminal)

```bash
cd your-laravel-project
php artisan serve
```

**Sonuç**: http://localhost:8000

---

## 📱 Uygulamayı Test Et

### Ana Sayfa
- http://localhost:5174/tr (Türkçe)
- http://localhost:5174/en (İngilizce)

### Dil Seçimi
Header'daki dil butonuna tıkla ve dili değiştir

### Sayfalar
- **Firmalar**: /tr/firmalar
- **Haberler**: /tr/haberler
- **Etkinlikler**: /tr/etkinlikler
- **Mekanlar**: /tr/mekanlar
- **Arama**: /tr/arama
- **İletişim**: /tr/iletisim

---

## 🔧 Yapılandırma

### API URL Ayarla

`.env` dosyasını aç:

```env
VITE_API_URL=http://localhost:8000/api
```

**Production için:**
```env
VITE_API_URL=https://your-api.com/api
```

---

## 🎨 Özelleştirme

### Renkleri Değiştir

`tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',      // Mavi
      secondary: '#10B981',    // Yeşil
    },
  },
},
```

### Metinleri Çevir

`src/i18n/locales/tr.json` ve `en.json`:

```json
{
  "common": {
    "appName": "Şehirim"
  }
}
```

### Logo/İkon Değiştir

`public/manifest.json`:

```json
"icons": [
  {
    "src": "/your-icon.png",
    "sizes": "192x192"
  }
]
```

---

## 📦 Production Build

```bash
npm run build
```

**Çıktı**: `dist/` klasörü

```bash
# Önizleme
npm run preview
```

---

## 🐛 Hata Giderme

### "API not responding"

```bash
# Kontrol et:
1. Laravel çalışıyor mı?
   curl http://localhost:8000/api/tr/haberler

2. .env dosyasında doğru URL mi?
   VITE_API_URL=http://localhost:8000/api

3. CORS etkinleştirilmiş mi?
   (Laravel config/cors.php)
```

### "Sayfa boş görünüyor"

```bash
# Console'u aç (F12) ve hataları kontrol et
# Network tab'ında API çağrılarını izle
```

### "Dil değişmiyor"

```bash
# LocalStorage'ı temizle
# DevTools > Application > Clear all
```

---

## 📱 Mobil Test

### Chrome (Android)

```javascript
// DevTools > Device Toolbar
// Responsive mode etkinleştir
```

### iOS Simulator

```bash
# Mac'te Safari ile test et
```

### WebView (Native App)

```kotlin
// Android
webView.loadUrl("http://your-ip:5174/tr")

// iOS
webView.load(URLRequest(url: URL(string: "http://your-ip:5174/tr")!))
```

---

## 🚀 Deploy Et

### Vercel

```bash
npx vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Kendi Sunucun

```bash
# Build et
npm run build

# dist/ içeriğini sunucuya kopyala
scp -r dist/* user@server:/var/www/html/
```

---

## 📊 Performance Check

```bash
# Lighthouse raporu
npm run build
npx lighthouse http://localhost:5174/tr --view
```

---

## 🔐 Güvenlik

- ✅ HTTPS kullan (production)
- ✅ CORS konfigüre et
- ✅ API rate limiting
- ✅ Input validation
- ✅ XSS koruması

---

## 📚 Kullanışlı Linkler

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com/)
- [i18next](https://www.i18next.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [PWA Guide](https://web.dev/progressive-web-apps/)

---

## 💡 İpuçları

### Hot Reload
- Kod değişiklikleri otomatik yüklenir
- Sayfa yenilemeye gerek yok

### Debug Mode
```javascript
// main.jsx sonuna ekle
if (import.meta.env.DEV) {
  console.log('🔧 Development Mode');
}
```

### Offline Test
```javascript
// DevTools > Network > Offline
// Uygulama cache'den çalışacak
```

---

## 🆘 Destek

Sorun yaşıyorsan:

1. **Console'u Aç**: F12
2. **Network Tab'ı Kontrol Et**: API çağrılarını izle
3. **README.md'yi Oku**: Detaylı dokümantasyon
4. **SETUP_GUIDE.md'yi Oku**: Entegrasyon adımları

---

**Mutlu kodlamalar! 🎉**
