const resolvePhotoUrl = (url) => {
  if (!url) return url;
  const match =
    url.match(/drive\.google\.com\/file\/d\/([^/]+)/) ||
    url.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&]+)/);
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}=w1000`;
  }
  return url;
};

const rawTeachers = [
  {
    id: 1,
    nama: 'Hasanudin',
    jabatan: 'Kepala Sekolah',
    mapel: 'Kepala Sekolah SMA IT Bunayya',
    periode: '2021 - Sekarang',
    foto: 'https://ui-avatars.com/api/?name=Ahmad+Fauzi&background=7A1224&color=FFFFFF&size=160',
    linkedin: '',
    instagram: '',
    email: '',
  },
  {
    id: 2,
    nama: 'maintenance',
    jabatan: 'Guru',
    mapel: 'Matematika',
    periode: '2021 - Sekarang',
    foto: 'https://ui-avatars.com/api/?name=Siti+Aminah&background=D99B26&color=FFFFFF&size=160',
    linkedin: '',
    instagram: '',
    email: '',
  },
  {
    id: 3,
    nama: 'maintenance',
    jabatan: 'Guru',
    mapel: 'Fisika',
    periode: '2022 - 2025',
    foto: 'https://ui-avatars.com/api/?name=Budi+Santoso&background=7A1224&color=FFFFFF&size=160',
    linkedin: '',
    instagram: '',
    email: '',
  },
];

export const teachers = rawTeachers.map((t) => ({
  ...t,
  foto: resolvePhotoUrl(t.foto),
}));
