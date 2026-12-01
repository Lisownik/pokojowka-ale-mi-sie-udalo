import { Reveal } from "../components/Reveal";
import discord from "../assets/discord.png";

const AI_EXAMPLES = [
    {
        prompt: "Trochę tu zimno, ustaw 23°C w salonie",
        response: "Grzejnik Salon - 23.0°C",
        color: "#F97316",
    },
    {
        prompt: "Jakie jest powietrze w sypialni, czy warto wywietrzyć?",
        response:
            "AQI: 35 · 21.5°C - powietrze w pokoju jest w dobrym stanie, nie ma potrzeby otwierania okna",
        color: "#0EA5E9",
    },
    {
        prompt: "Daj mi jakiś pomysł na szybką kolację w 15 minut",
        response: "Jasne - polecam szakszukę z fetą i szpinakiem...",
        color: "#22C55E",
    },
    {
        prompt: "Wyłącz wszystkie żarówki",
        response: "Żarówki - wyłączam",
        color: "#F59E0B",
    },
];

export function Assistant() {
    return (
        <section id="ai" className="pt-24 sm:pt-32 space-y-24 sm:space-y-32">

            <Reveal>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
                    <div className="md:col-span-5">
                        <p className="text-sm font-medium text-indigo-400">
                            Sztuczna inteligencja
                        </p>
                        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                            Sterowanie głosowe
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                            Asystent oparty na OpenAI API pozwala rozmawiać na
                            codzienne tematy, interpretuje pomiary z czujników oraz wykonuje
                            wszystkie akcje dostępne z poziomu centrali i aplikacji.
                        </p>
                    </div>

                    <div className="md:col-span-7 rounded-3xl bg-surface p-6 sm:p-8">
                        <div className="divide-y divide-white/[0.07]">
                            {AI_EXAMPLES.map((item) => (
                                <div key={item.prompt} className="py-4 first:pt-0 last:pb-0">
                                    <p className="text-sm sm:text-[15px] font-medium text-white leading-snug">
                                        „{item.prompt}”
                                    </p>
                                    <p
                                        className="mt-1.5 text-sm leading-relaxed"
                                        style={{ color: item.color }}
                                    >
                                        {item.response}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Reveal>

            <Reveal>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
                    <div className="md:col-span-6 rounded-3xl bg-surface p-5 sm:p-8 flex items-center justify-center">
                        <div className="w-full max-w-[360px] rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/50 bg-[#1B1D24]">

                            <img src={discord} alt="Komendy bota Discord" className="block w-full h-auto" />
                        </div>
                    </div>

                    <div className="md:col-span-6">
                        <p className="text-sm font-medium text-indigo-400">Bot Discord</p>
                        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                            Zdalna kontrola domu z dowolnego miejsca
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                            Poza domem modułami można sterować przez bota na Discordzie. Wystarczy wpisać komendę na czacie.
                        </p>

                        <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                                <span>Szybkie komendy do obsługi urządzeń</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                                <span>Potwierdzenie wykonania każdej akcji</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                                <span>Dostęp do systemu z telefonu i komputera poza domem</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}