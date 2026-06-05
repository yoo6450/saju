import React from 'react';
import { Key, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 z-40 bg-background/80 backdrop-blur-md flex justify-between items-center w-full px-5 py-2 h-16 border-b border-outline-variant/30">
      <div className="flex items-center gap-3">
        <Key className="text-primary w-6 h-6" />
        <span className="text-title-md font-title-md font-bold tracking-widest text-primary-container">사주 전략</span>
      </div>
      <div>
        <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-outline-variant/50">
          <User className="text-on-surface-variant w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
