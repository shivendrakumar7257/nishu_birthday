import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { SectionHeader } from "./Memories";

export function Cake({ onNext }: { onNext: () => void }) {
  const [blown, setBlown] = useState(false);

  const blow = () => {
    setBlown(true);
    const duration = 2500;
    const end = Date.now() + duration;
    const colors = ["#d4af8c", "#ffc6d9", "#ffffff"];
    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    // fireworks bursts
    setTimeout(() => {
      confetti({ particleCount: 150, spread: 160, origin: { y: 0.5 }, colors });
    }, 400);
  };

  return (
    <section id="cake" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Five" title="Make A Wish" />
      <div className="mx-auto mt-16 flex flex-col items-center">
        <div className="relative h-80 w-72 md:h-96 md:w-96">
          {/* candles */}
          <div className="absolute left-0 right-0 top-0 flex justify-center gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative">
                <div
                  className="h-16 w-2 rounded-sm"
                  style={{ background: "linear-gradient(180deg,#ffc6d9,#d4af8c)" }}
                />
                {!blown && (
                  <motion.div
                    animate={{ scaleY: [1, 1.2, 1], rotate: [-3, 3, -3] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="absolute -top-5 left-1/2 -translate-x-1/2 h-6 w-4 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 70%,#fff8b0,#ffb84d 60%,transparent 70%)",
                      boxShadow: "0 0 25px #ffb84d",
                    }}
                  />
                )}
                {blown && (
                  <motion.div
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 0, y: -30 }}
                    transition={{ duration: 1.4 }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white/40"
                  >
                    ˚༄
                  </motion.div>
                )}
              </div>
            ))}
          </div>
          {/* tiers */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div
              className="h-16 w-40 rounded-t-2xl"
              style={{
                background:
                  "linear-gradient(180deg,#ffc6d9,#e8a3c0)",
                boxShadow: "inset 0 -8px 0 rgba(0,0,0,0.15)",
              }}
            />
            <div
              className="h-20 w-56"
              style={{
                background: "linear-gradient(180deg,#f7e6d4,#d4af8c)",
                boxShadow: "inset 0 -10px 0 rgba(0,0,0,0.15)",
              }}
            />
            <div
              className="h-24 w-72 rounded-b-2xl"
              style={{
                background: "linear-gradient(180deg,#3a2a1f,#1a1010)",
                boxShadow: "inset 0 -12px 0 rgba(0,0,0,0.25), 0 30px 60px -20px rgba(0,0,0,0.8)",
              }}
            />
            {/* drips */}
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-40 flex justify-around">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="block w-2 rounded-b-full"
                  style={{ height: 8 + (i % 3) * 4, background: "#e8a3c0" }}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={blow}
          disabled={blown}
          className="btn-luxury btn-luxury-hover mt-10 disabled:opacity-60"
        >
          {blown ? "Wish Sent ❤" : "Blow The Candles"}
        </motion.button>
        {blown && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 font-script text-2xl text-[color:var(--rosegold)] text-center"
            >
              May every wish of yours come true, always.
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="btn-luxury btn-luxury-hover mt-10 relative z-10"
            >
              Next: A Hundred Reasons
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
