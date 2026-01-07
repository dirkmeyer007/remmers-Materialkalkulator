
import React, { useState, useMemo } from 'react';
import { SYSTEMS, SAFETY_FACTOR } from './constants';

const RemmersLogo = ({ className = "h-12" }: { className?: string }) => (
  <svg viewBox="0 0 300 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M140 35 L150 25 L160 35" stroke="#E30613" strokeWidth="6" fill="none" strokeLinecap="round" />
    <text x="50%" y="75%" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="48" fill="#0054A6">remmers</text>
  </svg>
);

const App: React.FC = () => {
  const [selectedSystemId, setSelectedSystemId] = useState<string>(SYSTEMS[0].id);
  const [area, setArea] = useState<number>(100);
  const [thickness, setThickness] = useState<number>(3);
  const [jointLength, setJointLength] = useState<number>(20);
  const [customerNumber, setCustomerNumber] = useState<string>('');
  const [isOrdered, setIsOrdered] = useState<boolean>(false);

  const selectedSystem = useMemo(() => 
    SYSTEMS.find(s => s.id === selectedSystemId) || SYSTEMS[0],
  [selectedSystemId]);

  const results = useMemo(() => {
    return selectedSystem.materials.map(mat => {
      let total = 0;
      
      if (mat.name.toLowerCase().includes('tape')) {
        total = jointLength * mat.consumptionPerSqm * SAFETY_FACTOR;
      } else {
        const factor = mat.perMmThickness ? thickness : 1;
        total = area * mat.consumptionPerSqm * factor * SAFETY_FACTOR;
      }

      return {
        material: mat,
        totalNeeded: total,
        packagesNeeded: Math.ceil(total / mat.packagingSize)
      };
    });
  }, [selectedSystem, area, thickness, jointLength]);

  const handleNumericInput = (setter: React.Dispatch<React.SetStateAction<number>>) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val)) setter(val);
      else setter(0);
    };

  const handleOrder = () => {
    if (customerNumber.trim()) {
      setIsOrdered(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
        <div className="bg-white p-12 rounded-[2rem] shadow-2xl border border-slate-100 text-center max-w-xl w-full transform transition-all animate-in fade-in zoom-in duration-500">
          <div className="mb-8">
            <RemmersLogo className="h-16 mx-auto" />
          </div>
          <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 ring-8 ring-green-50/50">
            <i className="fa-solid fa-check text-4xl"></i>
          </div>
          <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Danke für Ihre Bestellung!</h2>
          <p className="text-slate-500 mb-10 text-lg leading-relaxed px-4">
            Ihre Bestellung für das System <span className="text-slate-800 font-bold">{selectedSystem.name}</span> wurde erfolgreich unter der Kundennummer <span className="text-blue-600 font-mono font-bold tracking-wider">{customerNumber}</span> registriert. Wir setzen uns in Kürze mit Ihnen in Verbindung.
          </p>
          <button 
            onClick={() => {
              setIsOrdered(false);
              setCustomerNumber('');
            }}
            className="w-full bg-[#0054A6] hover:bg-[#004080] text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-100 active:scale-[0.98] text-lg uppercase tracking-widest"
          >
            Zurück zum Kalkulator
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#f8fafc] p-4 md:p-10">
      <header className="w-full max-w-5xl mb-12 flex flex-col items-center text-center">
        <div className="mb-8 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 inline-block">
          <RemmersLogo className="h-16 md:h-20" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-[#1e293b] tracking-tight mb-3">
          System-Kalkulator
        </h1>
        <p className="text-slate-400 text-lg font-medium max-w-lg">
          Professionelle Mengenermittlung und Direktbestellung für Ihre Bauvorhaben.
        </p>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Side: Inputs */}
        <section className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-800">
              <i className="fa-solid fa-hard-hat text-[#0054A6]"></i>
              Projektdaten
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Systemauswahl</label>
                <div className="relative">
                  <select 
                    className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 focus:border-[#0054A6] focus:bg-white outline-none transition font-bold text-slate-700 appearance-none pr-10"
                    value={selectedSystemId}
                    onChange={(e) => setSelectedSystemId(e.target.value)}
                  >
                    {SYSTEMS.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                </div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-medium">
                  {selectedSystem.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Fläche (m²)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 focus:border-[#0054A6] focus:bg-white outline-none transition pl-12 font-black text-xl text-slate-800"
                      value={area}
                      onChange={handleNumericInput(setArea)}
                    />
                    <i className="fa-solid fa-maximize absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Dicke (mm)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 focus:border-[#0054A6] focus:bg-white outline-none transition pl-12 font-black text-xl text-slate-800"
                      value={thickness}
                      onChange={handleNumericInput(setThickness)}
                    />
                    <i className="fa-solid fa-layer-group absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                  </div>
                </div>
              </div>

              {selectedSystem.materials.some(m => m.unit === 'MTR') && (
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Fugenlänge (m)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 focus:border-[#0054A6] focus:bg-white outline-none transition pl-12 font-black text-xl text-slate-800"
                      value={jointLength}
                      onChange={handleNumericInput(setJointLength)}
                    />
                    <i className="fa-solid fa-ruler-horizontal absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-[#eff6ff] p-6 rounded-2xl border border-blue-100 flex gap-4 shadow-sm items-center">
            <div className="bg-[#0054A6] text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
              <i className="fa-solid fa-info text-sm"></i>
            </div>
            <p className="text-blue-900 font-bold text-sm leading-snug">Ein Sicherheitszuschlag von 5% für Verschnitt ist bereits in alle Mengen eingerechnet.</p>
          </div>
        </section>

        {/* Right Side: Results & Ordering */}
        <section className="lg:col-span-7 flex flex-col gap-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black flex items-center gap-3 text-slate-800">
                <i className="fa-solid fa-list-ul text-[#E30613]"></i>
                Materialliste
              </h2>
              <button 
                onClick={() => window.print()}
                className="bg-slate-50 hover:bg-slate-100 p-3 rounded-xl text-slate-400 transition-all hover:text-slate-800 active:scale-95"
              >
                <i className="fa-solid fa-print text-xl"></i>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-y-4">
                <thead>
                  <tr className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                    <th className="pb-2 text-left px-2">Komponente</th>
                    <th className="pb-2 text-left">Art.-Nr.</th>
                    <th className="pb-2 text-right">Menge</th>
                    <th className="pb-2 text-right px-2">Gebinde</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-all">
                      <td className="py-4 px-2 font-bold text-slate-800 border-b border-slate-50">{res.material.name}</td>
                      <td className="py-4 text-slate-400 font-mono text-xs border-b border-slate-50">{res.material.artNo}</td>
                      <td className="py-4 text-right border-b border-slate-50">
                        <span className="font-black text-slate-800 text-lg">{res.totalNeeded.toLocaleString(undefined, { maximumFractionDigits: 1 })}</span>
                        <span className="text-[10px] text-slate-400 ml-1 uppercase font-black">{res.material.unit}</span>
                      </td>
                      <td className="py-4 px-2 text-right border-b border-slate-50">
                        <div className="inline-flex items-center bg-blue-50 text-[#0054A6] px-4 py-1.5 rounded-xl text-sm font-black border border-blue-100">
                          {res.packagesNeeded}
                        </div>
                        <span className="text-[10px] text-slate-400 block mt-1 font-bold">à {res.material.packagingSize} {res.material.unit}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <i className="fa-solid fa-truck-fast text-8xl text-white"></i>
            </div>
            
            <h3 className="text-2xl font-black mb-8 text-white flex items-center gap-3">
              <i className="fa-solid fa-shopping-cart text-blue-400"></i>
              Bestellung auslösen
            </h3>
            
            <div className="space-y-8 relative z-10">
              <div>
                <label className="block text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Ihre Kundennummer</label>
                <div className="relative">
                  <input 
                    type="text"
                    placeholder="Eingabe Kundennummer..."
                    className="w-full p-5 rounded-2xl bg-slate-800 border-2 border-slate-700 text-white focus:border-blue-500 focus:bg-slate-800 outline-none transition text-xl font-black placeholder:text-slate-600"
                    value={customerNumber}
                    onChange={(e) => setCustomerNumber(e.target.value)}
                  />
                  {customerNumber.trim() && (
                    <i className="fa-solid fa-circle-check absolute right-5 top-1/2 -translate-y-1/2 text-blue-500 text-xl"></i>
                  )}
                </div>
              </div>

              <button 
                onClick={handleOrder}
                disabled={!customerNumber.trim()}
                className={`w-full py-6 rounded-2xl font-black text-2xl shadow-2xl transition-all flex items-center justify-center gap-4 uppercase tracking-[0.1em]
                  ${customerNumber.trim() 
                    ? 'bg-[#0054A6] hover:bg-[#0066cc] text-white cursor-pointer active:scale-95 shadow-blue-900/40' 
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed shadow-none border border-slate-700'
                  }`}
              >
                <i className="fa-solid fa-truck-fast"></i>
                Jetzt bestellen!
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-12 text-slate-400 text-xs text-center border-t border-slate-200 w-full max-w-6xl">
        <div className="opacity-20 mb-6 grayscale flex justify-center">
           <RemmersLogo className="h-8" />
        </div>
        <p className="uppercase tracking-[0.3em] font-black mb-3 text-[10px]">© {new Date().getFullYear()} Remmers System Calculator</p>
        <p className="max-w-2xl mx-auto leading-relaxed">
          Wichtiger Hinweis: Alle berechneten Mengen sind Richtwerte basierend auf idealen Bedingungen. Die tatsächliche Menge kann je nach Untergrundbeschaffenheit abweichen. Bitte prüfen Sie die Mengen vor Ort.
        </p>
      </footer>

      {/* Mobile-Only Total Counter */}
      <div className="lg:hidden fixed bottom-8 left-8 right-8 z-50">
        <div className={`bg-white text-slate-900 p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex items-center justify-between border border-slate-100 transition-all duration-500 ${isOrdered ? 'translate-y-40' : 'translate-y-0'}`}>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gesamtgebinde</span>
            <span className="text-2xl font-black text-[#0054A6]">
              {results.reduce((acc, curr) => acc + curr.packagesNeeded, 0)} <span className="text-sm font-bold text-slate-400">Pcs</span>
            </span>
          </div>
          <button 
            onClick={() => {
              const el = document.querySelector('input[type="text"]');
              el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              (el as HTMLInputElement)?.focus();
            }}
            className="bg-[#0054A6] text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest transition-all shadow-lg active:scale-90"
          >
            Bestellen
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
