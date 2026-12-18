import { useRef } from 'react';
import { type MotionValue, motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wIdx) => {
        const wordStart = charIndex;
        charIndex += word.length + 1;

        return (
          <span key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char, cIdx) => {
                const idx = wordStart + cIdx;
                const start = idx / totalChars;
                const end = Math.min(1, (idx + 1) / totalChars);
                return (
                  <AnimatedChar
                    key={cIdx}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
