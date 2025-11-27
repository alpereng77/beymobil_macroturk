import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function TownDetailPage({ lang }) {
  const { t } = useTranslation();
  const { townId } = useParams();
  const [town, setTown] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTown = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getTownDetail(lang, townId);
        setTown(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTown();
  }, [lang, townId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !town) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <Link
        to={`/${lang}/koyler`}
        className="text-primary hover:text-secondary mb-4 inline-flex items-center transition"
      >
        ← {t('common.back')}
      </Link>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {town.thumbnail ? (
          <img
            src={buildAssetUrl(town.thumbnail)}
            alt={town.name}
            className="w-full h-80 object-cover"
          />
        ) : null}

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{town.name}</h1>

          {town.description && (
            <p className="text-gray-600 mb-6">{town.description}</p>
          )}

          {town.locationx && town.locationy && (
            <div className="mt-6">
              <a
                href={`https://maps.google.com/?q=${town.locationx},${town.locationy}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-primary text-white py-3 rounded-lg text-center font-medium hover:bg-secondary transition"
              >
                🗺️ {t('travels.location')} - Google Harita'da Aç
              </a>
            </div>
          )}

          {town.photos && town.photos.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <h3 className="font-bold text-lg text-gray-900 mb-4">{t('firms.photos')}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {town.photos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={buildAssetUrl(photo)}
                    alt={`${town.name} ${idx}`}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
