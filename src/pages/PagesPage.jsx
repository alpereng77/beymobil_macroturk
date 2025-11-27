import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import apiServices from '../api/apiServices';
import { buildAssetUrl } from '../api/apiClient';

export default function PagesPage({ lang }) {
  const { t } = useTranslation();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getPages(lang);
        console.log('Pages API response:', res.data);
        setPages(res.data || []);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message || 'Sayfalar yüklenirken hata oluştu');
      } finally {
        setLoading(false);
      }
    };

    fetchPages();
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
    <div className='p-2'>
   
      {pages.length === 0 ? (
        <div className="px-4 py-3 bg-yellow-50">
          <p>{t('common.noData')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pages.map((page) => (
            <Link
              key={page.id}
              to={`/${lang}/sayfalar/detay/${page.id}`}
              className="card"
            >
              <div className="flex flex-col p-2 m-2 bg-white md:flex-row">
                {page.thumbnail ? (
                  <img
                    src={buildAssetUrl(page.thumbnail)}
                    alt={page.title}
                    className="card-img md:w-40"
                  />
                ) : (
                  <div className="card-img img-placeholder md:w-40">
                    {t('common.noImage')}
                  </div>
                )}
                <div className="flex-1 p-4">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
                    {page.title}
                  </h3>
                  {page.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {page.description}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
