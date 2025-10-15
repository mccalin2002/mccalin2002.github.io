import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { FileText, CreditCard, Home, PlusCircle, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { contractsAPI, packagesAPI } from '../api/client';

// Dashboard Home
const DashboardHome = () => {
  const { user } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contractsAPI.list()
      .then(res => {
        setContracts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Credite Disponibile</p>
              <p className="text-3xl font-bold text-white mt-2">{user.credits}</p>
            </div>
            <CreditCard className="h-12 w-12 text-orange-500" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Contracte Generate</p>
              <p className="text-3xl font-bold text-white mt-2">{contracts.length}</p>
            </div>
            <FileText className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-sm font-medium text-white mt-2">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/dashboard/generate"
          className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg p-8 hover:from-orange-700 hover:to-orange-600 transition"
          data-testid="generate-contract-btn"
        >
          <PlusCircle className="h-12 w-12 text-white mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Generează Contract Nou</h3>
          <p className="text-orange-100">Creează un contract de vânzare-cumpărare auto</p>
        </Link>

        <Link
          to="/dashboard/contracts"
          className="bg-slate-800 rounded-lg p-8 border border-slate-700 hover:border-orange-500 transition"
        >
          <FileText className="h-12 w-12 text-blue-500 mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Contractele Mele</h3>
          <p className="text-gray-400">Vezi și descarcă contractele generate</p>
        </Link>
      </div>

      {user.credits === 0 && (
        <div className="bg-yellow-900/20 border border-yellow-600 rounded-lg p-6">
          <p className="text-yellow-400 font-semibold mb-2">
            ⚠️ Nu mai ai credite disponibile
          </p>
          <p className="text-yellow-200 mb-4">
            Cumpără un pachet pentru a genera mai multe contracte.
          </p>
          <Link
            to="/dashboard/purchase"
            className="inline-flex items-center px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md transition"
          >
            Cumpără Credite
          </Link>
        </div>
      )}
    </div>
  );
};

// My Contracts
const MyContracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contractsAPI.list()
      .then(res => {
        setContracts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div></div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Contractele Mele</h2>
      
      {contracts.length === 0 ? (
        <div className="bg-slate-800 rounded-lg p-12 text-center border border-slate-700">
          <FileText className="h-16 w-16 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 mb-4">Nu ai generat încă niciun contract</p>
          <Link
            to="/dashboard/generate"
            className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition"
          >
            <PlusCircle className="h-5 w-5 mr-2" />
            Generează Primul Contract
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {contracts.map(contract => (
            <div key={contract.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-orange-500 transition">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {contract.seller.full_name} → {contract.buyer.full_name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-1">
                    Vehicul: {contract.vehicle.marca} {contract.vehicle.tip}
                  </p>
                  <p className="text-gray-500 text-xs">
                    Generat: {new Date(contract.created_at).toLocaleDateString('ro-RO')}
                  </p>
                </div>
                <a
                  href={contractsAPI.download(contract.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition"
                  data-testid={`download-contract-${contract.id}`}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Descarcă PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Purchase Credits  
const PurchaseCredits = () => {
  const { user, updateUser } = useAuth();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    packagesAPI.list()
      .then(res => setPackages(res.data))
      .catch(console.error);
  }, []);

  const handlePurchase = async (pkg) => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await packagesAPI.purchase(pkg.id);
      alert(response.data.message);
      // Update user credits
      updateUser({ ...user, credits: user.credits + pkg.contracts_count });
      window.location.href = '/dashboard';
    } catch (err) {
      alert(err.response?.data?.detail || 'Eroare la achiziție');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Cumpără Credite</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map(pkg => (
          <div key={pkg.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
            <div className="mb-4">
              <span className="text-4xl font-extrabold text-white">{pkg.price}</span>
              <span className="text-gray-400 ml-2">LEI</span>
            </div>
            <p className="text-gray-400 mb-6">{pkg.contracts_count} contracte</p>
            <button
              onClick={() => handlePurchase(pkg)}
              disabled={loading}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition disabled:opacity-50"
            >
              Cumpără
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Generate Contract Placeholder
const GenerateContract = () => {
  return (
    <div className="bg-slate-800 rounded-lg p-12 text-center border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-4">Generare Contract</h2>
      <p className="text-gray-400 mb-6">
        Formularul complex de generare contract va fi implementat în curând.
      </p>
      <p className="text-sm text-gray-500">
        Pentru a testa, poți folosi API-ul direct sau așteaptă implementarea completă a formularului multi-step.
      </p>
    </div>
  );
};

// Main Dashboard Component
const UserDashboard = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <nav className="bg-slate-900 rounded-lg border border-slate-800 p-4">
              <Link
                to="/dashboard"
                className={`flex items-center px-4 py-3 rounded-md mb-2 transition ${
                  location.pathname === '/dashboard'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
                data-testid="dashboard-home-link"
              >
                <Home className="h-5 w-5 mr-3" />
                Acasă
              </Link>
              
              <Link
                to="/dashboard/generate"
                className={`flex items-center px-4 py-3 rounded-md mb-2 transition ${
                  isActive('/dashboard/generate')
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <PlusCircle className="h-5 w-5 mr-3" />
                Generează Contract
              </Link>

              <Link
                to="/dashboard/contracts"
                className={`flex items-center px-4 py-3 rounded-md mb-2 transition ${
                  isActive('/dashboard/contracts')
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <FileText className="h-5 w-5 mr-3" />
                Contractele Mele
              </Link>

              <Link
                to="/dashboard/purchase"
                className={`flex items-center px-4 py-3 rounded-md transition ${
                  isActive('/dashboard/purchase')
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                <CreditCard className="h-5 w-5 mr-3" />
                Cumpără Credite
              </Link>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="generate" element={<GenerateContract />} />
              <Route path="contracts" element={<MyContracts />} />
              <Route path="purchase" element={<PurchaseCredits />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
