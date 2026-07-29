import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Lenis from "lenis";

import { Preloader } from "@/components/birthday/Preloader";
import { Backdrop } from "@/components/birthday/Backdrop";
import { CursorFX } from "@/components/birthday/CursorFX";
import { MusicPlayer } from "@/components/birthday/MusicPlayer";
import { Landing } from "@/components/birthday/Landing";
import { Hero } from "@/components/birthday/Hero";
import { Memories } from "@/components/birthday/Memories";
import { Letter } from "@/components/birthday/Letter";
import { Countdown } from "@/components/birthday/Countdown";
import { Cake } from "@/components/birthday/Cake";
import { Reasons100 } from "@/components/birthday/Reasons100";
import { Final } from "@/components/birthday/Final";
import { FloatingQuotes, Footer } from "@/components/birthday/Extras";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [started, setStarted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(1);

  const handleNext = (nextIndex: number) => {
    setActiveChapter(nextIndex);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started) return;
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [started]);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => setStarted(true), 1300);
  };

  return (
    <>
      <Preloader show={loading} />
      <Backdrop />
      <CursorFX />
      <MusicPlayer started={started} />
      {started && <FloatingQuotes />}

      <main className="relative">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="landing"
              exit={{ opacity: 0, filter: "blur(20px)" }}
              transition={{ duration: 0.9 }}
            >
              <Landing onOpen={handleOpen} opened={opened} />
            </motion.div>
          ) : (
            <motion.div
              key="journey"
              initial={{ opacity: 0, filter: "blur(20px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2 }}
            >
              <AnimatePresence mode="wait">
                {activeChapter === 1 && (
                  <motion.div
                    key="chapter-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Hero onNext={() => handleNext(2)} />
                  </motion.div>
                )}
                {activeChapter === 2 && (
                  <motion.div
                    key="chapter-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Memories onNext={() => handleNext(3)} />
                  </motion.div>
                )}
                {activeChapter === 3 && (
                  <motion.div
                    key="chapter-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Letter onNext={() => handleNext(4)} />
                  </motion.div>
                )}
                {activeChapter === 4 && (
                  <motion.div
                    key="chapter-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Countdown onNext={() => handleNext(5)} />
                  </motion.div>
                )}
                {activeChapter === 5 && (
                  <motion.div
                    key="chapter-5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Cake onNext={() => handleNext(6)} />
                  </motion.div>
                )}
                {activeChapter === 6 && (
                  <motion.div
                    key="chapter-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Reasons100 onNext={() => handleNext(7)} />
                  </motion.div>
                )}
                {activeChapter === 7 && (
                  <motion.div
                    key="chapter-7"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Final />
                    <Footer />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
