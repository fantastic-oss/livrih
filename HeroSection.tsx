import React, { useState } from 'react';
import {
  Truck,
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  TrendingUp,
  MapPin,
  Banknote,
  Boxes,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  onTrack: (code: string) => void;
  onOpenAuth: (tab?: 'login' | 'register') => void;
  setActiveView: (view: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onTrack,
  onOpenAuth,
  setActiveView,
}) => {
  const [trackingInput, setTrackingInput] = useState('');
  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      onTrack(trackingInput.trim());
    }
  };

  const sampleCodes = ['LIV-98421-CAS', 'LIV-77210-RAB', 'LIV-63102-MRK', 'LIV-55190-TNG'];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-24 lg:pt-20 lg:pb-32">
      {/* Subtle Moroccan Geometric Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-emerald-600/15 via-teal-500/10 to-emerald-700/15 blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute -top-24 ltr:-right-24 rtl:-left-24 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.15] text-white">
              {lang === 'ar' ? (
                <>
                  وصّل طلبياتك في المغرب بسرعة وسحب أموالك في <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">24 ساعة</span>
                </>
              ) : lang === 'fr' ? (
                <>
                  Livrez vos colis partout au Maroc et recevez vos fonds COD en <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">24h</span>
                </>
              ) : (
                <>
                  Ship orders across Morocco & collect your COD funds in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">24 hours</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.desc}
            </p>

            {/* Interactive Tracking Box inside Hero */}
            <div className="bg-white/10 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-white/15 shadow-2xl max-w-xl mx-auto lg:mx-0">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 ltr:left-3 rtl:right-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4 text-emerald-400" />
                  </div>
                  <input
                    type="text"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    placeholder={t.hero.trackPlaceholder}
                    className="w-full text-xs sm:text-sm ltr:pl-9 rtl:pr-9 py-3 bg-slate-900/90 text-white rounded-xl border border-slate-700/80 focus:outline-hidden focus:ring-2 focus:ring-emerald-400 placeholder:text-slate-500 font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>{t.hero.trackBtn}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </form>

              {/* Sample Code chips */}
              <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-white/10 text-[11px] text-slate-300 flex-wrap">
                <span className="text-slate-400">{t.tracking.sampleCodes}</span>
                {sampleCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setTrackingInput(code);
                      onTrack(code);
                    }}
                    className="px-2 py-0.5 bg-slate-800/80 hover:bg-emerald-900/50 hover:text-emerald-300 border border-slate-700 rounded text-[11px] font-mono transition-colors"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Action CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => onOpenAuth('register')}
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
              >
                <span>{t.hero.startBtn}</span>
                <Sparkles className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveView('pricing')}
                className="px-5 py-3.5 bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-white text-xs sm:text-sm font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>{t.hero.pricingBtn}</span>
              </button>

              <button
                onClick={() => setActiveView('agencies')}
                className="px-4 py-3.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{t.nav.agencies}</span>
              </button>
            </div>
          </div>

          {/* Right Visual Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 shadow-2xl backdrop-blur-xl">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  ● livrih.com • En direct
                </div>
              </div>

              {/* Quick Card 1: Today's Delivery Success */}
              <div className="bg-gradient-to-br from-slate-800/90 to-slate-800/40 p-4 rounded-xl border border-slate-700/60 mb-3.5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{lang === 'ar' ? 'نسبة تسليم اليوم (Maroc)' : 'Taux de livraison global'}</span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold text-xs rounded-md">
                    +98.4%
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-white">4,820</span>
                  <span className="text-xs text-slate-400">{lang === 'ar' ? 'طرد تم تسليمه اليوم' : 'colis livrés aujourd\'hui'}</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full w-[98%]"></div>
                </div>
              </div>

              {/* Quick Card 2: Live Shipment Activity Feed */}
              <div className="space-y-2.5 text-xs">
                <div className="text-[11px] uppercase font-bold tracking-wider text-slate-400">
                  {lang === 'ar' ? 'آخر العمليات اللحظية:' : 'Flux en temps réel :'}
                </div>

                <div className="p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">LIV-98421-CAS • Casablanca</div>
                      <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'تم التسليم وقبض 690 درهم نقداً' : 'Livré - 690 MAD encaissés'}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">Il y a 2m</span>
                </div>

                <div className="p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">LIV-77210-RAB • Rabat Agdal</div>
                      <div className="text-[10px] text-slate-400">{lang === 'ar' ? 'في جولة التوزيع مع المندوب' : 'En tournée de distribution'}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-teal-400">Il y a 8m</span>
                </div>

                <div className="p-2.5 bg-slate-800/60 rounded-lg border border-slate-700/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <Banknote className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">{lang === 'ar' ? 'تحويل بنكي COD صادر' : 'Virement COD Marchand'}</div>
                      <div className="text-[10px] text-slate-400">8,900 MAD • Attijariwafa Bank</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-amber-400">{lang === 'ar' ? 'تم التحويل' : 'Viré'}</span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  {lang === 'ar' ? 'ضمان استرجاع الأموال في 24 ساعة' : 'Garantie virement COD 24h'}
                </span>
                <span className="text-emerald-400 font-bold">livrih Pay Express</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Trust KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 pt-12 border-t border-slate-800/80">
          <div className="bg-slate-900/60 border border-slate-800 p-4 sm:p-5 rounded-2xl text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">{t.hero.kpi1}</div>
            <div className="text-xs sm:text-sm font-bold text-white">{t.hero.kpi1Sub}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 sm:p-5 rounded-2xl text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-teal-400">{t.hero.kpi2}</div>
            <div className="text-xs sm:text-sm font-bold text-white">{t.hero.kpi2Sub}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 sm:p-5 rounded-2xl text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">{t.hero.kpi3}</div>
            <div className="text-xs sm:text-sm font-bold text-white">{t.hero.kpi3Sub}</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-4 sm:p-5 rounded-2xl text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-teal-400">{t.hero.kpi4}</div>
            <div className="text-xs sm:text-sm font-bold text-white">{t.hero.kpi4Sub}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
