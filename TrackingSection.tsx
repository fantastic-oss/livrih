import React, { useState, useEffect } from 'react';
import {
  Search,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  Truck,
  Printer,
  FileText,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Language, Parcel } from '../../types';
import { translations } from '../../i18n/translations';

interface TrackingSectionProps {
  lang: Language;
  parcels: Parcel[];
  initialTrackingCode?: string;
}

export const TrackingSection: React.FC<TrackingSectionProps> = ({
  lang,
  parcels,
  initialTrackingCode = '',
}) => {
  const [searchInput, setSearchInput] = useState(initialTrackingCode || '');
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    if (initialTrackingCode) {
      setSearchInput(initialTrackingCode);
      const found = parcels.find(
        (p) => p.trackingCode.toLowerCase() === initialTrackingCode.toLowerCase()
      );
      if (found) {
        setSelectedParcel(found);
      } else {
        setSelectedParcel(null);
      }
      setHasSearched(true);
    }
  }, [initialTrackingCode, parcels]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setHasSearched(true);
    const found = parcels.find(
      (p) =>
        p.trackingCode.toLowerCase() === searchInput.trim().toLowerCase() ||
        p.customerPhone === searchInput.trim()
    );

    setSelectedParcel(found || null);
  };

  const handlePrint = () => {
    window.print();
  };

  const sampleCodes = ['LIV-98421-CAS', 'LIV-77210-RAB', 'LIV-63102-MRK', 'LIV-55190-TNG', 'LIV-30811-AGA'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'LIVRE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'EN_COURS_LIVRAISON':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'AU_CENTRE_TRI':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'RAMASSE':
        return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'NON_LIVRE':
      case 'RETOURNE':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-300';
    }
  };

  return (
    <section id="tracking-section" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
            <Package className="w-3.5 h-3.5" />
            <span>{t.tracking.title}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            {t.tracking.subtitle}
          </h2>
        </div>

        {/* Tracking Input Card */}
        <div className="bg-white p-5 sm:p-7 rounded-2xl shadow-md border border-slate-200">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={t.tracking.inputLabel + ' (ex: LIV-98421-CAS)'}
                className="w-full text-sm sm:text-base px-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{t.tracking.trackAction}</span>
            </button>
          </form>

          {/* Demo quick pills */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex-wrap">
            <span className="font-medium">{t.tracking.sampleCodes}</span>
            {sampleCodes.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSearchInput(code);
                  const found = parcels.find((p) => p.trackingCode.toLowerCase() === code.toLowerCase());
                  setSelectedParcel(found || null);
                  setHasSearched(true);
                }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 rounded-lg text-xs font-mono font-medium border border-slate-200 transition-colors"
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Result: Parcel Details */}
        {hasSearched && selectedParcel && (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-300 print:shadow-none">
            {/* Header with Tracking and Status */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">
                  livrih Express Tracking
                </div>
                <h3 className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white flex items-center gap-3">
                  {selectedParcel.trackingCode}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {lang === 'ar' ? 'التاجر المرسل:' : 'Expéditeur :'} <span className="text-slate-200 font-semibold">{selectedParcel.merchantStoreName}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border ${getStatusBadge(selectedParcel.status)}`}>
                  {t.statuses[selectedParcel.status] || selectedParcel.status}
                </span>

                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 bg-slate-700/80 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.tracking.printReceipt}</span>
                </button>
              </div>
            </div>

            {/* Quick Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-50/70 border-b border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block mb-1">{t.tracking.city}</span>
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  {selectedParcel.city}
                </span>
                <span className="text-[11px] text-slate-600 block truncate">{selectedParcel.district || selectedParcel.address}</span>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">{t.tracking.codAmount}</span>
                <span className="font-black text-emerald-700 text-base">
                  {selectedParcel.codAmount} MAD
                </span>
                <span className="text-[10px] text-slate-500 block">
                  {selectedParcel.openPackageAllowed ? (lang === 'ar' ? '✓ مسموح بفتح الطرد' : '✓ Ouverture autorisée') : (lang === 'ar' ? 'مغلق' : 'Fermé')}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">{t.tracking.createdDate}</span>
                <span className="font-semibold text-slate-800">{selectedParcel.createdAt}</span>
                <span className="text-[11px] text-slate-500 block">Type: {selectedParcel.serviceType}</span>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">{t.tracking.driverContact}</span>
                <span className="font-semibold text-slate-800">
                  {selectedParcel.assignedDriverName || (lang === 'ar' ? 'جاري التعيين بالمركز' : 'En cours d\'affectation')}
                </span>
                {selectedParcel.estimatedDeliveryDate && (
                  <span className="text-[11px] text-emerald-700 font-medium block">
                    {t.tracking.estimatedDate}: {selectedParcel.estimatedDeliveryDate}
                  </span>
                )}
              </div>
            </div>

            {/* If Failure Reason exists */}
            {selectedParcel.failureReason && (
              <div className="p-4 bg-amber-50 border-b border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">
                    {lang === 'ar' ? 'ملاحظة عدم التسليم الأخيرة:' : 'Dernier motif de non-livraison :'}
                  </span>
                  <span>{t.reasons[selectedParcel.failureReason] || selectedParcel.failureReason}</span>
                  {selectedParcel.failureNotes && (
                    <span className="block mt-0.5 italic text-amber-800 font-medium">« {selectedParcel.failureNotes} »</span>
                  )}
                </div>
              </div>
            )}

            {/* Proof of Delivery (if delivered) */}
            {selectedParcel.proofOfDelivery && (
              <div className="p-5 bg-emerald-50/60 border-b border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t.tracking.podTitle}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">{t.tracking.deliveredTo}:</span>
                    <span className="font-bold text-slate-900">{selectedParcel.proofOfDelivery.recipientName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{t.tracking.cashCollected}:</span>
                    <span className="font-bold text-emerald-700">{selectedParcel.proofOfDelivery.cashCollected} MAD</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">{lang === 'ar' ? 'تاريخ وساعة التسليم:' : 'Date et heure :'}</span>
                    <span className="font-bold text-slate-900">{selectedParcel.proofOfDelivery.deliveryDate}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step-by-Step Delivery Timeline */}
            <div className="p-6 space-y-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>{t.tracking.timelineTitle}</span>
              </h4>

              <div className="relative pl-6 rtl:pr-6 rtl:pl-0 border-l-2 rtl:border-r-2 rtl:border-l-0 border-emerald-500/30 space-y-6">
                {selectedParcel.history && selectedParcel.history.length > 0 ? (
                  selectedParcel.history.map((event, index) => (
                    <div key={event.id || index} className="relative group">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[31px] rtl:-right-[31px] top-1 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white shadow-xs"></div>

                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 mb-1">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">
                            {lang === 'ar' ? event.statusLabelAr : lang === 'fr' ? event.statusLabelFr : event.statusLabelEn}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">
                            {event.timestamp}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{event.location}</span>
                        </div>
                        {event.note && (
                          <div className="mt-1.5 text-[11px] text-slate-500 bg-white px-2.5 py-1 rounded border border-slate-100">
                            {event.note}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">{lang === 'ar' ? 'جاري تحديث السجل اللوجستي' : 'Historique en cours de mise à jour'}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Not Found state */}
        {hasSearched && !selectedParcel && (
          <div className="bg-white p-8 rounded-2xl shadow-md border border-red-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'ar' ? 'تعذر العثور على الشحنة' : 'Colis introuvable'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              {t.tracking.notFound}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
