import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Phone, Mail, Globe, ChevronRight,
  Clock, Share2, Star, Navigation, Building2
} from 'lucide-react';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function FirmDetailPage({ lang }) {
  const { t } = useTranslation();
  const { firmId } = useParams();
  const [firm, setFirm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  useEffect(() => {
    const fetchFirm = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getFirmDetail(lang, firmId);
        setFirm(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFirm();
  }, [lang, firmId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] ">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-500 font-medium">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !firm) {
    return (
      <div className="max-w-4xl mx-auto mt-8">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700 font-medium">
                {t('common.error')}: {error || 'Firma bulunamadı'}
              </p>
            </div>
          </div>
        </div>
        <Link to={`/${lang}/firmalar`} className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
          <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
          {t('common.back')}
        </Link>
      </div>
    );
  }

  const photos = firm.photos || [];
  const currentPhoto = photos[selectedPhotoIndex];

  return (
    <div className="animate-in fade-in duration-500 sectionSpace">
      {/* Breadcrumb & Header */}
      <div className="border-gray-200 mb-8 -mx-4 px-4 py-6 sm:px-8 lg:px-12 ">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center text-sm text-gray-500 mb-4">
            <Link to={`/${lang}`} className="hover:text-blue-600 transition-colors">Anasayfa</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link to={`/${lang}/firmalar`} className="hover:text-blue-600 transition-colors">{t('navigation.firms')}</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium truncate max-w-[200px]">{firm.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-xl md:text-l font-bold text-gray-900 mb-2 tracking-tight">{firm.name}</h1>
              <div className="flex items-center gap-4 text-gray-600 text-sm">

                {firm.address && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {firm.address.split(',')[0]}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-3 justify-between mb-4">
              <button className="inline-flex items-center justify-center px-4 py-2 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                <Share2 className="w-4 h-4 mr-2" />
                Paylaş
              </button>
              {firm.phone && (
                <a
                  href={`tel:${firm.phone}`}
                  className="inline-flex items-center callnow justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md 
                   main-color hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Hemen Ara
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        {/* LEFT COLUMN: Gallery & Description */}
        <div className="lg:col-span-2 space-y-8">

          {/* Gallery Section */}
          {photos.length > 0 ? (
            <div className="bg-white mb-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative aspect-video bg-gray-100">
                <img
                  src={buildAssetUrl(currentPhoto.startsWith('http') ? currentPhoto : `${currentPhoto}`)}
                  alt={firm.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {photos.length > 1 && (
                <div className="p-4 border-t border-gray-100 bg-gray-50">
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {photos.map((photo, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedPhotoIndex(idx)}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${idx === selectedPhotoIndex
                          ? 'border-blue-600 ring-2 ring-blue-100'
                          : 'border-transparent hover:border-gray-300 opacity-70 hover:opacity-100'
                          }`}
                      >
                        <img
                          src={buildAssetUrl(photo.startsWith('http') ? photo : `/${photo}`)}
                          alt={`${firm.name} ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gray-100 rounded-2xl aspect-video flex flex-col items-center justify-center text-gray-400">
              <Building2 className="w-16 h-16 mb-2 opacity-50" />
              <span>Görsel bulunmuyor</span>
            </div>
          )}

          {/* Description Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 secti">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">

            </h2>
            <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed">
              {firm.description ? (
                firm.description.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4 last:mb-0">{paragraph}</p>
                ))
              ) : (
                <p className="italic text-gray-400">Bu firma için henüz detaylı açıklama girilmemiş.</p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Contact & Info Sidebar */}
        <div className="space-y-6">

          {/* Contact Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24 p-4">


            <div className="space-y-5">
              {firm.address && (
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{t('firms.address')}</p>
                    <p className="text-sm text-gray-700 leading-snug">{firm.address}</p>
                  </div>
                </div>
              )}

              {firm.phone && (
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600 shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{t('firms.phone')}</p>
                    <a href={`tel:${firm.phone}`} className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">
                      {firm.phone}
                    </a>
                  </div>
                </div>
              )}

              {firm.email && (
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{t('firms.email')}</p>
                    <a href={`mailto:${firm.email}`} className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors break-all">
                      {firm.email}
                    </a>
                  </div>
                </div>
              )}

              {firm.website && (
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{t('firms.website')}</p>
                    <a
                      href={firm.website.startsWith('http') ? firm.website : `https://${firm.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors break-all"
                    >
                      {firm.website}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Map Button */}
            {firm.locationx && firm.locationy && (
              <div className="mt-8 p-4 border-t border-gray-100">
                <a
                  href={`https://maps.google.com/?q=${firm.locationx},${firm.locationy}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex p-2 items-center justify-center w-full gap-2 px-4 py-3 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors group"
                >
                  <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  Yol Tarifi Al
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
