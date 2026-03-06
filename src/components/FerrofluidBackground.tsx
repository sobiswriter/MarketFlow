import React, { useEffect, useRef } from 'react';

export const FerrofluidBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const blobs = containerRef.current.querySelectorAll('.blob');
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      blobs.forEach((blob: any) => {
        const rect = blob.getBoundingClientRect();
        const blobX = rect.left + rect.width / 2;
        const blobY = rect.top + rect.height / 2;
        
        const diffX = mouseX - blobX;
        const diffY = mouseY - blobY;
        const distance = Math.sqrt(diffX * diffX + diffY * diffY);

        if (distance < 400) {
          const force = (400 - distance) / 400;
          const moveX = (diffX / distance) * force * -50;
          const moveY = (diffY / distance) * force * -50;
          blob.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + force * 0.2})`;
        } else {
          blob.style.transform = `translate(0, 0) scale(1)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" result="gooey" />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div 
        ref={containerRef}
        className="fixed inset-0 pointer-events-none opacity-60 z-0"
        style={{ filter: 'url(#gooey)' }}
      >
        {[...Array(12)].map((_, i) => {
          const size = Math.random() * 300 + 100;
          return (
            <div 
              key={i}
              className="blob"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * -20}s`,
                animationDuration: `${Math.random() * 10 + 15}s`,
                transition: 'transform 0.3s cubic-bezier(0.2, 1, 0.3, 1)'
              }}
            />
          );
        })}
      </div>
    </>
  );
};
