import { motion } from "framer-motion";

type Props = { onOpen: () => void; opened: boolean };

export function Landing({ onOpen, opened }: Props) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="uppercase tracking-[0.5em] text-xs text-[color:var(--rosegold)] mb-6"
      >
        A surprise, made with love
      </motion.p>

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{
          scale: opened ? [1, 1.15, 0] : 1,
          opacity: opened ? [1, 1, 0] : 1,
          rotate: opened ? [0, -8, 8, 0] : 0,
        }}
        transition={{ duration: opened ? 1.4 : 1, delay: opened ? 0 : 0.3 }}
        className="relative mb-10"
      >
        <GiftBox opened={opened} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-3xl md:text-5xl font-display max-w-2xl text-rose-gradient"
      >
        I Have Something Special For You Nishu <span className="not-italic">❤</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="mt-4 max-w-md text-white/60 text-sm md:text-base"
      >
        A little journey through our memories.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        onClick={onOpen}
        disabled={opened}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="btn-luxury btn-luxury-hover mt-10"
      >
        Open Your Birthday Surprise
      </motion.button>
    </section>
  );
}

function GiftBox({ opened }: { opened: boolean }) {
  return (
    <div className="relative h-56 w-56 md:h-72 md:w-72">
      {/* glow */}
      <div
        className="absolute inset-0 rounded-3xl blur-3xl opacity-70"
        style={{ background: "radial-gradient(circle,#d4af8c,transparent 70%)" }}
      />
      {/* lid */}
      <motion.div
        animate={{
          y: opened ? -120 : [0, -4, 0],
          rotate: opened ? -18 : 0,
          opacity: opened ? 0 : 1,
        }}
        transition={{
          duration: opened ? 0.9 : 3,
          repeat: opened ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 right-0 top-0 h-1/3 rounded-t-2xl"
        style={{
          background: "linear-gradient(135deg,#1a1a1a,#2a2020)",
          border: "1px solid rgba(212,175,140,0.4)",
          boxShadow: "0 20px 60px -20px rgba(212,175,140,0.5)",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle,#ffc6d9,#d4af8c)",
            boxShadow: "0 0 30px #ffc6d9",
          }}
        />
      </motion.div>
      {/* box */}
      <div
        className="absolute bottom-0 left-0 right-0 top-[28%] rounded-2xl"
        style={{
          background: "linear-gradient(135deg,#151010,#251818)",
          border: "1px solid rgba(212,175,140,0.35)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 80px -30px rgba(0,0,0,0.9)",
        }}
      >
        {/* ribbon vertical */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-4 -translate-x-1/2"
          style={{ background: "linear-gradient(180deg,#d4af8c,#ffc6d9)" }}
        />
      </div>
      {/* sparkles around */}
      {[...Array(8)].map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white animate-twinkle"
          style={{
            left: `${10 + i * 11}%`,
            top: `${(i * 37) % 100}%`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
