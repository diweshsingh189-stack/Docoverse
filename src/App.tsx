import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExplainTermSearch } from './components/ExplainTermSearch';
import { HowItWorks } from './components/HowItWorks';
import { TrustSection } from './components/TrustSection';
import { UploadView } from './components/UploadView';
import { ReportDashboard } from './components/ReportDashboard';
import { ReportDictionaryView } from './components/ReportDictionaryView';
import { ReportGuidesView } from './components/ReportGuidesView';
import { FreeToolsView } from './components/FreeToolsView';
import { NormalRangesView } from './components/NormalRangesView';
import { ForOrganizationsView } from './components/ForOrganizationsView';
import { TopHospitalsView } from './components/TopHospitalsView';
import { AboutView } from './components/AboutView';
import { PrivacyView } from './components/PrivacyView';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Language, ReportAnalysis } from './types';
import { privacyStorage } from './services/privacyStorage';
import { reportProcessor } from './services/reportProcessor';

export function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeReport, setActiveReport] = useState<ReportAnalysis | null>(null);
  const [selectedTermId, setSelectedTermId] = useState<string | undefined>(undefined);

  // Initialize theme and restore active session if any
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    const existing = privacyStorage.getActiveReport();
    if (existing) {
      setActiveReport(existing);
    }
  }, []);

  const handleAnalysisComplete = (report: ReportAnalysis) => {
    setActiveReport(report);
    privacyStorage.setActiveReport(report);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSample = async (sampleKey: string) => {
    setCurrentView('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const result = await reportProcessor.processReport({
      sampleKey,
      language: currentLanguage,
    });
    handleAnalysisComplete(result);
  };

  const handleDeleteReport = () => {
    setActiveReport(null);
    privacyStorage.deleteActiveReport();
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUpload = () => {
    setCurrentView('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToDictionary = (termId?: string) => {
    setSelectedTermId(termId);
    setCurrentView('dictionary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
        theme={theme}
        setTheme={setTheme}
        onOpenUpload={handleOpenUpload}
      />

      {/* Main View Container */}
      <main className="main-content">
        {/* VIEW 1: HOME */}
        {currentView === 'home' && (
          <div>
            <Hero
              currentLanguage={currentLanguage}
              onOpenUpload={handleOpenUpload}
              onSelectSample={handleSelectSample}
              onExploreGuides={() => {
                setCurrentView('guides');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Instant Term Explainer Search */}
            <div style={{ margin: '24px 0 16px' }}>
              <ExplainTermSearch
                currentLanguage={currentLanguage}
                onSelectTerm={(termId) => handleNavigateToDictionary(termId)}
                onNavigateToDictionary={() => handleNavigateToDictionary()}
              />
            </div>

            {/* 3-Step Process */}
            <HowItWorks currentLanguage={currentLanguage} />

            {/* Trust & Guarantee Section */}
            <TrustSection currentLanguage={currentLanguage} />
          </div>
        )}

        {/* VIEW 2: UPLOAD & PROCESSING */}
        {currentView === 'upload' && (
          <UploadView
            currentLanguage={currentLanguage}
            onAnalysisComplete={handleAnalysisComplete}
            onSelectSample={handleSelectSample}
          />
        )}

        {/* VIEW 3: REPORT ANALYSIS DASHBOARD */}
        {currentView === 'dashboard' && activeReport && (
          <ReportDashboard
            report={activeReport}
            currentLanguage={currentLanguage}
            onDeleteReport={handleDeleteReport}
            onNavigateToDictionary={handleNavigateToDictionary}
            onChangeLanguage={(lang) => setCurrentLanguage(lang)}
          />
        )}

        {/* VIEW 4: REPORT DICTIONARY */}
        {currentView === 'dictionary' && (
          <ReportDictionaryView
            currentLanguage={currentLanguage}
            initialTermId={selectedTermId}
            onOpenUpload={handleOpenUpload}
          />
        )}

        {/* VIEW 5: REPORT GUIDES */}
        {currentView === 'guides' && (
          <ReportGuidesView
            currentLanguage={currentLanguage}
            onOpenUpload={handleOpenUpload}
            onSelectSample={handleSelectSample}
            onSelectDictionaryTerm={handleNavigateToDictionary}
          />
        )}

        {/* VIEW 6: FREE 10 HEALTH & DOC TOOLS */}
        {currentView === 'tools' && (
          <FreeToolsView
            currentLanguage={currentLanguage}
            onOpenUpload={handleOpenUpload}
            onNavigateToRanges={() => {
              setCurrentView('ranges');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 6.5: FULL BODY NORMAL RANGE CHART */}
        {currentView === 'ranges' && (
          <NormalRangesView
            currentLanguage={currentLanguage}
            onOpenUpload={handleOpenUpload}
          />
        )}

        {/* VIEW 7: TOP HOSPITALS DIRECTORY */}
        {currentView === 'hospitals' && (
          <TopHospitalsView 
            currentLanguage={currentLanguage} 
            onOpenUpload={handleOpenUpload}
          />
        )}

        {/* VIEW 8: FOR ORGANIZATIONS & HOSPITALS */}
        {currentView === 'organizations' && (
          <ForOrganizationsView currentLanguage={currentLanguage} />
        )}

        {/* VIEW 8: ABOUT */}
        {currentView === 'about' && (
          <AboutView
            currentLanguage={currentLanguage}
            onOpenUpload={handleOpenUpload}
          />
        )}

        {/* VIEW 9: PRIVACY CHARTER */}
        {currentView === 'privacy' && (
          <PrivacyView currentLanguage={currentLanguage} />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        currentLanguage={currentLanguage}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectLanguage={(lang) => setCurrentLanguage(lang)}
      />

      {/* Clean Root-level Mobile Bottom Navigation */}
      <MobileBottomNav
        currentView={currentView}
        onSelectView={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
