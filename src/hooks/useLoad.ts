import { useEffect, useState } from 'react';

/** Загружает данные при открытии страницы. */
export function useLoad<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = () => load().then(setData, (e: Error) => setError(e.message));

  useEffect(() => {
    reload();
  }, []);

  return { data, error, reload };
}
