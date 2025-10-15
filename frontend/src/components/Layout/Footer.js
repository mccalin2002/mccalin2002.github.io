import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin } from 'lucide-react';
import { publicAPI } from '../../api/client';

const Footer = () => {
  const [companyInfo, setCompanyInfo] = useState(null);

  useEffect(() => {
    publicAPI.getCompanyInfo()
      .then(response => setCompanyInfo(response.data))
      .catch(console.error);
  }, []);

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-orange-500" />
              <span className="text-lg font-bold text-white">ContractAutoOnline.ro</span>
            </div>
            <p className="text-gray-400 text-sm">
              Generează contracte de vânzare-cumpărare auto rapid și legal.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigare</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-orange-500 text-sm">
                  Acasă
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-orange-500 text-sm">
                  Prețuri
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-orange-500 text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-orange-500 text-sm">
                  Politica de Confidențialitate
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-orange-500 text-sm">
                  Termeni și Condiții
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-orange-500 text-sm">
                  Politica Cookies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            {companyInfo && (
              <ul className="space-y-2 text-sm">
                <li className="flex items-start text-gray-400">
                  <Mail className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{companyInfo.email}</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <Phone className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{companyInfo.phone}</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{companyInfo.address}</span>
                </li>
              </ul>
            )}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} ContractAutoOnline.ro. Toate drepturile rezervate.
            </p>
            {companyInfo && (
              <p className="text-gray-400 text-sm mt-2 md:mt-0">
                CUI: {companyInfo.cui}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;