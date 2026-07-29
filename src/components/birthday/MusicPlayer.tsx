import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaMusic } from "react-icons/fa";

// NOTE: Replace `src` with your own audio URLs. Left empty by default so the
// site never plays unlicensed material. Any hosted MP3/OGG URL works.
export const playlist = [
  { title: "Perfect", artist: "Ed Sheeran", src: "" },
  { title: "Until I Found You", artist: "Stephen Sanchez", src: "" },
  { title: "A Thousand Years", artist: "Christina Perri", src: "" },
  { title: "Tum Se Hi", artist: "Mohit Chauhan", src: "" },
  { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", src: "" },
];

type Props = { started: boolean };

export function MusicPlayer({ started }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!started) return;
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.5;
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [started, idx]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => {});
    }
  };
  const next = () => setIdx((i) => (i + 1) % playlist.length);
  const prev = () => setIdx((i) => (i - 1 + playlist.length) % playlist.length);
  const track = playlist[idx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: started ? 1 : 0, y: started ? 0 : 20 }}
      transition={{ duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <audio ref={audioRef} src={track.src} onEnded={next} loop={playlist.every(p => !p.src)} />
      <div className="glass rounded-full pl-3 pr-2 py-2 flex items-center gap-3 shadow-[0_10px_40px_-10px_rgba(212,175,140,0.4)]">
        <button
          onClick={() => setOpen((o) => !o)}
          className="h-9 w-9 rounded-full flex items-center justify-center text-[color:var(--rosegold)]"
          aria-label="Playlist"
        >
          <FaMusic />
        </button>
        {open && (
          <div className="hidden sm:flex flex-col leading-tight min-w-[140px]">
            <span className="text-xs text-white/90 truncate font-medium">{track.title}</span>
            <span className="text-[10px] text-white/50 truncate">{track.artist}</span>
          </div>
        )}
        <button onClick={prev} className="text-white/70 hover:text-white p-1" aria-label="Previous">
          <FaStepBackward size={12} />
        </button>
        <button
          onClick={toggle}
          className="h-10 w-10 rounded-full flex items-center justify-center text-black"
          style={{ background: "linear-gradient(135deg,#d4af8c,#ffc6d9)" }}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <FaPause size={12} /> : <FaPlay size={12} />}
        </button>
        <button onClick={next} className="text-white/70 hover:text-white p-1" aria-label="Next">
          <FaStepForward size={12} />
        </button>
      </div>
      {open && (
        <div className="glass mt-2 rounded-2xl p-3 w-64">
          <p className="text-[10px] uppercase tracking-widest text-[color:var(--rosegold)] mb-2">
            Playlist
          </p>
          <ul className="space-y-1">
            {playlist.map((p, i) => (
              <li key={p.title}>
                <button
                  onClick={() => setIdx(i)}
                  className={`w-full text-left text-xs px-2 py-1.5 rounded-lg transition ${
                    i === idx
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {p.title}
                  <span className="text-white/40 ml-1">— {p.artist}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="text-[9px] text-white/40 mt-2 leading-relaxed">
            Add audio URLs in <code>MusicPlayer.tsx</code> to enable playback.
          </p>
        </div>
      )}
    </motion.div>
  );
}
