import React from 'react';
import { useSPPG } from '../store/SPPGContext';
import { Users, Save } from 'lucide-react';

export default function PenerimaView() {
  const { targetSasaran, updateTargetSasaran, totalPorsi } = useSPPG();
  
  const [formData, setFormData] = React.useState(targetSasaran);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTargetSasaran(formData);
  };

  const handleInputChange = (group: 'sekolah' | 'b3', field: 'porsiBesar' | 'porsiKecil', value: string) => {
    setFormData(prev => ({
      ...prev,
      [group]: {
        ...prev[group],
        [field]: parseInt(value) || 0
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Manajemen Penerima Manfaat</h3>
          <p className="text-sm text-slate-500 mt-1">Kelola target sasaran dan alokasi porsi Sekolah & B3.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6">
          <form onSubmit={handleSave} className="space-y-8">
            {/* Sekolah */}
            <div>
              <h4 className="text-base font-semibold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                <Users size={18} className="text-sky-600" />
                Kategori Sekolah
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Porsi Besar (SMP, SMA, dll)</label>
                  <input 
                    type="number" 
                    value={formData.sekolah.porsiBesar}
                    onChange={(e) => handleInputChange('sekolah', 'porsiBesar', e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Porsi Kecil (PAUD, SD)</label>
                  <input 
                    type="number" 
                    value={formData.sekolah.porsiKecil}
                    onChange={(e) => handleInputChange('sekolah', 'porsiKecil', e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  />
                </div>
              </div>
            </div>

            {/* B3 */}
            <div>
              <h4 className="text-base font-semibold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
                <Users size={18} className="text-sky-600" />
                Kategori B3 (Bumil & Balita)
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Porsi Besar (Ibu Hamil)</label>
                  <input 
                    type="number" 
                    value={formData.b3.porsiBesar}
                    onChange={(e) => handleInputChange('b3', 'porsiBesar', e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Porsi Kecil (Balita)</label>
                  <input 
                    type="number" 
                    value={formData.b3.porsiKecil}
                    onChange={(e) => handleInputChange('b3', 'porsiKecil', e.target.value)}
                    className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500" 
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button 
                type="submit" 
                className="px-6 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 flex items-center gap-2"
              >
                <Save size={16} /> Simpan Perubahan
              </button>
            </div>
          </form>
        </div>

        {/* Ringkasan */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col gap-6">
          <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Ringkasan Sistem (Aktif)</h4>
          
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
            <span className="text-xs font-medium text-slate-500 uppercase">Total Target Porsi</span>
            <span className="text-4xl font-bold text-slate-800 my-1">{totalPorsi}</span>
            <span className="text-xs text-slate-400">Digunakan dlm perhitungan Gizi</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Total Porsi Besar</span>
              <span className="font-semibold text-slate-800">{targetSasaran.sekolah.porsiBesar + targetSasaran.b3.porsiBesar}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Total Porsi Kecil</span>
              <span className="font-semibold text-slate-800">{targetSasaran.sekolah.porsiKecil + targetSasaran.b3.porsiKecil}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
