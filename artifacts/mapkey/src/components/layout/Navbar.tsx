import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Plane, Play, Camera, Music, Search, Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/countries", label: t("nav.countries") },
    { href: "/news", label: t("nav.news") },
    { href: "/contacts", label: t("nav.contacts") },
  ];

  const socialLinks = [
    { icon: <Plane className="w-4 h-4" />, href: "#" },
    { icon: <Play className="w-4 h-4" />, href: "#" },
    { icon: <Camera className="w-4 h-4" />, href: "#" },
    { icon: <Music className="w-4 h-4" />, href: "#" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-gray-200 shadow-sm py-2"
          : "bg-white border-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-[1440px]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-primary">MAPKEY</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary",
                      location === link.href ? "text-primary" : "text-gray-600"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="search"
                placeholder={t("nav.search")}
                className="w-48 pl-9 h-9 bg-gray-50 border-transparent focus-visible:bg-white"
              />
            </div>
            
            <div className="flex items-center gap-2 text-gray-500">
              {socialLinks.map((social, i) => (
                <a key={i} href={social.href} className="hover:text-primary transition-colors p-1">
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-1 border-l pl-4 ml-2">
              <button
                onClick={() => setLanguage("ru")}
                className={cn(
                  "text-xs font-semibold px-2 py-1 rounded transition-colors",
                  language === "ru" ? "bg-primary/10 text-primary" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage("uz")}
                className={cn(
                  "text-xs font-semibold px-2 py-1 rounded transition-colors",
                  language === "uz" ? "bg-primary/10 text-primary" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                UZ
              </button>
            </div>

            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground ml-2">
              {t("nav.cta")}
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder={t("nav.search")}
              className="w-full pl-9 bg-gray-50 border-transparent"
            />
          </div>
          
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-md text-sm font-medium transition-colors",
                  location === link.href ? "bg-primary/5 text-primary" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t pt-4 mt-2">
            <div className="flex items-center gap-4 text-gray-500">
              {socialLinks.map((social, i) => (
                <a key={i} href={social.href} className="hover:text-primary transition-colors p-2">
                  {social.icon}
                </a>
              ))}
            </div>
            
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setLanguage("ru")}
                className={cn(
                  "text-xs font-semibold px-3 py-1.5 rounded transition-colors",
                  language === "ru" ? "bg-white text-primary shadow-sm" : "text-gray-500"
                )}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage("uz")}
                className={cn(
                  "text-xs font-semibold px-3 py-1.5 rounded transition-colors",
                  language === "uz" ? "bg-white text-primary shadow-sm" : "text-gray-500"
                )}
              >
                UZ
              </button>
            </div>
          </div>
          
          <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-2">
            {t("nav.cta")}
          </Button>
        </div>
      )}
    </header>
  );
}
