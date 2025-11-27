import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function NewsListPage({ lang }) {
  const { t } = useTranslation();
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const res = skip === 0
          ? await apiServices.getNews(lang)
          : await apiServices.getNewsBySkip(lang, skip);
        
        if (skip === 0) {
          setNewsList(res.data);
        } else {
          setNewsList(prev => [...prev, ...res.data]);
        }
        
        setHasMore(res.data.length === 10);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [lang, skip]);

  const handleLoadMore = () => {
    setSkip(skip + 10);
  };

  if (error && skip === 0) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div className='p-2'>
   
      {newsList.length === 0 ? (
        <div className="px-4 py-3 bg-yellow-50">
          <p>{t('news.noNewsFound')}</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {newsList.map((news) => (
              <Link
                key={news.id}
                to={`/${lang}/haberler/detay/${news.id}`}
                className="card"
              >
                <div className="flex flex-col p-2 m-2 bg-white md:flex-row">
                  {news.photo ? (
                    <img
                      src={buildAssetUrl(news.photo)}
                      alt={news.name}
                      className="card-img md:w-40"
                    />
                  ) : (
                    <div className="card-img img-placeholder md:w-40">
                      {t('news.noImage')}
                    </div>
                  )}
                  <div className="flex-1 p-4">
                    <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
                      {news.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {news.description || news.content}
                    </p>
                    {news.date && (
                      <p className="mt-3 text-xs text-gray-400">
                   {new Date(news.date).toLocaleDateString(lang)}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="px-8 py-3 font-medium text-white transition rounded-lg bg-primary hover:bg-secondary disabled:opacity-50"
              >
                {loading ? t('common.loading') : t('news.loadMore')}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
