import React, { useState } from 'react';
import {
  Truck,
  Globe,
  PhoneCall,
  User,
  Menu,
  X,
  Search,
  ChevronDown,
  ShieldCheck,
  Package,
  Layers,
  MapPin,
  HelpCircle,
  Briefcase,
  LogIn,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { Language, UserRole } from '../types';
import { translations } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  onOpenAuth: (initialTab?: 'login' | 'register') => void;
  onQuickTrack: (code: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  currentRole,
  setCurrentRole,
  activeView,
  setActiveView,
  onOpenAuth,
  onQuickTrack,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickTrackInput, setQuickTrackInput] = useState('');
  const [isQuickTrackOpen, setIsQuickTrackOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const t = translations[lang];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTrackInput.trim()) {
      onQuickTrack(quickTrackInput.trim());
      setIsQuickTrackOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'pricing', label: t.nav.pricing },
    { id: 'services', label: t.nav.services },
    { id: 'agencies', label: t.nav.agencies },
    { id: 'faq', label: t.nav.faq },
    { id: 'blog', label: t.nav.blog },
    { id: 'careers', label: t.nav.careers },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {lang === 'ar' ? 'خدمة لوجستية 24/24 و 7/7 في كافة مدن المغرب 🇲🇦' : lang === 'fr' ? 'Service logistique 24/7 partout au Maroc 🇲🇦' : '24/7 Logistics service across all Moroccan cities 🇲🇦'}
            </span>
            <span className="text-slate-400">|</span>
            <a href="tel:0779063241" className="hover:text-white flex items-center gap-1 transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span dir="ltr">0779063241</span>
            </a>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">contact@livrih.com</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Direct portal switcher for quick demo */}
            <div className="flex items-center gap-1 text-[11px] bg-slate-800 px-2 py-0.5 rounded-md text-slate-300">
              <span>{lang === 'ar' ? 'التبديل السريع:' : 'Accès rapide:'}</span>
              <button
                onClick={() => { setCurrentRole('guest'); setActiveView('home'); }}
                className={`px-1.5 py-0.5 rounded ${currentRole === 'guest' ? 'bg-emerald-600 text-white font-medium' : 'hover:text-white'}`}
              >
                {lang === 'ar' ? 'الموقع' : 'Public'}
              </button>
              <button
                onClick={() => { setCurrentRole('merchant'); setActiveView('merchant'); }}
                className={`px-1.5 py-0.5 rounded ${currentRole === 'merchant' ? 'bg-emerald-600 text-white font-medium' : 'hover:text-white'}`}
              >
                {lang === 'ar' ? 'فضاء التاجر' : 'Marchand'}
              </button>
              <button
                onClick={() => { setCurrentRole('driver'); setActiveView('driver'); }}
                className={`px-1.5 py-0.5 rounded ${currentRole === 'driver' ? 'bg-emerald-600 text-white font-medium' : 'hover:text-white'}`}
              >
                {lang === 'ar' ? 'تطبيق السائق' : 'Livreur'}
              </button>
              <button
                onClick={() => { setCurrentRole('admin'); setActiveView('admin'); }}
                className={`px-1.5 py-0.5 rounded ${currentRole === 'admin' ? 'bg-emerald-600 text-white font-medium' : 'hover:text-white'}`}
              >
                {lang === 'ar' ? 'الإدارة' : 'Admin'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (currentRole === 'merchant') setActiveView('merchant');
                else if (currentRole === 'driver') setActiveView('driver');
                else if (currentRole === 'admin') setActiveView('admin');
                else setActiveView('home');
              }}
              className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-hidden"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1">
                  livrih<span className="text-emerald-600">.</span>
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 tracking-wider uppercase">
                  Express & COD Maroc
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Links */}
          {currentRole === 'guest' ? (
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activeView === item.id
                      ? 'text-emerald-700 bg-emerald-50 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          ) : (
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
                {currentRole === 'merchant' && (lang === 'ar' ? 'فضاء التاجر المتصل: متجر أطلس فاشن' : 'Espace Marchand : Atlas Fashion')}
                {currentRole === 'driver' && (lang === 'ar' ? 'تطبيق السائق: حسن العمراني (Casablanca)' : 'Session Livreur : Hassan Amrani')}
                {currentRole === 'admin' && (lang === 'ar' ? 'لوحة تحكم المشرف العام (Ops Central)' : 'Supervision Centrale livrih')}
              </span>
              <button
                onClick={() => {
                  setCurrentRole('guest');
                  setActiveView('home');
                }}
                className="text-xs text-emerald-700 hover:underline flex items-center gap-1"
              >
                {lang === 'ar' ? 'زيارة الموقع العام' : 'Voir le site public'}
              </button>
            </div>
          )}

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Quick Track Toggle */}
            <div className="relative">
              <button
                onClick={() => setIsQuickTrackOpen(!isQuickTrackOpen)}
                className="p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs font-medium border border-slate-200"
                title={t.nav.tracking}
              >
                <Search className="w-4 h-4 text-emerald-600" />
                <span className="hidden xl:inline">{lang === 'ar' ? 'تتبع سريع' : 'Suivi rapide'}</span>
              </button>

              {isQuickTrackOpen && (
                <div className="absolute top-12 ltr:right-0 rtl:left-0 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <form onSubmit={handleTrackSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="LIV-98421-CAS"
                      value={quickTrackInput}
                      onChange={(e) => setQuickTrackInput(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-medium"
                    >
                      {lang === 'ar' ? 'تتبع' : 'OK'}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span>
                  {lang === 'ar' ? 'العربية' : lang === 'fr' ? 'Français' : 'English'}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isLangMenuOpen && (
                <div className="absolute top-11 ltr:right-0 rtl:left-0 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-50">
                  <button
                    onClick={() => { setLang('ar'); setIsLangMenuOpen(false); }}
                    className={`w-full text-start px-3 py-2 text-xs flex items-center justify-between ${lang === 'ar' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    <span>العربية (RTL)</span>
                    <span>🇲🇦</span>
                  </button>
                  <button
                    onClick={() => { setLang('fr'); setIsLangMenuOpen(false); }}
                    className={`w-full text-start px-3 py-2 text-xs flex items-center justify-between ${lang === 'fr' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    <span>Français</span>
                    <span>🇫🇷</span>
                  </button>
                  <button
                    onClick={() => { setLang('en'); setIsLangMenuOpen(false); }}
                    className={`w-full text-start px-3 py-2 text-xs flex items-center justify-between ${lang === 'en' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    <span>English</span>
                    <span>🇬🇧</span>
                  </button>
                </div>
              )}
            </div>

            {/* Auth / Account Buttons */}
            {currentRole === 'guest' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4 text-slate-500" />
                  {t.nav.login}
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {t.nav.register}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (currentRole === 'merchant') setActiveView('merchant');
                    else if (currentRole === 'driver') setActiveView('driver');
                    else if (currentRole === 'admin') setActiveView('admin');
                  }}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  {currentRole === 'merchant' ? t.nav.clientSpace : currentRole === 'driver' ? t.nav.driverSpace : t.nav.adminSpace}
                </button>
                <button
                  onClick={() => {
                    setCurrentRole('guest');
                    setActiveView('home');
                  }}
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title={t.nav.logout}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-bold"
            >
              {lang.toUpperCase()}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 shadow-xl">
          {/* Quick Track Input in Mobile */}
          <form onSubmit={handleTrackSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder={t.hero.trackPlaceholder}
              value={quickTrackInput}
              onChange={(e) => setQuickTrackInput(e.target.value)}
              className="flex-1 text-xs px-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-xs font-bold"
            >
              {lang === 'ar' ? 'تتبع' : 'OK'}
            </button>
          </form>

          {/* Nav Links */}
          <div className="grid grid-cols-2 gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-start px-3 py-2 rounded-lg text-xs font-medium ${
                  activeView === item.id
                    ? 'bg-emerald-50 text-emerald-700 font-bold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Role Direct Switcher */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 block mb-2">
              {lang === 'ar' ? 'الفضاءات وبوابات المنصة:' : 'Espaces disponibles :'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => { setCurrentRole('merchant'); setActiveView('merchant'); setIsMobileMenuOpen(false); }}
                className="px-2 py-1.5 bg-emerald-600 text-white text-[11px] font-bold rounded text-center"
              >
                {lang === 'ar' ? 'فضاء التاجر' : 'Marchand'}
              </button>
              <button
                onClick={() => { setCurrentRole('driver'); setActiveView('driver'); setIsMobileMenuOpen(false); }}
                className="px-2 py-1.5 bg-slate-800 text-white text-[11px] font-bold rounded text-center"
              >
                {lang === 'ar' ? 'السائق' : 'Livreur'}
              </button>
              <button
                onClick={() => { setCurrentRole('admin'); setActiveView('admin'); setIsMobileMenuOpen(false); }}
                className="px-2 py-1.5 bg-teal-700 text-white text-[11px] font-bold rounded text-center"
              >
                {lang === 'ar' ? 'الإدارة' : 'Admin'}
              </button>
            </div>
          </div>

          {/* Auth buttons */}
          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={() => { onOpenAuth('login'); setIsMobileMenuOpen(false); }}
              className="flex-1 py-2.5 text-center text-xs font-bold text-slate-700 border border-slate-300 rounded-lg"
            >
              {t.nav.login}
            </button>
            <button
              onClick={() => { onOpenAuth('register'); setIsMobileMenuOpen(false); }}
              className="flex-1 py-2.5 text-center text-xs font-bold text-white bg-emerald-600 rounded-lg"
            >
              {t.nav.register}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
