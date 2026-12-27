import { batches } from './batches';
import { angkatan2024 } from './students/angkatan2024.js';
import { angkatan2025 } from './students/angkatan2025.js';
import { angkatan2026 } from './students/angkatan2026.js';
import { angkatan2027 } from './students/angkatan2027.js';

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

export const students = [
  ...angkatan2024,
  ...angkatan2025,
  ...angkatan2026,
  ...angkatan2027,
].map((s) => ({ ...s, foto: resolvePhotoUrl(s.foto) }));

// ============ STUDENTS BY BATCH ============
export const studentsByBatch = batches.reduce((acc, batch) => {
  acc[batch.id] = students.filter((s) => s.angkatan === batch.tahun);
  return acc;
}, {});
