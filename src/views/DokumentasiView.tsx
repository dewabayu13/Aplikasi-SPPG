import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { Dokumentasi } from '../types';
import { Camera, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';

export default function DokumentasiView() {
  const { dokumentasi, setDokumentasi } = useSPPG();
  
  const todayStr = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState<Partial<Dokumentasi>>({
    tanggal: todayStr,
    kegiatan_terkait: 'Memasak',
  });
  
  // Dummy image placeholder for UI purposes
  const dummyImageUrl = 'https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&q=80&w=600';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tanggal || !formData.kegiatan_terkait || !formData.keterangan) return;

    const newRecord: Dokumentasi = {
      id: `DOK-${Date.now()}`,
      tanggal: formData.tanggal,
      kegiatan_terkait: formData.kegiatan_terkait,
      keterangan: formData.keterangan,
      file_foto: dummyImageUrl, // Using dummy image for prototype
    };

    setDokumentasi([newRecord, ...dokumentasi]);
    setFormData({
      tanggal: todayStr,
      kegiatan_terkait: 'Memasak',
      keterangan: '',
    });
  };

  const handleDelete = (id: string) => {
    setDokumentasi(dokumentasi.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dokumentasi Harian</h2>
          <p className="text-slate-500 mt-1">Upload dan kelola foto bukti pelaksanaan dapur dan distribusi.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Camera size={18} className="text-sky-600" /> Tambah Foto
          </h3>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Kegiatan Terkait</label>
              <select 
                value={formData.kegiatan_terkait || ''}
                onChange={e => setFormData({...formData, kegiatan_terkait: e.target.value})}
                className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500"
                required
              >
                <option value="Belanja Bahan">Belanja Bahan</option>
                <option value="Penerimaan Barang">Penerimaan Barang</option>
                <option value="Memasak">Memasak</option>
                <option value="Distribusi">Distribusi</option>
                <option value="Pembersihan Dapur">Pembersihan Dapur</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Keterangan</label>
              <textarea 
                value={formData.keterangan || ''}
                onChange={e => setFormData({...formData, keterangan: e.target.value})}
                placeholder="Contoh: Proses memasak nasi dan lauk"
                className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-sky-500 h-24 resize-none" 
                required
              />
            </div>

            {/* Dummy File Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pilih File Foto</label>
              <div className="w-full rounded-lg border-2 border-dashed border-slate-300 px-3 py-6 text-center text-sm text-slate-500 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                <Camera size={24} className="mx-auto mb-2 text-slate-400" />
                Klik untuk upload foto (Dummy URL akan digunakan)
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full mt-4 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 flex items-center justify-center gap-2"
            >
              <Plus size={16} /> Simpan Dokumentasi
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          {dokumentasi.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 h-full flex flex-col items-center justify-center">
              <ImageIcon size={48} className="text-slate-300 mb-4" />
              <p className="font-medium text-slate-600 mb-1">Belum ada dokumentasi</p>
              <p className="text-sm">Foto yang diupload akan tampil di sini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dokumentasi.map(d => (
                <div key={d.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm group">
                  <div className="aspect-video w-full bg-slate-100 relative">
                    <img src={d.file_foto} alt={d.keterangan} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => handleDelete(d.id)}
                      className="absolute top-2 right-2 p-1.5 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold px-2 py-1 bg-sky-50 text-sky-700 rounded-md">
                        {d.kegiatan_terkait}
                      </span>
                      <span className="text-xs text-slate-500">{d.tanggal}</span>
                    </div>
                    <p className="text-sm text-slate-800 line-clamp-2">{d.keterangan}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
