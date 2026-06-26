/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number; // Distance in pixels to trigger magnetism
  strength?: number; // How strongly it pulls (lower means stronger / more responsive, default is 3)
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  id?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
  inactiveTransition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
  className = '',
  id,
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance from cursor to element center
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const distance = Math.hypot(distanceX, distanceY);

      // Trigger zone is inside rect bounding area expanded by padding
      const isWithinRange = distance < padding;

      if (isWithinRange) {
        setIsHovering(true);
        // Translate is proportional to distance and strength factor
        const moveX = distanceX / strength;
        const moveY = distanceY / strength;
        setTransform({ x: moveX, y: moveY });
      } else {
        if (isHovering) {
          setIsHovering(false);
          setTransform({ x: 0, y: 0 });
        }
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setTransform({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    const element = elementRef.current;
    if (element) {
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (element) {
        element.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [padding, strength, isHovering]);

  const transitionStyle = isHovering ? activeTransition : inactiveTransition;

  return (
    <div
      ref={elementRef}
      id={id}
      className={`relative inline-block ${className}`}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        transition: transitionStyle,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};
