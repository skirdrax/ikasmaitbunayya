export default function ProfileModal({ student, onClose }) {
  if (!student) {
    console.log('⚠️ ProfileModal: student null');
    return null;
  }

  console.log('✅ ProfileModal rendering untuk:', student.nama);

  return (
    <div
      className="modal-backdrop show"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          console.log('🔄 Klik backdrop, close modal');
          onClose();
        }
      }}>
      <div className="modal">
        <div className="modal-top">
          <button className="modal-close" onClick={onClose} aria-label="Tutup">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="modal-photo">
            <img
              src={student.foto}
              referrerPolicy="no-referrer"
              alt={student.nama}
              loading="lazy"
              decoding="async"
              width="100"
              height="100"
            />
          </div>
          <h3 className="modal-name">{student.nama}</h3>
          <div className="modal-sub">{student.jurusan}</div>
        </div>

        <div className="modal-body">
          <div className="modal-card">
            <h5>Kampus</h5>
            <p>{student.kampus}</p>
          </div>
          <div className="modal-card">
            <h5>Kota</h5>
            <p>{student.kota}</p>
          </div>
          <div className="modal-card">
            <h5>Angkatan</h5>
            <p>{student.angkatan}</p>
          </div>

          <div className="modal-socials">
            <a
              href={
                student.linkedin
                  ? student.linkedin.startsWith('http')
                    ? student.linkedin
                    : `https://linkedin.com/in/${student.linkedin.replace(/^@|^in\//, '')}`
                  : '#'
              }
              target={student.linkedin ? '_blank' : undefined}
              rel={student.linkedin ? 'noopener noreferrer' : undefined}
              title="LinkedIn">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={
                student.instagram
                  ? student.instagram.startsWith('http')
                    ? student.instagram
                    : `https://instagram.com/${student.instagram.replace(/^@/, '')}`
                  : '#'
              }
              target={student.instagram ? '_blank' : undefined}
              rel={student.instagram ? 'noopener noreferrer' : undefined}
              title="Instagram">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a
              href={student.email ? `mailto:${student.email}` : '#'}
              title="Email">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 6l10 7 10-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
