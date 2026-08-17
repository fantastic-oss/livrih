import React, { useState } from 'react';
import {
  X,
  Truck,
  User,
  Lock,
  Mail,
  Phone,
  Building2,
  MapPin,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  KeyRound,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, UserRole } from '../../types';
import { MOROCCAN_CITIES_TARIFS } from '../../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialTab?: 'login' | 'register';
  onLoginSuccess: (role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialTab = 'login',
  onLoginSuccess,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [selectedRole, setSelectedRole] = useState<UserRole>('merchant');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('contact@atlasfashion.ma');
  const [loginPassword, setLoginPassword] = useState('••••••••');

  // Register form state
  const [regStep, setRegStep] = useState<'form' | 'otp' | 'success'>('form');
  const [fullName, setFullName] = useState('');
  const [storeName, setStoreName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [monthlyParcels, setMonthlyParcels] = useState('100 - 300 colis / mois');
  const [otpCode, setOtpCode] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(selectedRole);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegStep('otp');
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setRegStep('success');
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
    setTimeout(() => {
      onLoginSuccess('merchant');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black shadow-xs">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">
                livrih<span className="text-emerald-600">.</span>
              </h3>
              <span className="text-[10px] text-slate-500 font-semibold block">
                {lang === 'ar' ? 'البوابة الموحدة للمنصة' : 'Portail d\'authentification'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => { setTab('login'); setRegStep('form'); }}
            className={`flex-1 py-2 rounded-lg transition-colors cursor-pointer ${
              tab === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'ar' ? 'تسجيل الدخول' : 'Connexion'}
          </button>
          <button
            onClick={() => { setTab('register'); setRegStep('form'); }}
            className={`flex-1 py-2 rounded-lg transition-colors cursor-pointer ${
              tab === 'register'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'ar' ? 'فتح حساب تاجر جديد' : 'Devenir Client (Marchand)'}
          </button>
        </div>

        {/* Login Tab */}
        {tab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            {/* Quick Role Picker */}
            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-700">
                {lang === 'ar' ? 'نوع الحساب / الفضاء المراد دخوله:' : 'Rôle de l\'espace à consulter :'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('merchant');
                    setLoginEmail('contact@atlasfashion.ma');
                  }}
                  className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                    selectedRole === 'merchant'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <User className="w-4 h-4 mx-auto mb-1 text-emerald-600" />
                  <span className="text-[11px] block">{lang === 'ar' ? 'التاجر' : 'Marchand'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('driver');
                    setLoginEmail('hassan.amrani@livrih.com');
                  }}
                  className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                    selectedRole === 'driver'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <Truck className="w-4 h-4 mx-auto mb-1 text-slate-700" />
                  <span className="text-[11px] block">{lang === 'ar' ? 'السائق / الموزع' : 'Livreur'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('admin');
                    setLoginEmail('admin@livrih.com');
                  }}
                  className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                    selectedRole === 'admin'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-teal-600" />
                  <span className="text-[11px] block">{lang === 'ar' ? 'الإدارة' : 'Admin'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {lang === 'ar' ? 'البريد الإلكتروني أو رقم الهاتف' : 'Email ou Numéro de téléphone'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute ltr:left-3 rtl:right-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3.5 ltr:pl-9 rtl:pr-9 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-slate-700">
                  {lang === 'ar' ? 'كلمة المرور' : 'Mot de passe'}
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); alert(lang === 'ar' ? 'تم إرسال رابط استرجاع كلمة المرور' : 'Lien de réinitialisation envoyé'); }} className="text-[11px] text-emerald-700 hover:underline">
                  {lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Mot de passe oublié ?'}
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute ltr:left-3 rtl:right-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 ltr:pl-9 rtl:pr-9 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {lang === 'ar' ? 'دخول الفضاء مباشرة' : 'Accéder à l\'espace'}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {lang === 'ar'
                  ? 'تسجيل دخول تجريبي فوري محمل ببيانات حقيقية للشحنات والفواتير.'
                  : 'Connexion démo instantanée avec commandes, factures et suivi en direct.'}
              </span>
            </div>
          </form>
        )}

        {/* Register Tab */}
        {tab === 'register' && (
          <div>
            {regStep === 'form' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {lang === 'ar' ? 'الاسم الكامل' : 'Nom complet'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Yassine Bennani"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {lang === 'ar' ? 'اسم المتجر / العلامة' : 'Nom de la Boutique'}
                    </label>
                    <input
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder="Atlas Fashion"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {lang === 'ar' ? 'رقم الهاتف' : 'Téléphone WhatsApp'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0661234567"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {lang === 'ar' ? 'المدينة' : 'Ville du siège'}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                    >
                      {MOROCCAN_CITIES_TARIFS.map((c) => (
                        <option key={c.id} value={c.nameFr}>
                          {lang === 'ar' ? c.nameAr : c.nameFr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'البريد الإلكتروني' : 'Adresse e-mail'}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@boutique.ma"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'حجم الطرود الشهري المتوقع' : 'Volume de colis mensuel estimé'}
                  </label>
                  <select
                    value={monthlyParcels}
                    onChange={(e) => setMonthlyParcels(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="50 - 150 colis / mois">50 - 150 {lang === 'ar' ? 'طرد / شهر' : 'colis / mois'}</option>
                    <option value="150 - 500 colis / mois">150 - 500 {lang === 'ar' ? 'طرد / شهر' : 'colis / mois'}</option>
                    <option value="500 - 1500 colis / mois">500 - 1500 {lang === 'ar' ? 'طرد / شهر' : 'colis / mois'}</option>
                    <option value="+1500 colis / mois">+1500 {lang === 'ar' ? 'طرد / شهر' : 'colis / mois'}</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all"
                  >
                    {lang === 'ar' ? 'متابعة والتحقق برمز OTP' : 'Continuer (Vérification OTP)'}
                  </button>
                </div>
              </form>
            )}

            {regStep === 'otp' && (
              <form onSubmit={handleOtpVerify} className="space-y-4 text-xs text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <KeyRound className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">
                    {lang === 'ar' ? 'أدخل رمز التحقق المرسل لهاتفك' : 'Code de vérification OTP'}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {lang === 'ar'
                      ? 'أرسلنا رمزاً تجريبياً إلى رقمك عبر SMS/WhatsApp'
                      : 'Un code à 4 chiffres a été envoyé sur votre numéro.'}
                  </p>
                </div>

                <input
                  type="text"
                  maxLength={4}
                  placeholder="8 8 2 1"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-40 text-center tracking-widest text-lg font-mono font-bold px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 mx-auto block"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRegStep('form')}
                    className="flex-1 py-2.5 border border-slate-300 text-slate-700 font-semibold rounded-xl"
                  >
                    {lang === 'ar' ? 'رجوع' : 'Retour'}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs"
                  >
                    {lang === 'ar' ? 'تأكيد الحساب' : 'Valider mon compte'}
                  </button>
                </div>
              </form>
            )}

            {regStep === 'success' && (
              <div className="p-6 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-950">
                  {lang === 'ar' ? 'مبروك! تم فتح حساب التاجر بنجاح' : 'Félicitations ! Compte créé'}
                </h4>
                <p className="text-xs text-emerald-800">
                  {lang === 'ar' ? 'جاري تحويلكم إلى فضاء التاجر الخاص بكم...' : 'Redirection vers votre espace marchand...'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
