import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import apiServices from '../api/apiServices';
import { buildAssetUrl } from '../api/apiClient';

export default function ContentListPage({ lang }) {
  const { t } = useTranslation();
  const { categoryId } = useParams();
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await apiServices.getContentsFromCategories(lang, categoryId);
        setContents(response.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lang, categoryId]);

  const filteredContents = contents.filter((content) =>
    (content.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (content.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      <div className="p-4 text-red-800 border border-red-200 rounded-lg bg-red-50">
        <p className="font-semibold">{t('common.error')}</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      {/* Arama */}
      <div className="mb-6">
        <input
          type="text"
          placeholder={t('common.search')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ marginLeft:'9px' }}
          className="items-center px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-50"  
        />
      </div>

      {/* İçerik Listesi */}
      {filteredContents.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-gray-500">{t('common.noData')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContents.map((content) => (
            <Link
              key={content.id}
              to={`/${lang}/icerik/${content.id}`}
              className="card"
            >
              <div className="flex flex-col p-2 m-2 bg-white md:flex-row">
                {content.thumbnail ? (
                  <img
                    src={buildAssetUrl(content.thumbnail)}
                    alt={content.name}
                    className="card-img md:w-40"
                  />
                ) : (
                  <div className="card-img img-placeholder md:w-40">
                    {t('common.noImage')}
                  </div>
                )}
                <div className="flex-1 p-4">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
                    {content.name}
                  </h3>
                  {content.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {content.description}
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
