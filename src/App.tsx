import { useState } from 'react';
import { JurnalCard } from './components/JurnalCard';

interface JurnalItem {
  id: string;
  tanggal: string;
  kelas: string;
  topik: string;
  ringkasan: string;
  initialDirekap: boolean;
}

const JURNAL_ITEMS: JurnalItem[] = [
  {
    id: 'j-1',
    tanggal: '18 Des 2026',
    kelas: 'X IPA 2 — Matematika',
    topik: 'Persamaan Linear & Latihan Soal',
    ringkasan: '28/30 hadir; siswa aktif berdiskusi dan tugas rumah diberikan.',
    initialDirekap: true,
  },
  {
    id: 'j-2',
    tanggal: '16 Des 2026',
    kelas: 'XI IPA 1 — Matematika',
    topik: 'Fungsi Kuadrat — Pembahasan Kuis',
    ringkasan: '30/30 hadir; pembahasan soal berjalan lancar.',
    initialDirekap: false,
  },
];

export default function App() {
  const [rekapIds, setRekapIds] = useState<string[]>(() =>
    JURNAL_ITEMS.filter((item) => item.initialDirekap).map((item) => item.id)
  );

  const handleToggleRekap = (id: string, direkap: boolean) => {
    setRekapIds((prev) =>
      direkap ? [...new Set([...prev, id])] : prev.filter((itemId) => itemId !== id)
    );
  };

  return (
    <main className="jurnal-page">
      <header className="jurnal-header">
        <h1>JurnalKu</h1>
        <p>Total masuk rekap: {rekapIds.length}</p>
      </header>

      <section className="jurnal-grid" aria-label="Daftar Jurnal Harian">
        {JURNAL_ITEMS.map((item) => (
          <JurnalCard
            key={item.id}
            id={item.id}
            tanggal={item.tanggal}
            kelas={item.kelas}
            topik={item.topik}
            ringkasan={item.ringkasan}
            initialDirekap={item.initialDirekap}
            onToggleRekap={handleToggleRekap}
          />
        ))}
      </section>
    </main>
  );
}
