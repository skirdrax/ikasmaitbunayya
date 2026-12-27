import { teachers } from '../data/teachers';

export default function TeacherDirectory({ onOpen }) {
  return (
    <section className="section directory-section" id="direktori-guru">
      <div className="container">
        <div className="section-head" data-aos="fade-up" data-aos-delay="0">
          <div className="eyebrow">Direktori Guru</div>
          <h2>Riwayat Guru SMA IT Bunayya</h2>
          <p>
            Mengenang dan terhubung kembali dengan para guru yang pernah maupun
            sedang mengajar di SMA IT Bunayya
          </p>
        </div>

        <div className="batch-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div
            className="batch-card"
            onClick={onOpen}
            style={{ cursor: 'pointer' }}>
            <div
              className="batch-photo"
              style={{ height: 'clamp(220px, 28vw, 340px)' }}>
              <img
                src="/public/assets/angkatan/4.webp"
                alt="Direktori Guru SMA IT Bunayya"
                loading="lazy"
                decoding="async"
              />
              <span className="batch-tag">{teachers.length} Guru</span>
            </div>
            <div
              className="batch-body"
              style={{ padding: '28px 28px', textAlign: 'left' }}>
              <h3>Daftar Guru SMA IT Bunayya</h3>
              <p style={{ maxWidth: '560px', margin: '0 0 20px' }}>
                Riwayat para pendidik yang telah membimbing alumni SMA IT Bunayya
                dari berbagai angkatan.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'inline-flex',
                  justifyContent: 'center',
                  padding: '12px 28px',
                }}>
                Lihat Daftar Guru
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
