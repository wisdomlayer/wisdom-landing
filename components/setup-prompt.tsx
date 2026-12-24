'use client';

import { useState } from 'react';

const IDLE = 'Copy setup prompt';

/** One button that copies the setup prompt; the prompt itself is not shown. */
export function SetupPrompt({ text }: { text: string }) {
  const [label, setLabel] = useState(IDLE);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied. Paste it into your agent');
    } catch {
      setLabel('Copy failed, try again');
    }
    setTimeout(() => setLabel(IDLE), 2200);
  };
  return (
    <button className="paste" type="button" onClick={copy}>
      <span aria-hidden="true">❯</span>
      <span aria-live="polite">{label}</span>
      <i aria-hidden="true" />
    </button>
  );
}
