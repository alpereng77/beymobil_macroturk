import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function TravelDetailPage({ lang }) {
  const { t } = useTranslation();
  const { travelId } = useParams();
  const [travel, setTravel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTravel = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getTravelDetail(lang, travelId);
        setTravel(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTravel();
  }, [lang, travelId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary"></div>
          <p>{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !travel) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <Link
        to={`/${lang}/mekanlar`}
        style={{ marginLeft:'1rem' }}
        className="inline-flex items-center mb-4 transition text-primary hover:text-secondary seeAllButton"
      >
        ← {t('common.back')}
      </Link>

      <div className="overflow-hidden bg-white rounded-lg shadow-lg sectionSpace">
        {travel.photo ? (
          <img
            src={buildAssetUrl(travel.photo)}
            alt={travel.title}
            className="object-cover w-full h-80"
          />
        ) : null}

        <div className="p-6">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">{travel.title}</h1>

          {travel.description && (
            <p className="mb-6 text-gray-600 whitespace-pre-wrap">{travel.description}</p>
          )}

          {travel.photos && travel.photos.length > 0 && (
            <div className="pt-6 mt-8 border-t">
              <h3 className="mb-4 text-lg font-bold text-gray-900">{t('firms.photos')}</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {travel.photos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={buildAssetUrl(photo)}
                    alt={`${travel.title} ${idx}`}
                    className="object-cover w-full h-40 rounded-lg"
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
