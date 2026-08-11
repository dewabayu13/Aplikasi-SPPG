import React, { useState } from 'react';
import { useSPPG } from '../store/SPPGContext';
import { User, Sekolah, Menu, PeranUser } from '../types';
import { Plus, Edit2, Trash2, Users, School, Utensils, Save, X } from 'lucide-react';

export default function MasterDataView() {
  const [activeTab, setActiveTab] = useState<'pengguna' | 'sekolah' | 'menu'>('pengguna');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Master Data</h2>
        <p className="text-slate-500 mt-1">Kelola data dasar sistem: Pengguna, Sekolah, dan Menu.</p>
      </div>

      <div className="flex space-x-1 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('pengguna')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'pengguna' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          }`}
        >
          <Users size={18} /> Pengguna
        </button>
        <button
          onClick={() => setActiveTab('sekolah')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'sekolah' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          }`}
        >
          <School size={18} /> Sekolah
        </button>
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'menu' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          }`}
        >
          <Utensils size={18} /> Menu
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        {activeTab === 'pengguna' && <PenggunaTab />}
        {activeTab === 'sekolah' && <SekolahTab />}
        {activeTab === 'menu' && <MenuTab />}
      </div>
    </div>
  );
}

// --- PENGGUNA TAB ---
function PenggunaTab() {
  const { users, setUsers } = useSPPG();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({});

  const handleSave = () => {
    if (!formData.nama || !formData.email || !formData.peran) return;
    
    if (isEditing === 'new') {
      const newUser: User = {
        id: `USR-${Date.now()}`,
        nama: formData.nama,
        email: formData.email,
        peran: formData.peran as PeranUser,
      };
      setUsers([...users, newUser]);
    } else if (isEditing) {
      setUsers(users.map(u => u.id === isEditing ? { ...u, ...formData } as User : u));
    }
    setIsEditing(null);
    setFormData({});
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Daftar Pengguna</h3>
        <button 
          onClick={() => { setIsEditing('new'); setFormData({ peran: 'admin' }); }}
          className="flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 text-sm font-medium"
        >
          <Plus size={16} /> Tambah Pengguna
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-3 px-4 font-semibold">Nama</th>
              <th className="py-3 px-4 font-semibold">Email</th>
              <th className="py-3 px-4 font-semibold">Peran</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isEditing === 'new' && (
              <tr className="bg-sky-50/50">
                <td className="py-3 px-4">
                  <input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Nama" value={formData.nama || ''} onChange={e => setFormData({...formData, nama: e.target.value})} />
                </td>
                <td className="py-3 px-4">
                  <input type="email" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
                </td>
                <td className="py-3 px-4">
                  <select className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.peran || 'admin'} onChange={e => setFormData({...formData, peran: e.target.value as PeranUser})}>
                    <option value="admin">Admin</option>
                    <option value="ahli_gizi">Ahli Gizi</option>
                    <option value="petugas_dapur">Petugas Dapur</option>
                    <option value="kepala_satuan">Kepala Satuan</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                  <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                </td>
              </tr>
            )}
            {users.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                {isEditing === u.id ? (
                  <>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.nama || ''} onChange={e => setFormData({...formData, nama: e.target.value})} /></td>
                    <td className="py-3 px-4"><input type="email" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} /></td>
                    <td className="py-3 px-4">
                      <select className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.peran || ''} onChange={e => setFormData({...formData, peran: e.target.value as PeranUser})}>
                        <option value="admin">Admin</option>
                        <option value="ahli_gizi">Ahli Gizi</option>
                        <option value="petugas_dapur">Petugas Dapur</option>
                        <option value="kepala_satuan">Kepala Satuan</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                      <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3 px-4 font-medium text-slate-800">{u.nama}</td>
                    <td className="py-3 px-4 text-slate-600">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium uppercase tracking-wider">
                        {u.peran.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => { setIsEditing(u.id); setFormData(u); }} className="text-slate-400 hover:text-blue-600"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(u.id)} className="text-slate-400 hover:text-rose-600"><Trash2 size={16} /></button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {users.length === 0 && isEditing !== 'new' && (
              <tr><td colSpan={4} className="py-8 text-center text-slate-500">Belum ada data pengguna.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- SEKOLAH TAB ---
function SekolahTab() {
  const { sekolah, setSekolah } = useSPPG();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Sekolah>>({});

  const handleSave = () => {
    if (!formData.nama_sekolah || !formData.jenjang) return;
    
    if (isEditing === 'new') {
      const newSekolah: Sekolah = {
        id: `SCH-${Date.now()}`,
        nama_sekolah: formData.nama_sekolah,
        alamat: formData.alamat || '',
        jenjang: formData.jenjang as any,
        kontak_penanggung_jawab: formData.kontak_penanggung_jawab || '',
      };
      setSekolah([...sekolah, newSekolah]);
    } else if (isEditing) {
      setSekolah(sekolah.map(s => s.id === isEditing ? { ...s, ...formData } as Sekolah : s));
    }
    setIsEditing(null);
    setFormData({});
  };

  const handleDelete = (id: string) => setSekolah(sekolah.filter(s => s.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Daftar Sekolah & Titik Distribusi</h3>
        <button 
          onClick={() => { setIsEditing('new'); setFormData({ jenjang: 'SD' }); }}
          className="flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 text-sm font-medium"
        >
          <Plus size={16} /> Tambah Sekolah
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-3 px-4 font-semibold">Nama Sekolah</th>
              <th className="py-3 px-4 font-semibold">Jenjang</th>
              <th className="py-3 px-4 font-semibold">Alamat</th>
              <th className="py-3 px-4 font-semibold">Kontak PJ</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isEditing === 'new' && (
              <tr className="bg-sky-50/50">
                <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Nama Sekolah" value={formData.nama_sekolah || ''} onChange={e => setFormData({...formData, nama_sekolah: e.target.value})} /></td>
                <td className="py-3 px-4">
                  <select className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.jenjang || 'SD'} onChange={e => setFormData({...formData, jenjang: e.target.value as any})}>
                    <option value="PAUD">PAUD</option>
                    <option value="TK">TK</option>
                    <option value="SD">SD</option>
                    <option value="SMP">SMP</option>
                    <option value="SMA">SMA</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </td>
                <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Alamat" value={formData.alamat || ''} onChange={e => setFormData({...formData, alamat: e.target.value})} /></td>
                <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Kontak PJ" value={formData.kontak_penanggung_jawab || ''} onChange={e => setFormData({...formData, kontak_penanggung_jawab: e.target.value})} /></td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                  <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                </td>
              </tr>
            )}
            {sekolah.map(s => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                {isEditing === s.id ? (
                  <>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.nama_sekolah || ''} onChange={e => setFormData({...formData, nama_sekolah: e.target.value})} /></td>
                    <td className="py-3 px-4">
                      <select className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.jenjang || ''} onChange={e => setFormData({...formData, jenjang: e.target.value as any})}>
                        <option value="PAUD">PAUD</option>
                        <option value="TK">TK</option>
                        <option value="SD">SD</option>
                        <option value="SMP">SMP</option>
                        <option value="SMA">SMA</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </td>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.alamat || ''} onChange={e => setFormData({...formData, alamat: e.target.value})} /></td>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.kontak_penanggung_jawab || ''} onChange={e => setFormData({...formData, kontak_penanggung_jawab: e.target.value})} /></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                      <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3 px-4 font-medium text-slate-800">{s.nama_sekolah}</td>
                    <td className="py-3 px-4">{s.jenjang}</td>
                    <td className="py-3 px-4 text-slate-600">{s.alamat}</td>
                    <td className="py-3 px-4 text-slate-600">{s.kontak_penanggung_jawab}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => { setIsEditing(s.id); setFormData(s); }} className="text-slate-400 hover:text-blue-600"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(s.id)} className="text-slate-400 hover:text-rose-600"><Trash2 size={16} /></button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {sekolah.length === 0 && isEditing !== 'new' && (
              <tr><td colSpan={5} className="py-8 text-center text-slate-500">Belum ada data sekolah.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- MENU TAB ---
function MenuTab() {
  const { menu, setMenu } = useSPPG();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Menu>>({});

  const handleSave = () => {
    if (!formData.nama_menu) return;
    
    if (isEditing === 'new') {
      const newMenu: Menu = {
        id: `MNU-${Date.now()}`,
        nama_menu: formData.nama_menu,
        deskripsi: formData.deskripsi || '',
      };
      setMenu([...menu, newMenu]);
    } else if (isEditing) {
      setMenu(menu.map(m => m.id === isEditing ? { ...m, ...formData } as Menu : m));
    }
    setIsEditing(null);
    setFormData({});
  };

  const handleDelete = (id: string) => setMenu(menu.filter(m => m.id !== id));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Daftar Menu Makanan</h3>
        <button 
          onClick={() => { setIsEditing('new'); setFormData({}); }}
          className="flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 text-sm font-medium"
        >
          <Plus size={16} /> Tambah Menu
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-3 px-4 font-semibold">Nama Menu</th>
              <th className="py-3 px-4 font-semibold">Deskripsi</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isEditing === 'new' && (
              <tr className="bg-sky-50/50">
                <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Nama Menu" value={formData.nama_menu || ''} onChange={e => setFormData({...formData, nama_menu: e.target.value})} /></td>
                <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" placeholder="Deskripsi" value={formData.deskripsi || ''} onChange={e => setFormData({...formData, deskripsi: e.target.value})} /></td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                  <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                </td>
              </tr>
            )}
            {menu.map(m => (
              <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                {isEditing === m.id ? (
                  <>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.nama_menu || ''} onChange={e => setFormData({...formData, nama_menu: e.target.value})} /></td>
                    <td className="py-3 px-4"><input type="text" className="w-full border-slate-300 rounded px-2 py-1 text-sm" value={formData.deskripsi || ''} onChange={e => setFormData({...formData, deskripsi: e.target.value})} /></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={handleSave} className="text-sky-600 hover:text-sky-700"><Save size={18} /></button>
                      <button onClick={() => setIsEditing(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3 px-4 font-medium text-slate-800">{m.nama_menu}</td>
                    <td className="py-3 px-4 text-slate-600">{m.deskripsi}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => { setIsEditing(m.id); setFormData(m); }} className="text-slate-400 hover:text-blue-600"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(m.id)} className="text-slate-400 hover:text-rose-600"><Trash2 size={16} /></button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {menu.length === 0 && isEditing !== 'new' && (
              <tr><td colSpan={3} className="py-8 text-center text-slate-500">Belum ada data menu.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
