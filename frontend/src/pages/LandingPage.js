import React from 'react';
import { Link } from 'react-router-dom';
import { Car, FileText, Download, Shield, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              <span className="block">Generează Contracte Auto</span>
              <span className="block text-orange-500">Rapid și Legal</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-300 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Platforma online pentru generarea contractelor de vânzare-cumpărare auto. Simplu, rapid și conform cu legislația română.
            </p>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 transition"
                data-testid="get-started-btn"
              >
                Începe Acum
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center px-8 py-3 border border-orange-500 text-base font-medium rounded-md text-orange-500 hover:bg-orange-500/10 transition"
              >
                Vezi Prețurile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">De ce ContractAutoOnline.ro?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Cea mai simplă și rapidă modalitate de a genera contracte auto legale în România.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rapid și Eficient</h3>
              <p className="text-gray-400">
                Generează un contract complet în doar câteva minute. Nu mai pierde timp cu formulare complicate.
              </p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Legal și Conform</h3>
              <p className="text-gray-400">
                Contracte conforme cu legislația română și cerute de ANAF pentru transcrierea vehiculelor.
              </p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Download className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Descarcă Instant</h3>
              <p className="text-gray-400">
                Primă contractul tău în format PDF, gata de printat și semnat, imediat după generare.
              </p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Template Standardizat</h3>
              <p className="text-gray-400">
                Folosim template-ul oficial acceptat de toate instituțiile române și autoritățile fiscale.
              </p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Car className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pentru Orice Vehicul</h3>
              <p className="text-gray-400">
                Generează contracte pentru mașini, motociclete, remorci și orice tip de mijloc de transport.
              </p>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-orange-500 transition">
              <div className="h-12 w-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Istoric Contracte</h3>
              <p className="text-gray-400">
                Păstrează toate contractele tale generate într-un singur loc, accesibile oricand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cum Funcționează?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Doar 3 pași simpli până la contractul tău gata de folosit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-orange-500 rounded-full text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Înregistrează-te și Alege Pachetul</h3>
              <p className="text-gray-400">
                Crează un cont gratuit și alege pachetul potrivit pentru nevoile tale.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-orange-500 rounded-full text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Completează Datele</h3>
              <p className="text-gray-400">
                Introduceți informațiile despre vânzător, cumpărător și vehicul în formularul simplu.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 bg-orange-500 rounded-full text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Descarcă și Semnează</h3>
              <p className="text-gray-400">
                Descărcați contractul PDF generat, printați-l și semnați-l. Gata!
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/register"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 transition"
            >
              Generează Primul Contract
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-900/20 to-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Gata să Începi?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Alătură-te miilor de utilizatori care au generat contracte auto legale rapid și simplu.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 transition"
          >
            Crează Cont Gratuit
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;