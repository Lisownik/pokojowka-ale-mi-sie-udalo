import { Reveal } from "../components/Reveal";
import editorScreen from "../assets/automation.png"

const EXAMPLES = [
    {
        when: "Czujnik wykryje deszcz",
        then: "automatyczne zamknięcie otwartych okien",
    },
    {
        when: "Spadek temperatury w pokoju",
        then: "włączenie przypisanego grzejnika",
    },
    {
        when: "Wyjście z domu",
        then: "zgaszenie wszystkich świateł",
    },
];

export function Automations() {
    return (
        <section id="reguly" className="pt-24 sm:pt-32">
            <Reveal>
                <div className="max-w-xl">
                    <p className="text-sm font-medium text-emerald-400">
                        Edytor automatyzacji
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                        Własne reguły działania
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                        Wizualny edytor typu zdarzenie - akcja pozwala samodzielnie łączyć
                        odczyty z czujników z reakcjami poszczególnych modułów.
                    </p>
                </div>

                <div className="mt-10 rounded-3xl bg-surface p-5 sm:p-8 md:p-10">
                    <div className="mx-auto max-w-3xl rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/50 bg-[#1B1D24]">
                        <img src={editorScreen} alt="Edytor automatyzacji" className="block w-full h-auto" />
                    </div>
                </div>

                <div className="mt-8 border-t border-white/[0.08] divide-y divide-white/[0.08]">
                    {EXAMPLES.map((item) => (
                        <div
                            key={item.when}
                            className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
                        >
                            <span className="text-zinc-200">{item.when}</span>
                            <span className="text-zinc-400">{item.then}</span>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}