import { cacheLife } from 'next/cache';
import type { HTMLAttributes } from 'react';
import { codeToHtml } from 'shiki';
import { twMerge } from 'tailwind-merge';

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
}

export async function CodeBlock({
  code,
  language = 'javascript',
  showLineNumbers = true,
  className,
  ...props
}: CodeBlockProps) {
  'use cache';
  cacheLife('hours');

  const lightTheme = 'vesper';
  const darkTheme = 'vesper';

  const html = await codeToHtml(code, {
    lang: language,
    themes: {
      light: lightTheme,
      dark: darkTheme,
    },
    defaultColor: false,
  });

  const lines = code.split('\n');

  return (
    <div
      className={twMerge('w-full overflow-hidden bg-input', className)}
      {...props}
    >
      <div className="flex">
        {showLineNumbers && (
          <div className="flex flex-col gap-1.5 py-3 pr-3 pl-[10px] border-r border-border-primary bg-surface text-right min-w-[40px]">
            {lines.map((_, i) => (
              // biome-disable-next-line lint/suspicious/noArrayIndexKey
              <span
                key={i}
                className="font-mono font-normal text-[13px] text-text-tertiary"
              >
                {i + 1}
              </span>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 overflow-x-auto p-3">
          {/* eslint-disable-next-line react/no-dangerously-set-inner-html */}
          <div
            className="shiki-output"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}

export interface CodeBlockWithHeaderProps extends CodeBlockProps {
  fileName?: string;
}

export async function CodeBlockWithHeader({
  fileName,
  className,
  ...props
}: CodeBlockWithHeaderProps) {
  return (
    <div
      className={twMerge(
        'overflow-hidden rounded-lg border border-border-primary bg-input',
        className
      )}
    >
      <div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary bg-surface">
        <span className="h-2.5 w-2.5 rounded-full bg-accent-red" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-green" />
        <div className="flex-1" />
        {fileName && (
          <span className="font-mono font-normal text-[12px] text-text-tertiary">
            {fileName}
          </span>
        )}
      </div>
      <CodeBlock {...props} />
    </div>
  );
}
