import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Settings, Users, FileText, BarChart3, AlertCircle } from 'lucide-react';
import { adminAPI } from '../api/client';

// Admin Overview
const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getStats()
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div></div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Statistici Generale</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">Total Utilizatori</p>
          <p className="text-3xl font-bold text-white mt-2">{stats?.total_users || 0}</p>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">Total Contracte</p>
          <p className="text-3xl font-bold text-white mt-2">{stats?.total_contracts || 0}</p>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">Tranzacții</p>
          <p className="text-3xl font-bold text-white mt-2">{stats?.total_transactions || 0}</p>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <p className="text-gray-400 text-sm">Venit Total</p>
          <p className="text-3xl font-bold text-white mt-2">{stats?.total_revenue || 0} LEI</p>
        </div>
      </div>
    </div>
  );
};

// Admin Settings
const AdminSettings = () => {
  const [settings, setSettings] = useState(null);
  const [companyInfo, setCompanyInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminAPI.getSettings()
      .then(res => {
        setSettings(res.data);
        setCompanyInfo(res.data.company_info);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminAPI.updateSettings({ company_info: companyInfo });
      alert('Setări salvate cu succes!');
    } catch (err) {
      alert('Eroare la salvare');
    } finally {
      setSaving(false);
    }
  };

  const toggleMaintenance = async () => {
    try {
      await adminAPI.updateSettings({ maintenance_mode: !settings.maintenance_mode });
      setSettings({ ...settings, maintenance_mode: !settings.maintenance_mode });
      alert('Modul mentenanță actualizat!');
    } catch (err) {
      alert('Eroare la actualizare');
    }
  };

  if (loading) return <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div></div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Setări Admin</h2>

      {/* Maintenance Mode */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-semibold text-white mb-4">Modul Mentenanță</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-300 mb-2">
              {settings.maintenance_mode ? 'Site-ul este în modul mentenanță' : 'Site-ul este activ'}
            </p>
            <p className="text-sm text-gray-500">
              În modul mentenanță, doar adminii pot accesa site-ul
            </p>
          </div>
          <button
            onClick={toggleMaintenance}
            className={`px-6 py-3 rounded-md font-medium transition ${
              settings.maintenance_mode
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {settings.maintenance_mode ? 'Dezactivează' : 'Activează'}
          </button>
        </div>
      </div>

      {/* Company Info */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-semibold text-white mb-4">Informații Companie</h3>
        
        {companyInfo && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nume Companie</label>
              <input
                type="text"
                value={companyInfo.name}
                onChange={e => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">CUI</label>
              <input
                type="text"
                value={companyInfo.cui}
                onChange={e => setCompanyInfo({ ...companyInfo, cui: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Adresă</label>
              <input
                type="text"
                value={companyInfo.address}
                onChange={e => setCompanyInfo({ ...companyInfo, address: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Telefon</label>
              <input
                type="text"
                value={companyInfo.phone}
                onChange={e => setCompanyInfo({ ...companyInfo, phone: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={companyInfo.email}
                onChange={e => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
              />
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition disabled:opacity-50"
            >
              {saving ? 'Se salvează...' : 'Salvează Modificări'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Users List
const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.listUsers()
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div></div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Utilizatori ({users.length})</h2>
      
      <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Rol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Credite</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Data Creare</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-700">
                  <td className="px-6 py-4 text-sm text-gray-300">{user.email}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.role === 'admin' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300">{user.credits}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(user.created_at).toLocaleDateString('ro-RO')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Main Admin Dashboard
const AdminDashboard = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center">
          <AlertCircle className="h-8 w-8 text-orange-500 mr-3" />
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <nav className="bg-slate-900 rounded-lg border border-slate-800 p-4">
              <Link
                to="/admin"
                className={`flex items-center px-4 py-3 rounded-md mb-2 transition ${
                  location.pathname === '/admin'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="h-5 w-5 mr-3" />
                Overview
              </Link>

              <Link
                to="/admin/settings"
                className={`flex items-center px-4 py-3 rounded-md mb-2 transition ${
                  isActive('/admin/settings')
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <Settings className="h-5 w-5 mr-3" />
                Setări
              </Link>

              <Link
                to="/admin/users"
                className={`flex items-center px-4 py-3 rounded-md transition ${
                  isActive('/admin/users')
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <Users className="h-5 w-5 mr-3" />
                Utilizatori
              </Link>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <Routes>
              <Route index element={<AdminOverview />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="users" element={<UsersList />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
