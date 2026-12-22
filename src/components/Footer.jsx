import VisitorCounter from './VisitorCounter';

export default function Footer() {
  return (
    <footer id="kontak">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            <img
              src="/logo-ika.jpg"
              alt="Logo IKA SMA IT Bunayya"
              className="logo-img"
              width="40"
              height="40"
              loading="lazy"
            />
            <div>
              IKA SMA IT BUNAYYA
              <small
                style={{
                  color: '#c9a96e',
                  fontSize: '10px',
                  display: 'block',
                }}>
                Ikatan Keluarga Alumni SMA IT BUNAYYA
              </small>
            </div>
          </div>
          <p>Merajut silaturahmi, membina kontribusi, membangun peradaban.</p>
          <div className="footer-social">
            <a
              href="https://instagram.com/taxidi_gnosis.angcor"
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @taxidi_gnosis.angcor"
              title="@taxidi_gnosis.angcor"
              data-tooltip="@taxidi_gnosis.angcor"
              data-aos="fade-up"
              data-aos-delay="200">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/zwevten_margadarsana"
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @zwevten_margadarsana"
              title="@zwevten_margadarsana"
              data-tooltip="@zwevten_margadarsana"
              data-aos="fade-up"
              data-aos-delay="200">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/proast.vel_"
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @proast.vel_"
              title="@proast.vel_"
              data-tooltip="@proast.vel_"
              data-aos="fade-up"
              data-aos-delay="200">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Navigasi</h5>
          <a href="#beranda">Beranda</a>
          <a href="#peta">Peta Sebaran</a>
          <a href="#direktori">Direktori Angkatan</a>
          <a href="#kampus">Kampus</a>
        </div>

        <div className="footer-col">
          <h5>Informasi SMA IT Bunayya</h5>
          <a
            href="https://smait.sekolahbunayya.sch.id"
            target="_blank"
            rel="noopener noreferrer">
            smaitbunayya.sch.id
          </a>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfpKxR1NuxYIAbZan9sGvDkyNFGYhLY_2zmzJn3_NTrJi0kDw/viewform"
            target="_blank"
            rel="noopener noreferrer">
            PPDB SMAIT Bunayya
          </a>
          <a href="#">
            Jl. Raya Villa Tangerang Indah, RT.003/RW.011, Periuk, Kec. Periuk,
            Kota Tangerang, Banten 15131
          </a>
        </div>

        {/* ===== VISITOR COUNTER ===== */}
        <div className="footer-col visitor-col">
          <VisitorCounter />
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 Ikatan Alumni SMA IT Bunayya. Seluruh hak dilindungi.
        </span>
      </div>
    </footer>
  );
}
