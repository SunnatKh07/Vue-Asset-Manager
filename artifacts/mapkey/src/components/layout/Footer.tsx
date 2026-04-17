import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Plane, Play, Camera, Music, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-tight text-white">MAPKEY</span>
            </Link>
            <p className="text-sm text-slate-400 mt-4 max-w-xs">
              Профессиональный иммиграционный консалтинг. Помогаем клиентам со всего мира переехать, получить образование и развивать бизнес за границей.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Plane className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Play className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Music className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-6">Навигация</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Главная</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">{t("nav.about")}</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">{t("nav.services")}</Link>
              </li>
              <li>
                <Link href="/countries" className="hover:text-white transition-colors">{t("nav.countries")}</Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">{t("nav.news")}</Link>
              </li>
              <li>
                <Link href="/contacts" className="hover:text-white transition-colors">{t("nav.contacts")}</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Услуги</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Визы и ВНЖ</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Обучение за рубежом</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Бизнес-иммиграция</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Трудоустройство</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Адаптация</Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-6">Контакты</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>г. Москва, ул. Примерная, 1<br/>Офис 404</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@mapkey.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Map & Key Consulting. Все права защищены.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
