import { useEffect, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiServices from '../api/apiServices';
import { buildAssetUrl } from '../api/apiClient';

export default function SearchPage({ lang }) {
  const { t } = useTranslation();
  const { query } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState(decodeURIComponent(query || ''));
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const performSearch = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    try {
      setLoading(true);
      const res = await apiServices.searchByQuery(lang, searchQuery);
      setResults(res.data);
      setError(null);
    } catch (err) {
      console.error('Arama hatası:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    if (query) {
      const decodedQuery = decodeURIComponent(query);
      setSearchTerm(decodedQuery);
      performSearch(decodedQuery);
    }
  }, [query, performSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/${lang}/arama/${encodeURIComponent(searchTerm)}`);
    }
  };

  const getTypeLabel = (type) => {
    const types = {
      1: t('search.content'),
      2: t('search.firms'),
      3: t('search.travels'),
      4: t('search.towns'),
      5: t('search.news'),
    };
    return types[type] || t('common.noData');
  };

  const getDetailLink = (item) => {
    switch (item.type) {
      case 1:
        return `/${lang}/icerik/${item.id}`;
      case 2:
        return `/${lang}/firmalar/detay/${item.id}`;
      case 3:
        return `/${lang}/mekanlar/detay/${item.id}`;
      case 4:
        return `/${lang}/koyler/detay/${item.id}`;
      case 5:
        return `/${lang}/haberler/detay/${item.id}`;
      default:
        return '#';
    }
  };

  return (
    <div>
    
      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder={t('search.placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            className="px-6 py-2 font-medium text-white transition rounded-lg bg-primary hover:bg-secondary"
          >
            {t('common.search')}
          </button>
        </div>
      </form>

      {error && (
        <div className="px-4 py-3 mb-6 text-red-700 bg-red-100 border border-red-400 rounded">
          <p>{t('common.error')}: {error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary"></div>
            <p>{t('common.loading')}</p>
          </div>
        </div>
      ) : results.length === 0 && searchTerm ? (
        <div className="px-4 py-3 text-yellow-800 border border-yellow-200 rounded bg-yellow-50">
          <p>{t('search.noResults')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <Link
              key={`${result.type}-${result.id}`}
              to={getDetailLink(result)}
              className="flex card"
              >
                {result.photograph ? (
                  <img
                    src={buildAssetUrl(result.photograph)}
                    alt={result.name || result.title}
                    className="object-cover w-24 h-24"
                  />
                ) : (
                  <div className="flex items-center justify-center w-24 h-24 text-gray-400 img-placeholder">
                    {t('common.noImage')}
                  </div>
                )}
                <div className="flex-1 card-body">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="flex-1 font-bold text-gray-900">
                    {result.name || result.title}
                  </h3>
                  <span className="px-2 py-1 text-xs text-white rounded bg-primary">
                    {getTypeLabel(result.type)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {result.description || result.address}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
