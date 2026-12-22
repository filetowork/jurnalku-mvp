mkdir -p src/components src/pages
cat <<'EOF' > src/components/JurnalCard.tsx
import { useState } from 'react';

export interface JurnalCardProps {
  id: string;
  tanggal: string;
  kelas: string;
  topik: string;
  ringkasan: string;
  initialDirekap?: boolean;
  onToggleRekap?: (id: string, direkap: boolean) => void;
}

export function JurnalCard({
  id,
  tanggal,
  kelas,
  topik,
  ringkasan,
  initialDirekap = false,
  onToggleRekap,
}: JurnalCardProps) {
  const [direkap, setDirekap] = useState(initialDirekap);

  const handleToggle = () => {
    const next = !direkap;
    setDirekap(next);
    onToggleRekap?.(id, next);
  };

  return (
    <article className="jurnal-card">
      <div className="jurnal-meta">
        <span>{tanggal}</span> · <span>{kelas}</span> ·{' '}
        <span>{direkap ? 'Masuk Rekap' : 'Draf'}</span>
      </div>
      <h3>{topik}</h3>
      <p>{ringkasan}</p>
      <button
        type="button"
        aria-pressed={direkap}
        onClick={handleToggle}
      >
        {direkap ? 'Hapus dari Rekap' : 'Tambah ke Rekap'}
      </button>
    </article>
  );
}
EOF
