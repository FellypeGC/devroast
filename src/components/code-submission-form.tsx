'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CodeEditor } from '@/components/ui/code-editor';
import { Toggle } from '@/components/ui/toggle';
import { trpc } from '@/trpc/client';

export function CodeSubmissionForm() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isRoastMode, setIsRoastMode] = useState(false);
  const router = useRouter();

  const createAnalysis = trpc.analysis.create.useMutation({
    onSuccess: (result) => {
      router.push(`/roast/${result.id}`);
    },
  });

  const isDisabled = code.trim().length === 0 || createAnalysis.isPending;

  const handleSubmit = () => {
    if (isDisabled) return;

    createAnalysis.mutate({
      code,
      language,
      mode: isRoastMode ? 'roast' : 'serious',
    });
  };

  return (
    <>
      <CodeEditor onValueChange={setCode} onLanguageChange={setLanguage} />

      <div className="flex w-full max-w-[780px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Toggle
            label="roast mode"
            checked={isRoastMode}
            onCheckedChange={setIsRoastMode}
          />
          <span className="font-mono font-normal text-xs text-text-tertiary">
            // maximum sarcasm enabled
          </span>
        </div>
        <Button disabled={isDisabled} onClick={handleSubmit}>
          {createAnalysis.isPending ? '$ analyzing...' : '$ roast_my_code'}
        </Button>
      </div>

      {createAnalysis.error ? (
        <p className="w-full max-w-[780px] font-mono text-xs text-accent-red">
          failed to roast your code. try again.
        </p>
      ) : null}
    </>
  );
}
