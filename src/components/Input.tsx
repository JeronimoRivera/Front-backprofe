import type {InputHTMLAttributes} from 'react';

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-full bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 border-0 border-b border-rose-800 focus:border-rose-600 focus:outline-none"
      {...props}
    />
  );
}
