import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Check, AlertCircle, FileText } from 'lucide-react';
import { contractsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

const GenerateContract = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [formData, setFormData] = useState({
    seller: {
      full_name: '',
      county: '',
      locality: '',
      street: '',
      block: '',
      staircase: '',
      floor: '',
      apartment: '',
      postal_code: '',
      id_type: 'CI',
      id_series: '',
      id_number: '',
      cnp_cif: '',
      phone: '',
      email: ''
    },
    buyer: {
      full_name: '',
      county: '',
      locality: '',
      street: '',
      block: '',
      staircase: '',
      floor: '',
      apartment: '',
      postal_code: '',
      id_type: 'CI',
      id_series: '',
      id_number: '',
      cnp_cif: '',
      phone: '',
      email: ''
    },
    vehicle: {
      marca: '',
      tip: '',
      vin: '',
      serie_motor: '',
      capacitate_cilindrica: '',
      greutate_maxima: '',
      numar_inmatriculare: '',
      data_expirare_itp: '',
      numar_civ: '',
      an_fabricatie: '',
      norma_euro: 'Euro 5',
      data_dobandire: ''
    },
    price_digits: '',
    price_letters: '',
    contract_location: '',
    has_annexes: false
  });

  const steps = [
    { number: 1, title: 'Vânzător', icon: '👤' },
    { number: 2, title: 'Cumpărător', icon: '👥' },
    { number: 3, title: 'Vehicul', icon: '🚗' },
    { number: 4, title: 'Preț & Finalizare', icon: '💰' }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const validateStep = (step) => {
    switch(step) {
      case 1:
        return formData.seller.full_name && formData.seller.county && formData.seller.cnp_cif;
      case 2:
        return formData.buyer.full_name && formData.buyer.county && formData.buyer.cnp_cif;
      case 3:
        return formData.vehicle.marca && formData.vehicle.vin && formData.vehicle.numar_inmatriculare;
      case 4:
        return formData.price_digits && formData.price_letters && formData.contract_location && acceptedTerms;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
      setError('');
    } else {
      setError('Te rugăm completează toate câmpurile obligatorii');
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setError('');
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      setError('Te rugăm completează toate câmpurile și acceptă termenii');
      return;
    }

    if (user.credits < 1) {
      setError('Nu ai suficiente credite. Cumpără un pachet pentru a continua.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await contractsAPI.create(formData);
      alert('Contract generat cu succes! Îl poți descărca acum.');
      // Update user credits
      updateUser({ ...user, credits: user.credits - 1 });
      navigate('/dashboard/contracts');
    } catch (err) {
      setError(err.response?.data?.detail || 'Eroare la generarea contractului');
    } finally {
      setLoading(false);
    }
  };

  const renderPersonForm = (person, title) => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Nume Complet <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData[person].full_name}
            onChange={(e) => handleInputChange(person, 'full_name', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: Popescu Ion"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Județ <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData[person].county}
            onChange={(e) => handleInputChange(person, 'county', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: București"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Localitate <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData[person].locality}
            onChange={(e) => handleInputChange(person, 'locality', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: Sectorul 1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Strada</label>
          <input
            type="text"
            value={formData[person].street}
            onChange={(e) => handleInputChange(person, 'street', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: Calea Victoriei"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Cod Poștal</label>
          <input
            type="text"
            value={formData[person].postal_code}
            onChange={(e) => handleInputChange(person, 'postal_code', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 010101"
          />
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Bloc</label>
            <input
              type="text"
              value={formData[person].block}
              onChange={(e) => handleInputChange(person, 'block', e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Scară</label>
            <input
              type="text"
              value={formData[person].staircase}
              onChange={(e) => handleInputChange(person, 'staircase', e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Etaj</label>
            <input
              type="text"
              value={formData[person].floor}
              onChange={(e) => handleInputChange(person, 'floor', e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Ap.</label>
            <input
              type="text"
              value={formData[person].apartment}
              onChange={(e) => handleInputChange(person, 'apartment', e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tip Act Identitate
          </label>
          <select
            value={formData[person].id_type}
            onChange={(e) => handleInputChange(person, 'id_type', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
          >
            <option value="CI">CI</option>
            <option value="BI">BI</option>
            <option value="CIP">CIP</option>
            <option value="Pașaport">Pașaport</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Serie</label>
          <input
            type="text"
            value={formData[person].id_series}
            onChange={(e) => handleInputChange(person, 'id_series', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: RX"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Număr</label>
          <input
            type="text"
            value={formData[person].id_number}
            onChange={(e) => handleInputChange(person, 'id_number', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            CNP/CIF <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData[person].cnp_cif}
            onChange={(e) => handleInputChange(person, 'cnp_cif', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="13 cifre"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Telefon</label>
          <input
            type="tel"
            value={formData[person].phone}
            onChange={(e) => handleInputChange(person, 'phone', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 0721234567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
          <input
            type="email"
            value={formData[person].email}
            onChange={(e) => handleInputChange(person, 'email', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="email@exemplu.ro"
          />
        </div>
      </div>
    </div>
  );

  const renderVehicleForm = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Informații Vehicul</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Marcă <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.vehicle.marca}
            onChange={(e) => handleInputChange('vehicle', 'marca', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: Dacia"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tip/Model <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.vehicle.tip}
            onChange={(e) => handleInputChange('vehicle', 'tip', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: Logan"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            VIN (Număr Identificare) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.vehicle.vin}
            onChange={(e) => handleInputChange('vehicle', 'vin', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: UU1LSDA12A0123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Serie Motor</label>
          <input
            type="text"
            value={formData.vehicle.serie_motor}
            onChange={(e) => handleInputChange('vehicle', 'serie_motor', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: K7M710"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Capacitate Cilindrică (cm³)</label>
          <input
            type="text"
            value={formData.vehicle.capacitate_cilindrica}
            onChange={(e) => handleInputChange('vehicle', 'capacitate_cilindrica', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 1461"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Număr Înmatriculare <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.vehicle.numar_inmatriculare}
            onChange={(e) => handleInputChange('vehicle', 'numar_inmatriculare', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: B-123-ABC"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">An Fabricație</label>
          <input
            type="text"
            value={formData.vehicle.an_fabricatie}
            onChange={(e) => handleInputChange('vehicle', 'an_fabricatie', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 2018"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Data Expirare ITP</label>
          <input
            type="text"
            value={formData.vehicle.data_expirare_itp}
            onChange={(e) => handleInputChange('vehicle', 'data_expirare_itp', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 15.12.2025"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Număr CIV</label>
          <input
            type="text"
            value={formData.vehicle.numar_civ}
            onChange={(e) => handleInputChange('vehicle', 'numar_civ', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: AB123456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Normă Euro</label>
          <select
            value={formData.vehicle.norma_euro}
            onChange={(e) => handleInputChange('vehicle', 'norma_euro', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
          >
            <option value="Euro 3">Euro 3</option>
            <option value="Euro 4">Euro 4</option>
            <option value="Euro 5">Euro 5</option>
            <option value="Euro 6">Euro 6</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Data Dobândire</label>
          <input
            type="text"
            value={formData.vehicle.data_dobandire}
            onChange={(e) => handleInputChange('vehicle', 'data_dobandire', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 01.01.2020"
          />
        </div>
      </div>
    </div>
  );

  const renderPriceForm = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Preț și Finalizare</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Preț în Cifre (LEI) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.price_digits}
            onChange={(e) => handleInputChange('price_digits', '', e.target.value)}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: 25000"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Preț în Litere <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.price_letters}
            onChange={(e) => setFormData(prev => ({ ...prev, price_letters: e.target.value }))}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: douăzeci și cinci mii"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Locul Încheierii Contractului <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.contract_location}
            onChange={(e) => setFormData(prev => ({ ...prev, contract_location: e.target.value }))}
            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-md text-white"
            placeholder="Ex: București"
          />
        </div>
      </div>

      {/* Legal Disclaimer */}
      <div className="bg-yellow-900/20 border border-yellow-600 rounded-lg p-6 mt-6">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-yellow-400 font-bold mb-2">⚠️ DECLARAȚIE IMPORTANTĂ</h4>
            <div className="text-yellow-200 text-sm space-y-2">
              <p><strong>ContractAutoOnline.ro NU își asumă răspunderea pentru:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Acuratețea informațiilor introduse de utilizator</li>
                <li>Valabilitatea juridică în situații complexe</li>
                <li>Consecințele legale ale contractului</li>
              </ul>
              <p className="mt-3">
                <strong>Utilizatorul este singurul responsabil pentru:</strong> corectitudinea datelor, 
                respectarea legislației și consultarea unui avocat pentru situații complexe.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start mt-4">
          <input
            type="checkbox"
            id="terms"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="h-4 w-4 mt-1 text-orange-500 focus:ring-orange-500 border-slate-700 rounded bg-slate-800"
          />
          <label htmlFor="terms" className="ml-3 text-sm text-gray-300">
            <span className="text-red-500">*</span> Accept că am citit și înțeles limitările de răspundere.  
            Declar pe propria răspundere că informațiile introduse sunt corecte și complete. 
            Accept <a href="/terms" target="_blank" className="text-orange-500 hover:text-orange-400">Termenii și Condițiile</a>.
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                  currentStep >= step.number
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-800 text-gray-500'
                }`}>
                  {currentStep > step.number ? <Check className="h-6 w-6" /> : step.icon}
                </div>
                <span className={`text-sm mt-2 ${
                  currentStep >= step.number ? 'text-white' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 ${
                  currentStep > step.number ? 'bg-orange-500' : 'bg-slate-800'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-8">
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded flex items-center">
            <AlertCircle className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}

        {currentStep === 1 && renderPersonForm('seller', 'Date Vânzător')}
        {currentStep === 2 && renderPersonForm('buyer', 'Date Cumpărător')}
        {currentStep === 3 && renderVehicleForm()}
        {currentStep === 4 && renderPriceForm()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="flex items-center px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            Înapoi
          </button>

          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              className="flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition"
            >
              Următorul
              <ChevronRight className="h-5 w-5 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading || !acceptedTerms}
              className="flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-md transition disabled:opacity-50"
              data-testid="generate-contract-submit"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generare...
                </>
              ) : (
                <>
                  <FileText className="h-5 w-5 mr-2" />
                  Generează Contract (1 credit)
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Credits Info */}
      <div className="mt-4 text-center text-sm text-gray-400">
        Credite disponibile: <span className="text-orange-500 font-bold">{user.credits}</span>
        {user.credits === 0 && (
          <span className="text-red-500 ml-2">
            | <a href="/dashboard/purchase" className="underline">Cumpără credite</a>
          </span>
        )}
      </div>
    </div>
  );
};

export default GenerateContract;
