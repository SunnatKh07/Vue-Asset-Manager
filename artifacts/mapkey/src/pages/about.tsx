import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Target, Users, Map, Shield } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-12 md:py-16 border-b border-gray-100">
        <SectionWrapper className="py-0 md:py-0">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary">Главная</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{t("about.title")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{t("about.title")}</h1>
        </SectionWrapper>
      </section>

      {/* Main Content */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
              {t("about.subtitle")}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {t("about.desc")}
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex flex-col items-center p-4 bg-primary/5 rounded-xl border border-primary/10">
                <span className="text-3xl font-bold text-primary">5+</span>
                <span className="text-sm font-medium text-gray-600">Лет опыта</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-primary/5 rounded-xl border border-primary/10">
                <span className="text-3xl font-bold text-primary">1000+</span>
                <span className="text-sm font-medium text-gray-600">Клиентов</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-lg"
          >
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
              alt="Office" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Features */}
      <SectionWrapper className="bg-primary text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6">
            <Users className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-3">{t("about.why.title")}</h3>
            <ul className="space-y-2">
              {t("about.why.list").split(", ").map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-blue-100">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6">
            <Target className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-3">{t("about.mission.title")}</h3>
            <p className="text-blue-100">
              {t("about.mission.desc")}
            </p>
          </div>
          <div className="p-6 lg:col-span-2">
            <Map className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-3">{t("about.help.title")}</h3>
            <div className="flex flex-wrap gap-2">
              {t("about.help.list").split(", ").map((item, i) => (
                <span key={i} className="bg-white/10 px-3 py-1 rounded-full text-sm border border-white/20">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">{t("home.cta.title")}</h2>
        <Link href="/contacts">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8">
            {t("home.cta.button")}
          </Button>
        </Link>
      </SectionWrapper>
    </div>
  );
}