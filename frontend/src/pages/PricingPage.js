import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { packagesAPI } from '../api/client';
import { useAuth } from '../context/AuthContext';

const PricingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    packagesAPI.list()
      .then(response => {
        setPackages(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading packages:', error);
        setLoading(false);
      });
  }, []);

  const handleSelectPackage = (pkg) => {
    if (!user) {
      navigate('/register');
    } else {
      navigate('/dashboard/purchase', { state: { selectedPackage: pkg } });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Prețuri Simple și Transparente
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Alege pachetul potrivit pentru tine. Fără costuri ascunse, fără abonamente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`bg-slate-900 rounded-lg border ${
                index === 1 ? 'border-orange-500 ring-2 ring-orange-500' : 'border-slate-800'
              } p-8 relative`}
              data-testid={`package-${pkg.id}`}
            >
              {index === 1 && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Cel mai popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="mt-4">
                  <span className="text-5xl font-extrabold text-white">{pkg.price}</span>
                  <span className="text-xl text-gray-400 ml-2">LEI</span>
                </div>
                {pkg.discount_percent > 0 && (
                  <div className="mt-2">
                    <span className="inline-block bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-sm font-semibold">
                      Economisești {pkg.discount_percent}%
                    </span>
                  </div>
                )}
                <p className="text-gray-400 mt-4">
                  {pkg.price_per_contract} lei / contract
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">
                    {pkg.contracts_count} {pkg.contracts_count === 1 ? 'contract' : 'contracte'}
                  </span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Descarcare instantă PDF</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Contracte conforme legal</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Acces nelimitat la istoric</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">Suport tehnic</span>
                </li>
              </ul>

              <button
                onClick={() => handleSelectPackage(pkg)}
                className={`w-full py-3 px-6 rounded-md font-medium flex items-center justify-center transition ${
                  index === 1
                    ? 'bg-orange-500 hover:bg-orange-600 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
                data-testid={`select-package-${pkg.id}`}
              >
                Alege Pachetul
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            Toate prețurile sunt în LEI și includ TVA. Plăți securizate prin card.
          </p>
          <p className="text-gray-500 text-sm">
            Creditele nu expiră și pot fi folosite oricând.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;