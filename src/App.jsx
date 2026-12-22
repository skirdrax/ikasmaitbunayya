import { useState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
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
  const [selectedBatch, setSelectedBatch] = useState(null);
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
      {/* ===== SEO & SOCIAL SHARE ===== */}
      <Helmet>
        <title>IKA SMAIT Bunayya - Ikatan Alumni SMA IT Bunayya</title>
        <meta
          name="description"
          content="Ikatan Alumni SMAIT Bunayya. Wadah silaturahmi, kolaborasi, dan kontribusi alumni SMA IT Bunayya dari setiap angkatan. sekolah di Kota tangerang, Banten, Indonesia."
        />
        <meta
          name="keywords"
          content="IKA SMAIT Bunayya, Alumni Bunayya, SMA IT Bunayya, SMAIT BUNAYYA, Smait Bunayya, smait bunayya, Ikatan Alumni, Silaturahmi Alumni, Ikatan Alumni SMAIT Bunayya, Alumni SMAIT Bunayya, Alumni SMA IT Bunayya, Alumni SMAIT BUNAYYA, Alumni SMAITBunayya, Alumni SMAITBUNAYYA, Alumni SMAITBUNAYYA Tangerang, Alumni SMAIT BUNAYYA Indonesia  "
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IKA SMAIT Bunayya" />

        {/* ===== Google Site Verification ===== */}
        <meta
          name="google-site-verification"
          content="zkj8PKbo_BafZdgfBaR3frObEAG2Y-FqqnMKuuNvHtY"
        />

        {/* ===== Open Graph (Facebook, WhatsApp, LinkedIn) ===== */}
        <meta
          property="og:title"
          content="IKA SMA IT Bunayya - Ikatan Alumni"
        />
        <meta
          property="og:description"
          content="Ikatan Alumni SMA IT Bunayya kota Tangerang. Wadah silaturahmi, kolaborasi, dan kontribusi alumni SMA IT Bunayya dari setiap angkatan."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ika-smaitbunayya.web.id" />
        <meta
          property="og:image"
          content="https://ika-smaitbunayya.web.id/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="IKA SMAIT Bunayya" />
        <meta property="og:locale" content="id_ID" />

        {/* ===== Twitter Card ===== */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="IKA SMAIT Bunayya - Ikatan Alumni SMA IT Bunayya"
        />
        <meta
          name="twitter:description"
          content="Ikatan Alumni SMAIT Bunayya (SMA IT Bunayya) Kota Tangerang. Wadah silaturahmi, kolaborasi, dan kontribusi alumni dari setiap angkatan."
        />
        <meta
          name="twitter:image"
          content="https://ika-smaitbunayya.web.id/og-image.jpg"
        />

        {/* ===== Canonical URL ===== */}
        <link rel="canonical" href="https://ika-smaitbunayya.web.id" />

        {/* ===== Favicon & Theme ===== */}
        <meta name="theme-color" content="#7a1224" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* ===== Structured Data (JSON-LD) ===== */}
        <script type="application/ld+json">
          {JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'IKA SMAIT Bunayya',
              alternateName: [
                'SMAIT Bunayya',
                'SMA IT Bunayya',
                'Ikatan Alumni SMAIT Bunayya',
                'Ikatan Keluarga Alumni SMA IT Bunayya',
              ],
              url: 'https://ika-smaitbunayya.web.id',
              logo: 'https://ika-smaitbunayya.web.id/logo-ika.jpg',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  'Jl. Raya Villa Tangerang Indah, RT.003/RW.011, Periuk',
                addressLocality: 'Kota Tangerang',
                addressRegion: 'Banten',
                postalCode: '15131',
                addressCountry: 'ID',
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'IKA SMAIT Bunayya',
              alternateName: ['SMAIT Bunayya', 'SMA IT Bunayya'],
              url: 'https://ika-smaitbunayya.web.id',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://ika-smaitbunayya.web.id/?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            },
          ])}
        </script>
      </Helmet>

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
