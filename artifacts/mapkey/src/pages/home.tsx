import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { FileText, Globe, CalendarCheck, FileCheck2, GraduationCap, Briefcase, ScrollText, CheckCircle2, ShieldCheck, Banknote, UserCheck, Plane, PlaneTakeoff, Shield, Users } from "lucide-react";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        <SectionWrapper className="relative z-10 pt-0 pb-0">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              {t("home.hero.title")}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl">
              {t("home.hero.desc")}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 rounded-full">
                {t("home.hero.cta")}
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 text-lg px-8 h-14 rounded-full">
                {t("nav.services")}
              </Button>
            </div>
          </motion.div>
        </SectionWrapper>
      </section>

      {/* Services Grid */}
      <SectionWrapper className="bg-gray-50">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("nav.services")}</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: t("home.services.ds"), icon: <FileText className="w-8 h-8 text-primary" /> },
            { title: t("home.services.greencard"), icon: <Globe className="w-8 h-8 text-primary" /> },
            { title: t("home.services.embassy"), icon: <CalendarCheck className="w-8 h-8 text-primary" /> },
            { title: t("home.services.visa"), icon: <FileCheck2 className="w-8 h-8 text-primary" /> },
            { title: t("home.services.education"), icon: <GraduationCap className="w-8 h-8 text-primary" /> },
            { title: t("home.services.business"), icon: <Briefcase className="w-8 h-8 text-primary" /> },
            { title: t("home.services.documents"), icon: <ScrollText className="w-8 h-8 text-primary" /> },
          ].map((service, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 bg-white">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className="p-4 bg-primary/5 rounded-2xl">
                    {service.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900">{service.title}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Steps */}
      <SectionWrapper>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("home.steps.title")}</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gray-100 -z-10"></div>
          
          {[1, 2, 3, 4].map((step, i) => (
            <motion.div
              key={step}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-white border-4 border-primary flex items-center justify-center text-xl font-bold text-primary mb-6 shadow-sm">
                {step}
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">{t(`home.steps.${step}`)}</h3>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Advantages */}
      <SectionWrapper className="bg-primary text-white">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">{t("home.advantages.title")}</h2>
          <div className="w-20 h-1 bg-white/20 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: t("home.adv.1"), icon: <ShieldCheck className="w-10 h-10" /> },
            { title: t("home.adv.2"), icon: <Banknote className="w-10 h-10" /> },
            { title: t("home.adv.3"), icon: <UserCheck className="w-10 h-10" /> },
            { title: t("home.adv.4"), icon: <CheckCircle2 className="w-10 h-10" /> },
          ].map((adv, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors"
            >
              <div className="mb-6 text-accent">{adv.icon}</div>
              <h3 className="font-bold text-lg">{adv.title}</h3>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* For Who & Countries Combined */}
      <SectionWrapper className="bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* For Who */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{t("home.forwho.title")}</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: t("home.forwho.1"), icon: <PlaneTakeoff className="w-6 h-6" /> },
                { title: t("home.forwho.2"), icon: <GraduationCap className="w-6 h-6" /> },
                { title: t("home.forwho.3"), icon: <Briefcase className="w-6 h-6" /> },
                { title: t("home.forwho.4"), icon: <Globe className="w-6 h-6" /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  <div className="text-primary">{item.icon}</div>
                  <span className="font-medium text-gray-800">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Countries */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{t("home.countries.title")}</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                t("home.countries.usa"),
                t("home.countries.canada"),
                t("home.countries.uk"),
                t("home.countries.europe")
              ].map((country, i) => (
                <Link key={i} href="/countries">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                    <span className="font-medium text-gray-800 group-hover:text-primary transition-colors">{country}</span>
                    <Plane className="w-4 h-4 text-gray-400 group-hover:text-primary transform group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* About snippet */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t("home.about.title")}</h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {t("home.about.desc")}
          </p>
          <Link href="/about">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5">
              Подробнее о нас
            </Button>
          </Link>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-primary/5 py-20">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("home.cta.title")}</h2>
              <p className="text-gray-600 mb-8">Оставьте заявку, и мы свяжемся с вами в ближайшее время для обсуждения вашей ситуации.</p>
              <Link href="/contacts">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto">
                  {t("home.cta.button")}
                </Button>
              </Link>
            </div>
            <div className="hidden md:block bg-gray-100 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center">
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}