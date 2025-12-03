'use client';

import { usePathname } from 'next/navigation';
import Sidebar from "@/components/sidebar";
import React from 'react';

export default function LayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const hideSidebar = pathname === '/' || pathname === '/login';

  return (
    <>
      {!hideSidebar && <Sidebar />}
      <div className="overflow-auto w-full">{children}</div>
    </>
  );
}
