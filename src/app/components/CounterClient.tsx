"use client";

import { useCallback, useState } from "react";

export default function CounterClient() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const increment = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/counter", { method: "POST" });
      const data: { count: number } = await res.json();
      setCount(data.count);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={increment}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
      >
        {loading ? "..." : "Increment"}
      </button>
      {count !== null && <span className="text-lg font-bold">{count}</span>}
      <span className="rounded bg-warn/20 px-2 py-1 text-xs text-warn">
        Resets on redeploy/restart
      </span>
    </div>
  );
}