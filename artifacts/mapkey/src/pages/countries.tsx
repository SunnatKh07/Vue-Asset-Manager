import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function Countries() {
  const { t } = useLanguage();

  const countries = [
    { name: t("home.countries.usa"), flag: "🇺🇸", image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=2099&auto=format&fit=crop" },
    { name: t("home.countries.canada"), flag: "🇨🇦", image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop" },
    { name: t("home.countries.uk"), flag: "🇬🇧", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop" },
    { name: t("home.countries.europe"), flag: "🇪🇺", image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop" },
    { name: t("countries.germany"), flag: "🇩🇪", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop" },
    { name: t("countries.australia"), flag: "🇦🇺", image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop" },
  ];

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-12 md:py-16 border-b border-gray-100">
        <SectionWrapper className="py-0 md:py-0">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary">Главная</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{t("countries.title")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t("countries.title")}</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Выберите страну, и мы поможем подобрать оптимальную программу для переезда, обучения или бизнеса.
          </p>
        </SectionWrapper>
      </section>

      {/* Grid */}
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countries.map((country, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all group cursor-pointer bg-white">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                  <img 
                    src={country.image} 
                    alt={country.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xl shadow-sm">
                    {country.flag}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{country.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                    Полное сопровождение по получению виз, ВНЖ и адаптации.
                  </p>
                  <Button variant="outline" className="w-full justify-between group-hover:border-primary group-hover:text-primary transition-colors">
                    {t("countries.more")}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}