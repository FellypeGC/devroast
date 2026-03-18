'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CodeEditor } from '@/components/ui/code-editor';
import { Toggle } from '@/components/ui/toggle';

export function CodeSubmissionForm() {
  const [code, setCode] = useState('');
  const isDisabled = code.trim().length === 0;

  return (
    <>
      <CodeEditor onValueChange={setCode} />

      <div className="flex items-center justify-between w-[780px]">
        <div className="flex items-center gap-2.5">
          <Toggle label="roast mode" />
          <span className="font-mono font-normal text-xs text-text-tertiary">
            // maximum sarcasm enabled
          </span>
        </div>
        <Button disabled={isDisabled}>$ roast_my_code</Button>
      </div>
    </>
  );
}
