import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function TravelListPage({ lang }) {
  const { t } = useTranslation();
  const [travels, setTravels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTravels = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getTravels(lang);
        setTravels(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTravels();
  }, [lang]);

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

  if (error) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div>

      {travels.length === 0 ? (
        <div className="px-4 py-3 text-yellow-800 border border-yellow-200 rounded bg-yellow-50">
          <p>{t('travels.noTravelsFound')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {travels.map((travel) => (
            <Link
              key={travel.id}
              to={`/${lang}/mekanlar/detay/${travel.id}`}
              className="card"
            >
              <div className="flex flex-col p-2 m-2 bg-white md:flex-row">
                {travel.photo ? (
                  <img
                    src={buildAssetUrl(travel.photo)}
                    alt={travel.title}
                    className="card-img md:w-40"
                  />
                ) : (
                  <div className="card-img img-placeholder md:w-40">
                    {t('travels.noImage')}
                  </div>
                )}
                <div className="flex-1 p-4">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
                    {travel.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {travel.short_description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
