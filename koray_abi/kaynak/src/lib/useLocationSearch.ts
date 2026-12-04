"use client";

import { useCallback, useSyncExternalStore } from "react";

// URL sorgusunu (?q=…) statik export ile uyumlu şekilde okur/yazar. useSearchParams kullanılmaz:
// böylece sayfanın filtresiz hali build sırasında HTML olarak üretilir (CSR bailout yok).
const EVENT = "locationsearchchange";

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function useLocationSearch(): [string, (search: string) => void] {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const setSearch = useCallback((next: string) => {
    const url = `${window.location.pathname}${next}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [search, setSearch];
}
