import { useCallback, useEffect, useState } from 'react';
import { codeToHtml } from 'shiki';

export function useShikiHighlighter() {
  const [html, setHtml] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const highlight = useCallback(async (code: string, language: string) => {
    if (!code.trim()) {
      setHtml('');
      return;
    }

    setIsLoading(true);
    try {
      const result = await codeToHtml(code, {
        lang: language,
        themes: {
          light: 'vesper',
          dark: 'vesper',
        },
        defaultColor: false,
      });
      setHtml(result);
    } catch {
      const fallback = await codeToHtml(code, {
        lang: 'plaintext',
        themes: {
          light: 'vesper',
          dark: 'vesper',
        },
        defaultColor: false,
      });
      setHtml(fallback);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { html, isLoading, highlight };
}
