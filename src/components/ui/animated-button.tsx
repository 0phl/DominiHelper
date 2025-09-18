import React from 'react';
import { cn } from '../../utils/cn';
export const AnimatedButton = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  return <button className={cn('relative inline-flex h-12 overflow-hidden rounded-md p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50', className)} {...props}>
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#800000_0%,#FF9F9F_50%,#800000_100%)]" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-md bg-[#800000] px-6 py-2 text-sm font-medium text-white backdrop-blur-3xl">
        {children}
      </span>
    </button>;
};