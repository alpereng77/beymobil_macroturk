import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import {
  Building2,
  MapPin,
  Calendar,
  Compass,
  Building,
  Shirt,
  UtensilsCrossed,
  BookOpen,
  Hotel,
  Tent,
  Wine,
  Music,
  Trees,
  DoorOpen,
  Camera,
  Castle,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

// Icon mapping object
const iconMap = {
  Building2,
  MapPin,
  Calendar,
  Compass,
  Building,
  Shirt,
  UtensilsCrossed,
  BookOpen,
  Hotel,
  Tent,
  Wine,
  Music,
  Trees,
  DoorOpen,
  Camera,
  Castle,
};

export default function Navigation({ currentLang }) {
  const { t } = useTranslation();
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const renderIcon = (iconName) => {
    const Icon = iconMap[iconName];
    if (!Icon) return null;
    return <Icon size={28} strokeWidth={1.5} />;
  };

  // Navigation items with i18n support - mirroring DrawerItems structure
  const navItemsData = [
    {
      label: t("navigation.placesToVisit"),
      path: "/mekanlar",
      iconName: "Compass",
      key: 0,
    },
    {
      label: t("navigation.museums"),
      path: "/icerik-listesi/5",
      iconName: "Building",
      key: 1,
    },
    {
      label: t("navigation.food"),
      path: "/icerik-listesi/1",
      iconName: "UtensilsCrossed",
      key: 2,
    },
    {
      label: t("navigation.restaurants"),
      path: "/firmalar/kategori/2",
      iconName: "Wine",
      key: 3,
    },
    {
      label: t("navigation.hotels"),
      path: "/firmalar/kategori/1",
      iconName: "Hotel",
      key: 4,
    },
    {
      label: t("navigation.routes"),
      path: "/icerik-listesi/8",
      iconName: "MapPin",
      key: 5,
    },
    {
      label: t("navigation.gallery"),
      path: "/sayfalar/detay/10",
      iconName: "Camera",
      key: 6,
    },
    {
      label: t("navigation.books"),
      path: "/icerik-listesi/6",
      iconName: "BookOpen",
      key: 7,
    },
    {
      label: t("navigation.localClothes"),
      path: "/icerik-listesi/9",
      iconName: "Shirt",
      key: 8,
    },
    {
      label: t("navigation.firms"),
      path: "/firmalar",
      iconName: "Building2",
      key: 9,
    },
    {
      label: t("navigation.events"),
      path: "/etkinlikler",
      iconName: "Calendar",
      key: 10,
    },
    {
      label: t("navigation.camping"),
      path: "/mekanlar",
      iconName: "Tent",
      key: 11,
    },
    {
      label: t("navigation.cafes"),
      path: "/firmalar",
      iconName: "Music",
      key: 12,
    },
    {
      label: t("navigation.natureRoutes"),
      path: "/mekanlar",
      iconName: "Trees",
      key: 13,
    },
    {
      label: t("navigation.accommodation"),
      path: "/firmalar/kategori/1",
      iconName: "DoorOpen",
      key: 14,
    },
    {
      label: t("navigation.historicalPlaces"),
      path: "/sayfalar",
      iconName: "Castle",
      key: 15,
    },
  ];

  const handleNavigationPress = (index) => {
    setActiveItemIndex(index);
  };

  // Group items into pages of 8
  const chunked = [];
  for (let i = 0; i < navItemsData.length; i += 8) {
    chunked.push(navItemsData.slice(i, i + 8));
  }

  return (
    <nav className="py-4 bg-white mainNavigation">
      <div className="container max-w-md px-4 mx-auto">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          className="custom-swiper"
          style={{ paddingBottom: "32px" }}
        >
          {chunked.map((page, sIndex) => (
            <SwiperSlide key={sIndex}>
              <div className="grid grid-cols-4 gap-2 text-center sectionSpace">
                {page.map((item, itemIndex) => (
                  <Link
                    key={`${sIndex}-${itemIndex}`}
                    to={`/${currentLang}${item.path}`}
                    className="flex flex-col items-center"
                    onClick={() => handleNavigationPress(item.key)}
                  >
                    <div
                      className={`
                        w-20 h-14 flex items-center justify-center rounded-md transition shadow-md
                        ${
                          activeItemIndex === item.key
                            ? "bg-gray-100 text-[#0b66c2]"
                            : "bg-gray-100 text-[#0b66c2]"
                        }
                      `}
                    >
                      {renderIcon(item.iconName)}
                    </div>

                    <span
                      style={{ fontSize: "10px", marginTop: "4px" }}
                      className="mt-2 overflow-hidden font-medium text-gray-700 whitespace-nowrap text-ellipsis"
                    >
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </nav>
  );
}
