'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface Content {
  nav: {
    work: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  work: {
    title: string;
    projects: {
      title: string;
      description: string;
      cta: string;
    }[];
  };
  footer: {
    copyright: string;
  };
}

// Content data
const content: { en: Content; fa: Content } = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      title: 'I craft digital experiences that convert.',
      subtitle: 'Premium web design and development for luxury brands and international businesses.',
      cta: 'Start Your Project',
    },
    work: {
      title: 'Featured Work',
      projects: [
        {
          title: 'Luxury Fashion E-commerce',
          description: 'A high-end fashion platform with seamless shopping experience and premium aesthetics.',
          cta: 'View case study',
        },
        {
          title: 'Financial Technology Dashboard',
          description: 'Complex data visualization and user management system for fintech innovation.',
          cta: 'View case study',
        },
        {
          title: 'Premium Real Estate Platform',
          description: 'Immersive property showcases with virtual tours and sophisticated filtering.',
          cta: 'View case study',
        },
      ],
    },
    footer: {
      copyright: '© 2024 Digital Craftsmanship. All rights reserved.',
    },
  },
  fa: {
    nav: {
      work: 'نمونه کارها',
      about: 'درباره من',
      contact: 'تماس',
    },
    hero: {
      title: 'تجربه‌های دیجیتالی می‌سازم که تبدیل می‌شوند.',
      subtitle: 'طراحی و توسعه وب‌سایت برای برندهای لوکس و کسب‌وکارهای بین‌المللی با کیفیت ممتاز.',
      cta: 'شروع پروژه شما',
    },
    work: {
      title: 'نمونه کارهای منتخب',
      projects: [
        {
          title: 'فروشگاه اینترنتی مد و فشن لوکس',
          description: 'پلتفرم فروش آنلاین با تجربه خرید بی‌نظیر و زیبایی‌شناسی ممتاز برای برندهای لوکس.',
          cta: 'مطالعه موردی',
        },
        {
          title: 'داشبورد فناوری مالی',
          description: 'سیستم بصری‌سازی داده‌های پیچیده و مدیریت کاربر برای نوآوری در فین‌تک.',
          cta: 'مطالعه موردی',
        },
        {
          title: 'پلتفرم املاک و مستغلات',
          description: 'نمایش غرق‌کننده املاک با تورهای مجازی و سیستم فیلترینگ پیشرفته.',
          cta: 'مطالعه موردی',
        },
      ],
    },
    footer: {
      copyright: '© ۲۰۲۴ مهارت دیجیتال. تمام حقوق محفوظ است.',
    },
  },
};

export default function Portfolio() {
  const [language, setLanguage] = useState<'en' | 'fa'>('en');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Check for saved language preference or default to English
    const savedLang = localStorage.getItem('preferred-language') as 'en' | 'fa';
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'fa' : 'en';
    setLanguage(newLang);
    localStorage.setItem('preferred-language', newLang);
    // Update URL without page reload
    window.history.pushState(null, '', `/${newLang}`);
  };

  const currentContent = content[language];
  const isRTL = language === 'fa';

  if (!isMounted) {
    return null; // Avoid hydration issues
  }

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
      >
        <div className={`max-w-7xl mx-auto px-6 py-4 ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-light tracking-tight text-gray-900"
            >
              Portfolio
            </motion.div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              {['work', 'about', 'contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item}`}
                  whileHover={{ y: -2 }}
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-sm font-medium"
                >
                  {currentContent.nav[item as keyof typeof currentContent.nav]}
                </motion.a>
              ))}
            </div>

            {/* Language Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:border-gray-400 transition-all duration-300"
            >
              {language === 'en' ? 'فارسی' : 'English'}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 leading-tight mb-6">
              {currentContent.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              {currentContent.hero.subtitle}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {currentContent.hero.cta}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-900">
              {currentContent.work.title}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentContent.work.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              >
                {/* Project Image Placeholder */}
                <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <motion.a
                    href="#"
                    whileHover={{ x: isRTL ? -5 : 5 }}
                    className="inline-flex items-center text-gray-900 font-medium group/link"
                  >
                    {project.cta}
                    <motion.span
                      animate={{ x: isRTL ? [-4, 0, -4] : [4, 0, 4] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className={`ml-2 rtl:ml-0 rtl:mr-2 ${isRTL ? 'rtl:rotate-180' : ''}`}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center text-gray-600 text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
            {currentContent.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}