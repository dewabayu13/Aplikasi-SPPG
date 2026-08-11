import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { SOP } from '../types';
import { BookOpen, FileText, Plus, Search, ChevronRight } from 'lucide-react';

export default function SOPView() {
  const { sop, setSop } = useSPPG();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Initialize some dummy SOPs if empty
  React.useEffect(() => {
    if (sop.length === 0) {
      setSop([
        { id: 'SOP-1', kategori: 'Kebersihan', judul: 'SOP Pembersihan Dapur Harian', isi: '1. Sapu dan pel seluruh area dapur sebelum mulai memasak.\n2. Bersihkan meja persiapan dengan desinfektan food-grade.\n3. Cuci semua peralatan dengan sabun dan bilas air mengalir.' },
        { id: 'SOP-2', kategori: 'Penyimpanan', judul: 'SOP Penyimpanan Bahan Segar', isi: '1. Daging harus disimpan di freezer (-18°C).\n2. Sayuran di chiller (4°C).\n3. Gunakan prinsip FIFO (First In First Out).' },
        { id: 'SOP-3', kategori: 'Distribusi', judul: 'SOP Distribusi Makanan', isi: '1. Makanan dikemas dalam wadah food-grade.\n2. Pastikan suhu makanan saat didistribusikan terjaga.\n3. Hitung jumlah sesuai manifes harian.' },
      ]);
    }
  }, [sop, setSop]);

  const filteredSOP = sop.filter(s => 
    s.judul.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.kategori.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [activeKategori, setActiveKategori] = useState<string>('Semua');
  const categories = ['Semua', ...Array.from(new Set(sop.map(s => s.kategori)))];

  const displaySOP = activeKategori === 'Semua' ? filteredSOP : filteredSOP.filter(s => s.kategori === activeKategori);

  const [selectedSop, setSelectedSop] = useState<SOP | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Standar Operasional Prosedur (SOP)</h2>
          <p className="text-slate-500 mt-1">Pusat panduan dan dokumen standar kerja unit dapur.</p>
        </div>
        <button className="px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 flex items-center gap-2">
          <Plus size={16} /> Tambah SOP
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Cari SOP..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500"
            />
          </div>
          
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              Kategori Kategori
            </div>
            <div className="flex flex-col">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveKategori(cat)}
                  className={`text-left px-4 py-2.5 text-sm font-medium transition-colors border-l-2 ${
                    activeKategori === cat 
                      ? 'border-sky-500 bg-sky-50 text-sky-700' 
                      : 'border-transparent text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {selectedSop ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <button 
                onClick={() => setSelectedSop(null)}
                className="text-sky-600 text-sm font-medium hover:underline mb-4 inline-block"
              >
                &larr; Kembali ke Daftar
              </button>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold uppercase tracking-wider">
                  {selectedSop.kategori}
                </span>
                <span className="text-sm text-slate-400">ID: {selectedSop.id}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">{selectedSop.judul}</h3>
              
              <div className="prose prose-slate max-w-none text-slate-700">
                {selectedSop.isi.split('\n').map((line, i) => (
                  <p key={i} className="mb-2">{line}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displaySOP.map(s => (
                <div 
                  key={s.id} 
                  onClick={() => setSelectedSop(s)}
                  className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-sky-300 hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 bg-sky-50 text-sky-600 rounded-lg">
                      <FileText size={20} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{s.kategori}</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2 group-hover:text-sky-700 transition-colors">{s.judul}</h4>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4">{s.isi}</p>
                  
                  <div className="flex items-center text-sky-600 text-sm font-medium">
                    Baca Selengkapnya <ChevronRight size={16} className="ml-1" />
                  </div>
                </div>
              ))}
              {displaySOP.length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 border-dashed">
                  <BookOpen size={32} className="mx-auto mb-3 text-slate-300" />
                  Tidak ada SOP yang ditemukan.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
