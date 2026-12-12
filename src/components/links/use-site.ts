import { useEffect, useState } from "react";
import { content } from "@/data/content";
import { translate, type Language } from "./site-data";

export function useSite() {
  const [language, setLanguage] = useState<Language>("fr");
  const [time, setTime] = useState("--:--");
  const [date, setDate] = useState("Douala");
  const [ratings, setRatings] = useState<{ mode: string; rating: number }[]>([]);

  useEffect(() => {
    const query = new URLSearchParams(location.search).get("lang");
    setLanguage(
      query === "fr" || query === "en"
        ? query
        : navigator.languages.some((l) => /^fr\b/i.test(l))
          ? "fr"
          : "en",
    );
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translate(language, "title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translate(language, "description"));

    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const now = new Date();
      let formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: content.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(now);
      const at = new URLSearchParams(location.search).get("at");
      if (at && /^\d{1,2}:\d{2}$/.test(at)) {
        const [h = "0", m = "0"] = at.split(":");
        formatted = `${String(Math.min(23, Number(h))).padStart(2, "0")}:${String(Math.min(59, Number(m))).padStart(2, "0")}`;
      }
      setTime(formatted);
      const line = new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-US", {
        timeZone: content.timeZone,
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(now);
      setDate(translate(language, "dateLine", { date: line }));
      clearTimeout(timer);
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    }
    const onVisibility = () => {
      if (!document.hidden) tick();
    };
    tick();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [language]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetch(`https://api.chess.com/pub/player/${content.chess.username}/stats`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Chess unavailable");
        return response.json();
      })
      .then((data: Record<string, { last?: { rating?: number } }>) => {
        const result: { mode: string; rating: number }[] = [];
        for (const mode of ["rapid", "blitz", "bullet", "daily"]) {
          const rating = data[`chess_${mode}`]?.last?.rating;
          if (typeof rating === "number" && result.length < 2) {
            result.push({ mode, rating });
          }
        }
        if (!controller.signal.aborted) setRatings(result);
      })
      .catch(() => {
        // L'invitation reste affichée si les statistiques publiques sont indisponibles.
      })
      .finally(() => clearTimeout(timer));
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  function changeLanguage(next: Language) {
    setLanguage(next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(history.state, "", url);
  }

  return { language, changeLanguage, time, date, ratings };
}
