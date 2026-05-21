import type {PropsWithChildren} from 'react';

type AlertProps = PropsWithChildren<{variant?: 'error' | 'success' | 'info'; className?: string}>;

const variantStyles: Record<string, string> = {
  error: 'border border-rose-700 bg-zinc-950 text-rose-200',
  success: 'border border-emerald-700 bg-zinc-950 text-emerald-300',
  info: 'border border-zinc-700 bg-zinc-950 text-zinc-300',
};

export function Alert({variant = 'info', className = '', children}: AlertProps) {
  return (
    <div className={`rounded-2xl px-4 py-3 text-sm ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}
