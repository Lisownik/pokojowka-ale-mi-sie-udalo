import { Hero } from "./sections/Hero";
import { Modules } from "./sections/Modules";
import { Interfaces } from "./sections/Interfaces";
import { Assistant } from "./sections/Assistant";
import { Automations } from "./sections/Automations";

export default function App() {
    return (
        <div className="min-h-screen bg-canvas text-zinc-100 antialiased selection:bg-white/15 selection:text-white">
            <header className="sticky top-0 z-50 bg-canvas/80 backdrop-blur-xl">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
                    <a href="#" className="font-display text-base font-semibold tracking-tight text-white">
                        Pokojówka
                    </a>

                    <nav className="flex items-center gap-5 sm:gap-6 text-sm text-zinc-400">
                        <a href="#moduly" className="hover:text-white transition-colors">
                            Moduły
                        </a>
                        <a href="#sterowanie" className="hover:text-white transition-colors">
                            Sterowanie
                        </a>
                        <a href="#ai" className="hover:text-white transition-colors">
                            AI
                        </a>
                        <a href="#reguly" className="hover:text-white transition-colors">
                            Reguły
                        </a>
                    </nav>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-5 sm:px-8 pb-24">
                <Hero />
                <Modules />
                <Interfaces />
                <Assistant />
                <Automations />
            </main>

            <footer className="border-t border-white/[0.08]">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <span className="font-display text-sm font-medium">
            Pokojówka — zintegrowany system IoT
          </span>
                </div>
            </footer>
        </div>
    );
}