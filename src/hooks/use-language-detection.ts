import hljs from 'highlight.js';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useLanguageDetection(debounceMs = 300) {
  const [language, setLanguage] = useState('plaintext');
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const detectLanguage = useCallback((code: string) => {
    if (!code.trim()) return 'plaintext';
    const result = hljs.highlightAuto(code);
    return result.language || 'plaintext';
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const detect = useCallback(
    (code: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        const detectedLang = detectLanguage(code);
        setLanguage(detectedLang);
      }, debounceMs);
    },
    [detectLanguage, debounceMs]
  );

  return { language, detect, setLanguage };
}
