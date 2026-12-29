import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-sheet-up pointer-events-none fixed left-1/2 top-20 z-[60] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-2.5 rounded-xl border border-[#3E3732] bg-[#1D1A18]/95 px-4 py-3 text-sm font-medium text-[#F4EDE2] shadow-2xl backdrop-blur-md"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C83E2B] text-[#F4EDE2]">
        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
      </span>
      <span className="leading-snug">{message}</span>
    </div>
  );
}
