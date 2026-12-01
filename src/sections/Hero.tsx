import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function Hero() {
    const mediaRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: mediaRef,
        offset: ["start end", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.97, 1]);

    return (
        <section className="pt-10 pb-0 sm:pt-14">
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl"
            >
                <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.05]">
                    Smart home asystent - zintegrowany system IoT
                </h1>

                <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed">
                    Makieta domu z pięcioma fizycznymi modułami, dotykową
                    centralą, aplikacją mobilną, asystentem AI i edytorem własnych reguł.
                </p>
            </motion.div>

            <div ref={mediaRef} className="mt-12 sm:mt-16">
                <motion.div
                    style={{ scale }}
                    className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl bg-surface overflow-hidden flex items-center justify-center p-6 text-center"
                >
                    <p className="text-sm text-zinc-500">
                        Zdjęcie makiety albo krótki klip z działania systemu
                    </p>
                </motion.div>
            </div>
        </section>
    );
}