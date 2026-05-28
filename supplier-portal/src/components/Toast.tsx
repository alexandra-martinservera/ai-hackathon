import { useEffect } from 'react';

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed right-4 top-4 z-50 animate-slide-in-from-top">
      <div className="flex min-w-[320px] items-center gap-3 rounded-2xl border border-[#c5dcc5] bg-gradient-to-br from-[#edf7ed] to-[#e5f3e5] p-4 shadow-[0_12px_40px_-16px_rgba(45,90,67,0.35)] backdrop-blur-sm">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#234536]">
          <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-[#1f3f2d]">{message}</div>
          <div className="text-xs text-[#46614e]">Formuläret har rensats</div>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-[#5f765f] transition-colors hover:text-[#234536]"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
