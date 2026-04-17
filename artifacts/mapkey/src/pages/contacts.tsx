import { useLanguage } from "@/hooks/use-language";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { ChevronRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Некорректный email адрес"),
  phone: z.string().min(10, "Некорректный номер телефона"),
  messenger: z.string().min(1, "Выберите мессенджер"),
  message: z.string().min(10, "Сообщение слишком короткое"),
});

export default function Contacts() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      messenger: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Заявка отправлена!",
      description: "Мы свяжемся с вами в ближайшее время.",
    });
    form.reset();
  }

  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-12 md:py-16 border-b border-gray-100">
        <SectionWrapper className="py-0 md:py-0">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary">Главная</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{t("contacts.title")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{t("contacts.title")}</h1>
        </SectionWrapper>
      </section>

      {/* Main Content */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Контактная информация</h2>
              <p className="text-gray-600 mb-8">
                Свяжитесь с нами любым удобным способом или оставьте заявку через форму. Мы работаем с понедельника по пятницу с 9:00 до 18:00.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{t("contacts.phone")}</h4>
                  <p className="text-gray-600">+7 (999) 123-45-67</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{t("contacts.email")}</h4>
                  <p className="text-gray-600">info@mapkey.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Telegram / WhatsApp</h4>
                  <p className="text-gray-600">@mapkey_consult</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{t("contacts.address")}</h4>
                  <p className="text-gray-600">{t("contacts.address.val")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Оставить заявку</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("contacts.form.fname")}</FormLabel>
                          <FormControl>
                            <Input placeholder="Иван" {...field} className="bg-gray-50 border-transparent focus-visible:bg-white" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("contacts.form.lname")}</FormLabel>
                          <FormControl>
                            <Input placeholder="Иванов" {...field} className="bg-gray-50 border-transparent focus-visible:bg-white" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("contacts.form.email")}</FormLabel>
                          <FormControl>
                            <Input placeholder="email@example.com" type="email" {...field} className="bg-gray-50 border-transparent focus-visible:bg-white" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("contacts.form.phone")}</FormLabel>
                          <FormControl>
                            <Input placeholder="+7 (999) 000-00-00" type="tel" {...field} className="bg-gray-50 border-transparent focus-visible:bg-white" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="messenger"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("contacts.form.messenger")}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-gray-50 border-transparent focus:bg-white">
                              <SelectValue placeholder="Выберите удобный мессенджер" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="telegram">Telegram</SelectItem>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            <SelectItem value="viber">Viber</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("contacts.form.message")}</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Опишите вашу ситуацию..." 
                            className="resize-none min-h-[120px] bg-gray-50 border-transparent focus-visible:bg-white" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-white h-12 text-lg">
                    {t("contacts.form.submit")}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}