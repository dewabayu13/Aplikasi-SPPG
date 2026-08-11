import { createContext, useContext, useState, ReactNode } from 'react';
import { SPPGContextType, BahanBaku, TransaksiBKU, LogistikMutasi, LaporanHarianLegacy, AKGTarget, TargetSasaranData, User, Sekolah, PenerimaManfaat, B3Rekap, Menu, MenuGizi, MenuBahan, Anggaran, RealisasiAnggaran, BelanjaBahan, PenggunaanBahan, PelaksanaanHarian, ChecklistHarian, Dokumentasi, SOP, LaporanGenerated } from '../types';

const defaultAKG: AKGTarget = {
  kelompok: 'Anak Sekolah Dasar (7-9 Tahun)',
  energi: 1650, // kkal/hari (asumsi 1/3 pemenuhan harian = ~550 kkal) - kita gunakan target 1x makan
  protein: 40,  // g/hari -> target 1x makan ~13g
  lemak: 55,    // g/hari -> target 1x makan ~18g
  karbo: 250,   // g/hari -> target 1x makan ~83g
};

// Target 1x Makan (sekitar 30-35% dari AKG Harian)
const targetSatuKaliMakan: AKGTarget = {
  kelompok: 'Target 1x Makan (SD)',
  energi: 550,
  protein: 15,
  lemak: 18,
  karbo: 80,
};

const initialBahanBaku: BahanBaku[] = [
  { id: 'B001', nama: 'Beras Putih', kategori: 'Karbohidrat', stok: 50, satuan: 'kg', minStok: 10, hargaSatuan: 14000, energi: 360, protein: 6.8, lemak: 0.7, karbo: 79.8 },
  { id: 'B002', nama: 'Daging Ayam', kategori: 'Protein Hewani', stok: 15, satuan: 'kg', minStok: 5, hargaSatuan: 38000, energi: 295, protein: 14.8, lemak: 25.0, karbo: 0 },
  { id: 'B003', nama: 'Telur Ayam', kategori: 'Protein Hewani', stok: 10, satuan: 'kg', minStok: 3, hargaSatuan: 28000, energi: 155, protein: 12.6, lemak: 10.6, karbo: 1.1 },
  { id: 'B004', nama: 'Tempe', kategori: 'Protein Nabati', stok: 5, satuan: 'kg', minStok: 2, hargaSatuan: 15000, energi: 192, protein: 19.0, lemak: 10.8, karbo: 7.6 },
  { id: 'B005', nama: 'Bayam', kategori: 'Sayur', stok: 3, satuan: 'kg', minStok: 1, hargaSatuan: 8000, energi: 23, protein: 2.9, lemak: 0.4, karbo: 3.6 },
  { id: 'B006', nama: 'Jeruk', kategori: 'Buah', stok: 10, satuan: 'kg', minStok: 2, hargaSatuan: 20000, energi: 45, protein: 0.9, lemak: 0.2, karbo: 11.2 },
];

const initialBKU: TransaksiBKU[] = [
  { id: 'T001', tanggal: new Date().toISOString(), kodeAkun: '4.1.1', uraian: 'Penerimaan Dana Pagu Operasional SPPG Tahap 1', debet: 500000000, kredit: 0, saldo: 500000000 }
];

export const SPPGContext = createContext<SPPGContextType | undefined>(undefined);

export function SPPGProvider({ children }: { children: ReactNode }) {
  const [pagu] = useState<number>(500000000);
  const [targetSasaran, setTargetSasaran] = useState<TargetSasaranData>({
    sekolah: { porsiBesar: 100, porsiKecil: 50 },
    b3: { porsiBesar: 20, porsiKecil: 30 }
  }); 
  const totalPorsi = targetSasaran.sekolah.porsiBesar + targetSasaran.sekolah.porsiKecil + targetSasaran.b3.porsiBesar + targetSasaran.b3.porsiKecil;
  const [akgTarget] = useState<AKGTarget>(targetSatuKaliMakan);
  
  const [bahanBaku, setBahanBaku] = useState<BahanBaku[]>(initialBahanBaku);
  const [bku, setBku] = useState<TransaksiBKU[]>(initialBKU);
  const [mutasi, setMutasi] = useState<LogistikMutasi[]>([]);
  const [laporan, setLaporan] = useState<LaporanHarianLegacy[]>([]);

  // New State arrays corresponding to the blueprint
  const [users, setUsers] = useState<User[]>([]);
  const [sekolah, setSekolah] = useState<Sekolah[]>([]);
  const [penerimaManfaat, setPenerimaManfaat] = useState<PenerimaManfaat[]>([]);
  const [b3Rekap, setB3Rekap] = useState<B3Rekap[]>([]);
  const [menu, setMenu] = useState<Menu[]>([]);
  const [menuGizi, setMenuGizi] = useState<MenuGizi[]>([]);
  const [menuBahan, setMenuBahan] = useState<MenuBahan[]>([]);
  const [anggaran, setAnggaran] = useState<Anggaran[]>([]);
  const [realisasiAnggaran, setRealisasiAnggaran] = useState<RealisasiAnggaran[]>([]);
  const [belanjaBahan, setBelanjaBahan] = useState<BelanjaBahan[]>([]);
  const [penggunaanBahan, setPenggunaanBahan] = useState<PenggunaanBahan[]>([]);
  const [pelaksanaanHarian, setPelaksanaanHarian] = useState<PelaksanaanHarian[]>([]);
  const [checklistHarian, setChecklistHarian] = useState<ChecklistHarian[]>([]);
  const [dokumentasi, setDokumentasi] = useState<Dokumentasi[]>([]);
  const [sop, setSop] = useState<SOP[]>([]);
  const [laporanGenerated, setLaporanGenerated] = useState<LaporanGenerated[]>([]);

  const updateTargetSasaran = (target: TargetSasaranData) => {
    setTargetSasaran(target);
  };

  const tambahTransaksiBKU = (uraian: string, debet: number, kredit: number, tanggal: string, kodeAkun: string = '5.1.1') => {
    setBku(prev => {
      const lastSaldo = prev.length > 0 ? prev[prev.length - 1].saldo : 0;
      const newSaldo = lastSaldo + debet - kredit;
      const newTx: TransaksiBKU = {
        id: `T${String(prev.length + 1).padStart(3, '0')}`,
        tanggal,
        kodeAkun,
        uraian,
        debet,
        kredit,
        saldo: newSaldo
      };
      return [...prev, newTx];
    });
  };

  const beliBahanBaku = (bahanBakuId: string, qty: number, totalHarga: number, tanggal: string) => {
    // 1. Update Stok
    setBahanBaku(prev => prev.map(b => b.id === bahanBakuId ? { ...b, stok: b.stok + qty } : b));
    
    // 2. Catat Mutasi
    const namaBahan = bahanBaku.find(b => b.id === bahanBakuId)?.nama || 'Bahan Baku';
    const mutasiId = `M${String(mutasi.length + 1).padStart(3, '0')}`;
    setMutasi(prev => [...prev, {
      id: mutasiId,
      tanggal,
      bahanBakuId,
      jenis: 'IN',
      qty,
      keterangan: `Pembelian ${namaBahan} sebanyak ${qty}`
    }]);

    // 3. Potong Kas BKU
    tambahTransaksiBKU(`Pembelian Bahan Baku: ${namaBahan} (${qty})`, 0, totalHarga, tanggal, '5.1.2');
  };

  const tambahBahanBaku = (bahan: Omit<BahanBaku, 'id' | 'stok'>) => {
    setBahanBaku(prev => {
      const newId = `B${String(prev.length + 1).padStart(3, '0')}`;
      return [...prev, {
        id: newId,
        stok: 0,
        ...bahan
      }];
    });
  };

  const editBahanBaku = (id: string, bahan: Omit<BahanBaku, 'id' | 'stok'>) => {
    setBahanBaku(prev => prev.map(b => b.id === id ? { ...b, ...bahan } : b));
  };

  const catatProduksi = (
    komposisi: { bahanBakuId: string; qty: number }[],
    targetPorsi: number,
    realisasiPorsi: number,
    wastePct: number,
    jamDistribusi: string,
    tanggal: string
  ) => {
    // 1. Kurangi Stok Logistik
    setBahanBaku(prev => {
      const next = [...prev];
      komposisi.forEach(k => {
        const idx = next.findIndex(b => b.id === k.bahanBakuId);
        if (idx !== -1) {
          next[idx] = { ...next[idx], stok: Math.max(0, next[idx].stok - k.qty) };
        }
      });
      return next;
    });

    // 2. Catat Mutasi Keluar
    const newMutasi: LogistikMutasi[] = komposisi.map((k, i) => ({
      id: `M_OUT_${Date.now()}_${i}`,
      tanggal,
      bahanBakuId: k.bahanBakuId,
      jenis: 'OUT',
      qty: k.qty,
      keterangan: `Produksi Dapur Harian: ${realisasiPorsi} porsi`
    }));
    setMutasi(prev => [...prev, ...newMutasi]);

    // 3. Catat Laporan Harian
    setLaporan(prev => [...prev, {
      id: `L${String(prev.length + 1).padStart(3, '0')}`,
      tanggal,
      targetPorsi,
      realisasiPorsi,
      sisaMakananPct: wastePct,
      jamDistribusi,
      catatan: wastePct > 5 ? 'PERINGATAN: Sisa makanan (waste) > 5%. Rekomendasi evaluasi menu / substitusi.' : 'Waste dalam batas toleransi.',
      komposisi
    }]);
  };

  const generateLPJJson = () => {
    // Format required: "periode", "kode_sppg", "penerima", "tanggal", "pagu", "logistik_keuangan", "evaluasi_gizi"
    
    // Hitung evaluasi gizi dari laporan harian terakhir (contoh)
    let evaluasiGizi = [];
    if (laporan.length > 0) {
      const lastLap = laporan[laporan.length - 1];
      let totalEnergi = 0, totalProtein = 0, totalLemak = 0, totalKarbo = 0;
      
      lastLap.komposisi.forEach(k => {
        const bb = bahanBaku.find(b => b.id === k.bahanBakuId);
        if (bb) {
          // Asumsi qty dalam kg, kandungan gizi per 100g. 
          // qty * 1000 / 100 = qty * 10 
          const multiplier = bb.satuan === 'kg' ? (k.qty * 10) : (k.qty / 100);
          const perPorsiMultiplier = multiplier / lastLap.realisasiPorsi;
          
          totalEnergi += bb.energi * perPorsiMultiplier;
          totalProtein += bb.protein * perPorsiMultiplier;
          totalLemak += bb.lemak * perPorsiMultiplier;
          totalKarbo += bb.karbo * perPorsiMultiplier;
        }
      });

      evaluasiGizi = [
        { parameter: 'Energi (kkal)', target: akgTarget.energi, capaian: Math.round(totalEnergi), deviasi: Math.round(totalEnergi - akgTarget.energi) },
        { parameter: 'Protein (g)', target: akgTarget.protein, capaian: Math.round(totalProtein), deviasi: Math.round(totalProtein - akgTarget.protein) },
        { parameter: 'Lemak (g)', target: akgTarget.lemak, capaian: Math.round(totalLemak), deviasi: Math.round(totalLemak - akgTarget.lemak) },
        { parameter: 'Karbohidrat (g)', target: akgTarget.karbo, capaian: Math.round(totalKarbo), deviasi: Math.round(totalKarbo - akgTarget.karbo) },
      ];
    }

    const logistik_keuangan = bahanBaku.map(b => {
      const volMasuk = mutasi.filter(m => m.bahanBakuId === b.id && m.jenis === 'IN').reduce((sum, m) => sum + m.qty, 0);
      const volKeluar = mutasi.filter(m => m.bahanBakuId === b.id && m.jenis === 'OUT').reduce((sum, m) => sum + m.qty, 0);
      return {
        komoditas: b.nama,
        rencana_vol: b.minStok * 4, // dummy plan
        realisasi_vol: volKeluar,
        harga: b.hargaSatuan,
        total: volKeluar * b.hargaSatuan,
        status: b.stok < b.minStok ? 'Kritis' : 'Aman'
      };
    });

    return {
      periode: "Agustus 2026",
      kode_sppg: "SPPG-BGN-001",
      penerima: totalPorsi,
      tanggal: new Date().toISOString().split('T')[0],
      pagu: pagu,
      logistik_keuangan,
      evaluasi_gizi: evaluasiGizi
    };
  };

  return (
    <SPPGContext.Provider value={{
      pagu, targetSasaran, totalPorsi, akgTarget, bahanBaku, bku, mutasi, laporan,
      users, sekolah, penerimaManfaat, b3Rekap, menu, menuGizi, menuBahan, 
      anggaran, realisasiAnggaran, belanjaBahan, penggunaanBahan, 
      pelaksanaanHarian, checklistHarian, dokumentasi, sop, laporanGenerated,
      setUsers, setSekolah, setMenu, setChecklistHarian, setPelaksanaanHarian, setDokumentasi, setSop,
      updateTargetSasaran, beliBahanBaku, catatProduksi, tambahTransaksiBKU, tambahBahanBaku, editBahanBaku, generateLPJJson
    }}>
      {children}
    </SPPGContext.Provider>
  );
}

export const useSPPG = () => {
  const context = useContext(SPPGContext);
  if (context === undefined) {
    throw new Error('useSPPG must be used within a SPPGProvider');
  }
  return context;
};
