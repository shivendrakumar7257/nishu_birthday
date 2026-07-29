import { motion } from "framer-motion";
import { SectionHeader } from "./Memories";

const reasons = [
  { icon: "😊", title: "Your Smile", body: "It rearranges my whole day in a single second." },
  { icon: "👀", title: "Your Eyes", body: "Two galaxies I keep getting lost in." },
  { icon: "💗", title: "Your Kind Heart", body: "The softest, safest place I know." },
  { icon: "🤝", title: "Your Support", body: "You believe in me before I do." },
  { icon: "😤", title: "Your Cute Anger", body: "Even your storms are somehow beautiful." },
  { icon: "🎵", title: "Your Voice", body: "My favourite sound in every room." },
  { icon: "🌸", title: "Your Caring Nature", body: "You love in a thousand tiny ways." },
  { icon: "✨", title: "Everything About You", body: "Every little detail, without exception." },
];

export function Reasons() {
  return (
    <section id="reasons" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Three" title="Reasons Why I Love You" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 relative overflow-hidden group"
          >
            <div
              className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition"
              style={{
                background:
                  "linear-gradient(135deg,rgba(212,175,140,0.25),rgba(255,198,217,0.15))",
                filter: "blur(20px)",
                zIndex: -1,
              }}
            />
            <div className="text-3xl mb-4">{r.icon}</div>
            <h3 className="font-display text-xl text-white mb-2">{r.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed">{r.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
