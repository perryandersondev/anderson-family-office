"use client"; // Add this

import { useState, useEffect } from 'react';
import SmoothScroll from "./smoothScroll/SmoothScroll";

export default function MainRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
<>
        {isDesktop ? (
          <SmoothScroll>{children}</SmoothScroll>
        ) : (
          <div className="overflow-auto w-full">{children}</div>
        )}
</>
  );
}