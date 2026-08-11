import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { ChecklistHarian } from '../types';
import { ClipboardCheck, Save, CheckCircle, XCircle } from 'lucide-react';

const STANDARD_ITEMS = [
  'Kebersihan dapur dan peralatan',
  'Suhu penyimpanan bahan segar (0-4°C)',
  'Kelengkapan APD petugas (celemek, masker, sarung tangan)',
  'Kualitas air bersih mengalir',
  'Pengolahan limbah harian'
];

export default function ChecklistHarianView() {
  const { checklistHarian, setChecklistHarian } = useSPPG();
  
  const todayStr = new Date().toISOString().split('T')[0];
  const [tanggal, setTanggal] = useState(todayStr);
  const [petugas, setPetugas] = useState('');

  const todayChecklist = checklistHarian.filter(c => c.tanggal === tanggal);
  const isFilled = STANDARD_ITEMS.every(item => todayChecklist.some(c => c.item_checklist === item));

  const handleStatusChange = (item: string, status: 'ok' | 'tidak') => {
    setChecklistHarian(prev => {
      const existing = prev.filter(c => !(c.tanggal === tanggal && c.item_checklist === item));
      const newItem: ChecklistHarian = {
        id: `CHK-${Date.now()}`,
        tanggal,
        item_checklist: item,
        status,
        catatan: '',
        diisi_oleh: petugas
      };
      return [...existing, newItem];
    });
  };

  const handleNotesChange = (item: string, notes: string) => {
    setChecklistHarian(prev => prev.map(c => 
      (c.tanggal === tanggal && c.item_checklist === item) ? { ...c, catatan: notes } : c
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Checklist Harian</h2>
        <p className="text-slate-500 mt-1">Form standar operasional harian untuk kelayakan dapur dan petugas.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex gap-4">
          <div className="w-1/3">
            <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal</label>
            <input 
              type="date" 
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
            />
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Petugas Incharge</label>
            <input 
              type="text" 
              value={petugas}
              onChange={(e) => setPetugas(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-semibold w-1/2">Standar Kelayakan</th>
                <th className="py-3 px-4 font-semibold text-center w-1/4">Status</th>
                <th className="py-3 px-4 font-semibold w-1/4">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STANDARD_ITEMS.map((item, idx) => {
                const record = todayChecklist.find(c => c.item_checklist === item);
                return (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium text-slate-700">{item}</td>
                    <td className="py-3 px-4 flex justify-center gap-2">
                      <button 
                        onClick={() => handleStatusChange(item, 'ok')}
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${record?.status === 'ok' ? 'bg-sky-50 text-sky-700 border-sky-200' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                      >
                        <CheckCircle size={14} /> OK
                      </button>
                      <button 
                        onClick={() => handleStatusChange(item, 'tidak')}
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${record?.status === 'tidak' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                      >
                        <XCircle size={14} /> Tidak
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <input 
                        type="text" 
                        value={record?.catatan || ''}
                        onChange={(e) => handleNotesChange(item, e.target.value)}
                        placeholder="Tambahkan catatan (opsional)"
                        disabled={!record}
                        className="w-full border-slate-200 rounded px-2 py-1 text-xs disabled:bg-slate-50" 
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {isFilled && (
          <div className="bg-sky-50 border border-sky-100 text-sky-800 p-4 rounded-xl flex items-start gap-3">
            <ClipboardCheck className="shrink-0 mt-0.5 text-sky-600" size={20} />
            <div>
              <h4 className="font-semibold text-sm">Checklist Lengkap</h4>
              <p className="text-sm mt-1 opacity-90">Semua item pemeriksaan kelayakan untuk tanggal {tanggal} telah diisi. Data tersimpan secara otomatis.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
