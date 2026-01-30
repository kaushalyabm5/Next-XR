import { useEffect, useState } from "react";

const Loader = () => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((p) => (p < 100 ? p + 1 : 100));
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="56"
            cy="56"
            r="50"
            stroke="#1f2937"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="56"
            cy="56"
            r="50"
            stroke="#f97316"
            strokeWidth="6"
            fill="none"
            strokeDasharray="314"
            strokeDashoffset={314 - (314 * percent) / 100}
            className="transition-all duration-200"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-orange-500 font-mono">
          {percent}%
        </span>
      </div>

      <p className="mt-5 text-orange-500 font-mono tracking-widest">
        Loading
      </p>
    </div>
  );
};

export default Loader;
