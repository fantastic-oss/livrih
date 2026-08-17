import React, { useState } from 'react';
import {
  X,
  Plus,
  Package,
  MapPin,
  Phone,
  User,
  DollarSign,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import { Language, Parcel, CityTarif } from '../../types';
import { MOROCCAN_CITIES_TARIFS } from '../../data/mockData';

interface MerchantNewParcelModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onAddParcel: (newParcel: Parcel) => void;
}

export const MerchantNewParcelModal: React.FC<MerchantNewParcelModalProps> = ({
  isOpen,
  onClose,
  lang,
  onAddParcel,
}) => {
  const [mode, setMode] = useState<'single' | 'bulk'>('single');

  // Single form
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [cityId, setCityId] = useState('casablanca');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');
  const [productName, setProductName] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);
  const [codAmount, setCodAmount] = useState(350);
  const [weightKg, setWeightKg] = useState(1);
  const [openAllowed, setOpenAllowed] = useState(true);
  const [fragile, setFragile] = useState(false);
  const [notes, setNotes] = useState('');

  // Bulk Sheets simulation
  const [bulkSheetUrl, setBulkSheetUrl] = useState('https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZj_...');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccessCount, setSyncSuccessCount] = useState<number | null>(null);

  if (!isOpen) return null;

  const selectedCity = MOROCCAN_CITIES_TARIFS.find((c) => c.id === cityId) || MOROCCAN_CITIES_TARIFS[0];

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const cityCode = selectedCity.nameFr.substring(0, 3).toUpperCase();
    const trackingCode = `LIV-${randomDigits}-${cityCode}`;
    const today = new Date().toISOString().split('T')[0];

    const parcel: Parcel = {
      id: `p-${Date.now()}`,
      trackingCode,
      merchantId: 'u-merchant-1',
      merchantStoreName: 'Atlas Fashion Store',
      customerName: recipientName,
      customerPhone: recipientPhone,
      city: selectedCity.nameFr,
      district: district || selectedCity.nameFr,
      address: address || 'Centre-ville',
      productName: productName || 'Pack Article',
      productQuantity: productQuantity || 1,
      codAmount: Number(codAmount),
      shippingFee: selectedCity.deliveryPrice,
      returnFee: selectedCity.returnPrice,
      serviceType: fragile ? 'FRAGILE' : 'STANDARD',
      status: 'CREE',
      openPackageAllowed: openAllowed,
      weightKg: Number(weightKg),
      notes: notes,
      createdAt: today,
      history: [
        {
          id: `h-${Date.now()}`,
          status: 'CREE',
          statusLabelAr: 'تم إنشاء الطلب وجاري التحضير للجمع',
          statusLabelFr: 'Colis créé - En attente de ramassage',
          statusLabelEn: 'Parcel created - Pending pickup',
          location: selectedCity.nameFr,
          timestamp: `${today} 10:00`,
        },
      ],
    };

    onAddParcel(parcel);
    onClose();
  };

  const handleBulkSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncSuccessCount(5);

      // Add 2 generated parcels
      const p1: Parcel = {
        id: `p-${Date.now()}-1`,
        trackingCode: `LIV-${Math.floor(10000 + Math.random() * 90000)}-RAB`,
        merchantId: 'u-merchant-1',
        merchantStoreName: 'Atlas Fashion Store',
        customerName: 'Samira Tazi',
        customerPhone: '0661998877',
        city: 'Rabat',
        district: 'Agdal',
        address: 'Avenue de France',
        productName: 'Robe Brodée Traditionnelle',
        productQuantity: 1,
        codAmount: 580,
        shippingFee: 35,
        returnFee: 15,
        serviceType: 'STANDARD',
        status: 'CREE',
        openPackageAllowed: true,
        weightKg: 1,
        createdAt: new Date().toISOString().split('T')[0],
        history: [],
      };

      const p2: Parcel = {
        id: `p-${Date.now()}-2`,
        trackingCode: `LIV-${Math.floor(10000 + Math.random() * 90000)}-MRK`,
        merchantId: 'u-merchant-1',
        merchantStoreName: 'Atlas Fashion Store',
        customerName: 'Karim Naciri',
        customerPhone: '0663445566',
        city: 'Marrakech',
        district: 'Guéliz',
        address: 'Rue de la Liberté',
        productName: 'Pack 3 T-shirts Coton',
        productQuantity: 1,
        codAmount: 420,
        shippingFee: 40,
        returnFee: 15,
        serviceType: 'STANDARD',
        status: 'CREE',
        openPackageAllowed: true,
        weightKg: 1,
        createdAt: new Date().toISOString().split('T')[0],
        history: [],
      };

      onAddParcel(p1);
      onAddParcel(p2);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-xs">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">
                {lang === 'ar' ? 'إضافة طرد جديد' : 'Nouveau Colis à expédier'}
              </h3>
              <span className="text-[11px] text-slate-500">
                {lang === 'ar' ? 'تسجيل فوري مع إصدار بوليصة الشحن والباركود' : 'Enregistrement direct & génération du bordereau'}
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

        {/* Mode Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setMode('single')}
            className={`flex-1 py-2 rounded-lg transition-colors cursor-pointer ${
              mode === 'single'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'ar' ? 'إدخال يدوي لطرد واحد' : 'Saisie unitaire'}
          </button>
          <button
            onClick={() => setMode('bulk')}
            className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'bulk'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'استيراد Google Sheets / Excel' : 'Import Google Sheets / Excel'}</span>
          </button>
        </div>

        {mode === 'single' ? (
          <form onSubmit={handleSingleSubmit} className="space-y-4 text-xs">
            {/* Recipient Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>{lang === 'ar' ? 'بيانات المستلم (الزبون في المغرب)' : 'Informations Destinataire'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'اسم الزبون' : 'Nom & Prénom du client'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Khadija Mansouri"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'رقم الهاتف (WhatsApp)' : 'Numéro de téléphone'} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    placeholder="0612345678"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'المدينة' : 'Ville de destination'} *
                  </label>
                  <select
                    value={cityId}
                    onChange={(e) => setCityId(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  >
                    {MOROCCAN_CITIES_TARIFS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {lang === 'ar' ? c.nameAr : c.nameFr} ({c.deliveryPrice} MAD - {c.slaHours})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'الحي أو المنطقة' : 'Quartier / District'}
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Maarif, Hay Riad, Guéliz..."
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {lang === 'ar' ? 'العنوان التفصيلي' : 'Adresse complète'}
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Appt 4, Immeuble B, Rue..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Product & COD Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                <span>{lang === 'ar' ? 'محتوى الطرد ومبلغ التحصيل (COD)' : 'Détails Colis & Montant COD'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'اسم السلعة / الوصف' : 'Désignation article'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Caftan Royal Bleu Taille M"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {lang === 'ar' ? 'مبلغ الدفع عند الاستلام (MAD)' : 'Montant COD à encaisser'} *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={codAmount}
                    onChange={(e) => setCodAmount(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono font-bold text-emerald-800"
                  />
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200/60">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={openAllowed}
                    onChange={(e) => setOpenAllowed(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="font-medium text-slate-700">
                    {lang === 'ar' ? 'السماح بفتح الطرد للمعاينة' : 'Autoriser l\'ouverture du colis'}
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fragile}
                    onChange={(e) => setFragile(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500"
                  />
                  <span className="font-medium text-slate-700">
                    {lang === 'ar' ? 'طرد قابل للكسر (Fragile)' : 'Article fragile'}
                  </span>
                </label>
              </div>
            </div>

            {/* Fee summary pill */}
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex justify-between items-center text-xs">
              <span className="text-slate-700">
                {lang === 'ar' ? 'رسوم التوصيل المطبقة على هذه الوجهة:' : 'Frais de livraison appliqués :'}
              </span>
              <span className="font-black text-emerald-800 text-sm">
                {selectedCity.deliveryPrice} MAD ({selectedCity.slaHours})
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حفظ وإصدار الطرد فوراً' : 'Enregistrer le colis'}</span>
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'ar' ? 'ربط مباشر مع Google Sheets أو Shopify' : 'Synchronisation Google Sheets / Shopify'}</span>
              </div>
              <p className="text-emerald-800 leading-relaxed">
                {lang === 'ar'
                  ? 'قم بلصق رابط جدول Google Sheets لمتجرك لتحميل جميع الطلبيات الجديدة تلقائياً بدون إدخال يدوي.'
                  : 'Collez le lien de votre feuille Google Sheets contenant vos commandes pour les importer en 1 clic.'}
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {lang === 'ar' ? 'رابط جدول الطلبيات (Google Sheets / Webhook)' : 'URL Google Sheets partagée'}
              </label>
              <input
                type="text"
                value={bulkSheetUrl}
                onChange={(e) => setBulkSheetUrl(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
              />
            </div>

            {syncSuccessCount !== null && (
              <div className="p-4 bg-emerald-100 text-emerald-900 rounded-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>
                  {lang === 'ar'
                    ? `تم بنجاح استيراد ${syncSuccessCount} شحنات جديدة وإصدار أرقام التتبع!`
                    : `${syncSuccessCount} commandes importées avec succès avec leurs codes de suivi !`}
                </span>
              </div>
            )}

            <button
              type="button"
              disabled={isSyncing}
              onClick={handleBulkSync}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isSyncing ? (
                <span>{lang === 'ar' ? 'جاري مزامنة وقراءة الأعمدة...' : 'Synchronisation en cours...'}</span>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'بدء المزامنة واستيراد الطلبيات' : 'Importer les commandes maintenant'}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
