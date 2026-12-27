import { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MapSection from './components/MapSection';
import BatchDirectory from './components/BatchDirectory';
import KampusAlumni from './components/KampusAlumni';
import Footer from './components/Footer';
import './styles/index.css';

const StudentOverlay = lazy(() => import('./components/StudentOverlay'));
const ProfileModal = lazy(() => import('./components/ProfileModal'));
const SaranPage = lazy(() => import('./components/SaranPage'));
const TentangPage = lazy(() => import('./components/TentangPage'));
const PopupNotification = lazy(() => import('./components/PopupNotification'));

function App() {
  const [selectedBatch, setSelectedBatchState] = useState(() => {
    const saved = sessionStorage.getItem('ika_selected_batch');
    return saved ? JSON.parse(saved) : null;
  });

  const setSelectedBatch = (batchId) => {
    setSelectedBatchState(batchId);
    if (batchId) {
      sessionStorage.setItem('ika_selected_batch', JSON.stringify(batchId));
    } else {
      sessionStorage.removeItem('ika_selected_batch');
    }
  };
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showSaranPage, setShowSaranPage] = useState(false);
  const [showTentangPage, setShowTentangPage] = useState(() => {
    return sessionStorage.getItem('ika_show_tentang') === 'true';
  });

  const handleOpenTentang = () => {
    sessionStorage.setItem('ika_show_tentang', 'true');
    setShowTentangPage(true);
  };

  const handleCloseTentang = () => {
    sessionStorage.removeItem('ika_show_tentang');
    setShowTentangPage(false);
  };

  const handleSearchResult = (student) => {
    setSelectedStudent(student);
  };

  // ===== FUNGSI BALIK KE DIREKTORI =====
  const handleBackToDirectory = () => {
    setSelectedBatch(null);
    // Hapus class overlay-open dari body
    document.body.classList.remove('overlay-open');
    // Scroll ke direktori dengan smooth
    setTimeout(() => {
      const direktoriSection = document.getElementById('direktori');
      if (direktoriSection) {
        direktoriSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // Jika halaman Saran aktif, tampilkan itu saja
  if (showSaranPage) {
    return (
      <Suspense fallback={null}>
        <SaranPage onBack={() => setShowSaranPage(false)} />
      </Suspense>
    );
  }

  // Jika halaman Tentang aktif, tampilkan itu saja
  if (showTentangPage) {
    return (
      <Suspense fallback={null}>
        <TentangPage onBack={handleCloseTentang} />
      </Suspense>
    );
  }

  return (
    <>
      <Navbar
        onSaranClick={() => setShowSaranPage(true)}
        onTentangClick={handleOpenTentang}
      />
      <Hero onSearchResult={handleSearchResult} />
      <MapSection />
      <BatchDirectory onSelectBatch={setSelectedBatch} />
      <KampusAlumni />
      <Footer />

      <Suspense fallback={null}>
        {selectedBatch && (
          <StudentOverlay
            batchId={selectedBatch}
            onBack={handleBackToDirectory}
            onSelectStudent={setSelectedStudent}
          />
        )}

        {selectedStudent && (
          <ProfileModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
          />
        )}

        {/* ===== POPUP NOTIFIKASI ===== */}
        <PopupNotification />
      </Suspense>
    </>
  );
}

export default App;
