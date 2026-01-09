import { useState, useEffect, useCallback } from "react";

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const value = window.localStorage.getItem(key);
      if (value !== null) return JSON.parse(value);
      return typeof initialValue === "function" ? initialValue() : initialValue;
    } catch (err) {
      console.error("useLocalStorage: read error", err);
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      if (state === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(state));
      }
    } catch (err) {
      console.error("useLocalStorage: write error", err);
    }
  }, [key, state]);

  // Keep value in sync across tabs/windows
  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== key) return;
      try {
        setState(event.newValue ? JSON.parse(event.newValue) : null);
      } catch (err) {
        setState(event.newValue);
      }
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setState(undefined);
    } catch (err) {
      console.error("useLocalStorage: remove error", err);
    }
  }, [key]);

  return [state, setState, remove];
}

export default useLocalStorage;
