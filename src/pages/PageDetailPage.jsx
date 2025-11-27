import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import apiServices from '../api/apiServices';

export default function PageDetailPage({ lang }) {
  const { t } = useTranslation();
  const { pageId } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getPageDetail(lang, pageId);
        console.log('PageDetail API response:', res.data);
        setPage(res.data || null);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message || 'Sayfa yüklenirken hata oluştu');
      } finally {
        setLoading(false);
      }
    };

    if (pageId) {
      fetchPage();
    }
  }, [lang, pageId]);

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

  if (error || !page) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <Link
        to={`/${lang}/sayfalar`}
        style={{ marginLeft:'1rem' }}
        className="inline-flex items-center mb-4 transition text-primary hover:text-secondary seeAllButton"
      >
        ← {t('common.back')}
      </Link>

      <article className="p-6 overflow-hidden bg-white rounded-lg shadow-lg sectionSpace">
      
        {page.content && (
          <div
            className="prose-sm prose text-gray-700 max-w-none"
            dangerouslySetInnerHTML={{
              __html: page.content
            }}
          />
        )}

      </article>
    </div>
  );
}
