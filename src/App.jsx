import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wind,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  Heart,
  Info,
  Settings,
} from "lucide-react";

/**
 * CONFIGURAȚIE TEHNICI DE RESPIRAȚIE
 * Definite în afara componentei pentru a preveni re-randări inutile
 * și erori de inițializare.
 */
const TEHNICI = {
  box: {
    id: "box",
    nume: "Box Breathing (4-4-4-4)",
    descriere: "Tehnică folosită pentru calmare și concentrare rapidă.",
    pasi: [
      { tip: "Inspiră", durata: 4, scale: 1.5 },
      { tip: "Menține", durata: 4, scale: 1.5 },
      { tip: "Expiră", durata: 4, scale: 1 },
      { tip: "Menține", durata: 4, scale: 1 },
    ],
  },
  relaxare: {
    id: "relaxare",
    nume: "Tehnica 4-7-8",
    descriere: "Metoda clasică pentru reducerea anxietății și somn.",
    pasi: [
      { tip: "Inspiră", durata: 4, scale: 1.5 },
      { tip: "Menține", durata: 7, scale: 1.5 },
      { tip: "Expiră", durata: 8, scale: 1 },
    ],
  },
  echilibru: {
    id: "echilibru",
    nume: "Respirație Egală (5-5)",
    descriere: "Ideală pentru echilibrarea ritmului cardiac.",
    pasi: [
      { tip: "Inspiră", durata: 5, scale: 1.5 },
      { tip: "Expiră", durata: 5, scale: 1 },
    ],
  },
};

const App = () => {
  // State pentru controlul aplicației
  const [tehnicaId, setTehnicaId] = useState("box");
  const [esteActiv, setEsteActiv] = useState(false);
  const [indexPas, setIndexPas] = useState(0);

  // Determinăm tehnica curentă cu fallback pentru a preveni crash-ul
  const tehnicaCurenta = useMemo(
    () => TEHNICI[tehnicaId] || TEHNICI.box,
    [tehnicaId]
  );

  // State pentru cronometru
  const [secundeRamase, setSecundeRamase] = useState(
    tehnicaCurenta.pasi[0].durata
  );

  // Pasul activ în acest moment
  const pasActiv = tehnicaCurenta.pasi[indexPas] || tehnicaCurenta.pasi[0];

  // Efect pentru gestionarea timer-ului
  useEffect(() => {
    let timer;
    if (esteActiv) {
      if (secundeRamase > 0) {
        timer = setTimeout(() => setSecundeRamase((prev) => prev - 1), 1000);
      } else {
        // Trecem la pasul următor circular
        const urmatorulIndex = (indexPas + 1) % tehnicaCurenta.pasi.length;
        setIndexPas(urmatorulIndex);
        setSecundeRamase(tehnicaCurenta.pasi[urmatorulIndex].durata);
      }
    }
    return () => clearTimeout(timer);
  }, [esteActiv, secundeRamase, indexPas, tehnicaCurenta]);

  // Resetare sesiune
  const handleReset = () => {
    setEsteActiv(false);
    setIndexPas(0);
    setSecundeRamase(tehnicaCurenta.pasi[0].durata);
  };

  // Schimbare tehnică
  const handleSchimbareTehnica = (id) => {
    setTehnicaId(id);
    setEsteActiv(false);
    setIndexPas(0);
    setSecundeRamase(TEHNICI[id].pasi[0].durata);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden select-none">
      {/* Background ambiental cu gradient difuz */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Header Brand */}
      <header className="relative z-10 text-center mb-8 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3 mb-2"
        >
          <div className="p-2 bg-indigo-600/20 rounded-xl border border-indigo-500/20">
            <Wind className="text-indigo-400" size={24} />
          </div>
          <h1 className="text-2xl font-light tracking-[0.25em] uppercase italic text-white">
            apps4mind
          </h1>
        </motion.div>
        <p className="text-slate-500 text-sm font-light">
          Echilibru prin respirație ghidată
        </p>
      </header>

      {/* Zona Centrală: Cercul de Respirație */}
      <main className="relative z-10 flex flex-col items-center justify-center w-full max-w-md">
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          {/* Ghid vizual exterior (Static) */}
          <div className="absolute inset-0 border border-slate-800/50 rounded-full" />

          {/* Animația de expansiune (Aura/Glow) */}
          <motion.div
            animate={{
              scale: esteActiv ? pasActiv.scale : 1,
              opacity: esteActiv ? [0.2, 0.5, 0.2] : 0.2,
            }}
            transition={{
              duration: pasActiv.durata,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-tr from-indigo-500/30 via-purple-500/10 to-emerald-500/30 rounded-full blur-2xl"
          />

          {/* Cercul Principal cu Text */}
          <motion.div
            animate={{
              scale: esteActiv ? pasActiv.scale : 1,
            }}
            transition={{
              duration: pasActiv.durata,
              ease: "easeInOut",
            }}
            className="w-48 h-48 md:w-64 md:h-64 bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-full flex flex-col items-center justify-center shadow-2xl relative z-20"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={pasActiv.tip + esteActiv}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="text-center"
              >
                <p className="text-indigo-400 font-medium tracking-[0.2em] uppercase text-[10px] md:text-xs mb-2">
                  {esteActiv ? pasActiv.tip : "Gata?"}
                </p>
                <div className="text-6xl md:text-7xl font-extralight tabular-nums text-white">
                  {esteActiv ? (
                    secundeRamase
                  ) : (
                    <Heart
                      size={48}
                      className="text-indigo-500/40 mx-auto animate-pulse"
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Panou Control */}
        <div className="mt-12 md:mt-16 flex items-center gap-8">
          <button
            onClick={handleReset}
            className="p-4 rounded-full bg-slate-900/80 hover:bg-slate-800 transition-all text-slate-500 hover:text-white border border-slate-800"
            title="Resetează"
          >
            <RotateCcw size={22} />
          </button>

          <button
            onClick={() => setEsteActiv(!esteActiv)}
            className={`p-8 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-2xl ${
              esteActiv
                ? "bg-rose-500/10 text-rose-400 border border-rose-500/40"
                : "bg-indigo-600 text-white border border-indigo-400 shadow-indigo-500/30"
            }`}
          >
            {esteActiv ? (
              <Pause size={36} fill="currentColor" />
            ) : (
              <Play size={36} fill="currentColor" className="ml-1" />
            )}
          </button>

          <button className="p-4 rounded-full bg-slate-900/80 text-slate-700 border border-slate-800 cursor-not-allowed">
            <Settings size={22} />
          </button>
        </div>
      </main>

      {/* Selector de Tehnici */}
      <section className="relative z-10 mt-12 w-full max-w-sm px-2">
        <div className="flex items-center gap-2 mb-4">
          <Info size={14} className="text-indigo-400" />
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Selectează Exercițiul
          </h2>
        </div>

        <div className="grid gap-3">
          {Object.values(TEHNICI).map((tech) => (
            <button
              key={tech.id}
              onClick={() => handleSchimbareTehnica(tech.id)}
              className={`w-full p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                tehnicaId === tech.id
                  ? "bg-indigo-600/10 border-indigo-500/50 text-white shadow-[0_0_25px_rgba(79,70,229,0.05)]"
                  : "bg-slate-900/20 border-transparent hover:border-slate-800 text-slate-500 hover:text-slate-300"
              }`}
            >
              <div className="text-left">
                <p className="text-sm font-medium">{tech.nume}</p>
                <p className="text-[10px] md:text-[11px] opacity-60 font-light mt-0.5">
                  {tech.descriere}
                </p>
              </div>
              <ChevronRight
                size={16}
                className={`transition-all ${
                  tehnicaId === tech.id
                    ? "text-indigo-400 translate-x-0"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              />
            </button>
          ))}
        </div>
      </section>

      {/* Footer Informații */}
      <footer className="relative z-10 mt-auto pt-10 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/5 text-[9px] text-slate-600 uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Apps4Mind &bull; Adrian Francois
        </div>
      </footer>
    </div>
  );
};

export default App;
