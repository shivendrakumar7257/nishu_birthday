import { motion } from "framer-motion";
import { SectionHeader } from "./Memories";

// EDIT: replace with your own YouTube embed URL.
const VIDEO_URL = "https://www.youtube.com/embed/2Vv-BfVoq4g?rel=0";

export function VideoSection() {
  return (
    <section id="video" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Six" title="A Song For You" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mx-auto mt-16 max-w-4xl glass rounded-3xl p-3 md:p-4"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
          <iframe
            src={VIDEO_URL}
            title="For you"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
