"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// Fetches on mount and re-polls. `interval` may be a number or (data) => ms (0 stops).
export function usePoll(fn, interval = 0, key = "") {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const fnRef = useRef(fn); fnRef.current = fn;
  const ivRef = useRef(interval); ivRef.current = interval;

  const load = useCallback(async () => {
    try { const d = await fnRef.current(); setData(d); setError(null); return d; }
    catch (e) { setError(e.message); return null; }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    let t, alive = true;
    const tick = async () => {
      const d = await load();
      const ms = typeof ivRef.current === "function" ? ivRef.current(d) : ivRef.current;
      if (alive && ms) t = setTimeout(tick, ms);
    };
    tick();
    return () => { alive = false; clearTimeout(t); };
  }, [key, load]);

  return { data, error, loading, reload: load };
}
