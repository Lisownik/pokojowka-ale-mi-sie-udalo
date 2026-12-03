import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "../components/Reveal";
import heater from "../assets/heater.jpg"
import door from "../assets/door.jpg"
import windowPhoto from "../assets/window.jpg"
import pokojowki from "../assets/pokojowki.jpg"

const MODULES = [
    {
        id: "rooms",
        name: "Pokojówki",
        color: "#6366F1",
        photo: pokojowki,
        photoLabel: "Zdjęcie modułu czujnikowego",
        headline: "Pomiar warunków w każdym pokoju",
        description:
            "Moduły rozmieszczone w pomieszczeniach mierzą temperaturę, wilgotność, ciśnienie oraz jakość powietrza AQI, a dodatkowo pilnują poziomu CO i gazu",
        points: [
            "Temperatura, wilgotność i ciśnienie",
            "Indeks jakości powietrza (AQI)",
            "Detekcja tlenku węgla i gazu",
        ],
    },
    {
        id: "heaters",
        name: "Grzejniki",
        color: "#F97316",
        photo: heater,
        photoLabel: "Zdjęcie modułu ogrzewania",
        headline: "Inteligentne ogrzewanie",
        description:
            "Pozwalają ustawiać temperaturę docelową niezależnie dla każdego pokoju i reagują na bieżące odczyty z czujników",
        points: [
            "Zdalne włączanie i wyłączanie",
            "Ustawianie temperatury docelowej",
            "Współpraca z regułami automatyzacji",
        ],
    },
    {
        id: "windows",
        name: "Smart Okna",
        color: "#0EA5E9",
        photo: windowPhoto,
        photoLabel: "Zdjęcie mechanizmu okna",
        headline: "Zdalne wietrzenie i ochrona przed deszczem",
        description:
            "Automatyczne skrzydło okienne połączone z pomiarem temperatury zewnętrznej oraz czujnikiem opadów, który sam zamyka okno podczas deszczu",
        points: [
            "Zdalne otwieranie i zamykanie",
            "Pomiar temperatury na zewnątrz",
            "Automatyczne domykanie przy opadach",
        ],
    },
    {
        id: "lights",
        name: "Oświetlenie",
        color: "#F59E0B",
        photoLabel: "Zdjęcie oświetlenia w makiecie",
        headline: "Inteligentne światło",
        description:
            "Kontrola natężenia oraz temperatury barwowej światła",
        points: [
            "Płynna regulacja jasności",
            "Zmiana temperatury barwowej",
            "Sterowanie z aplikacji, centrali i głosem",
        ],
    },
    {
        id: "door",
        name: "Dom i drzwi",
        color: "#22C55E",
        photo: door,
        photoLabel: "Zdjęcie wejścia i czujników zewnętrznych",
        headline: "Kontrola stanu drzwi i pogody",
        description:
            "Moduł informuje o aktualnym stanie drzwi wejściowych oraz dostarcza bieżące dane o warunkach panujących na zewnątrz makiety.",
        points: [
            "Podgląd stanu zamknięcia drzwi",
            "Monitoring pogody na zewnątrz",
            "Wyzwalanie scenariuszy po wyjściu z domu",
        ],
    },
];

export function Modules() {
    const [activeId, setActiveId] = useState(MODULES[0].id);
    const current = MODULES.find((m) => m.id === activeId)!;

    return (
        <section id="moduly" className="pt-16 sm:pt-24">
            <Reveal>
                <div className="max-w-xl">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
                        Moduły
                    </h2>
                    <p className="mt-3 text-base text-zinc-400">
                        Każdy odpowiada za inny obszar mieszkania i komunikuje się z resztą systemu.
                    </p>
                </div>

                <div className="mt-10 flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-white/10">
                    {MODULES.map((mod) => {
                        const isActive = mod.id === activeId;
                        return (
                            <button
                                key={mod.id}
                                type="button"
                                onClick={() => setActiveId(mod.id)}
                                className={`relative pb-3.5 text-sm sm:text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                                    isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                                }`}
                            >
                                {mod.name}
                                {isActive && (
                                    <motion.span
                                        layoutId="activeModuleLine"
                                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                                        style={{ backgroundColor: mod.color }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-10 sm:mt-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center"
                        >
                            <div className="md:col-span-6 aspect-[4/3] rounded-3xl bg-surface overflow-hidden ring-1 ring-white/10 flex items-center justify-center">
                                {current.photo ? (
                                    <img
                                        src={current.photo}
                                        alt={current.photoLabel}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <p className="p-6 text-center text-sm text-zinc-500">
                                        {current.photoLabel}
                                    </p>
                                )}
                            </div>

                            <div className="md:col-span-6">
                                <p
                                    className="text-sm font-medium"
                                    style={{ color: current.color }}
                                >
                                    {current.name}
                                </p>

                                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white leading-tight">
                                    {current.headline}
                                </h3>

                                <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                                    {current.description}
                                </p>

                                <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                                    {current.points.map((point) => (
                                        <li key={point} className="flex items-center gap-3">
                      <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: current.color }}
                      />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </Reveal>
        </section>
    );
}