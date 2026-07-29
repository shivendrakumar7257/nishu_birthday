import { AnimatePresence, motion } from "framer-motion";

export function Preloader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090909]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="text-5xl"
              style={{ color: "#ffc6d9" }}
            >
              ❤
            </motion.div>
            <p className="font-display text-white/70 tracking-[0.4em] text-xs uppercase">
              Preparing something beautiful
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
