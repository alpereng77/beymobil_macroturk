import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function NotFoundPage({ lang }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center h-96 text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-2xl text-gray-600 mb-8">{t('errors.notFound')}</p>
      <Link
        to={`/${lang}`}
        className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-secondary transition"
      >
        {t('common.home')}
      </Link>
    </div>
  );
}
