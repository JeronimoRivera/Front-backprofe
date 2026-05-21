import type {ButtonHTMLAttributes, PropsWithChildren} from 'react';

type ButtonProps = PropsWithChildren<{variant?: 'primary' | 'secondary' | 'danger' | 'ghost'}> &
  ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses: Record<string, string> = {
  primary: 'border border-rose-800 bg-rose-900 text-rose-100 hover:border-rose-600 hover:bg-rose-800',
  secondary: 'border border-rose-800 bg-transparent text-rose-100 hover:border-rose-600 hover:text-rose-200',
  danger: 'border border-rose-800 bg-rose-950 text-rose-100 hover:border-rose-600 hover:bg-rose-800',
  ghost: 'border border-zinc-700 bg-transparent text-zinc-300 hover:border-rose-700 hover:text-rose-200',
};

export function Button({variant = 'primary', className = '', children, ...props}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ease-in-out active:translate-y-[1px] ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
