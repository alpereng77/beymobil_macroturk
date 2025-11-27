import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import apiServices from '../api/apiServices';

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    mail: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validasyon
    if (!formData.name.trim()) {
      setError(t('contact.required'));
      return;
    }
    if (!formData.mail.trim()) {
      setError(t('contact.required'));
      return;
    }
    if (!formData.message.trim()) {
      setError(t('contact.required'));
      return;
    }

    try {
      setLoading(true);
      await apiServices.sendContactMessage(formData);
      setSuccess(t('contact.success'));
      setFormData({
        name: '',
        mail: '',
        phone: '',
        message: '',
      });
    } catch (err) {
      setError(t('contact.error'));
      console.error('Form gönderimi hatası:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Form */}
        <div className="p-6 bg-white rounded-lg shadow-lg">
          <h2 className="mb-4 text-xl font-bold text-gray-900">{t('contact.form')}</h2>

          {success && (
            <div className="px-4 py-3 mb-4 text-green-700 bg-green-100 border border-green-400 rounded">
              <p>{success}</p>
            </div>
          )}

          {error && (
            <div className="px-4 py-3 mb-4 text-red-700 bg-red-100 border border-red-400 rounded">
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                {t('contact.name')} *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('contact.name')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">
                {t('contact.email')} *
              </label>
              <input
                type="email"
                name="mail"
                value={formData.mail}
                onChange={handleChange}
                placeholder={t('contact.email')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">
                {t('contact.phone')}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t('contact.phone')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">
                {t('contact.message')} *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t('contact.message')}
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 font-medium text-white transition rounded-lg bg-primary hover:bg-secondary disabled:opacity-50"
            >
              {loading ? t('contact.sending') : t('contact.send')}
            </button>
          </form>
        </div>

        {/* Bilgiler */}
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              {t('contact.locationInfo')}
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                <span className="block font-medium text-gray-900">Adres</span>
                Örnek Şehir, Türkiye
              </p>
              <p>
                <span className="block font-medium text-gray-900">Telefon</span>
                <a href="tel:+905000000000" className="text-primary hover:text-secondary">
                  +90 500 000 00 00
                </a>
              </p>
              <p>
                <span className="block font-medium text-gray-900">E-mail</span>
                <a href="mailto:info@example.com" className="text-primary hover:text-secondary">
                  info@example.com
                </a>
              </p>
            </div>
          </div>

          <div className="p-6 border border-blue-200 rounded-lg bg-blue-50">
            <h3 className="mb-2 font-bold text-gray-900">💡 {t('common.appName')}</h3>
            <p className="text-sm text-gray-600">
              Bizimle iletişime geçmek istediğiniz her konuda bize yazabilirsiniz. Mesajınız bize ulaştığında en kısa sürede yanıt vereceğiz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
