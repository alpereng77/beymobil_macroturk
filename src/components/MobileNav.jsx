import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Compass,
  CalendarDays,
  Newspaper,
  Mail
} from "lucide-react";

export default function MobileNav({ currentLang }) {
  const location = useLocation();

  const items = [
    { label: 'Anasayfa', path: '/', icon: Home },
    { label: 'Gezi', path: '/mekanlar', icon: Compass },
    { label: 'Etkinlikler', path: '/etkinlikler', icon: CalendarDays },
    { label: 'Haberler', path: '/haberler', icon: Newspaper },
    { label: 'İletişim', path: '/iletisim', icon: Mail },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 
                    w-[92%] max-w-md bg-white/70 backdrop-blur-xl shadow-xl 
                    border border-white/40 rounded-3xl py-2 px-2 z-50 md:hidden">
      <div className="flex items-center justify-between">
        {items.map((it) => {
          const active = location.pathname === `/${currentLang}${it.path}`;
          const Icon = it.icon;

          return (
            <Link
              key={it.path}
              to={`/${currentLang}${it.path}`}
              style={{ margin:'9px' }}
              className="flex-1 text-center"
            >
              <div
                className={`flex flex-col items-center  transition-all duration-200
                ${active ? 'text-primary scale-110' : 'text-gray-600 opacity-80'}
              `}
              >
                {/* İkon */}
                <Icon
                  size={20}
                  strokeWidth={active ? 2.5 : 1.8}
                  className={`transition-all ${active ? 'drop-shadow-md' : ''}`}
                />

                {/* Label */}
                <div
                  className={`text-[11px] mt-1 font-medium transition-all
                  ${active ? 'opacity-100' : 'opacity-60'}
                `}
                >
                  {it.label}
                </div>

                {/* Aktif gösterge: underline bar */}
                {active && (
                  <div className="w-6 h-[3px] main-color rounded-full mt-2 transition-all"></div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
