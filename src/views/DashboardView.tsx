import { useSPPG } from '../store/SPPGContext';
import { Package, AlertCircle, TrendingUp, Wallet, ArrowRight, Users } from 'lucide-react';

export default function DashboardView({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { pagu, bku, bahanBaku, laporan, totalPorsi, targetSasaran } = useSPPG();

  const saldoAkhir = bku.length > 0 ? bku[bku.length - 1].saldo : pagu;
  const persentaseTerserap = ((pagu - saldoAkhir) / pagu) * 100;
  
  const stokKritis = bahanBaku.filter(b => b.stok <= b.minStok);
  
  const lastLaporan = laporan.length > 0 ? laporan[laporan.length - 1] : null;

  return (
    <div className="space-y-6">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Penerima Manfaat Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-500 font-medium">Total Penerima Manfaat</h3>
              <div className="p-2 bg-sky-50 text-sky-600 rounded-lg"><Users size={20} /></div>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-slate-800">{totalPorsi}</p>
              <p className="text-slate-500 mb-1">Orang</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-500">Sekolah: {targetSasaran.sekolah.porsiBesar + targetSasaran.sekolah.porsiKecil} | B3: {targetSasaran.b3.porsiBesar + targetSasaran.b3.porsiKecil}</span>
            <button onClick={() => setActiveTab('penerima')} className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              Kelola <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Keuangan Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-500 font-medium">Anggaran Terpakai</h3>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Wallet size={20} /></div>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              Rp {(pagu - saldoAkhir).toLocaleString('id-ID')}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-500">Sisa Pagu: Rp {saldoAkhir.toLocaleString('id-ID')}</span>
            <button onClick={() => setActiveTab('gizi_anggaran')} className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              Detail <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Logistik Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-500 font-medium">Sisa Stok Logistik</h3>
              <div className={`p-2 rounded-lg ${stokKritis.length > 0 ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                {stokKritis.length > 0 ? <AlertCircle size={20} /> : <Package size={20} />}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-slate-800">
                {bahanBaku.reduce((acc, bb) => acc + bb.stok, 0).toLocaleString('id-ID')}
              </p>
              <p className="text-slate-500 mb-1">Satuan Total</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-500">{stokKritis.length > 0 ? `${stokKritis.length} Item Kritis` : 'Stok Aman'}</span>
            <button onClick={() => setActiveTab('logistik')} className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              Gudang <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area in Dashboard */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-800">Status Tindakan Mendesak</h3>
          <p className="text-sm text-slate-500 mt-1">Sistem mendeteksi hal-hal berikut membutuhkan atensi segera.</p>
        </div>
        <div className="p-0">
          {stokKritis.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {stokKritis.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                      <AlertCircle size={18} />
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Stok Menipis: {item.nama}</p>
                      <p className="text-sm text-slate-500">Sisa {item.stok} {item.satuan} (Batas minimum: {item.minStok})</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('logistik')}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
                  >
                    Buat Pesanan
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sky-100 text-sky-600 mb-4">
                <Package size={32} />
              </div>
              <p className="font-medium text-slate-800">Semua sistem logistik aman.</p>
              <p className="text-sm mt-1">Tidak ada stok yang berada di bawah batas kritis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
