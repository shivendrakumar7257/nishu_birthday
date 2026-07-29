import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

export function Final() {
  const [answered, setAnswered] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const shower = (label: string) => {
    setAnswered(label);
    const colors = ["#ffc6d9", "#d4af8c", "#ffffff"];
    const end = Date.now() + 3000;
    (function frame() {
      confetti({
        particleCount: 6,
        startVelocity: 30,
        spread: 360,
        ticks: 200,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors,
        shapes: ["circle"],
        scalar: 1.1,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  const handleExit = () => {
    setIsExiting(true);
    setTimeout(() => {
      window.location.href = "about:blank";
    }, 2800);
  };

  return (
    <>
      <section
        id="final"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden py-24"
      >
        {/* extra stars */}
        {[...Array(60)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 3 + 0.5,
              height: Math.random() * 3 + 0.5,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-display text-5xl md:text-7xl text-rose-gradient max-w-3xl"
          style={{ textShadow: "0 0 60px rgba(212,175,140,0.35)" }}
        >
          I Love You Forever ❤
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 max-w-xl font-display text-lg md:text-xl italic text-white/80"
        >
          You are my today, my tomorrow, and every beautiful moment in between.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 glass rounded-3xl p-8 md:p-10 max-w-md w-full"
        >
          <p className="font-display text-2xl md:text-3xl text-white mb-6">
            Will you keep loving me forever?
          </p>
          <div className="flex gap-3 justify-center">
            {["YES ❤", "ALWAYS ❤"].map((label) => (
              <motion.button
                key={label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => shower(label)}
                className="btn-luxury btn-luxury-hover"
              >
                {label}
              </motion.button>
            ))}
          </div>
          {answered && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 font-script text-2xl text-[color:var(--softpink)]"
            >
              {answered === "YES ❤" ? "That's all I ever needed." : "Forever it is, then. ❤"}
            </motion.p>
          )}
        </motion.div>

        {/* Divider */}
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-[color:var(--rosegold)]/30 to-transparent my-20" />

        {/* The Last Chapter Between Us Section */}
        <div className="w-full max-w-5xl px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="glass rounded-3xl p-8 md:p-12 w-full text-center relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(25, 20, 20, 0.7), rgba(15, 10, 10, 0.7))",
              borderColor: "rgba(220, 38, 38, 0.15)",
            }}
          >
            {/* Ambient glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-red-900/5 blur-3xl pointer-events-none rounded-full" />
            
            <h3 className="font-display text-3xl md:text-5xl text-rose-gradient mb-8 tracking-wide">
              The Last Chapter Between Us
            </h3>
            
            <p className="max-w-3xl mx-auto font-display text-base md:text-lg text-white/80 leading-relaxed italic mb-12">
              "Sorry forgive me and my love is always with you , but its time to quit everything that we makes together , you are the best and stay happy always my love"
            </p>
            
            {/* Polaroid collage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { src: "/assets/last 1.jpg", caption: "Last Chapter I" },
                { src: "/assets/last 2.jpeg", caption: "Last Chapter II" },
                { src: "/assets/last 3.jpeg", caption: "Last Chapter III" },
                { src: "/assets/last 4.jpeg", caption: "Last Chapter IV" },
              ].map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -8, rotate: index % 2 ? 1.5 : -1.5 }}
                  className="bg-neutral-950/80 border border-white/5 rounded-xl p-3 pb-5 shadow-2xl backdrop-blur-sm"
                  style={{
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                  }}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-neutral-900">
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 font-script text-base text-[color:var(--rosegold)] text-center">
                    {img.caption}
                  </p>
                </motion.div>
              ))}
            </div>
            
            {/* Exit button */}
            <div className="flex justify-center mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExit}
                className="px-8 py-3.5 rounded-full font-medium tracking-wide text-white border border-red-500/20 shadow-lg cursor-pointer transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #4c1d15 0%, #1a0b08 100%)",
                  boxShadow: "0 10px 30px -5px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
              >
                Exit Journey
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* floating hearts rising */}
        {[...Array(20)].map((_, i) => (
          <motion.span
            key={`fh-${i}`}
            initial={{ y: 800, opacity: 0 }}
            animate={{ y: -800, opacity: [0, 1, 0] }}
            transition={{ duration: 8 + Math.random() * 6, repeat: Infinity, delay: i * 0.4 }}
            className="absolute text-lg pointer-events-none"
            style={{ left: `${Math.random() * 100}%`, color: "#ffc6d9" }}
          >
            ❤
          </motion.span>
        ))}
      </section>

      {/* Exit transition overlay */}
      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-center p-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="font-display text-2xl md:text-3xl text-white/90 italic"
            >
              stay happy always my love
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.8 }}
              className="mt-6 text-xs text-white/30 tracking-[0.25em] uppercase font-light"
            >
              Exiting surprise journal...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
