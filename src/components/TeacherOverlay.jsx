import { useState } from 'react';
import { teachers } from '../data/teachers';

export default function TeacherOverlay({ onClose }) {
  const [search, setSearch] = useState('');

  const filtered = teachers.filter(
    (t) =>
      t.nama.toLowerCase().includes(search.toLowerCase()) ||
      t.mapel.toLowerCase().includes(search.toLowerCase()) ||
      (t.jabatan || '').toLowerCase().includes(search.toLowerCase()) ||
      t.periode.toLowerCase().includes(search.toLowerCase()),
  );

  const kepalaSekolah = filtered.filter(
    (t) => t.jabatan?.toLowerCase() === 'kepala sekolah',
  );
  const guruBiasa = filtered.filter(
    (t) => t.jabatan?.toLowerCase() !== 'kepala sekolah',
  );

  const renderCard = (t) => (
    <div
      className="student-card"
      key={t.id}
      style={{
        borderRadius: '18px',
        border: '1px solid rgba(122, 18, 36, 0.08)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
      }}>
      <div className="student-photo">
        <img
          src={t.foto}
          referrerPolicy="no-referrer"
          alt={t.nama}
          loading="lazy"
          decoding="async"
          width="74"
          height="74"
        />
      </div>
      <h4>{t.nama}</h4>
      <div className="status">{t.mapel}</div>
      <div className="badge-tahfizh">{t.periode}</div>
    </div>
  );

  const renderSectionTitle = (title, count) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '18px',
        paddingBottom: '10px',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span
          style={{
            width: '4px',
            height: '22px',
            borderRadius: '4px',
            background: 'linear-gradient(180deg, var(--forest), var(--gold))',
          }}
        />
        <h3
          style={{
            fontFamily: 'var(--serif)',
            color: 'var(--forest)',
            margin: 0,
            fontSize: '20px',
          }}>
          {title}
        </h3>
      </div>
      <span
        style={{
          fontSize: '12px',
          fontWeight: 600,
          color: 'var(--gold-metal)',
          background: 'var(--gold-light)',
          padding: '4px 12px',
          borderRadius: '999px',
        }}>
        {count} orang
      </span>
    </div>
  );

  return (
    <div className="overlay">
      <div
        className="overlay-top"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        }}>
        <div className="container">
          <button
            type="button"
            className="btn-back"
            onClick={onClose}
            style={{ position: 'relative', zIndex: 21, cursor: 'pointer' }}>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Kembali ke Direktori
          </button>
        </div>
      </div>

      <div className="container">
        <div
          className="overlay-head"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '32px',
          }}>
          <div>
            <h2>Riwayat Guru SMA IT Bunayya</h2>
            <p>
              {filtered.length} pendidik yang pernah &amp; sedang mengajar di SMA
              IT Bunayya
            </p>
          </div>
          <div style={{ position: 'relative', minWidth: '260px' }}>
            <input
              type="text"
              placeholder="Cari nama, jabatan, mapel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(122, 18, 36, 0.15)',
                background: '#fafafa',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>
        </div>

        {kepalaSekolah.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            {renderSectionTitle('Kepala Sekolah', kepalaSekolah.length)}
            <div className="student-grid">{kepalaSekolah.map(renderCard)}</div>
          </div>
        )}

        {guruBiasa.length > 0 && (
          <div style={{ paddingBottom: '56px' }}>
            {renderSectionTitle('Guru & Tenaga Pendidik', guruBiasa.length)}
            <div className="student-grid">{guruBiasa.map(renderCard)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
