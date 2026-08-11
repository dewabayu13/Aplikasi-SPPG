# Peta Modul & Struktur Database — Website Administrasi SPPG

Dokumen ini adalah titik awal (blueprint kasar) sebelum mulai ngoding. Tujuannya: biar kamu punya "peta" yang jelas, dan setiap kali mulai sesi baru di Claude Code (atau tool coding lainnya), kamu tinggal kasih dokumen ini sebagai konteks — tidak perlu jelasin ulang dari nol.

---

## 1. Daftar Modul

| # | Modul | Fungsi Utama |
|---|-------|---------------|
| 1 | **Master Data** | Data dasar: unit/satuan, daftar bahan baku, daftar menu, daftar pengguna & peran (admin, petugas dapur, ahli gizi, dll) |
| 2 | **Perencanaan Anggaran** | Susun anggaran per periode, alokasi per pos (bahan, operasional, dll), bandingkan rencana vs realisasi |
| 3 | **Perencanaan Gizi** | Susun menu, hitung kandungan gizi per porsi, sesuaikan dengan standar AKG |
| 4 | **Belanja Bahan** | Catat transaksi pembelian bahan (tanggal, supplier, jumlah, harga), terhubung ke anggaran |
| 5 | **Penggunaan Bahan** | Catat pemakaian bahan harian per menu, otomatis kurangi stok |
| 6 | **Pelaksanaan Harian** | Catat kegiatan operasional harian (jumlah porsi dimasak, jumlah penerima, jadwal distribusi) |
| 7 | **Checklist Harian** | Form checklist standar (kebersihan, suhu penyimpanan, kelengkapan APD, dll) diisi tiap hari |
| 8 | **Dokumentasi Pelaksanaan** | Upload foto/bukti kegiatan, terhubung ke tanggal & kegiatan terkait |
| 9 | **SOP** | Simpan dan tampilkan dokumen SOP (bisa per kategori: kebersihan, penyimpanan, distribusi, dll) |
| 10 | **Penerima Manfaat (PM)** | Data sekolah penerima, jumlah PM per sekolah, jenis porsi (besar/kecil), rekap B3 (Busui, Bumil, Balita) detail per satuan |
| 11 | **Laporan** | Generate laporan harian, mingguan, per periode, dan bulanan — output PDF, menggabungkan data dari modul lain |

**Urutan prioritas yang disarankan** (mulai dari yang paling sering dipakai & jadi fondasi modul lain):
1. Master Data → 2. Penerima Manfaat → 3. Checklist Harian → 4. Pelaksanaan Harian → 5. Penggunaan & Belanja Bahan → 6. Perencanaan Anggaran & Gizi → 7. Dokumentasi → 8. SOP → 9. Laporan (PDF)

Penerima Manfaat naik ke urutan awal karena jumlah PM per sekolah dan rekap B3 jadi acuan hitungan porsi di modul Pelaksanaan Harian dan Perencanaan Gizi.

Laporan diletakkan paling akhir karena dia "menarik" data dari hampir semua modul lain — baru masuk akal dikerjakan setelah modul sumber datanya jalan.

---

## 2. Struktur Database Kasar (Tabel & Relasi Utama)

```
users
├── id, nama, email, password, peran (admin/ahli_gizi/petugas_dapur/dst)

satuan
├── id, nama_satuan (kg, gram, liter, pcs, dst)

bahan_baku
├── id, nama_bahan, kategori, satuan_id, stok_saat_ini

sekolah
├── id, nama_sekolah, alamat, jenjang (PAUD/TK/SD/SMP/dst), kontak_penanggung_jawab

penerima_manfaat
├── id, sekolah_id, jumlah_pm, jenis_porsi (besar/kecil), periode_berlaku

b3_rekap
├── id, sekolah_id (opsional, jika B3 juga per sekolah/posyandu), kategori (busui/bumil/balita), jumlah, periode, keterangan_detail

menu
├── id, nama_menu, deskripsi
menu_gizi
├── id, menu_id, kalori, protein, karbohidrat, lemak, dst (per porsi)
menu_bahan (resep)
├── id, menu_id, bahan_baku_id, jumlah_per_porsi

anggaran
├── id, periode (bulan/tahun), pos_anggaran, jumlah_rencana
realisasi_anggaran
├── id, anggaran_id, tanggal, jumlah_realisasi, keterangan

belanja_bahan
├── id, tanggal, supplier, bahan_baku_id, jumlah, harga_satuan, total

penggunaan_bahan
├── id, tanggal, menu_id, bahan_baku_id, jumlah_terpakai

pelaksanaan_harian
├── id, tanggal, menu_id, jumlah_porsi, jumlah_penerima, jadwal_distribusi

checklist_harian
├── id, tanggal, item_checklist, status (ok/tidak), catatan, diisi_oleh

dokumentasi
├── id, tanggal, kegiatan_terkait, file_foto, keterangan

sop
├── id, kategori, judul, isi/file_dokumen

laporan_generated
├── id, jenis (harian/mingguan/periode/bulanan), tanggal_mulai, tanggal_selesai, file_pdf
```
