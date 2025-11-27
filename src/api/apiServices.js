import apiClient from './apiClient';

export const apiServices = {
  // Firma kategorileri
  getFirmCategories: (prefix = 'tr') => 
    apiClient.get(`/${prefix}/firma-kategorileri`),

  // Firma listesi
  getFirmsFromCategories: (prefix = 'tr', categoryId) =>
    apiClient.get(`/${prefix}/firma-listesi/${categoryId}`),

  getFirmsFromCategoriesByKeyword: (prefix = 'tr', categoryId, keyword) =>
    apiClient.get(`/${prefix}/firma-listesi/${categoryId}/${keyword}`),

  getFirmsByKeyword: (prefix = 'tr', keyword) =>
    apiClient.get(`/${prefix}/firma-listesi-filtrele/${keyword}`),

  getFirmDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/firma-detay/${id}`),

  getFirmPhotos: (id) =>
    apiClient.get(`/firma-fotograflari/${id}`),

  getHomeFirms: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/anasayfa-one-cikan-firmalar`),

  // Kategori detayı
  getCategoryDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/kategori-detay/${id}`),

  // Köyler
  getTownList: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/koy-listesi`),

  getTownDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/koy-detay/${id}`),

  getTownPhotos: (id) =>
    apiClient.get(`/koy-fotograflari/${id}`),

  // Haberler
  getNews: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/haberler`),

  getNewsBySkip: (prefix = 'tr', skip) =>
    apiClient.get(`/${prefix}/haberler/${skip}`),

  getNewsHome: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/haberler-anasayfa`),

  getNewsDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/haber-detay/${id}`),

  // İçerik
  getContentsFromCategoriesHome: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/icerik-listesi-anasayfa/${id}`),

  getContentsFromCategories: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/icerik-listesi/${id}`),

  getContentDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/icerik/${id}`),

  // Etkinlikler
  getEvents: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/etkinlikler`),

  // Gezilecek Mekanlar
  getTravelsHome: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/home-travels-list`),

  getTravels: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/gezilecek-mekanlar`),

  getTravelDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/gezilecek-mekan/${id}`),

  getTravelPhotos: (id) =>
    apiClient.get(`/gezilecek-mekan-fotograflari/${id}`),

  // Festivaller
  getFestivals: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/festivals`),

  // Sayfalar
  getPagesForHome: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/home-sayfalar`),

  getPages: (prefix = 'tr') =>
    apiClient.get(`/${prefix}/sayfalar`),

  getPageDetail: (prefix = 'tr', id) =>
    apiClient.get(`/${prefix}/sayfalar/${id}`),

  // Şehir Rehberi
  getCityList: () =>
    apiClient.get('/sehir-rehberi'),

  getCityDetail: (id) =>
    apiClient.get(`/sehir-rehberi-detay/${id}`),

  // Reklamlar
  getHomeAd: () =>
    apiClient.get('/anasayfa-reklam'),

  getHomeAltAd: () =>
    apiClient.get('/anasayfa-alt-reklam'),

  getSliderAds: () =>
    apiClient.get('/slider-reklamlari'),

  // Arama
  searchByQuery: (prefix = 'tr', query) =>
    apiClient.get(`/${prefix}/arama/${query}`),

  getSearchList: (prefix = 'tr') =>
    apiClient.get(`/arama-listesi/${prefix}`),

  // Form gönderimi
  sendContactMessage: (data) =>
    apiClient.post('/iletisim-mesaji-gonder', data),

  pushFcmToken: (token, device) =>
    apiClient.post('/token-gonder', { token, device }),
};

export default apiServices;
