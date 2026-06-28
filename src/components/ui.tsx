import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, MotionValue } from 'framer-motion';

export const WordsPullUp = ({ text, className = "", showAsterisk = false }: { text: string, className?: string, showAsterisk?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const words = text.split(" ").filter(w => w.length > 0);

  return (
    <div ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1;
        // Check if last word ends with 'a' and we need an asterisk
        const hasAsterisk = showAsterisk && isLastWord && word.endsWith('a');
        
        let wordContent: React.ReactNode = word;
        
        if (hasAsterisk) {
          wordContent = (
            <span className="relative">
              {word}
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            </span>
          );
        }

        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              delay: i * 0.08,
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="inline-block mr-[0.25em]"
            style={{
              paddingRight: (hasAsterisk) ? '0.15em' : '0'
            }}
          >
            {wordContent}
          </motion.span>
        );
      })}
    </div>
  );
};

export const WordsPullUpMultiStyle = ({ segments, className = "" }: { segments: { text: string, className?: string }[], className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Flatten all words with their respective classes, but keep spaces intact
  const allWords = segments.reduce((acc, segment) => {
    const segmentWords = segment.text
      .split(" ")
      .filter(w => w.length > 0)
      .map(word => ({
        word,
        className: segment.className
      }));
    return [...acc, ...segmentWords];
  }, [] as { word: string, className?: string }[]);

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {allWords.map((item, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{
            delay: i * 0.08,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1]
          }}
          className={`inline-block mr-[0.25em] ${item.className || ""}`}
        >
          {item.word}
        </motion.span>
      ))}
    </div>
  );
};

export const AnimatedLetter = ({ char, progress, range }: { char: string, progress: MotionValue<number>, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
};

export const ScrollRevealText = ({ text, className = "" }: { text: string, className?: string }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.8', 'end 0.2']
  });

  const chars = text.split("");

  return (
    <p ref={container} className={`flex flex-wrap ${className}`}>
      {chars.map((char, i) => {
        const charProgress = i / chars.length;
        const range: [number, number] = [Math.max(0, charProgress - 0.1), Math.min(1, charProgress + 0.05)];
        return <AnimatedLetter key={i} char={char} progress={scrollYProgress} range={range} />;
      })}
    </p>
  );
};
