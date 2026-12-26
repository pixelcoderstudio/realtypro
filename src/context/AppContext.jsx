import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AppContext = createContext(null);

export const DEMO_PROFILE = {
  name: "Alexandra Reyes",
  email: "alexandra.reyes@realtypro.demo",
  phone: "+1 (555) 018-2244",
  city: "London",
  role: "Private buyer",
  budget: "2,000,000",
  preferredType: "Apartment",
  bio: "Looking for a lateral apartment with good natural light, within walking distance of a park. Open to renovation projects.",
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("realtypro.theme", "light");
  const [favorites, setFavorites] = useLocalStorage("realtypro.favorites", []);
  const [compare, setCompare] = useLocalStorage("realtypro.compare", []);
  const [recent, setRecent] = useLocalStorage("realtypro.recent", []);
  const [profile, setProfile] = useLocalStorage("realtypro.profile", DEMO_PROFILE);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toggleFavorite = useCallback(
    (id) => {
      const has = favorites.includes(id);
      setFavorites(has ? favorites.filter((x) => x !== id) : [id, ...favorites]);
      toast(has ? "Removed from your shortlist" : "Saved to your shortlist", has ? "info" : "success");
    },
    [favorites, setFavorites, toast]
  );

  const toggleCompare = useCallback(
    (id) => {
      if (compare.includes(id)) {
        setCompare(compare.filter((x) => x !== id));
        toast("Removed from comparison", "info");
        return;
      }
      if (compare.length >= 4) {
        toast("Comparison is limited to four properties", "error");
        return;
      }
      setCompare([...compare, id]);
      toast("Added to comparison");
    },
    [compare, setCompare, toast]
  );

  const addRecent = useCallback(
    (id) => setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8)),
    [setRecent]
  );

  const value = useMemo(
    () => ({
      theme,
      setTheme: (t) => setTheme(t),
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
      favorites,
      toggleFavorite,
      isFavorite: (id) => favorites.includes(id),
      clearFavorites: () => {
        setFavorites([]);
        toast("Shortlist cleared", "info");
      },
      compare,
      toggleCompare,
      inCompare: (id) => compare.includes(id),
      removeCompare: (id) => setCompare((prev) => prev.filter((x) => x !== id)),
      clearCompare: () => {
        setCompare([]);
        toast("Comparison cleared", "info");
      },
      recent,
      addRecent,
      clearRecent: () => setRecent([]),
      profile,
      setProfile,
      toasts,
      toast,
      dismissToast,
    }),
    [theme, favorites, compare, recent, profile, toasts, setTheme, setFavorites, setCompare, setRecent, setProfile, toggleFavorite, toggleCompare, addRecent, toast, dismissToast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
