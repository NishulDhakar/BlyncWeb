'use client';

import { ThemeProvider } from 'next-themes';
import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/sonner';

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const canChooseTheme = pathname?.startsWith('/dashboard') || pathname?.startsWith('/admin') || pathname?.startsWith('/play') || pathname?.startsWith('/memory-game');

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      forcedTheme={canChooseTheme ? undefined : 'light'}
      disableTransitionOnChange
    >
      {children}
      <Toaster position="bottom-right" richColors />
    </ThemeProvider>
  );
}
