import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { PelaksanaanHarian } from '../types';
import { Activity, Save, Clock, Users, Utensils } from 'lucide-react';

export default function PelaksanaanHarianView() {
  const { pelaksanaanHarian, setPelaksanaanHarian, menu, totalPorsi } = useSPPG();
  
  const todayStr = new Date().toISOString().split('T')[0];
  
  const [formData, setFormData] = useState<Partial<PelaksanaanHarian>>({
    tanggal: todayStr,
    jumlah_porsi: totalPorsi,
    jumlah_penerima: totalPorsi,
    jadwal_distribusi: '07:30',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.menu_id || !formData.tanggal) return;

    const newRecord: PelaksanaanHarian = {
      id: `PLKS-${Date.now()}`,
      tanggal: formData.tanggal,
      menu_id: formData.menu_id,
      jumlah_porsi: Number(formData.jumlah_porsi),
      jumlah_penerima: Number(formData.jumlah_penerima),
      jadwal_distribusi: formData.jadwal_distribusi || '07:30',
    };

    setPelaksanaanHarian([newRecord, ...pelaksanaanHarian]);
    // Reset form while keeping date
    setFormData({
      tanggal: formData.tanggal,
      jumlah_porsi: totalPorsi,
      jumlah_penerima: totalPorsi,
      jadwal_distribusi: '07:30',
    });
  };

  const getMenuName = (menuId: string) => menu.find(m => m.id === menuId)?.nama_menu || 'Menu tidak diketahui';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Pelaksanaan Harian</h2>
        <p className="text-slate-500 mt-1">Catat aktivitas operasional dapur harian, porsi masak, dan jadwal distribusi.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">Catat Pelaksanaan</h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal</label>
              <input 
                type="date" 
                value={formData.tanggal || ''}
                onChange={e => setFormData({...formData, tanggal: e.target.value})}
                className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Menu yang Dimasak</label>
              <select 
                value={formData.menu_id || ''}
                onChange={e => setFormData({...formData, menu_id: e.target.value})}
                className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500"
                required
              >
                <option value="" disabled>Pilih Menu</option>
                {menu.map(m => (
                  <option key={m.id} value={m.id}>{m.nama_menu}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Porsi Dimasak</label>
                <input 
                  type="number" 
                  value={formData.jumlah_porsi || ''}
                  onChange={e => setFormData({...formData, jumlah_porsi: Number(e.target.value)})}
                  className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Penerima Riil</label>
                <input 
                  type="number" 
                  value={formData.jumlah_penerima || ''}
                  onChange={e => setFormData({...formData, jumlah_penerima: Number(e.target.value)})}
                  className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Jadwal Distribusi</label>
              <input 
                type="time" 
                value={formData.jadwal_distribusi || ''}
                onChange={e => setFormData({...formData, jadwal_distribusi: e.target.value})}
                className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full mt-4 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 flex items-center justify-center gap-2"
            >
              <Save size={16} /> Simpan Catatan
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800">Riwayat Pelaksanaan</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-6 font-semibold">Tanggal</th>
                  <th className="py-3 px-6 font-semibold">Menu</th>
                  <th className="py-3 px-6 font-semibold text-right">Porsi Dimasak</th>
                  <th className="py-3 px-6 font-semibold text-right">Penerima</th>
                  <th className="py-3 px-6 font-semibold text-center">Distribusi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pelaksanaanHarian.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3 px-6 font-medium text-slate-800">{p.tanggal}</td>
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Utensils size={14} className="text-slate-400" /> {getMenuName(p.menu_id)}
                      </div>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <span className="font-semibold">{p.jumlah_porsi}</span> porsi
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex items-center justify-end gap-1 text-slate-600">
                        <Users size={14} /> {p.jumlah_penerima}
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex items-center justify-center gap-1 text-slate-600">
                        <Clock size={14} /> {p.jadwal_distribusi}
                      </div>
                    </td>
                  </tr>
                ))}
                {pelaksanaanHarian.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      <Activity size={32} className="mx-auto mb-3 text-slate-300" />
                      Belum ada catatan pelaksanaan harian
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
