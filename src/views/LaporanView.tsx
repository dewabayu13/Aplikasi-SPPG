import { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { FileJson, ClipboardList, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function LaporanView() {
  const { laporan, bahanBaku, totalPorsi, catatProduksi, generateLPJJson } = useSPPG();
  const [showInputForm, setShowInputForm] = useState(false);
  
  // State for recording daily production
  const [realisasi, setRealisasi] = useState(totalPorsi.toString());
  const [waste, setWaste] = useState('2.5');
  const [jam, setJam] = useState('07:30');
  
  // Dummy composition selector for daily execution
  const [selectedBahan, setSelectedBahan] = useState('');
  const [qty, setQty] = useState('');
  const [komposisiList, setKomposisiList] = useState<{bahanBakuId: string, qty: number}[]>([]);

  const handleAddBahan = () => {
    if(!selectedBahan || !qty) return;
    setKomposisiList([...komposisiList, { bahanBakuId: selectedBahan, qty: parseFloat(qty) }]);
    setSelectedBahan('');
    setQty('');
  };

  const handleSaveLaporan = () => {
    if (komposisiList.length === 0) {
      alert('Harap tambahkan minimal 1 bahan baku yang digunakan hari ini.');
      return;
    }
    catatProduksi(
      komposisiList,
      totalPorsi,
      parseInt(realisasi),
      parseFloat(waste),
      jam,
      new Date().toISOString()
    );
    setShowInputForm(false);
    setKomposisiList([]);
  };

  const handleDownloadJSON = () => {
    const data = generateLPJJson();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LPJ_SPPG_${data.periode.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Laporan & LPJ Bulanan</h3>
          <p className="text-sm text-slate-500 mt-1">Evaluasi hasil produksi harian dan generator manifes LPJ cetak.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowInputForm(true)}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <ClipboardList size={16} /> Catat Produksi Harian
          </button>
          <button 
            onClick={handleDownloadJSON}
            className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 flex items-center gap-2"
          >
            <FileJson size={16} /> Ekspor Manifes JSON
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h4 className="font-semibold text-slate-800">Rekapitulasi Laporan Harian Dapur</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6 font-semibold">Tanggal & Jam</th>
                <th className="py-3 px-6 font-semibold text-center">Porsi (Target / Real)</th>
                <th className="py-3 px-6 font-semibold text-center">Sisa (Waste)</th>
                <th className="py-3 px-6 font-semibold">Evaluasi Sistem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {laporan.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500">Belum ada laporan produksi harian.</td>
                </tr>
              ) : (
                [...laporan].reverse().map((lap) => (
                  <tr key={lap.id} className="hover:bg-slate-50">
                    <td className="py-4 px-6 text-slate-800">
                      <div className="font-medium">{new Date(lap.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'short' })}</div>
                      <div className="text-xs text-slate-500">Distribusi: {lap.jamDistribusi} WIB</div>
                    </td>
                    <td className="py-4 px-6 text-center font-medium text-slate-700">
                      {lap.targetPorsi} / {lap.realisasiPorsi}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block px-2 py-1 rounded font-bold ${lap.sisaMakananPct > 5 ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'}`}>
                        {lap.sisaMakananPct}%
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        {lap.sisaMakananPct > 5 ? (
                          <AlertTriangle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 size={16} className="text-sky-500 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm ${lap.sisaMakananPct > 5 ? 'text-rose-600' : 'text-slate-600'}`}>
                          {lap.catatan}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showInputForm && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <h3 className="font-semibold text-slate-800">Catat Pelaksanaan Harian</h3>
              <button onClick={() => setShowInputForm(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Hasil Dapur */}
              <div>
                <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 border-b pb-2">1. Hasil Produksi</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Realisasi Porsi</label>
                    <input type="number" value={realisasi} onChange={e => setRealisasi(e.target.value)} className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Waste (%)</label>
                    <input type="number" step="0.1" value={waste} onChange={e => setWaste(e.target.value)} className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Jam Distribusi</label>
                    <input type="time" value={jam} onChange={e => setJam(e.target.value)} className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </div>

              {/* Komposisi Bahan */}
              <div>
                <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 border-b pb-2">2. Penggunaan Logistik (Bahan Baku)</h4>
                <p className="text-xs text-slate-500 mb-3">Bahan yang dimasukkan di sini akan otomatis memotong stok gudang Logistik.</p>
                
                <div className="flex gap-3 mb-4">
                  <select value={selectedBahan} onChange={e => setSelectedBahan(e.target.value)} className="flex-1 rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500">
                    <option value="">-- Pilih Bahan --</option>
                    {bahanBaku.map(b => <option key={b.id} value={b.id}>{b.nama} (Stok: {b.stok})</option>)}
                  </select>
                  <input type="number" placeholder="Qty Terpakai" value={qty} onChange={e => setQty(e.target.value)} className="w-32 rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                  <button type="button" onClick={handleAddBahan} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200">Tambah</button>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-100 text-slate-600">
                      <tr>
                        <th className="py-2 px-4 font-medium">Bahan Baku</th>
                        <th className="py-2 px-4 font-medium">Jumlah Terpakai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {komposisiList.map(k => {
                        const b = bahanBaku.find(x => x.id === k.bahanBakuId);
                        return (
                          <tr key={k.bahanBakuId}>
                            <td className="py-2 px-4">{b?.nama}</td>
                            <td className="py-2 px-4">{k.qty} {b?.satuan}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 shrink-0">
              <button type="button" onClick={() => setShowInputForm(false)} className="px-4 py-2 text-slate-600 font-medium text-sm hover:bg-slate-200 rounded-lg">
                Batal
              </button>
              <button type="button" onClick={handleSaveLaporan} className="px-4 py-2 bg-slate-800 text-white font-medium text-sm hover:bg-slate-900 rounded-lg">
                Simpan & Potong Stok
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
