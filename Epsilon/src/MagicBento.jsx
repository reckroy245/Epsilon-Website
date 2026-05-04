import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const MagicBento = ({
  items = [],
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = 300,
  particleCount = 12,
  enableTilt = false,
  glowColor = "132, 0, 255",
  clickEffect = true,
  enableMagnetism = true,
}) => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (disableAnimations) return;

    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });

      cardsRef.current.forEach((card) => {
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        const distance = Math.hypot(e.clientX - cardCenterX, e.clientY - cardCenterY);

        // Spotlight effect
        if (enableSpotlight && distance < spotlightRadius) {
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--spotlight-x', `${x}px`);
          card.style.setProperty('--spotlight-y', `${y}px`);
        }

        // Magnetism effect
        if (enableMagnetism && distance < spotlightRadius) {
          const angle = Math.atan2(e.clientY - cardCenterY, e.clientX - cardCenterX);
          const pull = Math.max(0, 1 - distance / spotlightRadius) * 10;
          gsap.to(card, {
            x: Math.cos(angle) * pull,
            y: Math.sin(angle) * pull,
            duration: 0.3,
          });
        }

        // Tilt effect
        if (enableTilt && distance < spotlightRadius) {
          const rotateX = ((e.clientY - cardCenterY) / rect.height) * 10;
          const rotateY = ((e.clientX - cardCenterX) / rect.width) * -10;
          gsap.to(card, {
            rotateX,
            rotateY,
            duration: 0.3,
          });
        }
      });
    };

    const handleMouseLeave = () => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.to(card, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.3 });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enableSpotlight, spotlightRadius, enableMagnetism, enableTilt, disableAnimations]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-8"
      style={{
        perspective: '1000px',
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
          className="relative group rounded-lg overflow-hidden bg-black/50 backdrop-blur-sm border border-white/10 p-6 cursor-pointer transition-all duration-300 hover:border-white/30"
          style={{
            '--spotlight-x': '0px',
            '--spotlight-y': '0px',
            transformStyle: 'preserve-3d',
            transform: 'translateZ(0)',
            background: enableBorderGlow
              ? `radial-gradient(circle 150px at var(--spotlight-x) var(--spotlight-y), rgba(${glowColor}, 0.15), transparent)`
              : undefined,
          }}
          onClick={() => {
            if (clickEffect && item.onClick) {
              item.onClick();
            }
          }}
        >
          {/* Stars effect */}
          {enableStars && (
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: particleCount }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    opacity: Math.random() * 0.5,
                    animation: `twinkle ${2 + Math.random() * 2}s infinite`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Content */}
          <div
            className={`relative z-10 transition-opacity duration-300 ${
              textAutoHide ? 'group-hover:opacity-100 opacity-70' : ''
            }`}
          >
            {item.icon && <div className="text-4xl mb-4">{item.icon}</div>}
            <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-white/70">{item.description}</p>
          </div>
        </div>
      ))}

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default MagicBento;
