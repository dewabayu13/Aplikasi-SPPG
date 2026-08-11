import React from 'react';

export type PeranUser = 'admin' | 'ahli_gizi' | 'petugas_dapur' | 'kepala_satuan';

export interface User {
  id: string;
  nama: string;
  email: string;
  peran: PeranUser;
}

export interface SatuanMaster {
  id: string;
  nama_satuan: string;
}

export type Satuan = 'kg' | 'gram' | 'liter' | 'ml' | 'pcs' | 'ikat' | 'porsi';
export type KategoriBahan = 'Karbohidrat' | 'Protein Hewani' | 'Protein Nabati' | 'Sayur' | 'Buah' | 'Bumbu';

export interface BahanBaku {
  id: string;
  nama: string;
  kategori: KategoriBahan;
  stok: number;
  satuan: Satuan;
  minStok: number;
  hargaSatuan: number;
  energi: number;
  protein: number;
  lemak: number;
  karbo: number;
}

export interface Sekolah {
  id: string;
  nama_sekolah: string;
  alamat: string;
  jenjang: 'PAUD' | 'TK' | 'SD' | 'SMP' | 'SMA' | 'Lainnya';
  kontak_penanggung_jawab: string;
}

export interface PenerimaManfaat {
  id: string;
  sekolah_id: string;
  jumlah_pm: number;
  jenis_porsi: 'besar' | 'kecil';
  periode_berlaku: string;
}

export interface B3Rekap {
  id: string;
  sekolah_id?: string;
  kategori: 'busui' | 'bumil' | 'balita';
  jumlah: number;
  periode: string;
  keterangan_detail: string;
}

export interface Menu {
  id: string;
  nama_menu: string;
  deskripsi: string;
}

export interface MenuGizi {
  id: string;
  menu_id: string;
  kalori: number;
  protein: number;
  karbohidrat: number;
  lemak: number;
}

export interface MenuBahan {
  id: string;
  menu_id: string;
  bahan_baku_id: string;
  jumlah_per_porsi: number;
}

export interface Anggaran {
  id: string;
  periode: string;
  pos_anggaran: string;
  jumlah_rencana: number;
}

export interface RealisasiAnggaran {
  id: string;
  anggaran_id: string;
  tanggal: string;
  jumlah_realisasi: number;
  keterangan: string;
}

export interface BelanjaBahan {
  id: string;
  tanggal: string;
  supplier: string;
  bahan_baku_id: string;
  jumlah: number;
  harga_satuan: number;
  total: number;
}

export interface PenggunaanBahan {
  id: string;
  tanggal: string;
  menu_id: string;
  bahan_baku_id: string;
  jumlah_terpakai: number;
}

export interface PelaksanaanHarian {
  id: string;
  tanggal: string;
  menu_id: string;
  jumlah_porsi: number;
  jumlah_penerima: number;
  jadwal_distribusi: string;
}

export interface ChecklistHarian {
  id: string;
  tanggal: string;
  item_checklist: string;
  status: 'ok' | 'tidak';
  catatan: string;
  diisi_oleh: string;
}

export interface Dokumentasi {
  id: string;
  tanggal: string;
  kegiatan_terkait: string;
  file_foto: string;
  keterangan: string;
}

export interface SOP {
  id: string;
  kategori: string;
  judul: string;
  isi: string; // or file path
}

export interface LaporanGenerated {
  id: string;
  jenis: 'harian' | 'mingguan' | 'periode' | 'bulanan';
  tanggal_mulai: string;
  tanggal_selesai: string;
  file_pdf: string;
}

export interface TransaksiBKU {
  id: string;
  tanggal: string;
  kodeAkun: string;
  uraian: string;
  debet: number;
  kredit: number;
  saldo: number;
}

export interface LogistikMutasi {
  id: string;
  tanggal: string;
  bahanBakuId: string;
  jenis: 'IN' | 'OUT';
  qty: number;
  keterangan: string;
}

export interface LaporanHarianLegacy {
  id: string;
  tanggal: string;
  targetPorsi: number;
  realisasiPorsi: number;
  sisaMakananPct: number; 
  jamDistribusi: string;
  catatan: string;
  komposisi: { bahanBakuId: string; qty: number }[];
}

export interface AKGTarget {
  kelompok: string;
  energi: number;
  protein: number;
  lemak: number;
  karbo: number;
}

export interface TargetSasaranData {
  sekolah: { porsiBesar: number; porsiKecil: number };
  b3: { porsiBesar: number; porsiKecil: number };
}

export interface SPPGContextType {
  pagu: number;
  targetSasaran: TargetSasaranData;
  totalPorsi: number;
  akgTarget: AKGTarget;
  bahanBaku: BahanBaku[];
  bku: TransaksiBKU[];
  mutasi: LogistikMutasi[];
  laporan: LaporanHarianLegacy[];
  
  // New State arrays
  users: User[];
  sekolah: Sekolah[];
  penerimaManfaat: PenerimaManfaat[];
  b3Rekap: B3Rekap[];
  menu: Menu[];
  menuGizi: MenuGizi[];
  menuBahan: MenuBahan[];
  anggaran: Anggaran[];
  realisasiAnggaran: RealisasiAnggaran[];
  belanjaBahan: BelanjaBahan[];
  penggunaanBahan: PenggunaanBahan[];
  pelaksanaanHarian: PelaksanaanHarian[];
  checklistHarian: ChecklistHarian[];
  dokumentasi: Dokumentasi[];
  sop: SOP[];
  laporanGenerated: LaporanGenerated[];
  
  // Setters for new state arrays
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setSekolah: React.Dispatch<React.SetStateAction<Sekolah[]>>;
  setMenu: React.Dispatch<React.SetStateAction<Menu[]>>;
  setChecklistHarian: React.Dispatch<React.SetStateAction<ChecklistHarian[]>>;
  setPelaksanaanHarian: React.Dispatch<React.SetStateAction<PelaksanaanHarian[]>>;
  setDokumentasi: React.Dispatch<React.SetStateAction<Dokumentasi[]>>;
  setSop: React.Dispatch<React.SetStateAction<SOP[]>>;
  
  // Actions
  updateTargetSasaran: (target: TargetSasaranData) => void;
  beliBahanBaku: (bahanBakuId: string, qty: number, totalHarga: number, tanggal: string) => void;
  catatProduksi: (komposisi: { bahanBakuId: string; qty: number }[], targetPorsi: number, realisasiPorsi: number, wastePct: number, jamDistribusi: string, tanggal: string) => void;
  tambahTransaksiBKU: (uraian: string, debet: number, kredit: number, tanggal: string, kodeAkun?: string) => void;
  tambahBahanBaku: (bahan: Omit<BahanBaku, 'id' | 'stok'>) => void;
  editBahanBaku: (id: string, bahan: Omit<BahanBaku, 'id' | 'stok'>) => void;
  generateLPJJson: () => any;
}
