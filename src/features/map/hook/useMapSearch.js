import { useState, useCallback, useRef } from 'react';
import axios from 'axios';
import { searchPlaces } from '../services/geocoding';

export default function useMapSearch() {
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const controllerRef = useRef(null);

  const search = useCallback(async query => {
    const q = query.trim();
    if (q.length < 3) return;

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setSearching(true);
    setSearchError(null);
    try {
      const list = await searchPlaces(q, controller.signal);
      setResults(list);
      if (list.length === 0) setSearchError('لا توجد نتائج');
    } catch (e) {
      if (!axios.isCancel(e)) setSearchError('تعذّر البحث، حاول مرة أخرى');
    } finally {
      if (controllerRef.current === controller) setSearching(false);
    }
  }, []);

  const clear = useCallback(() => {
    controllerRef.current?.abort();
    setResults([]);
    setSearchError(null);
    setSearching(false);
  }, []);

  return { results, searching, searchError, search, clear };
}
