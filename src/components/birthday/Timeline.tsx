import { motion } from "framer-motion";
import { SectionHeader } from "./Memories";

const events = [
  { title: "First Talk", body: "The message that started everything.", icon: "💬" },
  { title: "First Call", body: "Voices trembling, hearts wide open.", icon: "📞" },
  { title: "First Meeting", body: "The moment the world went quiet.", icon: "🌹" },
  { title: "First Gift", body: "Small in size, enormous in feeling.", icon: "🎁" },
  { title: "First Date", body: "Café lights, your laugh, forever burned in.", icon: "☕" },
  { title: "Best Trip", body: "Two suitcases, one unforgettable us.", icon: "✈️" },
  { title: "Today ❤", body: "The chapter we're writing right now.", icon: "✨" },
];

export function Timeline() {
  return (
    <section id="timeline" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Five" title="Our Story, In Moments" />
      <div className="relative mx-auto mt-20 max-w-3xl">
        <div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg,transparent,#d4af8c 20%,#ffc6d9 80%,transparent)",
          }}
        />
        {events.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 mb-14 ${
              i % 2 ? "md:[&>*:first-child]:col-start-2" : ""
            }`}
          >
            <div
              className={`glass rounded-2xl p-6 ${
                i % 2 ? "md:text-left" : "md:text-right"
              }`}
            >
              <div className="text-2xl mb-2">{e.icon}</div>
              <h3 className="font-display text-2xl text-white">{e.title}</h3>
              <p className="text-sm text-white/60 mt-1">{e.body}</p>
            </div>
            <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2">
              <div
                className="h-4 w-4 rounded-full"
                style={{
                  background: "linear-gradient(135deg,#d4af8c,#ffc6d9)",
                  boxShadow: "0 0 20px #ffc6d9",
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
