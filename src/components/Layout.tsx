import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Apple, 
  Package, 
  Wallet, 
  FileText,
  Menu,
  Users,
  Database,
  ClipboardCheck,
  Activity,
  Camera,
  BookOpen
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'master_data', label: 'Master Data', icon: Database },
    { id: 'penerima', label: 'Penerima Manfaat', icon: Users },
    { id: 'checklist', label: 'Checklist Harian', icon: ClipboardCheck },
    { id: 'pelaksanaan', label: 'Pelaksanaan Harian', icon: Activity },
    { id: 'logistik', label: 'Belanja & Penggunaan', icon: Package },
    { id: 'gizi_anggaran', label: 'Gizi & Anggaran', icon: Apple },
    { id: 'dokumentasi', label: 'Dokumentasi', icon: Camera },
    { id: 'sop', label: 'SOP', icon: BookOpen },
    { id: 'laporan', label: 'Laporan & LPJ', icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className={`bg-sky-900 text-white flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-20'} shrink-0 z-20 shadow-xl`}>
        <div className={`flex flex-col justify-center h-24 transition-all duration-300 ${isSidebarOpen ? 'px-6' : 'px-0 items-center'}`}>
          <div className="flex items-center whitespace-nowrap overflow-hidden">
            <div className="bg-white p-1 rounded-lg shrink-0 flex items-center justify-center">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Logo_Badan_Gizi_Nasional_%282024%29.png" 
                alt="Logo BGN" 
                className={`transition-all duration-300 ease-in-out object-contain ${isSidebarOpen ? 'h-9 w-9' : 'h-8 w-8'}`}
              />
            </div>
            <div className={`transition-all duration-300 ease-in-out overflow-hidden flex flex-col justify-center ${isSidebarOpen ? 'max-w-[200px] opacity-100 ml-3' : 'max-w-0 opacity-0 ml-0'}`}>
              <h1 className="text-lg font-bold tracking-tight text-sky-50 leading-tight">SPPG</h1>
              <p className="text-sky-300 text-xs font-medium">Badan Gizi Nasional</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-x-hidden overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={!isSidebarOpen ? item.label : undefined}
                className={`w-full flex items-center py-3 rounded-xl transition-all duration-300 ease-in-out overflow-hidden ${isSidebarOpen ? 'px-4' : 'px-0 justify-center'} ${
                  isActive 
                    ? 'bg-sky-700 text-white shadow-sm' 
                    : 'text-sky-100 hover:bg-sky-800 hover:text-white'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-sky-200 shrink-0 transition-transform duration-300' : 'text-sky-400 shrink-0 transition-transform duration-300'} />
                <span className={`transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap font-medium text-left ${isSidebarOpen ? 'max-w-[200px] opacity-100 ml-3' : 'max-w-0 opacity-0 ml-0'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
        <div className="h-16 flex items-center justify-center text-xs text-sky-400/60 border-t border-sky-800 whitespace-nowrap overflow-hidden shrink-0 relative">
          <span className={`transition-all duration-300 ease-in-out absolute ${isSidebarOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
            SPPG Engine v1.0 © 2026
          </span>
          <span className={`transition-all duration-300 ease-in-out absolute ${isSidebarOpen ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            v1.0
          </span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
              title="Toggle Sidebar"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-xl font-semibold text-slate-800 capitalize hidden sm:block">
              {navItems.find(n => n.id === activeTab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">Sistem Aktif</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
