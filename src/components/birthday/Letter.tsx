import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./Memories";

const LETTER = `My Dearest Love,

You are the most beautiful chapter of my life.
Thank you for filling my world with happiness, laughter and endless love.

Every moment with you is my favourite memory.
I promise to stand beside you through every joy and every challenge.

Happy Birthday, My Princess.

Forever Yours ❤`;

export function Letter({ onNext }: { onNext: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [text, setText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const t = setInterval(() => {
      setText(LETTER.slice(0, i));
      i++;
      if (i > LETTER.length) {
        clearInterval(t);
        setIsComplete(true);
      }
    }, 25);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <section id="letter" className="relative py-32 px-6" ref={ref}>
      <SectionHeader kicker="Chapter Three" title="A Love Letter" />
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative mx-auto mt-16 max-w-2xl rounded-lg p-10 md:p-14"
        style={{
          background:
            "linear-gradient(180deg,#f8f2e6 0%,#f0e6d2 100%)",
          boxShadow: "0 40px 100px -30px rgba(0,0,0,0.7)",
          color: "#3a2a1f",
        }}
      >
        <pre className="whitespace-pre-wrap font-display text-lg md:text-xl leading-relaxed">
          {text}
          <span className="inline-block w-0.5 h-5 bg-neutral-800 ml-0.5 animate-pulse" />
        </pre>
        <div className="mt-8 font-script text-4xl text-[color:var(--rosegold)] text-right">
          ~ Yours, always
        </div>
      </motion.div>
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mt-16 relative z-10"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="btn-luxury btn-luxury-hover"
          >
            Next: Us, In Numbers
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}
