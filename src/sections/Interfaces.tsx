import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "../components/Reveal";
import centralaMain from "../assets/centrala-main.png";
import centralaPanel from "../assets/centrala-panel.png";
import androidMain from "../assets/android-main.png";
import androidHeater from "../assets/android-heater.png";

export function Interfaces() {
    const centralaRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: centralaScroll } = useScroll({
        target: centralaRef,
        offset: ["start end", "end start"],
    });
    const overlayY = useTransform(centralaScroll, [0, 1], [14, -14]);

    const mobileRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: mobileScroll } = useScroll({
        target: mobileRef,
        offset: ["start end", "end start"],
    });
    const phoneLeftY = useTransform(mobileScroll, [0, 1], [-8, 8]);
    const phoneRightY = useTransform(mobileScroll, [0, 1], [12, -12]);

    return (
        <section id="sterowanie" className="pt-24 sm:pt-32 space-y-24 sm:space-y-32">
            <Reveal>
                <div className="max-w-xl">
                    <p className="text-sm font-medium text-indigo-400">Centrala</p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                        Ekran dotykowy w mieszkaniu
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                        Główny panel sterowania. Wyświetla twarz asystenta, pogodę i stan drzwi, a boczny pasek prowadzi do podglądu czujników oraz ekranów modułów.
                    </p>
                </div>

                <div
                    ref={centralaRef}
                    className="mt-10 rounded-3xl bg-surface p-5 sm:p-8 md:p-10 overflow-hidden"
                >
                    <div className="relative pb-12 sm:pb-16">
                        <div className="w-full sm:w-[84%] rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/50">
                            <img
                                src={centralaMain}
                                alt="Ekran główny centrali"
                                className="block w-full h-auto"
                            />
                        </div>

                        <motion.div
                            style={{ y: overlayY }}
                            className="absolute right-0 bottom-0 w-[62%] sm:w-[48%] rounded-xl sm:rounded-2xl overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/70"
                        >
                            <img
                                src={centralaPanel}
                                alt="Panel czujników pokoju"
                                className="block w-full h-auto"
                            />
                        </motion.div>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                    <div>
                        <h3 className="font-medium text-white">Szybki dostęp</h3>
                        <p className="mt-1.5 text-zinc-400 leading-relaxed">
                            Przełączanie między pokojami, grzejnikami, oknami i oświetleniem oraz odczytami prosto z centrali.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-medium text-white">Czysty design</h3>
                        <p className="mt-1.5 text-zinc-400 leading-relaxed">
                            Temperatura, wilgotność, ciśnienie, AQI oraz stan czujników CO i gazu na jednym ekranie.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-medium text-white">Widok asystenta</h3>
                        <p className="mt-1.5 text-zinc-400 leading-relaxed">
                            Ekran główny z aktualną pogodą na zewnątrz i informacją o drzwiach.
                        </p>
                    </div>
                </div>
            </Reveal>

            <Reveal>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
                    <div className="md:col-span-5 md:order-2">
                        <p className="text-sm font-medium text-sky-400">Aplikacja mobilna</p>
                        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                            Sterowanie aplikacją z Androida
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                            Aplikacja daje dostęp do tych samych pomiarów i ustawień co centrala. Pozwala podejrzeć stan pomieszczeń oraz sterować modułami z dowolnego miejsca w domu.
                        </p>

                        <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                                <span>Podział na kategorie urządzeń</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                                <span>Intuicyjne sterowanie temperaturą, światłem i oknami</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                                <span>Podgląd na bieżąco</span>
                            </li>
                        </ul>
                    </div>

                    <div
                        ref={mobileRef}
                        className="md:col-span-7 md:order-1 rounded-3xl bg-surface px-6 py-8 sm:px-10 sm:py-12 overflow-hidden"
                    >
                        <div className="grid grid-cols-2 gap-4 sm:gap-6 items-start max-w-md mx-auto">
                            <motion.div
                                style={{ y: phoneLeftY }}
                                className="rounded-[20px] sm:rounded-[24px] overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/60"
                            >
                                <img
                                    src={androidMain}
                                    alt="Ekran główny aplikacji Android"
                                    className="block w-full h-auto"
                                />
                            </motion.div>

                            <motion.div
                                style={{ y: phoneRightY }}
                                className="mt-8 sm:mt-12 rounded-[20px] sm:rounded-[24px] overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/60"
                            >
                                <img
                                    src={androidHeater}
                                    alt="Sterowanie grzejnikiem w aplikacji"
                                    className="block w-full h-auto"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}