import { useState, useEffect } from 'react';
import ManfaatIKA from './ManfaatIKA';

export default function TentangPage({ onBack }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="tentang-loader">
        <div className="tentang-loader-ring">
          <img src="/favicon.png" alt="IKA SMA IT Bunayya" />
        </div>
        <p className="tentang-loader-text">Memuat Tentang IKA...</p>
      </div>
    );
  }

  return (
    <div className="tentang-page" style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <button
          onClick={onBack}
          className="btn btn-outline"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '10px',
            border: '1px solid var(--forest)',
            color: 'var(--forest)',
            fontWeight: 600,
            fontSize: '14px',
          }}>
          ← Kembali ke Beranda
        </button>
        <span
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 700,
            color: 'var(--forest)',
            fontSize: '16px',
          }}>
          Tentang IKA SMA IT Bunayya
        </span>
      </div>

      <section className="section" style={{ paddingBottom: '24px' }}>
        <div className="container" style={{ maxWidth: '880px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '28px',
              flexWrap: 'wrap',
              marginBottom: '28px',
              padding: '18px 32px',
              background: '#ffffff',
              borderRadius: '24px',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              boxShadow: '0 10px 30px rgba(122, 18, 36, 0.07)',
            }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <img
                src="/logo-sma.jpg"
                alt="Logo SMA Islam Terpadu Bunayya"
                width="80"
                height="80"
                style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '12px' }}
              />
              <span style={{ fontWeight: 600, fontSize: '12px', color: 'var(--ink-soft)', letterSpacing: '0.02em' }}>
                SMA IT Bunayya
              </span>
            </div>

            <div style={{ width: '1px', height: '64px', background: 'rgba(0, 0, 0, 0.08)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <img
                src="/logo-ika.jpg"
                alt="Logo IKA SMA IT Bunayya"
                width="80"
                height="80"
                style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '12px' }}
              />
              <span style={{ fontWeight: 600, fontSize: '12px', color: 'var(--ink-soft)', letterSpacing: '0.02em' }}>
                IKA SMA IT Bunayya
              </span>
            </div>
          </div>

          <div className="eyebrow">Tentang Kami</div>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 38px)', marginBottom: '16px' }}>
            Ikatan Keluarga Alumni SMA IT Bunayya
          </h1>
          <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--ink-soft)', marginBottom: '12px', textAlign: 'justify' }}>
            IKA SMA IT Bunayya adalah wadah resmi silaturahmi, kolaborasi, dan kontribusi bagi seluruh alumni SMA Islam Terpadu Bunayya Kota Tangerang dari berbagai angkatan. Organisasi ini hadir untuk menjaga eratnya tali persaudaraan sekaligus membangun komunikasi lintas generasi di antara para lulusan.
          </p>
          <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--ink-soft)', marginBottom: '28px', textAlign: 'justify' }}>
            Melalui jejaring alumni ini, kami berkomitmen untuk saling terhubung, berbagi pengalaman seputar dunia kampus dan karier, serta membuka peluang kerja sama profesional. Selain itu, ikatan ini juga menjadi sarana untuk memberikan dampak positif yang nyata bagi adik-adik kelas, almamater tercinta, dan masyarakat luas.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px',
              textAlign: 'left',
              marginTop: '12px',
            }}>
            <div
              style={{
                background: '#fff',
                padding: '22px',
                borderRadius: '14px',
                border: '1px solid rgba(122, 18, 36, 0.12)',
                boxShadow: 'var(--shadow)',
              }}>
              <h3 style={{ fontSize: '17px', color: 'var(--forest)', marginBottom: '8px' }}>Visi Kami</h3>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ink-soft)' }}>
                Menjadi ikatan alumni yang solid, inspiratif, dan berkontribusi nyata dalam membangun peradaban
                berlandaskan nilai-nilai keislaman dan keilmuan.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                padding: '22px',
                borderRadius: '14px',
                border: '1px solid rgba(122, 18, 36, 0.12)',
                boxShadow: 'var(--shadow)',
              }}>
              <h3 style={{ fontSize: '17px', color: 'var(--forest)', marginBottom: '8px' }}>Misi & Peran</h3>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ink-soft)' }}>
                Menghubungkan alumni lintas angkatan di seluruh Indonesia, mendampingi siswa SMA IT Bunayya
                menuju perguruan tinggi impian, serta membuka ruang kolaborasi profesional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ManfaatIKA />
    </div>
  );
}
