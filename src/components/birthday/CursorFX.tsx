import { useEffect, useRef, useState } from "react";

export function CursorFX() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);
  const lastRef = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      }
      const now = Date.now();
      if (now - lastRef.current > 60) {
        lastRef.current = now;
        const id = idRef.current++;
        setHearts((h) => [...h, { id, x: e.clientX, y: e.clientY }]);
        setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 900);
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-40 h-[400px] w-[400px] rounded-full opacity-40 blur-3xl transition-transform duration-200 ease-out hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(212,175,140,0.35), transparent 60%)",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-40 hidden md:block">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="absolute text-xs"
            style={{
              left: h.x,
              top: h.y,
              color: "#ffc6d9",
              animation: "float-slow 0.9s ease-out forwards",
              transform: "translate(-50%, -50%)",
            }}
          >
            ❤
          </span>
        ))}
      </div>
    </>
  );
}
