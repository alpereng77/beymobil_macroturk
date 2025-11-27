import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import apiServices from "../api/apiServices";
import { buildAssetUrl } from "../api/apiClient";
import { File } from "lucide-react";

export default function HomePage({ lang }) {
  const { t } = useTranslation();

  const [foods, setFoods] = useState([]);
  const [handmades, setHandmades] = useState([]);
  const [museums, setMuseums] = useState([]);
  const [news, setNews] = useState([]);
  const [travels, setTravels] = useState([]);
  const [pages, setPages] = useState([]);
  const [firms, setFirms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const promises = [
          apiServices.getContentsFromCategoriesHome(lang, 1),
          apiServices.getContentsFromCategoriesHome(lang, 2),
          apiServices.getContentsFromCategoriesHome(lang, 5),
          apiServices.getNewsHome(lang),
          apiServices.getTravelsHome(lang),
          apiServices.getPagesForHome(lang),
          apiServices.getHomeFirms(lang),
        ];

        const results = await Promise.allSettled(promises);

        const valueOrEmpty = (res, label) => {
          if (!res) return [];
          if (res.status === "fulfilled")
            return res.value && res.value.data ? res.value.data : [];
          console.error(`API hata: ${label}`, res.reason);
          return [];
        };

        setFoods(valueOrEmpty(results[0], "foods"));
        setHandmades(valueOrEmpty(results[1], "handmades"));
        setMuseums(valueOrEmpty(results[2], "museums"));
        setNews(valueOrEmpty(results[3], "news"));
        setTravels(valueOrEmpty(results[4], "travels"));
        setPages(valueOrEmpty(results[5], "pages"));
        setFirms(valueOrEmpty(results[6], "firms"));
        setError(null);
      } catch (err) {
        console.error("Veri yükleme hatası:", err);
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lang]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-b-2 border-blue-600 rounded-full animate-spin"></div>
          <p className="text-gray-600">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
        <p>
          {t("common.error")}: {error}
        </p>
      </div>
    );
  }

  const ContentCard = ({ item, type = "grid" }) => {
    const imageField = item.thumbnail || item.photo || item.image;
    return (
      <Link
        to={`/${lang}/icerik/${item.id}`}
        className={`bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition group ${type === "carousel" ? "min-w-[220px]" : ""
          }`}
      >
        {imageField ? (
          <img
            src={buildAssetUrl(imageField)}
            alt={item.name || item.title}
            className="object-cover w-full h-32 transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-32 text-sm text-gray-500 bg-gray-200">
            {t("common.noImage")}
          </div>
        )}
        <div className="p-3">
          <h3 className="mt-1 text-sm font-semibold text-gray-900 transition line-clamp-2 group-hover:text-blue-600">
            {item.name || item.title}
          </h3>
        </div>
      </Link>
    );
  };

  const SectionHeader = ({ title, href }) => (
    <div
      className="flex items-center justify-between mb-4"
      style={{ marginTop: "1rem" }}
    >
      <h2 className="text-lg font-bold text-gray-900 mainTitle">{title}</h2>
      {href && (
        <Link
          to={href}
          className="text-sm font-medium text-blue-600 transition seeAllButton hover:text-blue-700"
        >
          {t("common.viewMore")} →
        </Link>
      )}
    </div>
  );

  return (
    <div className="pb-12 space-y-8 ">
      {foods.length > 0 && (
        <section className="px-4 ">
          <SectionHeader
            title={t("navigation.traditional_foods") || "Yöresel Yemekler"}
            href={`/${lang}/icerik-listesi/1`}
          />

          {/* 2x2 grid – toplam 4 kart */}
          <div className="grid grid-cols-2 gap-4 foodsSection">
            {foods.slice(0, 4).map((item) => (
              <div className="foodsCard" key={item.id}>
                <ContentCard item={item} />
              </div>
            ))}
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section className="px-4">
          <SectionHeader
            title={t("navigation.news") || "Haberler"}
            href={`/${lang}/haberler`}
          />

          <div className="mt-3 overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 pb-3 w-max sectionSpace">
              {news.slice(0, 8).map((item) => (
                <Link
                  key={item.id}
                  to={`/${lang}/haberler/detay/${item.id}`}
                  className="min-w-[280px] max-w-[280px] bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all group"
                >
                  {/* Kartın görsel alanı sabit → kayma olmaz */}
                  <div className="w-full h-40 overflow-hidden">
                    {item.photo ? (
                      <img
                        src={buildAssetUrl(item.photo)}
                        alt={item.name}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-sm text-gray-500 bg-gray-100">
                        {t("common.noImage")}
                      </div>
                    )}
                  </div>

                  {/* İçerik */}
                  <div className="p-4 newsDecription">
                    <h3 className="text-sm font-semibold text-gray-800 transition line-clamp-2 group-hover:text-blue-700">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-600 line-clamp-2">
                      {item.description}
                    </p>

                    <p className="mt-2 text-[11px] text-gray-400">
                      {new Date(item.created_at).toLocaleDateString("tr-TR")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {pages.length > 0 && (
        <section className="px-4 mt-6">
          <SectionHeader
            title={t("common.explore") || "Beypazarı'nı Keşfet"}
            href={`/${lang}/sayfalar`}
          />

          <div className="grid grid-cols-2 gap-4 sectionSpace">
            {pages.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to={`/${lang}/sayfalar/detay/${item.id}`}
                className="flex flex-col overflow-hidden transition-transform duration-200 bg-white shadow-md rounded-xl hover:shadow-lg group"
              >
                {/* Görsel */}
                <div className="w-full overflow-hidden bg-gray-100 h-25 rounded-t-xl">
                  {item.photo ? (
                    <img
                      src={buildAssetUrl(item.photo)}
                      alt={item.name}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-sm text-gray-400">
                      {t("common.noImage")}
                    </div>
                  )}
                </div>

                {/* İçerik */}
                <div className="flex flex-col justify-between flex-1 p-3">
                  <h3
                    className="mt-2 text-xs font-semibold text-center text-gray-900 transition-colors duration-200 line-clamp-2 group-hover:text-blue-600"
                    style={{ minHeight: "2.4em" }} // 2 satır için minimum yükseklik
                  >
                    {item.name}
                  </h3>
                </div>

                {/* Hover overlay (opsiyonel) */}
                <div className="absolute inset-0 transition-opacity opacity-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent group-hover:opacity-10 rounded-xl"></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="relative p-4 mx-4 overflow-hidden shadow-lg main-color digitalSection">
        {/* Arka plan dekoratif ışıklandırması (Daha küçük ve opaklığı düşük) */}
        <div className="absolute top-0 right-0 w-24 h-24 -mt-6 -mr-6 rounded-full bg-white/5 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 -mb-6 -ml-6 rounded-full bg-purple-500/10 blur-2xl"></div>

        {/* Başlık Alanı - Çok daha küçük */}
        <div className="relative z-10 flex items-center gap-2 pb-2 mb-3 border-white/10">
          <h3
            style={{ marginBottom: "8px" }}
            className="mb-1 text-sm font-bold tracking-wide text-white"
          >
            {t("common.digitalArchive") || "Dijital Arşivimiz"}
          </h3>
        </div>

        {/* Liste Alanı - Sıkı Grid Yapısı */}
        <div className="relative z-10 grid grid-cols-4 gap-2 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <a
              key={i}
              href={`https://beymobil.com.tr/pdf${i}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex flex-col items-center justify-center p-2 text-center transition-all duration-300 border group rounded-lg border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
            >
              {/* İkon Alanı - Küçültüldü */}
              <div className="flex items-center justify-center w-8 h-8 mt-2 mb-2 text-sm transition-transform duration-300 rounded-full shadow-inner bg-gradient-to-tr from-white/10 to-white/5 ring-1 ring-white/10 group-hover:scale-105">
                <File className="stroke-white" />
              </div>

              {/* Metin Alanı - Fontlar küçültüldü */}
              <div className="leading-tight">
                <p className="text-[10px] font-medium tracking-wider text-blue-100 uppercase opacity-70">
                  PDF
                </p>
                <p className="mb-2 text-xs font-bold text-white line-clamp-1">
                  {t("common.archive") || "Arşiv"} {i}
                </p>
              </div>

              {/* Hover İndikatörü - Daha ince */}
              <div className="absolute bottom-0 w-0 h-0.5 transition-all duration-300 -translate-x-1/2 bg-white rounded-t-full opacity-0 left-1/2 group-hover:w-1/3 group-hover:opacity-100"></div>
            </a>
          ))}
        </div>
      </section>

      {travels.length > 0 && (
        <section className="px-4">
          <SectionHeader
            title={t("common.places_to_visit") || "Gezilecek Mekanlar"}
            href={`/${lang}/mekanlar`}
          />
          <div className="grid grid-cols-2 gap-4 foodsSection">
            {travels.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to={`/${lang}/mekanlar/detay/${item.id}`}
                className="overflow-hidden transition bg-white rounded-lg shadow foodsCard hover:shadow-lg group"
              >
                {item.photo ? (
                  <img
                    src={buildAssetUrl(item.photo)}
                    alt={item.title}
                    className="object-cover w-full h-32 transition-transform group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-32 text-sm text-gray-500 bg-gray-200">
                    {t("common.noImage")}
                  </div>
                )}
                <div className="p-3">
                  <h3 className="mt-1 text-sm font-semibold text-gray-900 transition line-clamp-2 group-hover:text-blue-600">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}


      {handmades.length > 0 && (
        <section className="px-4">
          <SectionHeader
            title={t("navigation.handmades") || "El Sanatları"}
            href={`/${lang}/icerik-listesi/2`}
          />

          <div className="mt-3 overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 pb-3 w-max sectionSpace">
              {handmades.slice(0, 8).map((item) => (
                <Link
                  key={item.id}
                  to={`/${lang}/icerik/${item.id}`}
                  className="min-w-[280px] max-w-[280px] bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all group"
                >
                  {/* Kartın görsel alanı sabit → kayma olmaz */}
                  <div className="w-full h-40 overflow-hidden">
                    {item.thumbnail || item.photo || item.image ? (
                      <img
                        src={buildAssetUrl(item.thumbnail || item.photo || item.image)}
                        alt={item.name || item.title}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-sm text-gray-500 bg-gray-100">
                        {t("common.noImage")}
                      </div>
                    )}
                  </div>

                  {/* İçerik */}
                  <div className="p-4">
                    <h3 className="p-2 text-sm font-semibold text-gray-800 transition line-clamp-2 group-hover:text-blue-700">
                      {item.name || item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {museums.length > 0 && (
        <section className="px-4 mb-4">
          <SectionHeader
            title={t("navigation.museums") || "Müzeler"}
            href={`/${lang}/icerik-listesi/5`}
          />
          <div className="grid grid-cols-2 gap-4 sectionSpace">
            {museums.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to={`/${lang}/icerik/${item.id}`}
                className="flex flex-col overflow-hidden transition-transform duration-200 bg-white shadow-md rounded-xl hover:shadow-lg group"
              >
                {/* Görsel */}
                <div className="w-full overflow-hidden bg-gray-100 h-25 rounded-t-xl">
                  {item.thumbnail || item.photo || item.image ? (
                    <img
                      src={buildAssetUrl(item.thumbnail || item.photo || item.image)}
                      alt={item.name || item.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-sm text-gray-400">
                      {t("common.noImage")}
                    </div>
                  )}
                </div>

                {/* İçerik */}
                <div className="flex flex-col justify-between flex-1 p-3">
                  <h3
                    className="p-2 mt-2 text-xs font-semibold text-center text-gray-900 transition-colors duration-200 line-clamp-2 group-hover:text-blue-600"
                    style={{ minHeight: "2.4em" }}
                  >
                    {item.name || item.title}
                  </h3>
                </div>

                {/* Hover overlay (opsiyonel) */}
                <div className="absolute inset-0 transition-opacity opacity-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent group-hover:opacity-10 rounded-xl"></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {firms.length > 0 && (
        <section className="px-4 mb-2">
          <SectionHeader
            title={t("navigation.firms") || "Firmalar"}
            href={`/${lang}/firmalar`}
          />
          <div className="space-y-2">
            {firms.slice(0, 5).map((firm) => (
              <Link
                key={firm.id}
                to={`/${lang}/firmalar/kategori/${firm.id}`}
                className="flex items-center gap-3 p-3 transition bg-white rounded-lg shadow hover:shadow-md hover:bg-blue-50 group"
              >
                {firm.photo ? (
                  <img
                    src={buildAssetUrl(`images/firms/${firm.photo}`)}
                    alt={firm.name}
                    className="object-cover w-12 h-12 rounded-md shrink-0"
                  />
                ) : (
                  <div className="flex items-center justify-center w-12 h-12 text-gray-400 bg-gray-200 rounded-md shrink-0">
                    📁
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate transition group-hover:text-blue-600">
                    {firm.name}
                  </h3>
                </div>
                <span className="text-gray-400">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="px-4 py-6 mb-4 text-xs text-center text-gray-600 sectionSpace">
        <div className="flex justify-between gap-6 mb-4 ">
          <img
            src="https://beymobil.com.tr/images/kultur.png"
            alt="Kultur Logo"
            className="object-contain h-16"
          />
          <img
            src="https://beymobil.com.tr/images/beybel.png"
            alt="Beybel Logo"
            className="object-contain h-16"
          />
        </div>
        <p className="px-2 font-bold leading-relaxed text-justify text-primary">
          {t("common.disclaimer")}
        </p>
      </section>
    </div>
  );
}
