/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SPPGProvider } from './store/SPPGContext';
import Layout from './components/Layout';
import DashboardView from './views/DashboardView';
import GiziView from './views/GiziView';
import LogistikView from './views/LogistikView';
import KeuanganView from './views/KeuanganView';
import LaporanView from './views/LaporanView';
import MasterDataView from './views/MasterDataView';
import PenerimaView from './views/PenerimaView';
import ChecklistHarianView from './views/ChecklistHarianView';
import PelaksanaanHarianView from './views/PelaksanaanHarianView';
import DokumentasiView from './views/DokumentasiView';
import SOPView from './views/SOPView';

// Placeholders for new views
const PlaceholderView = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-500">
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p>Modul ini sedang dalam tahap pengembangan sesuai blueprint.</p>
  </div>
);

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
      {activeTab === 'master_data' && <MasterDataView />}
      {activeTab === 'penerima' && <PenerimaView />}
      {activeTab === 'checklist' && <ChecklistHarianView />}
      {activeTab === 'pelaksanaan' && <PelaksanaanHarianView />}
      {activeTab === 'logistik' && <LogistikView />}
      {activeTab === 'gizi_anggaran' && (
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Perencanaan Gizi</h2>
            <GiziView />
          </div>
          <hr className="border-slate-200" />
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Perencanaan Anggaran & BKU</h2>
            <KeuanganView />
          </div>
        </div>
      )}
      {activeTab === 'dokumentasi' && <DokumentasiView />}
      {activeTab === 'sop' && <SOPView />}
      {activeTab === 'laporan' && <LaporanView />}
    </Layout>
  );
}

export default function App() {
  return (
    <SPPGProvider>
      <AppContent />
    </SPPGProvider>
  );
}

