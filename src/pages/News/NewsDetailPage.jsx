import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function NewsDetailPage({ lang }) {
  const { t } = useTranslation();
  const { newsId } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getNewsDetail(lang, newsId);
        setNews(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [lang, newsId]);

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

  if (error || !news) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <Link
        to={`/${lang}/haberler`}
        className="inline-flex items-center mb-4 transition text-primary hover:text-secondary seeAllButton"
      >
        ← {t('common.back')}
      </Link>

      <article className="overflow-hidden bg-white rounded-lg shadow-lg">
        {/* Başlık */}
        <div className="p-6 border-b">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">{news.name}</h1>
          {news.date && (
            <p className="text-sm text-gray-500">
              📅 {new Date(news.date).toLocaleDateString(lang, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          )}
        </div>

        {/* Resim */}
        {news.photo ? (
          <img
            src={buildAssetUrl(news.photo)}
            alt={news.name}
            className="object-cover w-full h-80"
          />
        ) : null}

        {/* İçerik */}
        <div className="p-6">
          {news.content && (
            <div
              className="mb-6 prose-sm prose text-gray-700 max-w-none"
              dangerouslySetInnerHTML={{
                __html: news.content
              }}
            />
          )}

          {/* Fotoğraflar */}
          {news.photos && news.photos.length > 0 && (
            <div className="pt-6 mt-8 border-t">
              <h3 className="mb-4 text-lg font-bold text-gray-900">{t('firms.photos')}</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {news.photos.map((photo, idx) => (
                  <div key={idx} className="overflow-hidden bg-gray-100 rounded-lg">
                    <img
                      src={buildAssetUrl(photo)}
                      alt={`${news.name} ${idx}`}
                      className="object-cover w-full h-40"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Paylaş */}
          <div className="pt-6 mt-8 border-t">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: news.name,
                    text: news.description,
                    url: window.location.href,
                  });
                } else {
                  alert('Paylaşma desteklenmiyor');
                }
              }}
              className="w-full py-2 font-medium text-white transition rounded-lg bg-primary hover:bg-secondary"
            >
              {t('common.share')}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
