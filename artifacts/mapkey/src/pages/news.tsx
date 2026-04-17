import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight, Calendar } from "lucide-react";

export default function News() {
  const { t } = useLanguage();

  const news = Array(6).fill(null).map((_, i) => ({
    id: i,
    title: i % 2 === 0 ? "Изменения в правилах выдачи виз США" : "Новые возможности для digital nomads в Европе",
    excerpt: "Краткое описание новости, которое дает представление о содержании статьи и заставляет пользователя нажать Читать.",
    date: "12 Октября, 2023",
    category: i % 2 === 0 ? "Визы" : "Иммиграция",
    image: i % 2 === 0 
      ? "https://images.unsplash.com/photo-1569098644584-210bcd375b59?q=80&w=2070&auto=format&fit=crop"
      : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
  }));

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-12 md:py-16 border-b border-gray-100">
        <SectionWrapper className="py-0 md:py-0">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary">Главная</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{t("news.title")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t("news.title")}</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Актуальные новости иммиграции, изменения в законодательстве и полезные статьи.
          </p>
        </SectionWrapper>
      </section>

      {/* Grid */}
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col h-full bg-white">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                    {item.category}
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex items-center text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3 mr-1.5" />
                    {item.date}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">
                    {item.excerpt}
                  </p>
                  <Link href={`/news/${item.id}`} className="inline-flex items-center text-primary font-medium text-sm hover:underline mt-auto">
                    {t("news.read")}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}