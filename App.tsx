import React, { useState, useEffect } from 'react';
import { Language, UserRole, Parcel, Invoice, ReturnItem, ClaimTicket, User, FailureReason } from './types';
import {
  INITIAL_PARCELS,
  INITIAL_INVOICES,
  INITIAL_RETURNS,
  INITIAL_CLAIMS,
  INITIAL_USERS,
  MOROCCAN_CITIES_TARIFS,
  INITIAL_AGENCIES,
  FAQ_DATA,
  BLOG_DATA,
  CAREERS_DATA,
} from './data/mockData';

// UI Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/public/HeroSection';
import { TrackingSection } from './components/public/TrackingSection';
import { PricingCalculator } from './components/public/PricingCalculator';
import { ServicesSection } from './components/public/ServicesSection';
import { HowItWorks } from './components/public/HowItWorks';
import { AgencyLocator } from './components/public/AgencyLocator';
import { FAQSection } from './components/public/FAQSection';
import { BlogSection } from './components/public/BlogSection';
import { CareersSection } from './components/public/CareersSection';
import { ContactSection } from './components/public/ContactSection';
import { LegalModal } from './components/public/LegalModal';
import { AuthModal } from './components/auth/AuthModal';

// Role Dashboards
import { MerchantDashboard } from './components/merchant/MerchantDashboard';
import { DriverPanel } from './components/driver/DriverPanel';
import { AdminPanel } from './components/admin/AdminPanel';

export function App() {
  // Localization State
  const [lang, setLang] = useState<Language>('ar');

  // Role & Authentication State
  const [currentRole, setCurrentRole] = useState<UserRole>('guest');
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);

  // Public Navigation View
  const [activeView, setActiveView] = useState<string>('home');

  // Central Application Data State
  const [parcels, setParcels] = useState<Parcel[]>(INITIAL_PARCELS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [returns, setReturns] = useState<ReturnItem[]>(INITIAL_RETURNS);
  const [claims, setClaims] = useState<ClaimTicket[]>(INITIAL_CLAIMS);

  // Modals & Tracking Search
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'returns' | null>(null);
  const [trackingSearchCode, setTrackingSearchCode] = useState<string>('');

  // Handle Document Direction & Title based on Language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') {
      document.title = 'livrih | منصة التوصيل واللوجستيك الأولى في المغرب';
    } else if (lang === 'fr') {
      document.title = 'livrih | Plateforme Logistique & Livraison Express au Maroc';
    } else {
      document.title = 'livrih | Moroccan Express Logistics & COD Delivery';
    }
  }, [lang]);

  // Handle Role Switching
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'merchant') {
      const merchant = users.find((u) => u.role === 'merchant') || users[0];
      setCurrentUser(merchant);
    } else if (role === 'driver') {
      const driver = users.find((u) => u.role === 'driver') || users[1];
      setCurrentUser(driver);
    } else if (role === 'admin') {
      const admin = users.find((u) => u.role === 'admin') || users[2];
      setCurrentUser(admin);
    }
  };

  const handleOpenAuth = (tab: 'login' | 'register' = 'login') => {
    setAuthInitialTab(tab);
    setIsAuthOpen(true);
  };

  const handleTrackSubmit = (code: string) => {
    setTrackingSearchCode(code);
    setActiveView('tracking');
    const el = document.getElementById('tracking-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add new parcel from Merchant
  const handleAddParcel = (newParcel: Parcel) => {
    setParcels((prev) => [newParcel, ...prev]);
  };

  // Add claim ticket from Merchant
  const handleAddClaim = (newClaim: ClaimTicket) => {
    setClaims((prev) => [newClaim, ...prev]);
  };

  // Update parcel status from Driver or Admin
  const handleUpdateParcelStatus = (
    parcelId: string,
    status: any,
    details?: { failureReason?: FailureReason; failureNotes?: string; cashCollected?: number; recipientName?: string }
  ) => {
    const today = new Date().toISOString().split('T')[0];
    const timeStr = `${today} ${new Date().toLocaleTimeString().slice(0, 5)}`;

    setParcels((prev) =>
      prev.map((p) => {
        if (p.id !== parcelId) return p;

        const updatedHistory = [...(p.history || [])];

        if (status === 'LIVRE') {
          updatedHistory.push({
            id: `h-${Date.now()}`,
            status: 'LIVRE',
            statusLabelAr: `تم التسليم بنجاح وقبض ${details?.cashCollected || p.codAmount} درهم`,
            statusLabelFr: `Colis livré - ${details?.cashCollected || p.codAmount} MAD encaissés`,
            statusLabelEn: `Delivered - ${details?.cashCollected || p.codAmount} MAD collected`,
            location: p.city,
            timestamp: timeStr,
          });

          return {
            ...p,
            status: 'LIVRE',
            failureReason: undefined,
            failureNotes: undefined,
            proofOfDelivery: {
              deliveryDate: timeStr,
              recipientName: details?.recipientName || p.customerName,
              cashCollected: details?.cashCollected || p.codAmount,
            },
            history: updatedHistory,
          };
        }

        if (status === 'NON_LIVRE') {
          updatedHistory.push({
            id: `h-${Date.now()}`,
            status: 'NON_LIVRE',
            statusLabelAr: `تعذر التسليم: ${details?.failureReason}`,
            statusLabelFr: `Échec livraison: ${details?.failureReason}`,
            statusLabelEn: `Delivery failed: ${details?.failureReason}`,
            location: p.city,
            timestamp: timeStr,
            note: details?.failureNotes,
          });

          return {
            ...p,
            status: 'NON_LIVRE',
            failureReason: details?.failureReason,
            failureNotes: details?.failureNotes,
            history: updatedHistory,
          };
        }

        return {
          ...p,
          status,
          history: updatedHistory,
        };
      })
    );
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-emerald-500 selection:text-white ${lang === 'ar' ? 'font-cairo' : 'font-sans'}`}>
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        currentRole={currentRole}
        setCurrentRole={handleRoleChange}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenAuth={handleOpenAuth}
        onTrackSubmit={handleTrackSubmit}
      />

      {/* Main View Router */}
      <div className="flex-1">
        {/* Role View: Merchant Dashboard */}
        {currentRole === 'merchant' && (
          <MerchantDashboard
            lang={lang}
            currentUser={currentUser}
            parcels={parcels}
            invoices={invoices}
            returns={returns}
            claims={claims}
            onAddParcel={handleAddParcel}
            onAddClaim={handleAddClaim}
            onLogout={() => handleRoleChange('guest')}
            onTrackCode={handleTrackSubmit}
          />
        )}

        {/* Role View: Driver Panel */}
        {currentRole === 'driver' && (
          <DriverPanel
            lang={lang}
            currentUser={currentUser}
            parcels={parcels}
            onUpdateParcelStatus={handleUpdateParcelStatus}
            onLogout={() => handleRoleChange('guest')}
          />
        )}

        {/* Role View: Admin Panel */}
        {currentRole === 'admin' && (
          <AdminPanel
            lang={lang}
            currentUser={currentUser}
            parcels={parcels}
            users={users}
            onLogout={() => handleRoleChange('guest')}
          />
        )}

        {/* Role View: Public Guest Portal */}
        {currentRole === 'guest' && (
          <main>
            {/* View: Home Page */}
            {activeView === 'home' && (
              <>
                <HeroSection
                  lang={lang}
                  onTrack={handleTrackSubmit}
                  onOpenAuth={handleOpenAuth}
                  setActiveView={setActiveView}
                />

                <ServicesSection
                  lang={lang}
                  onOpenRegister={() => handleOpenAuth('register')}
                />

                <PricingCalculator
                  lang={lang}
                  cities={MOROCCAN_CITIES_TARIFS}
                  onOpenRegister={() => handleOpenAuth('register')}
                />

                <HowItWorks
                  lang={lang}
                  onOpenRegister={() => handleOpenAuth('register')}
                />

                <AgencyLocator
                  lang={lang}
                  agencies={INITIAL_AGENCIES}
                />

                <FAQSection
                  lang={lang}
                  faqItems={FAQ_DATA}
                />

                <BlogSection
                  lang={lang}
                  posts={BLOG_DATA}
                />

                <ContactSection lang={lang} />
              </>
            )}

            {/* View: Tracking Page */}
            {activeView === 'tracking' && (
              <div className="pt-8">
                <TrackingSection
                  lang={lang}
                  parcels={parcels}
                  initialTrackingCode={trackingSearchCode}
                />
              </div>
            )}

            {/* View: Pricing Page */}
            {activeView === 'pricing' && (
              <div className="pt-8">
                <PricingCalculator
                  lang={lang}
                  cities={MOROCCAN_CITIES_TARIFS}
                  onOpenRegister={() => handleOpenAuth('register')}
                />
              </div>
            )}

            {/* View: Services Page */}
            {activeView === 'services' && (
              <div className="pt-8">
                <ServicesSection
                  lang={lang}
                  onOpenRegister={() => handleOpenAuth('register')}
                />
                <HowItWorks
                  lang={lang}
                  onOpenRegister={() => handleOpenAuth('register')}
                />
              </div>
            )}

            {/* View: Agencies Locator Page */}
            {activeView === 'agencies' && (
              <div className="pt-8">
                <AgencyLocator
                  lang={lang}
                  agencies={INITIAL_AGENCIES}
                />
              </div>
            )}

            {/* View: FAQ Page */}
            {activeView === 'faq' && (
              <div className="pt-8">
                <FAQSection
                  lang={lang}
                  faqItems={FAQ_DATA}
                />
              </div>
            )}

            {/* View: Blog Page */}
            {activeView === 'blog' && (
              <div className="pt-8">
                <BlogSection
                  lang={lang}
                  posts={BLOG_DATA}
                />
              </div>
            )}

            {/* View: Careers Page */}
            {activeView === 'careers' && (
              <div className="pt-8">
                <CareersSection
                  lang={lang}
                  jobs={CAREERS_DATA}
                />
              </div>
            )}

            {/* View: Contact Page */}
            {activeView === 'contact' && (
              <div className="pt-8">
                <ContactSection lang={lang} />
              </div>
            )}
          </main>
        )}
      </div>

      {/* Footer (Rendered on guest public view) */}
      {currentRole === 'guest' && (
        <Footer
          lang={lang}
          setActiveView={setActiveView}
          onOpenLegal={(type) => setLegalModalType(type)}
        />
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        lang={lang}
        initialTab={authInitialTab}
        onLoginSuccess={(role) => handleRoleChange(role)}
      />

      {/* Legal & Policies Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        lang={lang}
      />
    </div>
  );
}
