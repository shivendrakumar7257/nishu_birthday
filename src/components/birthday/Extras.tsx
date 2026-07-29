import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const quotes = [
  "In a sea of people, my eyes will always search for you.",
  "I love you — not for how you look, but for who you are.",
  "Every love song is about you now.",
  "You're my favorite hello and my hardest goodbye.",
  "Home is not a place. Home is you.",
];

export function FloatingQuotes() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % quotes.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-xs hidden md:block pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.7, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 1 }}
          className="font-script text-lg text-white/70 italic leading-snug"
        >
          "{quotes[i]}"
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative py-16 px-6 text-center">
      <div className="mx-auto max-w-md">
        <div className="text-2xl mb-3" style={{ color: "#ffc6d9" }}>❤</div>
        <p className="font-script text-2xl text-rose-gradient">Made with Endless Love</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-white/40">
          For you, always
        </p>
      </div>
    </footer>
  );
}
