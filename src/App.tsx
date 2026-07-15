import React, { useState } from 'react';
import { RPPProvider, useRPP } from './context/RPPContext';
import { Header } from './components/layout/Header';
import { AboutModal } from './components/modals/AboutModal';
import { HelpModal } from './components/modals/HelpModal';
import { ApiConfigModal } from './components/modals/ApiConfigModal';
import { CustomAlertModal, AlertData } from './components/modals/CustomAlertModal';
import { Loader } from './components/common/Loader';
import { ModuleIdentityForm } from './components/forms/ModuleIdentityForm';
import { StudentIdentificationForm } from './components/forms/StudentIdentificationForm';
import { CapaianPembelajaranForm } from './components/forms/CapaianPembelajaranForm';
import { OutputSection } from './components/outputs/OutputSection';
import { RPPDocument } from './components/outputs/RPPDocument';

const AppContent: React.FC = () => {
  const { rppData } = useRPP();
  
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isApiConfigOpen, setIsApiConfigOpen] = useState(false);
  const [isApiSaved, setIsApiSaved] = useState(false);
  
  const [alertData, setAlertData] = useState<AlertData>({ isOpen: false, message: '', type: 'error' });

  // State to manage sections visibility
  const [showSection3, setShowSection3] = useState(false); // TP Output & Generate ATP
  const [showSection4, setShowSection4] = useState(false); // ATP Output & Generate KKTP
  const [showSection5, setShowSection5] = useState(false); // KKTP Output & Generate RPP
  const [showRPP, setShowRPP] = useState(false);           // Final RPP Output

  const handleShowAlert = (message: string, type: 'error'|'warning'|'success') => {
    setAlertData({ isOpen: true, message, type });
  };

  const handleApiSaved = () => {
    setIsApiSaved(true);
    setTimeout(() => setIsApiSaved(false), 2000);
  };

  const scrollToElement = (id: string) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div id="main-app">
      <Header 
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenApiConfig={() => setIsApiConfigOpen(true)}
        isApiSaved={isApiSaved}
      />
      
      <main className="container mx-auto p-4 md:p-6">
        <ModuleIdentityForm />
        <StudentIdentificationForm />
        
        <CapaianPembelajaranForm 
          onSuccess={() => {
            setShowSection3(true);
            scrollToElement('section-3');
          }}
          onShowAlert={handleShowAlert}
          onOpenApiConfig={() => setIsApiConfigOpen(true)}
        />

        <OutputSection
          id="section-3"
          title="4. Tujuan Pembelajaran (TP)"
          content={rppData.tujuanPembelajaran}
          buttonText="Lanjutkan ke Alur Tujuan Pembelajaran"
          isVisible={showSection3}
          nextStepType="ATP"
          onGenerateNext={() => {
            setShowSection4(true);
            scrollToElement('section-4');
          }}
          onShowAlert={handleShowAlert}
        />

        <OutputSection
          id="section-4"
          title="5. Alur Tujuan Pembelajaran (ATP)"
          content={rppData.alurTujuanPembelajaran}
          buttonText="Lanjutkan ke Kriteria Ketercapaian"
          isVisible={showSection4}
          nextStepType="KKTP"
          onGenerateNext={() => {
            setShowSection5(true);
            scrollToElement('section-5');
          }}
          onShowAlert={handleShowAlert}
        />

        <OutputSection
          id="section-5"
          title="6. Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)"
          content={rppData.kktp}
          buttonText="Susun Rencana Pembelajaran Mendalam"
          buttonClass="btn-success"
          isVisible={showSection5}
          nextStepType="RPP"
          onGenerateNext={() => {
            setShowRPP(true);
            scrollToElement('rpp-output-container');
          }}
          onShowAlert={handleShowAlert}
        />

        <div id="rpp-output-container">
          <RPPDocument isVisible={showRPP} />
        </div>
      </main>

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      <ApiConfigModal 
        isOpen={isApiConfigOpen} 
        onClose={() => setIsApiConfigOpen(false)} 
        onSave={handleApiSaved}
        onShowAlert={handleShowAlert}
      />
      <CustomAlertModal 
        alert={alertData} 
        onClose={() => setAlertData({ ...alertData, isOpen: false })} 
      />
      
      <Loader />
    </div>
  );
};

function App() {
  return (
    <RPPProvider>
      <AppContent />
    </RPPProvider>
  );
}

export default App;
