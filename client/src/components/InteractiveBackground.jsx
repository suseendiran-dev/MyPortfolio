import React, { useEffect, useState } from 'react';

const InteractiveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate random positions for space elements
  const generateElements = () => {
    const elements = [];
    for (let i = 0; i < 25; i++) {
      elements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1, // 1-4px
        speed: Math.random() * 0.02 + 0.01, // movement speed
        direction: Math.random() * Math.PI * 2, // random direction
      });
    }
    return elements;
  };

  const [elements] = useState(generateElements());

  const calculateGlow = (elementX, elementY) => {
    const dx = mousePosition.x - (elementX / 100 * window.innerWidth);
    const dy = mousePosition.y - (elementY / 100 * window.innerHeight);
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 200; // pixels
    const glow = Math.max(0, 1 - distance / maxDistance);
    return glow;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => {
        const glow = calculateGlow(element.x, element.y);
        const moveX = Math.sin(Date.now() * 0.001 + element.id) * element.speed * 50;
        const moveY = Math.cos(Date.now() * 0.001 + element.id) * element.speed * 50;

        return (
          <div
            key={element.id}
            className="absolute rounded-full bg-white transition-all duration-300 ease-out"
            style={{
              width: `${element.size}px`,
              height: `${element.size}px`,
              left: `${element.x}%`,
              top: `${element.y}%`,
              transform: `translate(${moveX}px, ${moveY}px)`,
              boxShadow: glow > 0 ? `0 0 ${glow * 20}px rgba(255, 255, 255, ${glow * 0.8})` : 'none',
              opacity: 0.3 + glow * 0.7,
            }}
          />
        );
      })}
    </div>
  );
};

export default InteractiveBackground;