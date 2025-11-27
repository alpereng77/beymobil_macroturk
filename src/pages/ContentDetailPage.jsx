import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronRight, Calendar, Clock, Share2,
  ArrowLeft, Image as ImageIcon
} from 'lucide-react';
import apiServices from '../api/apiServices';
import { buildAssetUrl } from '../api/apiClient';

export default function ContentDetailPage({ lang }) {
  const { t } = useTranslation();
  const { contentId } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await apiServices.getContentDetail(lang, contentId);
        setContent(response.data);
        setError(null);
      } catch (err) {
        console.error('Veri yükleme hatası:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lang, contentId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 mb-4 border-b-2 border-blue-600 rounded-full animate-spin"></div>
          <p className="font-medium text-gray-500">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="max-w-4xl px-4 mx-auto mt-8">
        <div className="p-4 border-l-4 border-red-500 rounded-r-lg shadow-sm bg-red-50">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-red-700">
                {t('common.error')}: {error || 'İçerik bulunamadı'}
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center mt-4 font-medium text-blue-600 transition-colors hover:text-blue-800"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          {t('common.back')}
        </button>
      </div>
    );
  }

  return (
    <div

      className="duration-500 animate-in fade-in ">
      {/* Breadcrumb & Header */}
      <div
        className="px-4 py-6 mb-8 -mx-4 bg-white border-b border-gray-200 shadow-sm sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
     

   
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl px-4 pb-12 mx-auto sm:px-0">
        <article className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl sectionSpace">

          {/* Hero Image */}
          {content.photo ? (
            <div className="relative w-full aspect-video md:aspect-[21/9] bg-gray-100">
              <img
                src={buildAssetUrl(content.photo)}
                alt={content.name}
                className="object-cover w-full h-full"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-48 text-gray-400 border-b border-gray-100 bg-gray-50">
              <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
              <span className="text-sm">{t('common.noData')}</span>
            </div>
          )}

          {/* Body */}
          <div className="p-6 md:p-10">
            {content.description ? (
              <div
                className="p-2 leading-relaxed prose prose-lg text-gray-700 prose-blue max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-img:shadow-md"
                dangerouslySetInnerHTML={{ __html: content.description }}
              />
            ) : (
              <div className="py-12 italic text-center text-gray-500">
                {t('common.noData')}
              </div>
            )}
          </div>
        </article>


      </div>
    </div>
  );
}
