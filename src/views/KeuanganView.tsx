import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { Wallet, ArrowDownRight, ArrowUpRight, Plus, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';

export default function KeuanganView() {
  const { bku, pagu, tambahTransaksiBKU } = useSPPG();
  const [showForm, setShowForm] = useState(false);
  
  const [uraian, setUraian] = useState('');
  const [jenis, setJenis] = useState<'DEBET'|'KREDIT'>('KREDIT');
  const [nominal, setNominal] = useState('');

  const saldoAkhir = bku.length > 0 ? bku[bku.length - 1].saldo : pagu;

  // Prepare chart data
  const chartDataMap = new Map<string, { date: string, saldo: number, pengeluaran: number }>();
  const sortedBku = [...bku].sort((a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime());
  
  sortedBku.forEach(tx => {
    const dateStr = new Date(tx.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    if (!chartDataMap.has(dateStr)) {
      chartDataMap.set(dateStr, { date: dateStr, saldo: tx.saldo, pengeluaran: tx.kredit });
    } else {
      const existing = chartDataMap.get(dateStr)!;
      existing.saldo = tx.saldo;
      existing.pengeluaran += tx.kredit;
    }
  });

  const chartData = Array.from(chartDataMap.values()).map(d => ({
    name: d.date,
    'Sisa Saldo': d.saldo,
    'Pengeluaran Harian': d.pengeluaran,
    'Pagu': pagu
  }));

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-lg">
          <p className="font-semibold text-slate-800 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
              <span className="text-slate-600">{entry.name}:</span>
              <span className="font-medium text-slate-800">{formatRupiah(entry.value)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uraian || !nominal) return;
    
    const num = parseFloat(nominal);
    if (jenis === 'KREDIT' && num > saldoAkhir) {
      alert('Saldo tidak mencukupi untuk pengeluaran ini.');
      return;
    }

    tambahTransaksiBKU(
      uraian, 
      jenis === 'DEBET' ? num : 0, 
      jenis === 'KREDIT' ? num : 0, 
      new Date().toISOString()
    );
    
    setShowForm(false);
    setUraian('');
    setNominal('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Buku Kas Umum (BKU)</h3>
          <p className="text-sm text-slate-500 mt-1">Rekapitulasi penerimaan dan pengeluaran operasional dapur.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
        >
          <Plus size={16} /> Entri Jurnal Manual
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-md flex flex-col justify-between">
          <div>
            <p className="text-slate-300 font-medium text-sm mb-1">Saldo Kas Tersedia</p>
            <h2 className="text-4xl font-bold tracking-tight">Rp {saldoAkhir.toLocaleString('id-ID')}</h2>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-300">
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-400">Pagu Awal</span>
              <span className="font-medium text-white">Rp {pagu.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Activity size={18} className="text-indigo-600" />
              Grafik Penggunaan Anggaran
            </h3>
          </div>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis 
                  tickFormatter={(val) => `Rp${(val / 1000000).toFixed(0)}M`} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="Sisa Saldo" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSaldo)" />
                <Area type="monotone" dataKey="Pengeluaran Harian" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorPengeluaran)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6 font-semibold">Tanggal</th>
                <th className="py-3 px-6 font-semibold">Kode Akun</th>
                <th className="py-3 px-6 font-semibold">Uraian Transaksi</th>
                <th className="py-3 px-6 font-semibold text-right">Debet (Masuk)</th>
                <th className="py-3 px-6 font-semibold text-right">Kredit (Keluar)</th>
                <th className="py-3 px-6 font-semibold text-right">Saldo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bku.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-6 text-slate-600 whitespace-nowrap">
                    {new Date(tx.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-6 font-mono text-xs text-slate-500">{tx.kodeAkun}</td>
                  <td className="py-3 px-6 font-medium text-slate-800">{tx.uraian}</td>
                  <td className="py-3 px-6 text-right font-medium text-sky-600">
                    {tx.debet > 0 ? (
                      <span className="flex items-center justify-end gap-1"><ArrowDownRight size={14}/> {tx.debet.toLocaleString('id-ID')}</span>
                    ) : '-'}
                  </td>
                  <td className="py-3 px-6 text-right font-medium text-rose-600">
                    {tx.kredit > 0 ? (
                      <span className="flex items-center justify-end gap-1"><ArrowUpRight size={14}/> {tx.kredit.toLocaleString('id-ID')}</span>
                    ) : '-'}
                  </td>
                  <td className="py-3 px-6 text-right font-bold text-slate-800">
                    {tx.saldo.toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-semibold text-slate-800">Entri BKU Manual</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <form onSubmit={handleSimpan} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Uraian / Keterangan</label>
                <input 
                  required
                  type="text"
                  value={uraian}
                  onChange={(e) => setUraian(e.target.value)}
                  className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="Contoh: Pembayaran Jasa Masak Harian"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Transaksi</label>
                  <select 
                    value={jenis}
                    onChange={(e) => setJenis(e.target.value as any)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="KREDIT">Pengeluaran (Kredit)</option>
                    <option value="DEBET">Pemasukan (Debet)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nominal (Rp)</label>
                  <input 
                    required
                    type="number"
                    value={nominal}
                    onChange={(e) => setNominal(e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-600 font-medium text-sm hover:bg-slate-100 rounded-lg">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-700 rounded-lg">
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
