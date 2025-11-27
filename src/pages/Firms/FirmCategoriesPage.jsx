import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function FirmCategoriesPage({ lang }) {
  const { t } = useTranslation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await apiServices.getFirmCategories(lang);
        setCategories(res.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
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
  
      {categories.length === 0 ? (
        <div className="px-4 py-3 text-yellow-800 border border-yellow-200 rounded bg-yellow-50">
          <p>{t('common.noData')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/${lang}/firmalar/kategori/${category.id}`}
              className="transform card hover:scale-105"
              >
                {category.photo ? (
                  <img
                    src={buildAssetUrl(category.photo)}
                    alt={category.name}
                    className="card-img"
                  />
                ) : (
                  <div className="card-img img-placeholder">
                    {t('firms.noImage')}
                  </div>
                )}
                <div className="card-body">
                  <h3 className="text-lg font-bold text-center text-gray-900">{category.name}</h3>
                </div>
              </Link>
          ))}
        </div>
      )}
    </div>
  );
}
