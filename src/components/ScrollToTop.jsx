import { useEffect, useState, useRef } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = ({ visible }) => {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const calcProgress = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const clientHeight = window.innerHeight || document.documentElement.clientHeight;
      const docScrollable = scrollHeight - clientHeight;

      const scrolled = docScrollable > 0 ? (scrollTop / docScrollable) * 100 : 0;
      setProgress(scrolled);
    };

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(calcProgress);
    };

    calcProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const size = 56;
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50
        ${visible ? "opacity-100 scale-100" : "opacity-0 scale-0"}
        transition-opacity duration-0`}
      aria-hidden={!visible}
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <button
          onClick={scrollToTop}
          className="absolute w-11 h-11 rounded-full bg-neutral-900 hover:bg-neutral-800
            flex items-center justify-center text-white shadow-xl z-10 cursor-pointer
            transition-transform duration-300 hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#f97316"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: "stroke-dashoffset 150ms linear" }}
          />
        </svg>
      </div>
    </div>
  );
};

export default ScrollToTop;
