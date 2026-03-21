'use client';

import hljs from 'highlight.js';
import { ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { codeToHtml } from 'shiki';

const LINE_COUNT = 16;
const MAX_CHARACTERS = 2000;
const LINE_HEIGHT = 24;
const EDITOR_VIEWPORT_HEIGHT = LINE_COUNT * LINE_HEIGHT;

const LANGUAGES = [
  'javascript',
  'typescript',
  'python',
  'java',
  'csharp',
  'go',
  'rust',
  'ruby',
  'php',
  'sql',
  'html',
  'css',
];

const SHIKI_SUPPORTED_LANGUAGES = new Set([
  'javascript',
  'typescript',
  'python',
  'java',
  'go',
  'rust',
  'ruby',
  'php',
  'sql',
  'html',
  'css',
  'c',
  'cpp',
  'csharp',
  'json',
  'markdown',
  'bash',
  'shell',
]);

const FRAMEWORKS = [
  { pattern: /import\s+React|from\s+['"]react['"]/g, lang: 'javascript' },
  {
    pattern: /from\s+['"]react['"]|useState|useEffect|useCallback/g,
    lang: 'javascript',
  },
  {
    pattern: /from\s+['"]vue['"]|createApp|ref\(|computed\(/g,
    lang: 'javascript',
  },
  {
    pattern: /from\s+['"]@angular\/core['"]|@Component|@Injectable/g,
    lang: 'typescript',
  },
  {
    pattern: /from\s+['"]next|gsp|getServerSideProps|useRouter/g,
    lang: 'typescript',
  },
  {
    pattern: /from\s+['"]svelte['"]|export\s+let|onMount/g,
    lang: 'javascript',
  },
  { pattern: /import\s+\{|from\s+['"]@nestjs/g, lang: 'typescript' },
  {
    pattern: /from\s+['"]express['"]|express\(\)|app\.(get|post|put|delete)/g,
    lang: 'javascript',
  },
  { pattern: /from\s+['"]fastapi|@app\.get|@app\.post/g, lang: 'python' },
  { pattern: /from\s+['"]flask['"]|Flask\(|@app\.route/g, lang: 'python' },
  { pattern: /from\s+['"]django['"]|from\s+django|gunicorn/g, lang: 'python' },
  {
    pattern: /using\s+Microsoft\.AspNetCore|app\.Use|app\.MapController/g,
    lang: 'csharp',
  },
];

const detectLanguage = (code: string): string => {
  if (!code.trim()) return 'javascript';

  for (const fw of FRAMEWORKS) {
    if (fw.pattern.test(code)) {
      return fw.lang;
    }
  }

  const firstLine = code.split('\n')[0].trim();

  if (
    firstLine.startsWith('<!DOCTYPE') ||
    firstLine.startsWith('<html') ||
    (code.includes('</') && code.includes('>'))
  ) {
    if (code.includes('<style') || code.includes('</style>')) return 'html';
    if (code.includes('<script') || code.includes('</script>')) return 'html';
    return 'html';
  }

  if (
    code.includes('function') &&
    (code.includes('=>') || code.includes('const ') || code.includes('let '))
  ) {
    if (
      code.includes(': ') &&
      (code.includes('interface ') ||
        code.includes(': string') ||
        code.includes(': number') ||
        code.includes(': boolean'))
    ) {
      return 'typescript';
    }
    return 'javascript';
  }

  if (code.includes('def ') && code.includes(':') && !code.includes('{'))
    return 'python';
  if (code.includes('import ') && code.includes('from ')) {
    if (code.includes('print(') || code.includes('if __name__'))
      return 'python';
  }

  if (code.includes('func ') && code.includes('package ')) return 'go';
  if (code.includes('fn ') && code.includes('let mut')) return 'rust';
  if (code.includes('public class') || code.includes('private void'))
    return 'java';
  if (
    code.includes('SELECT') ||
    code.includes('FROM') ||
    code.includes('WHERE')
  )
    return 'sql';
  if (code.includes('<?php')) return 'php';
  if (code.includes('def ') && code.includes('end')) return 'ruby';

  if (code.includes('using System') || code.includes('namespace '))
    return 'csharp';

  if (code.includes('{') && code.includes('}') && code.includes(';')) {
    if (
      code.includes('console.log') ||
      code.includes('require(') ||
      code.includes('module.exports')
    ) {
      return 'javascript';
    }
  }

  try {
    const result = hljs.highlightAuto(code);
    const detected = result.language || 'javascript';
    return SHIKI_SUPPORTED_LANGUAGES.has(detected) ? detected : 'javascript';
  } catch {
    return 'javascript';
  }
};

export interface CodeEditorProps {
  value?: string;
  onValueChange?: (value: string) => void;
  onLanguageChange?: (language: string) => void;
}

export function CodeEditor({
  value,
  onValueChange,
  onLanguageChange,
}: CodeEditorProps) {
  const [language, setLanguage] = useState('javascript');
  const [highlightedHtml, setHighlightedHtml] = useState('');
  const [isHighlighting, setIsHighlighting] = useState(false);
  const [internalValue, setInternalValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [hasDetected, setHasDetected] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const displayValue = value ?? internalValue;

  const linesCount = Math.max(1, displayValue.split('\n').length);
  const dynamicLineCount = Math.max(linesCount, LINE_COUNT);
  const lineNumbers = Array.from({ length: dynamicLineCount }, (_, i) => i + 1);

  const renderHighlight = useCallback(async (code: string, lang: string) => {
    if (!code.trim()) {
      setHighlightedHtml('');
      setIsHighlighting(false);
      return;
    }

    setIsHighlighting(true);

    try {
      const html = await codeToHtml(code, {
        lang: lang === 'plaintext' ? 'text' : lang,
        themes: {
          light: 'vesper',
          dark: 'vesper',
        },
      });

      setHighlightedHtml(html);
    } catch {
      setHighlightedHtml(code);
    } finally {
      setIsHighlighting(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      const codeToProcess = displayValue || '';
      const lang = selectedLanguage || detectLanguage(codeToProcess);
      setLanguage(lang);
      setHasDetected(!!codeToProcess.trim());
      onLanguageChange?.(lang);
      renderHighlight(codeToProcess, lang);
    }, 50);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [displayValue, onLanguageChange, renderHighlight, selectedLanguage]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      const nextValue =
        val.length > MAX_CHARACTERS ? val.slice(0, MAX_CHARACTERS) : val;
      setInternalValue(nextValue);
      onValueChange?.(nextValue);
    },
    [onValueChange]
  );

  const handleLanguageSelect = useCallback(
    (lang: string | null) => {
      setSelectedLanguage(lang);
      setIsDropdownOpen(false);

      if (lang === null && displayValue) {
        const detected = detectLanguage(displayValue);
        setLanguage(detected);
        onLanguageChange?.(detected);
        renderHighlight(displayValue, detected);
      }
    },
    [displayValue, onLanguageChange, renderHighlight]
  );

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isDropdownOpen]);

  const handleScroll = useCallback(() => {
    const textarea = textareaRef.current;
    const highlight = highlightRef.current;
    const lineNumbers = lineNumbersRef.current;

    if (textarea && highlight) {
      highlight.scrollTop = textarea.scrollTop;
      highlight.scrollLeft = textarea.scrollLeft;
    }

    if (textarea && lineNumbers) {
      lineNumbers.scrollTop = textarea.scrollTop;
    }
  }, []);

  const displayLanguage = selectedLanguage || language;

  return (
    <div className="w-full max-w-[780px] overflow-hidden rounded-lg border border-border-primary bg-[#111111]">
      {/* Window Header */}
      <div className="flex items-center justify-between h-10 px-4 border-b border-border-primary bg-surface">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-accent-red" />
          <span className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="h-3 w-3 rounded-full bg-accent-green" />
        </div>
        <div className="relative dropdown-container">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            <span>
              {selectedLanguage !== null || hasDetected
                ? displayLanguage
                : 'Auto-detect'}
            </span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-1 w-32 py-1 rounded-md border border-border-primary bg-surface shadow-lg z-50">
              <button
                type="button"
                onClick={() => handleLanguageSelect(null)}
                className={`w-full px-3 py-1.5 text-left text-xs hover:bg-border-primary transition-colors ${
                  selectedLanguage === null
                    ? 'text-accent-blue'
                    : 'text-text-secondary'
                }`}
              >
                Auto-detect
              </button>
              {LANGUAGES.map((lang) => (
                <button
                  type="button"
                  key={lang}
                  onClick={() => handleLanguageSelect(lang)}
                  className={`w-full px-3 py-1.5 text-left text-xs hover:bg-border-primary transition-colors ${
                    selectedLanguage === lang
                      ? 'text-accent-blue'
                      : 'text-text-secondary'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex" style={{ height: EDITOR_VIEWPORT_HEIGHT }}>
        {/* Line Numbers */}
        <div
          ref={lineNumbersRef}
          className="w-10 shrink-0 bg-surface border-r border-border-primary overflow-hidden"
        >
          <div style={{ minHeight: dynamicLineCount * LINE_HEIGHT }}>
            {lineNumbers.map((num) => (
              <div
                key={num}
                className="font-mono text-xs text-text-tertiary text-right pr-2"
                style={{ height: LINE_HEIGHT, lineHeight: `${LINE_HEIGHT}px` }}
              >
                {num}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 relative bg-[#111111] overflow-hidden">
          <div className="absolute inset-0 overflow-hidden" ref={highlightRef}>
            <pre
              className="font-mono text-xs m-0 whitespace-pre"
              style={{
                lineHeight: `${LINE_HEIGHT}px`,
                paddingLeft: '16px',
                paddingRight: '16px',
                margin: 0,
                minHeight: dynamicLineCount * LINE_HEIGHT,
              }}
            >
              {isHighlighting ? (
                <code className="shiki-output">{displayValue || '\u00A0'}</code>
              ) : (
                <div
                  className="shiki-output"
                  dangerouslySetInnerHTML={{
                    __html:
                      highlightedHtml ||
                      `<code>${displayValue || '\u00A0'}</code>`,
                  }}
                />
              )}
            </pre>
          </div>

          <textarea
            ref={textareaRef}
            value={displayValue}
            onChange={handleChange}
            onScroll={handleScroll}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            wrap="off"
            className="editor-scrollbar absolute top-0 left-0 w-full h-full overflow-auto font-mono text-xs resize-none outline-none bg-transparent text-transparent placeholder:text-text-tertiary placeholder:opacity-100 caret-[#f8f8f2] whitespace-pre"
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              lineHeight: `${LINE_HEIGHT}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
            }}
            placeholder="// paste your code here..."
          />
        </div>
      </div>

      {/* Footer - Character Counter */}
      <div className="flex justify-end px-4 py-2 border-t border-border-primary bg-surface">
        <span
          className={`text-xs ${displayValue.length > MAX_CHARACTERS ? 'text-accent-red' : 'text-text-tertiary'}`}
        >
          {displayValue.length} / {MAX_CHARACTERS}
        </span>
      </div>
    </div>
  );
}
