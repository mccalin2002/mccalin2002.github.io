import React from 'react';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-white mb-8">Politica de Confidențialitate</h1>
        
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introducere</h2>
            <p>
              Această Politică de Confidențialitate descrie modul în care ContractAutoOnline.ro („noi”, „noastră”) colectează, 
              utilizează și protejează informațiile personale ale utilizatorilor („dumneavoastră”, „utilizatorul”) conform 
              Regulamentului General privind Protecția Datelor (GDPR).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Date Personale Colectate</h2>
            <p className="mb-2">Colectăm următoarele tipuri de date personale:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Date de autentificare:</strong> adresă de email, parolă (criptată)</li>
              <li><strong>Date din contracte:</strong> informații despre vânzători, cumpărători și vehicule introduse de dumneavoastră</li>
              <li><strong>Date de utilizare:</strong> adresa IP, browserul utilizat, data și ora accesării</li>
              <li><strong>Date de plată:</strong> informații despre tranzacții (procesate de Stripe, nu stocăm date carduri)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Scopul Prelucrării Datelor</h2>
            <p className="mb-2">Utilizăm datele dumneavoastră pentru:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Crearea și gestionarea contului dumneavoastră</li>
              <li>Generarea contractelor de vânzare-cumpărare</li>
              <li>Procesarea plăților</li>
              <li>Furnizarea suportului tehnic</li>
              <li>Îmbunătățirea serviciilor noastre</li>
              <li>Respectarea obligațiilor legale</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Temeiul Legal al Prelucrării</h2>
            <p>
              Prelucrăm datele dumneavoastră pe baza:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li><strong>Consimțământul dumneavoastră:</strong> prin crearea contului și acceptarea termenilor</li>
              <li><strong>Executarea contractului:</strong> pentru furnizarea serviciilor contractate</li>
              <li><strong>Obligații legale:</strong> pentru conformitatea fiscală și contabilă</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Partajarea Datelor</h2>
            <p className="mb-2">Nu împărtășim datele dumneavoastră terțelor, cu excepția:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Procesatori de plăți:</strong> Stripe pentru procesarea tranzacțiilor</li>
              <li><strong>Furnizori de servicii:</strong> hosting, email, analiză</li>
              <li><strong>Autorități:</strong> când legea o impune</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Drepturile Dumneavoastră</h2>
            <p className="mb-2">Conform GDPR, aveți următoarele drepturi:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Dreptul de acces:</strong> puteți solicita o copie a datelor dumneavoastră</li>
              <li><strong>Dreptul la rectificare:</strong> puteți corecta datele inexacte</li>
              <li><strong>Dreptul la ștergere:</strong> puteți solicita ștergerea datelor („dreptul de a fi uitat”)</li>
              <li><strong>Dreptul la portabilitate:</strong> puteți primi datele într-un format structurat</li>
              <li><strong>Dreptul la opoziție:</strong> puteți opune prelucrării datelor</li>
              <li><strong>Dreptul de a retrage consimțământul:</strong> oricând</li>
            </ul>
            <p className="mt-4">
              Pentru exercitarea drepturilor, contactați-ne la: <strong>contractautoonline@gmail.com</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Securitatea Datelor</h2>
            <p>
              Implementăm măsuri tehnice și organizaționale pentru protejarea datelor dumneavoastră:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>Criptarea parolelor cu bcrypt</li>
              <li>Conexiuni securizate HTTPS</li>
              <li>Acces restricționat la date</li>
              <li>Backup-uri regulate</li>
              <li>Monitorizare constantă a securității</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Păstrarea Datelor</h2>
            <p>
              Păstrăm datele dumneavoastră atât timp cât este necesar pentru furnizarea serviciilor sau 
              cât timp legea o impune (minim 5 ani pentru date fiscale).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Cookies</h2>
            <p>
              Utilizăm cookies pentru funcționarea site-ului și îmbunătățirea experienței utilizatorului. 
              Pentru detalii, consultați <a href="/cookies" className="text-orange-500 hover:text-orange-400">Politica de Cookies</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Modificări ale Politicii</h2>
            <p>
              Ne rezervăm dreptul de a modifica această politică. Veți fi notificați prin email despre modificările importante.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Contact</h2>
            <p>
              Pentru întrebări despre această politică sau datele dumneavoastră:
            </p>
            <ul className="list-none space-y-2 ml-4 mt-2">
              <li><strong>Email:</strong> contractautoonline@gmail.com</li>
              <li><strong>Operator de date:</strong> Contract Auto Online SRL</li>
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

export default PrivacyPage;