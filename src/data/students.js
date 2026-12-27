import { batches } from './batches';
import { angkatan2024 } from './students/angkatan2024.js';
import { angkatan2025 } from './students/angkatan2025.js';
import { angkatan2026 } from './students/angkatan2026.js';
import { angkatan2027 } from './students/angkatan2027.js';

export const students = [
  ...angkatan2024,
  ...angkatan2025,
  ...angkatan2026,
  ...angkatan2027,
];

// ============ STUDENTS BY BATCH ============
export const studentsByBatch = batches.reduce((acc, batch) => {
  acc[batch.id] = students.filter((s) => s.angkatan === batch.tahun);
  return acc;
}, {});
