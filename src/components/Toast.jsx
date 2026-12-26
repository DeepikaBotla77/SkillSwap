import { useEffect } from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    container: 'border-emerald-200 bg-white text-slate-800',
    iconWrap: 'bg-emerald-50 text-emerald-600',
    Icon: CheckCircle2,
  },
  info: {
    container: 'border-violet-200 bg-white text-slate-800',
    iconWrap: 'bg-violet-50 text-[#6C4CEB]',
    Icon: Info,
  },
  error: {
    container: 'border-rose-200 bg-white text-slate-800',
    iconWrap: 'bg-rose-50 text-rose-600',
    Icon: AlertCircle,
  },
};

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      onDismiss();
    }, toast.duration ?? 4500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const variant = VARIANT_STYLES[toast.type] ?? VARIANT_STYLES.info;
  const { Icon } = variant;

  return (
    <div
      className="fixed bottom-5 left-4 right-4 z-[60] flex justify-center sm:bottom-6 sm:left-auto sm:right-20 sm:justify-end pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        role="status"
        className={`animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border p-4 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] ${variant.container}`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${variant.iconWrap}`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1 pt-0.5">
          {toast.title && (
            <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
          )}
          <p className="text-sm leading-relaxed text-slate-600">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
