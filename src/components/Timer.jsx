import { useEffect, useState } from "react";

export function Timer({ duration, onTimeUp,  }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 10);
    }, 10);

    return () => clearTimeout(timer);
  }, [timeLeft, onTimeUp]);

  return (
    <div className="w-100 h-3 bg-slate-700 rounded overflow-hidden">
      <div
        className="h-full bg-green-500 transition"
        style={{ width: `${(timeLeft / duration) * 100}%` }}
      />
    </div>
  );
}
