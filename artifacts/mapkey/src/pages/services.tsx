import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Briefcase, GraduationCap, Plane, Building2, CheckCircle2, AlertCircle } from "lucide-react";

export default function Services() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-12 md:py-16 border-b border-gray-100">
        <SectionWrapper className="py-0 md:py-0">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary">Главная</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{t("services.title")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t("services.title")}</h1>
          <p className="text-lg text-gray-600 max-w-2xl">{t("services.desc")}</p>
        </SectionWrapper>
      </section>

      {/* Services Tabs */}
      <SectionWrapper>
        <Tabs defaultValue="business" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-gray-100 mb-12">
            <TabsTrigger value="business" className="py-3 text-base data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
              <Building2 className="w-4 h-4 mr-2" />
              {t("services.tabs.business")}
            </TabsTrigger>
            <TabsTrigger value="work" className="py-3 text-base data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
              <Briefcase className="w-4 h-4 mr-2" />
              {t("services.tabs.work")}
            </TabsTrigger>
            <TabsTrigger value="education" className="py-3 text-base data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
              <GraduationCap className="w-4 h-4 mr-2" />
              {t("services.tabs.education")}
            </TabsTrigger>
            <TabsTrigger value="tourism" className="py-3 text-base data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
              <Plane className="w-4 h-4 mr-2" />
              {t("services.tabs.tourism")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="business" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Бизнес-иммиграция и инвестиции</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Помогаем предпринимателям и инвесторам получить вид на жительство или гражданство через открытие бизнеса, покупку недвижимости или инвестиции в экономику страны.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-gray-700">Регистрация компаний за рубежом</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-gray-700">Открытие корпоративных счетов</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-gray-700">Визы для инвесторов и стартапов</span>
                  </li>
                </ul>
                <Link href="/contacts">
                  <Button className="bg-accent hover:bg-accent/90 text-white">Оставить заявку</Button>
                </Link>
              </div>
              <div className="bg-gray-100 rounded-3xl h-[400px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1932&auto=format&fit=crop" alt="Business" className="w-full h-full object-cover" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="work" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Рабочие визы</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Сопровождение процесса получения рабочей визы для высококвалифицированных специалистов, фрилансеров и digital nomads.
                </p>
                <Link href="/contacts">
                  <Button className="bg-accent hover:bg-accent/90 text-white">Оставить заявку</Button>
                </Link>
              </div>
              <div className="bg-gray-100 rounded-3xl h-[400px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Work" className="w-full h-full object-cover" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="education" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Студенческие визы</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Помощь в поступлении в зарубежные вузы, языковые школы и оформление учебных виз с правом на работу.
                </p>
                <Link href="/contacts">
                  <Button className="bg-accent hover:bg-accent/90 text-white">Оставить заявку</Button>
                </Link>
              </div>
              <div className="bg-gray-100 rounded-3xl h-[400px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" alt="Education" className="w-full h-full object-cover" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tourism" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Туристические визы</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Оформление краткосрочных виз для туризма, посещения родственников или кратких деловых поездок.
                </p>
                <Link href="/contacts">
                  <Button className="bg-accent hover:bg-accent/90 text-white">Оставить заявку</Button>
                </Link>
              </div>
              <div className="bg-gray-100 rounded-3xl h-[400px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" alt="Tourism" className="w-full h-full object-cover" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </SectionWrapper>

      {/* How we help list */}
      <SectionWrapper className="bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">{t("services.help.title")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold mb-4">
                {step}
              </div>
              <span className="font-medium text-gray-800">{t(`services.help.${step}`)}</span>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Notice */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-100 p-6 md:p-8 rounded-2xl flex gap-4 items-start">
          <AlertCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
          <p className="text-lg text-blue-900 font-medium">
            {t("services.notice")}
          </p>
        </div>
      </SectionWrapper>
    </div>
  );
}