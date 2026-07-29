import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./Memories";

// EDIT: change to your actual anniversary / first-meeting date.
export const RELATIONSHIP_START = new Date("2022-02-14T00:00:00");

function diff(from: Date, to: Date) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) {
    months--;
    days += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const ms = to.getTime() - from.getTime();
  const totalHours = Math.floor(ms / 3600_000);
  const hours = totalHours % 24;
  const minutes = Math.floor(ms / 60_000) % 60;
  const seconds = Math.floor(ms / 1000) % 60;
  return { years, months, days, hours, minutes, seconds };
}

export function Countdown({ onNext }: { onNext: () => void }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const d = diff(RELATIONSHIP_START, now);
  const items = [
    { label: "Years", value: d.years },
    { label: "Months", value: d.months },
    { label: "Days", value: d.days },
    { label: "Hours", value: d.hours },
    { label: "Minutes", value: d.minutes },
    { label: "Seconds", value: d.seconds },
  ];

  return (
    <section id="countdown" className="relative py-32 px-6">
      <SectionHeader kicker="Chapter Four" title="Us, In Numbers" />
      <div className="mx-auto mt-8 flex justify-center">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="text-4xl"
          style={{ color: "#ffc6d9" }}
        >
          ❤
        </motion.div>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {items.map((it) => (
          <div
            key={it.label}
            className="glass rounded-2xl px-3 py-6 text-center"
          >
            <div className="font-display text-3xl md:text-5xl text-rose-gradient tabular-nums">
              {String(it.value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
              {it.label}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-16 relative z-10">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="btn-luxury btn-luxury-hover"
        >
          Next: Make A Wish
        </motion.button>
      </div>
    </section>
  );
}
