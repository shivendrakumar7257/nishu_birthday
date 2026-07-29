import { useEffect, useState } from "react";

export function Backdrop() {
  const [stars, setStars] = useState<{ x: number; y: number; s: number; d: number }[]>([]);
  const [bokeh, setBokeh] = useState<{ x: number; y: number; s: number; d: number }[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 80 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2 + 0.5,
        d: Math.random() * 3,
      })),
    );
    setBokeh(
      Array.from({ length: 14 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 200 + 80,
        d: Math.random() * 10,
      })),
    );
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, #d4af8c, transparent 70%)" }} />
      <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, #ffc6d9, transparent 70%)", animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/3 h-[400px] w-[400px] rounded-full opacity-20 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, #d4af8c, transparent 70%)", animationDelay: "6s" }} />

      {/* Stars */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            animationDelay: `${s.d}s`,
          }}
        />
      ))}

      {/* Bokeh */}
      {bokeh.map((b, i) => (
        <span
          key={`b-${i}`}
          className="absolute rounded-full blur-2xl animate-float-slow"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.s,
            height: b.s,
            background: i % 2 ? "rgba(255,198,217,0.12)" : "rgba(212,175,140,0.10)",
            animationDelay: `${b.d}s`,
          }}
        />
      ))}

      {/* Moon */}
      <div
        className="absolute right-10 top-10 h-24 w-24 rounded-full opacity-80"
        style={{
          background: "radial-gradient(circle at 35% 35%, #fff8ee, #d4af8c 70%, transparent 72%)",
          boxShadow: "0 0 80px rgba(212,175,140,0.5)",
        }}
      />
    </div>
  );
}
