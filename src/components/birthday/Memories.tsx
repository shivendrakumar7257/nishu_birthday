import { motion } from "framer-motion";
import { useState } from "react";

// EDIT: swap image URLs with your own photos.
const photos = [
  { src: "/assets/IMG_20241012_131625.jpg", caption: "The way you look at me" },
  { src: "/assets/Snapchat-1218976631.jpg", caption: "Golden hour, always" },
  { src: "/assets/Snapchat-541437501.jpg", caption: "Us against the world" },
  { src: "/assets/Snapchat-546223092.jpg", caption: "Our little escape" },
  { src: "/assets/Snapchat-826003648 (1).jpg", caption: "Your beautiful smile" },
  { src: "/assets/Snapchat-985580480.jpg", caption: "Home is wherever you are" },
  { src: "/assets/Snapchat-987392812 (2).jpg", caption: "Every laugh, framed" },
  { src: "/assets/IMG-20260501-WA0042.jpg", caption: "You, my favorite view" },
];

export function Memories({ onNext }: { onNext: () => void }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="memories" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Two" title="Our Beautiful Memories" />
      <div className="mx-auto mt-16 max-w-6xl columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
        {photos.map((p, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
            onClick={() => setLightbox(i)}
            className="mb-6 block w-full break-inside-avoid overflow-hidden rounded-md p-3 pb-6 text-left group"
            style={{
              background: "linear-gradient(180deg,#f7f5f2,#efeae2)",
              boxShadow: "0 20px 60px -20px rgba(0,0,0,0.6)",
            }}
          >
            <div className="overflow-hidden">
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <p className="mt-3 text-center font-script text-lg text-neutral-800">{p.caption}</p>
          </motion.button>
        ))}
      </div>

      <div className="flex justify-center mt-16 relative z-10">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="btn-luxury btn-luxury-hover"
        >
          Next: A Love Letter
        </motion.button>
      </div>

      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-6 backdrop-blur-md"
        >
          <img src={photos[lightbox].src} alt="" className="max-h-[85vh] rounded-lg" />
        </motion.div>
      )}
    </section>
  );
}

export function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="uppercase tracking-[0.5em] text-[10px] md:text-xs text-[color:var(--rosegold)]"
      >
        {kicker}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mt-4 font-display text-4xl md:text-6xl text-rose-gradient"
      >
        {title}
      </motion.h2>
    </div>
  );
}
