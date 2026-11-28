'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

export function Toast({
  message,
  type = 'success',
}: {
  message: string;
  type?: 'success' | 'error';
}) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div
      role="status"
      className={`fixed right-5 top-5 z-[60] flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold text-ink shadow-lift ${
        type === 'success' ? 'bg-mint-200' : 'bg-peach-200'
      }`}
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-white/60">
        <Icon name={type === 'success' ? 'check' : 'info'} size={15} />
      </span>
      {message}
    </div>
  );
}
