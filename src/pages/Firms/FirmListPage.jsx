import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Search, ArrowRight, Building2, Phone } from 'lucide-react';
import apiServices from '../../api/apiServices';
import { buildAssetUrl } from '../../api/apiClient';

export default function FirmListPage({ lang }) {
  const { t } = useTranslation();
  const { categoryId } = useParams();
  const [firms, setFirms] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [firmsRes, categoryRes] = await Promise.all([
          apiServices.getFirmsFromCategories(lang, categoryId),
          apiServices.getCategoryDetail(lang, categoryId),
        ]);
        setFirms(firmsRes.data);
        setCategory(categoryRes.data);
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

  const filteredFirms = firms.filter((firm) =>
    firm.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Loading State - Skeleton
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-xl h-80 shadow-sm border border-gray-100"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3">
        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
        <p>{t('common.error')}: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 sectionSpace">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">

        {/* Search Input */}
        <div className="relative w-full md:w-72 flex justify-between">
          <Link
            to={`/${lang}/firmalar`}
            className="seeAllButton text-gray-500 hover:text-primary mb-2 inline-flex items-center text-sm font-medium transition-colors"
          >
            ← {t('common.back')}
          </Link>
          <input
            type="text"
            placeholder={t('common.search') + '...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-50 pl-10 pr-3 mb-2 py-2.5 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition duration-150 ease-in-out sm:text-sm"
          />
        </div>
      </div>
      <p className="text-gray-500 mt-1 text-sm">
        {filteredFirms.length} {t('firms.title').toLowerCase()} listeleniyor
      </p>
      {/* Content Grid */}
      {filteredFirms.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <Building2 className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500 font-medium">{t('firms.noFirmsFound')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFirms.map((firm) => (
            <Link
              key={firm.id}
              to={`/${lang}/firmalar/detay/${firm.id}`}
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container */}


              {/* Card Body */}
              <div
                style={{ padding: '1rem' }}
                className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {firm.name}
                </h3>

                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                  {firm.description || 'Firma açıklaması bulunmuyor.'}
                </p>

                <div className="space-y-2 mt-auto pt-4 border-t border-gray-50">
                  {firm.address && (
                    <div className="flex items-start gap-2 text-xs text-gray-500">
                      <MapPin className="w-3 h-3 shrink-0 text-gray-400" />
                      <span className="line-clamp-1">{firm.address}</span>
                    </div>
                  )}
                  {firm.phone && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Phone className="w-3 h-3 shrink-0 text-gray-400" />
                      <span>{firm.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Action */}
              <div
                style={{ padding: '1rem' }}
                className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between group-hover:bg-primary/5 transition-colors">
                <span className="text-xs font-semibold text-gray-500 group-hover:text-primary uppercase tracking-wider">Detaylar</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary transform group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
