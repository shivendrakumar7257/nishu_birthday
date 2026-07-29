import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionHeader } from "./Memories";

const seeds = [
  "the way you say my name",
  "your laugh in the middle of a sentence",
  "how you tuck your hair behind your ear",
  "your handwriting",
  "your sleepy morning voice",
  "the way you dance in the kitchen",
  "how you defend the people you love",
  "your patience with me",
  "your favorite song on repeat",
  "the way you overthink like I do",
  "your cold hands in mine",
  "your soft eyes when you're proud of me",
];

// Build 100 reasons by cycling and remixing seeds.
const reasons100 = Array.from({ length: 100 }, (_, i) => `${i + 1}. I love ${seeds[i % seeds.length]}.`);

export function Reasons100({ onNext }: { onNext: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % reasons100.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reasons100" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Six" title="A Hundred Reasons" />
      <div className="mx-auto mt-16 max-w-3xl">
        <div className="glass rounded-3xl p-10 md:p-16 min-h-[220px] flex flex-col items-center justify-center text-center">
          <div className="text-3xl mb-4" style={{ color: "#ffc6d9" }}>❤</div>
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="font-display text-2xl md:text-3xl text-rose-gradient"
            >
              {reasons100[i]}
            </motion.p>
          </AnimatePresence>
          <div className="mt-6 text-[10px] tracking-[0.4em] uppercase text-white/40">
            {i + 1} / {reasons100.length}
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-16 relative z-10">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="btn-luxury btn-luxury-hover"
        >
          Next: Forever Yours
        </motion.button>
      </div>
    </section>
  );
}
