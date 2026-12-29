import { useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'solid' | 'subtle';
  className?: string;
}

export function CopyButton({
  text,
  label = 'Copiar',
  copiedLabel = 'Copiado',
  variant = 'subtle',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[4px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-1';

  const variantStyles =
    variant === 'solid'
      ? copied
        ? 'bg-[#346538] text-white'
        : 'bg-[#111111] text-white hover:bg-[#333333]'
      : copied
        ? 'bg-[#EDF3EC] text-[#346538] border border-[#346538]/20'
        : 'bg-[#F7F6F3] text-[#111111] border border-[#EAEAEA] hover:bg-[#EFECE6]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseStyles} ${variantStyles} ${className}`}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
