import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Hero({ onNext }: { onNext: () => void }) {
  const [date, setDate] = useState("");
  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    );
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      {/* floating balloons */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: -800, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "linear",
          }}
          className="absolute text-3xl md:text-4xl pointer-events-none"
          style={{ left: `${8 + i * 15}%`, bottom: 0 }}
        >
          {i % 2 ? "🎈" : "🎀"}
        </motion.span>
      ))}

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="uppercase tracking-[0.5em] text-[10px] md:text-xs text-[color:var(--rosegold)] mb-6"
      >
        {date}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="font-display text-5xl md:text-8xl leading-[1.05] max-w-4xl"
      >
        Happy Birthday <br />
        <span className="text-rose-gradient italic">Uljhaan</span> ❤
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-6 max-w-xl text-white/70 text-base md:text-lg font-light"
      >
        Today the world celebrates the most beautiful soul.
      </motion.p>

      <motion.button
        onClick={onNext}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.9 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="btn-luxury btn-luxury-hover mt-10"
      >
        Begin Our Journey
      </motion.button>

      {/* heart particles */}
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={`h-${i}`}
          initial={{ y: 600, x: Math.random() * 400 - 200, opacity: 0 }}
          animate={{ y: -600, opacity: [0, 1, 0] }}
          transition={{ duration: 10 + Math.random() * 6, repeat: Infinity, delay: i * 0.8 }}
          className="absolute text-sm pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, color: "#ffc6d9" }}
        >
          ❤
        </motion.span>
      ))}
    </section>
  );
}
