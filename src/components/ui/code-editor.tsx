import { type TextareaHTMLAttributes, forwardRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface CodeEditorProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value'> {
  showLineNumbers?: boolean;
  onValueChange?: (value: string) => void;
}

const LINE_COUNT = 16;

export const CodeEditor = forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  ({ className, showLineNumbers = true, onValueChange, ...props }, ref) => {
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setValue(newValue);
      onValueChange?.(newValue);
    };

    const lines = Array.from({ length: LINE_COUNT }, (_, i) => i);

    return (
      <div className={twMerge('w-[780px] rounded-lg border border-border-primary bg-input overflow-hidden', className)}>
        {/* Window Header */}
        <div className="flex items-center gap-2 h-10 px-4 border-b border-border-primary bg-surface">
          <span className="h-3 w-3 rounded-full bg-accent-red" />
          <span className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="h-3 w-3 rounded-full bg-accent-green" />
        </div>

        {/* Editor Content */}
        <div className="flex h-[408px]">
          {/* Line Numbers */}
          {showLineNumbers && (
            <div className="flex flex-col gap-2 py-4 pr-3 pl-4 border-r border-border-primary bg-surface min-w-[48px] text-right">
              {lines.map((i) => (
                <span key={i} className="font-mono font-normal text-xs text-text-tertiary leading-[24px]">
                  {i + 1}
                </span>
              ))}
            </div>
          )}

          {/* Code Input */}
          <textarea
            ref={ref}
            value={value}
            onChange={handleChange}
            className="flex-1 p-4 bg-transparent font-mono font-normal text-xs text-foreground outline-none resize-none leading-[24px]"
            placeholder="// taste your code here..."
            style={{ paddingBottom: '16px' }}
            {...props}
          />
        </div>
      </div>
    );
  }
);

CodeEditor.displayName = 'CodeEditor';
