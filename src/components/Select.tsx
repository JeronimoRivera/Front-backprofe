import type {SelectHTMLAttributes} from 'react';

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className="w-full bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 border-0 border-b border-rose-800 focus:border-rose-600 focus:outline-none"
      {...props}
    />
  );
}
