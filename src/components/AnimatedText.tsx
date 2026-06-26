/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  id?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', id }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Track scroll progress of this container relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');
  const totalChars = characters.length;

  return (
    <p
      ref={containerRef}
      id={id || 'animated-text-paragraph'}
      className={`relative inline-block leading-relaxed text-center ${className}`}
    >
      {characters.map((char, index) => {
        // Calculate the active scroll range for this specific character
        const start = index / totalChars;
        const end = Math.min(1, (index + 5) / totalChars); // overlapping reveals for smoother look

        // Map scroll progress to character opacity from 0.2 to 1.0
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

        return (
          <span key={index} className="relative inline-block whitespace-pre">
            {/* Invisible placeholder to preserve layout/spacing */}
            <span className="opacity-0 pointer-events-none select-none">{char}</span>
            
            {/* Absolute positioned character that reveals on scroll */}
            <motion.span
              style={{ opacity }}
              className="absolute left-0 top-0 text-[#D7E2EA]"
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
};
