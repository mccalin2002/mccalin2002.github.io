import React from 'react';

const CookiesPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-white mb-8">Politica de Cookies</h1>
        
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Ce sunt Cookie-urile?</h2>
            <p>
              Cookie-urile sunt fișiere text mici stocate pe dispozitivul dumneavoastră când vizitați un site web. 
              Ele ajută site-ul să funcționeze corect, să fie mai sigur și să vă ofere o experiență mai bună.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Cum Utilizăm Cookie-urile</h2>
            <p className="mb-4">
              ContractAutoOnline.ro utilizează cookie-uri pentru:
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">1. Cookie-uri Esențiale (Necesare)</h3>
                <p className="mb-2">
                  Aceste cookie-uri sunt absolut necesare pentru funcționarea site-ului și nu pot fi dezactivate.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Autentificare:</strong> Pentru a vă menține conectat la cont</li>
                  <li><strong>Securitate:</strong> Pentru protecția împotriva atacurilor</li>
                  <li><strong>Funcționalitate:</strong> Pentru stocarea preferințelor de bază</li>
                </ul>
                <p className="mt-2 text-sm text-gray-400">
                  <strong>Durata:</strong> Sesiune sau până la 7 zile
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">2. Cookie-uri Funcționale</h3>
                <p className="mb-2">
                  Aceste cookie-uri permit site-ului să-și amintească alegerile dumneavoastră.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Preferințe limba:</strong> Limba selectată</li>
                  <li><strong>Setări UI:</strong> Tema și preferințe de afișare</li>
                </ul>
                <p className="mt-2 text-sm text-gray-400">
                  <strong>Durata:</strong> Până la 1 an
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">3. Cookie-uri de Performanță</h3>
                <p className="mb-2">
                  Aceste cookie-uri ne ajută să înțelegem cum vizitatorii utilizează site-ul.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Analiză trafic:</strong> Număr vizitatori, pagini vizitate</li>
                  <li><strong>Erori:</strong> Detectarea și rezolvarea problemelor tehnice</li>
                </ul>
                <p className="mt-2 text-sm text-gray-400">
                  <strong>Durata:</strong> Până la 2 ani
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Cookie-uri Terțe</h2>
            <p className="mb-2">
              Utilizăm servicii terțe care pot seta propriile cookie-uri:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Stripe:</strong> Pentru procesarea plăților (cookie-uri de securitate)</li>
              <li><strong>Google OAuth / Facebook:</strong> Pentru autentificare socială (dacă este activată)</li>
            </ul>
            <p className="mt-4">
              Aceste servicii au propriile politici de confidențialitate și cookie-uri pe care le puteți consulta:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
              <li><a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Stripe Privacy Policy</a></li>
              <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Google Privacy Policy</a></li>
              <li><a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Facebook Privacy Policy</a></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Gestionarea Cookie-urilor</h2>
            <p className="mb-4">
              Aveți mai multe opțiuni pentru gestionarea cookie-urilor:
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">1. Prin Browser</h3>
                <p className="mb-2">
                  Puteți configura browserul să blocheze sau șteargă cookie-urile. Instrucțiuni pentru browserele populare:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Safari</a></li>
                  <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Microsoft Edge</a></li>
                </ul>
              </div>

              <div className="bg-yellow-900/20 border border-yellow-600 rounded p-4">
                <p className="font-bold text-yellow-400 mb-2">⚠️ Important:</p>
                <p>
                  Blocarea cookie-urilor esențiale va afecta funcționarea site-ului. Este posibil să nu vă puteți autentifica 
                  sau utiliza funcționalitățile platformei.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Tabelul Cookie-urilor</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-800">
                  <tr>
                    <th className="px-4 py-2 text-left">Nume</th>
                    <th className="px-4 py-2 text-left">Tip</th>
                    <th className="px-4 py-2 text-left">Scop</th>
                    <th className="px-4 py-2 text-left">Durata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  <tr>
                    <td className="px-4 py-2">auth_token</td>
                    <td className="px-4 py-2">Esențial</td>
                    <td className="px-4 py-2">Autentificare utilizator</td>
                    <td className="px-4 py-2">7 zile</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">user_preferences</td>
                    <td className="px-4 py-2">Funcțional</td>
                    <td className="px-4 py-2">Preferințe UI</td>
                    <td className="px-4 py-2">1 an</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">_ga</td>
                    <td className="px-4 py-2">Analitic</td>
                    <td className="px-4 py-2">Google Analytics</td>
                    <td className="px-4 py-2">2 ani</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Actualizări</h2>
            <p>
              Această politică poate fi actualizată periodic. Vom notifica utilizatorii despre modificările semnificative 
              prin email sau prin intermediul site-ului.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
            <p>
              Pentru întrebări despre cookie-uri sau această politică:
            </p>
            <ul className="list-none space-y-2 ml-4 mt-2">
              <li><strong>Email:</strong> contractautoonline@gmail.com</li>
            </ul>
          </section>

          <div className="mt-8 pt-6 border-t border-slate-700">
            <p className="text-sm text-gray-500">
              Última actualizare: {new Date().toLocaleDateString('ro-RO', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiesPage;