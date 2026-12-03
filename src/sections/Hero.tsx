import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import makieta from "../assets/makieta.jpg";

export function Hero() {
    const mediaRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: mediaRef,
        offset: ["start end", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.97, 1]);

    return (
        <section className="pt-10 pb-0 sm:pt-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="md:col-span-7"
                >
                    <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                        Smart home asystent - zintegrowany system IoT
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
                        Makieta domu z pięcioma fizycznymi modułami, dotykową
                        centralą, aplikacją mobilną, asystentem AI i edytorem własnych reguł.
                    </p>
                </motion.div>

                <div ref={mediaRef} className="md:col-span-5">
                    <motion.div
                        style={{ scale }}
                        className="mx-auto max-w-sm md:max-w-none rounded-3xl bg-surface overflow-hidden ring-1 ring-white/10"
                    >
                        <img
                            src={makieta}
                            alt="Makieta systemu smart home"
                            className="block w-full h-auto"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}