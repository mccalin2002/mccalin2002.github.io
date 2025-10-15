import React from 'react';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-white mb-8">Termeni și Condiții</h1>
        
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptarea Termenilor</h2>
            <p>
              Prin accesarea și utilizarea platformei ContractAutoOnline.ro, acceptați să respectați acești Termeni și Condiții. 
              Dacă nu sunteți de acord, vă rugăm să nu utilizați serviciile noastre.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Descrierea Serviciilor</h2>
            <p>
              ContractAutoOnline.ro oferă o platformă online pentru generarea contractelor de vânzare-cumpărare 
              a mijloacelor de transport, conform legislației române. Serviciile includ:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>Generarea contractelor în format PDF</li>
              <li>Stocarea istoricului contractelor</li>
              <li>Descărcarea contractelor generate</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Cont de Utilizator</h2>
            <p className="mb-2">Pentru utilizarea serviciilor, trebuie să:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Creați un cont cu o adresă de email validă</li>
              <li>Păstrați confidențialitatea parolei</li>
              <li>Aveți cel puțin 18 ani</li>
              <li>Furnizați informații corecte și actualizate</li>
            </ul>
            <p className="mt-4">
              Sunteți responsabil pentru toate activitățile care au loc sub contul dumneavoastră.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Pachetele și Prețurile</h2>
            <p>
              Oferim mai multe pachete de contracte la prețuri diferite. Prețurile includ TVA și sunt afișate în LEI românești.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>Creditele achiziționate nu expiră</li>
              <li>Creditele nu sunt rambursabile</li>
              <li>Prețurile pot fi modificate cu notificare prealabilă</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Limitarea Răspunderii</h2>
            <div className="bg-yellow-900/20 border border-yellow-600 rounded p-4 mb-4">
              <p className="font-bold text-yellow-400 mb-2">⚠️ DECLARAȚIE IMPORTANTĂ:</p>
              <p>
                <strong>ContractAutoOnline.ro NU ÎȘI ASUMA RĂSPUNDEREA pentru:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Acuratețea informațiilor introduse:</strong> Utilizatorul este singurul responsabil pentru corectitudinea datelor introduse în contract</li>
              <li><strong>Valabilitatea juridică:</strong> Contractele generate sunt template-uri standard. Recomandăm consultarea unui avocat pentru situații complexe</li>
              <li><strong>Consecințele legale:</strong> Utilizatorul este responsabil pentru respectarea legislației în vigoare</li>
              <li><strong>Pierderi sau daune:</strong> Nu răspundem pentru pierderi directe sau indirecte rezultate din utilizarea serviciilor</li>
              <li><strong>Erori tehnice:</strong> Facem tot posibilul pentru funcționarea corectă, dar nu garantam absentă totală a erorilor</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Responsabilitățile Utilizatorului</h2>
            <p className="mb-2">Ca utilizator, vă angajați să:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Furnizați informații corecte și complete</li>
              <li>Verificați atent toate datele înainte de generarea contractului</li>
              <li>Consultați un specialist juridic pentru situații complexe</li>
              <li>Respectați legislația română privind tranzacțiile auto</li>
              <li>Nu utilizați serviciile pentru activități ilegale</li>
              <li>Nu încercați să accesați conturi ale altor utilizatori</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Declarații Legale</h2>
            <div className="space-y-4">
              <p>
                Toate contractele generate conțin clauza standard: <em>„Declarăm pe propria răspundere, sub sancțiunea legii penale privind falsul în declarații...”</em>
              </p>
              <p>
                Utilizatorul înțelege și acceptă că furnizarea de informații false poate avea consecințe penale conform legislației române.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Proprietate Intelectuală</h2>
            <p>
              Toate drepturile de proprietate intelectuală asupra platformei, design-ului, codului sursă și conținutului 
              aparțin ContractAutoOnline.ro. Nu puteți copia, modifica sau distribui conținutul fără permisiunea noastră.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Rezilierea</h2>
            <p>
              Ne rezervăm dreptul de a suspenda sau șterge contul dumneavoastră în cazul încălcării acestor termeni, 
              fără notificare prealabilă și fără rambursare.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Forță Majoră</h2>
            <p>
              Nu suntem răspunzători pentru neîndeplinirea obligațiilor din cauza evenimentelor de forță majoră 
              (dezastre naturale, atacuri cibernetice, etc.).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Modificarea Termenilor</h2>
            <p>
              Ne rezervăm dreptul de a modifica acești termeni oricând. Modificările majore vor fi comunicate prin email. 
              Continuarea utilizării serviciilor după modificare constituie acceptarea noilor termeni.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. Legea Aplicabilă</h2>
            <p>
              Acești termeni sunt guvernați de legile României. Orice litigiu va fi soluționat de instanțele competente din România.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">13. Contact</h2>
            <p>
              Pentru întrebări despre acești termeni:
            </p>
            <ul className="list-none space-y-2 ml-4 mt-2">
              <li><strong>Email:</strong> contractautoonline@gmail.com</li>
              <li><strong>Operator:</strong> Contract Auto Online SRL</li>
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

export default TermsPage;