import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { Package, Plus, ShoppingCart, ArrowDownToLine, ArrowUpFromLine, AlertCircle, Edit2 } from 'lucide-react';

export default function LogistikView() {
  const { bahanBaku, mutasi, beliBahanBaku, tambahBahanBaku, editBahanBaku, pagu, bku } = useSPPG();
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editBahanId, setEditBahanId] = useState<string | null>(null);
  
  // Buy Form State
  const [selectedBahan, setSelectedBahan] = useState('');
  const [qtyBeli, setQtyBeli] = useState('');
  const [hargaTotal, setHargaTotal] = useState('');
  const saldoAkhir = bku.length > 0 ? bku[bku.length - 1].saldo : pagu;

  // Add Bahan State
  const [addForm, setAddForm] = useState({
    nama: '',
    kategori: 'Karbohidrat' as any,
    satuan: 'kg' as any,
    minStok: '',
    hargaSatuan: '',
    energi: '',
    protein: '',
    lemak: '',
    karbo: ''
  });

  const handleBeli = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBahan || !qtyBeli || !hargaTotal) return;
    
    const qtyNum = parseFloat(qtyBeli);
    const hargaNum = parseFloat(hargaTotal);
    
    if (hargaNum > saldoAkhir) {
      alert('Peringatan: Saldo BKU tidak mencukupi untuk transaksi ini!');
      return;
    }

    beliBahanBaku(selectedBahan, qtyNum, hargaNum, new Date().toISOString());
    setShowBuyModal(false);
    setSelectedBahan('');
    setQtyBeli('');
    setHargaTotal('');
  };

  const handleAddBahanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      nama: addForm.nama,
      kategori: addForm.kategori,
      satuan: addForm.satuan,
      minStok: parseFloat(addForm.minStok) || 0,
      hargaSatuan: parseFloat(addForm.hargaSatuan) || 0,
      energi: parseFloat(addForm.energi) || 0,
      protein: parseFloat(addForm.protein) || 0,
      lemak: parseFloat(addForm.lemak) || 0,
      karbo: parseFloat(addForm.karbo) || 0,
    };
    
    if (editBahanId) {
      editBahanBaku(editBahanId, payload);
    } else {
      tambahBahanBaku(payload);
    }
    
    setShowAddModal(false);
    setEditBahanId(null);
    setAddForm({
      nama: '',
      kategori: 'Karbohidrat',
      satuan: 'kg',
      minStok: '',
      hargaSatuan: '',
      energi: '',
      protein: '',
      lemak: '',
      karbo: ''
    });
  };

  const openEditModal = (b: any) => {
    setEditBahanId(b.id);
    setAddForm({
      nama: b.nama,
      kategori: b.kategori,
      satuan: b.satuan,
      minStok: b.minStok.toString(),
      hargaSatuan: b.hargaSatuan.toString(),
      energi: b.energi.toString(),
      protein: b.protein.toString(),
      lemak: b.lemak.toString(),
      karbo: b.karbo.toString()
    });
    setShowAddModal(true);
  };

  const openAddModal = () => {
    setEditBahanId(null);
    setAddForm({
      nama: '',
      kategori: 'Karbohidrat',
      satuan: 'kg',
      minStok: '',
      hargaSatuan: '',
      energi: '',
      protein: '',
      lemak: '',
      karbo: ''
    });
    setShowAddModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Kartu Stok & Gudang</h3>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <Plus size={16} /> Tambah Komoditas
          </button>
          <button 
            onClick={() => setShowBuyModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
          >
            <ShoppingCart size={16} /> Catat Pembelian (IN)
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-4 px-6 font-semibold">Komoditas</th>
                <th className="py-4 px-6 font-semibold">Kategori</th>
                <th className="py-4 px-6 font-semibold text-right">Stok Fisik</th>
                <th className="py-4 px-6 font-semibold text-right">Batas Min. (ROP)</th>
                <th className="py-4 px-6 font-semibold text-center">Status</th>
                <th className="py-4 px-6 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bahanBaku.map((b) => {
                const isKritis = b.stok <= b.minStok;
                return (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-4 px-6">
                      <div className="font-medium text-slate-800">{b.nama}</div>
                      <div className="text-xs text-slate-500">ID: {b.id}</div>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium border border-slate-200">
                        {b.kategori}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-medium text-slate-800">
                      {b.stok} <span className="text-slate-500 font-normal">{b.satuan}</span>
                    </td>
                    <td className="py-4 px-6 text-right text-slate-600">
                      {b.minStok} {b.satuan}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {isKritis ? (
                        <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 px-3 py-1 rounded-full text-xs font-medium border border-rose-200">
                          <AlertCircle size={12} /> Kritis
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sky-700 bg-sky-50 px-3 py-1 rounded-full text-xs font-medium border border-sky-200">
                          Aman
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button
                        onClick={() => openEditModal(b)}
                        className="text-slate-400 hover:text-blue-600 transition-colors p-1"
                        title="Edit Komoditas"
                      >
                        <Edit2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mutasi Log */}
      <div>
        <h4 className="text-md font-semibold text-slate-800 mb-4">Riwayat Mutasi Barang (In/Out)</h4>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6 font-semibold">Tanggal</th>
                <th className="py-3 px-6 font-semibold">Tipe</th>
                <th className="py-3 px-6 font-semibold">Komoditas</th>
                <th className="py-3 px-6 font-semibold">Keterangan</th>
                <th className="py-3 px-6 font-semibold text-right">Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mutasi.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">Belum ada riwayat mutasi.</td>
                </tr>
              ) : (
                [...mutasi].reverse().map((m) => {
                  const bb = bahanBaku.find(b => b.id === m.bahanBakuId);
                  const isMasuk = m.jenis === 'IN';
                  return (
                    <tr key={m.id}>
                      <td className="py-3 px-6 text-slate-600 whitespace-nowrap">
                        {new Date(m.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="py-3 px-6">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
                          isMasuk ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'
                        }`}>
                          {isMasuk ? <ArrowDownToLine size={12}/> : <ArrowUpFromLine size={12}/>}
                          {m.jenis}
                        </span>
                      </td>
                      <td className="py-3 px-6 font-medium text-slate-800">{bb?.nama}</td>
                      <td className="py-3 px-6 text-slate-600">{m.keterangan}</td>
                      <td className={`py-3 px-6 text-right font-bold ${isMasuk ? 'text-blue-600' : 'text-orange-600'}`}>
                        {isMasuk ? '+' : '-'}{m.qty} <span className="font-normal text-slate-500 text-xs">{bb?.satuan}</span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal / Inline Form for Purchase */}
      {showBuyModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-semibold text-slate-800">Catat Pembelian Bahan (IN)</h3>
              <button onClick={() => setShowBuyModal(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <form onSubmit={handleBeli} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Komoditas</label>
                <select 
                  required
                  value={selectedBahan}
                  onChange={(e) => setSelectedBahan(e.target.value)}
                  className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">-- Pilih Komoditas --</option>
                  {bahanBaku.map(b => (
                    <option key={b.id} value={b.id}>{b.nama}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kuantitas Masuk</label>
                  <div className="relative">
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={qtyBeli}
                      onChange={(e) => setQtyBeli(e.target.value)}
                      className="w-full rounded-lg border-slate-300 border pl-3 pr-10 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <span className="absolute right-3 top-2 text-slate-400 text-sm">
                      {selectedBahan ? bahanBaku.find(b => b.id === selectedBahan)?.satuan : ''}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Total Biaya (Rp)</label>
                  <input 
                    required
                    type="number"
                    value={hargaTotal}
                    onChange={(e) => setHargaTotal(e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Contoh: 150000"
                  />
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button type="button" onClick={() => setShowBuyModal(false)} className="px-4 py-2 text-slate-600 font-medium text-sm hover:bg-slate-100 rounded-lg">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 rounded-lg">
                  Simpan Transaksi
                </button>
              </div>
              <p className="text-xs text-slate-500 text-center">Tindakan ini akan otomatis menambah stok Logistik dan mengurangi saldo Buku Kas Umum (BKU).</p>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add Komoditas */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <h3 className="font-semibold text-slate-800">
                {editBahanId ? 'Edit Komoditas' : 'Tambah Komoditas Baru'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <form onSubmit={handleAddBahanSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
              <div>
                <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 border-b pb-2">Informasi Umum</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nama Bahan Baku</label>
                    <input 
                      required
                      type="text"
                      value={addForm.nama}
                      onChange={(e) => setAddForm({...addForm, nama: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                    <select 
                      value={addForm.kategori}
                      onChange={(e) => setAddForm({...addForm, kategori: e.target.value as any})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    >
                      <option value="Karbohidrat">Karbohidrat</option>
                      <option value="Protein Hewani">Protein Hewani</option>
                      <option value="Protein Nabati">Protein Nabati</option>
                      <option value="Sayur">Sayur</option>
                      <option value="Buah">Buah</option>
                      <option value="Bumbu">Bumbu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Satuan Master</label>
                    <select 
                      value={addForm.satuan}
                      onChange={(e) => setAddForm({...addForm, satuan: e.target.value as any})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    >
                      <option value="kg">Kilogram (kg)</option>
                      <option value="liter">Liter (l)</option>
                      <option value="pcs">Pieces (pcs)</option>
                      <option value="ikat">Ikat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Batas Minimum (ROP)</label>
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={addForm.minStok}
                      onChange={(e) => setAddForm({...addForm, minStok: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Estimasi Harga Satuan (Rp)</label>
                    <input 
                      required
                      type="number"
                      value={addForm.hargaSatuan}
                      onChange={(e) => setAddForm({...addForm, hargaSatuan: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 border-b pb-2">Kandungan Gizi (Per 100 gram/ml)</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Energi (kkal)</label>
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={addForm.energi}
                      onChange={(e) => setAddForm({...addForm, energi: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Protein (g)</label>
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={addForm.protein}
                      onChange={(e) => setAddForm({...addForm, protein: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Lemak (g)</label>
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={addForm.lemak}
                      onChange={(e) => setAddForm({...addForm, lemak: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Karbohidrat (g)</label>
                    <input 
                      required
                      type="number"
                      step="0.1"
                      value={addForm.karbo}
                      onChange={(e) => setAddForm({...addForm, karbo: e.target.value})}
                      className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 mt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-slate-600 font-medium text-sm hover:bg-slate-100 rounded-lg">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white font-medium text-sm hover:bg-sky-700 rounded-lg">
                  Simpan Komoditas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
