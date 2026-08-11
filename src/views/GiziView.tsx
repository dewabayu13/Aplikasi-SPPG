import { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { Search, Plus, Calculator, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface KomposisiInput {
  bahanBakuId: string;
  qty: number;
}

export default function GiziView() {
  const { bahanBaku, akgTarget, totalPorsi } = useSPPG();
  const [komposisi, setKomposisi] = useState<KomposisiInput[]>([]);
  const [selectedBahan, setSelectedBahan] = useState('');
  const [qtyInput, setQtyInput] = useState('');

  const handleAddBahan = () => {
    if (!selectedBahan || !qtyInput) return;
    
    // Check if exists
    const existing = komposisi.find(k => k.bahanBakuId === selectedBahan);
    if (existing) {
      setKomposisi(komposisi.map(k => k.bahanBakuId === selectedBahan ? { ...k, qty: k.qty + parseFloat(qtyInput) } : k));
    } else {
      setKomposisi([...komposisi, { bahanBakuId: selectedBahan, qty: parseFloat(qtyInput) }]);
    }
    setSelectedBahan('');
    setQtyInput('');
  };

  const handleRemoveBahan = (id: string) => {
    setKomposisi(komposisi.filter(k => k.bahanBakuId !== id));
  };

  // Calculate Nutrients (Per Porsi)
  let totalEnergi = 0, totalProtein = 0, totalLemak = 0, totalKarbo = 0;
  
  komposisi.forEach(k => {
    const bb = bahanBaku.find(b => b.id === k.bahanBakuId);
    if (bb) {
      // Misal Qty input adalah total kebutuhan untuk target sasaran (dalam satuan master, biasanya Kg atau Gram).
      // Untuk akurasi, kita asumsikan Qty yang dimasukkan adalah total kg/liter untuk SELURUH porsi.
      const multiplier = bb.satuan === 'kg' ? (k.qty * 10) : (k.qty / 100); // mengonversi ke basis 100g
      const perPorsi = multiplier / totalPorsi;
      
      totalEnergi += bb.energi * perPorsi;
      totalProtein += bb.protein * perPorsi;
      totalLemak += bb.lemak * perPorsi;
      totalKarbo += bb.karbo * perPorsi;
    }
  });

  const getStatusColor = (val: number, target: number) => {
    const ratio = val / target;
    if (ratio < 0.9) return 'text-rose-600 bg-rose-50 border-rose-200';
    if (ratio > 1.1) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-sky-700 bg-sky-50 border-sky-200';
  };

  const getStatusIcon = (val: number, target: number) => {
    const ratio = val / target;
    if (ratio < 0.9 || ratio > 1.1) return <AlertTriangle size={16} className="shrink-0" />;
    return <CheckCircle2 size={16} className="shrink-0" />;
  };

  const hasWarning = [totalEnergi, totalProtein, totalLemak, totalKarbo].some((val, idx) => {
    const target = [akgTarget.energi, akgTarget.protein, akgTarget.lemak, akgTarget.karbo][idx];
    return (val / target) < 0.9 || (val / target) > 1.1;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Calculator size={20} className="text-sky-600" />
          Kalkulator Gizi & Komposisi Menu
        </h3>
        <p className="text-slate-500 mb-6 text-sm">
          Simulasikan komposisi bahan baku untuk {totalPorsi} porsi penerima manfaat. Sistem akan otomatis menghitung AKG per porsi.
        </p>

        {/* Input Form */}
        <div className="flex gap-4 items-end mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Bahan Baku</label>
            <select 
              value={selectedBahan}
              onChange={(e) => setSelectedBahan(e.target.value)}
              className="w-full rounded-lg border-slate-300 border bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              <option value="">-- Pilih --</option>
              {bahanBaku.map(b => (
                <option key={b.id} value={b.id}>{b.nama} (Stok: {b.stok} {b.satuan})</option>
              ))}
            </select>
          </div>
          <div className="w-48">
            <label className="block text-sm font-medium text-slate-700 mb-1">Jumlah Total (utk {totalPorsi} porsi)</label>
            <div className="relative">
              <input 
                type="number"
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
                className="w-full rounded-lg border-slate-300 border bg-white pl-3 pr-12 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                placeholder="0.0"
              />
              <span className="absolute right-3 top-2 text-slate-400 text-sm">
                {selectedBahan ? bahanBaku.find(b => b.id === selectedBahan)?.satuan : ''}
              </span>
            </div>
          </div>
          <button 
            onClick={handleAddBahan}
            className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 flex items-center gap-2"
          >
            <Plus size={16} /> Tambah
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List Komposisi */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-3">Daftar Bahan Digunakan</h4>
            {komposisi.length === 0 ? (
              <div className="border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-400">
                Belum ada bahan yang ditambahkan
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-medium">Bahan Baku</th>
                      <th className="py-3 px-4 font-medium">Total Qty</th>
                      <th className="py-3 px-4 font-medium text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {komposisi.map((k) => {
                      const b = bahanBaku.find(x => x.id === k.bahanBakuId);
                      return (
                        <tr key={k.bahanBakuId}>
                          <td className="py-3 px-4 text-slate-800">{b?.nama}</td>
                          <td className="py-3 px-4 text-slate-600">{k.qty} {b?.satuan}</td>
                          <td className="py-3 px-4 text-right">
                            <button onClick={() => handleRemoveBahan(k.bahanBakuId)} className="text-rose-500 hover:text-rose-700 font-medium text-xs">Hapus</button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Hasil Perhitungan */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-3">Evaluasi AKG / Porsi</h4>
            
            <div className="space-y-3">
              {[
                { label: 'Energi', val: totalEnergi, target: akgTarget.energi, unit: 'kkal' },
                { label: 'Protein', val: totalProtein, target: akgTarget.protein, unit: 'g' },
                { label: 'Lemak', val: totalLemak, target: akgTarget.lemak, unit: 'g' },
                { label: 'Karbohidrat', val: totalKarbo, target: akgTarget.karbo, unit: 'g' },
              ].map((item) => (
                <div key={item.label} className={`p-4 rounded-xl border ${getStatusColor(item.val, item.target)}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium flex items-center gap-1">
                      {getStatusIcon(item.val, item.target)} {item.label}
                    </span>
                    <span className="font-bold">{item.val.toFixed(1)} <span className="font-normal text-xs">{item.unit}</span></span>
                  </div>
                  <div className="text-xs opacity-80 flex justify-between">
                    <span>Target: {item.target} {item.unit}</span>
                    <span>{((item.val / item.target) * 100).toFixed(0)}%</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-black/10 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="h-full bg-current transition-all"
                      style={{ width: `${Math.min((item.val / item.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {komposisi.length > 0 && hasWarning && (
              <div className="mt-4 p-3 bg-rose-50 text-rose-700 text-xs rounded-lg flex gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <p><strong>Peringatan Juknis:</strong> Kandungan gizi menyimpang &gt;10% dari target AKG. Harap sesuaikan komposisi bahan.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
