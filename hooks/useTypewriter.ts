'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Types out text character by character with a configurable speed.
 * Handles multiple phrases in sequence with delete/retype effect.
 */
export function useTypewriter(
  words: string[],
  options: {
    typeSpeed?: number;
    deleteSpeed?: number;
    pauseTime?: number;
    loop?: boolean;
  } = {}
): string {
  const {
    typeSpeed = 80,
    deleteSpeed = 40,
    pauseTime = 2000,
    loop = true,
  } = options;

  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const handleTyping = () => {
      if (!isDeleting) {
        const nextText = currentWord.slice(0, text.length + 1);
        setText(nextText);

        if (nextText === currentWord) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseTime);
        } else {
          timeoutRef.current = setTimeout(handleTyping, typeSpeed);
        }
      } else {
        const nextText = currentWord.slice(0, text.length - 1);
        setText(nextText);

        if (nextText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          if (!loop && wordIndex >= words.length - 1) {
            return;
          }
          timeoutRef.current = setTimeout(handleTyping, typeSpeed);
        } else {
          timeoutRef.current = setTimeout(handleTyping, deleteSpeed);
        }
      }
    };

    timeoutRef.current = setTimeout(handleTyping, typeSpeed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseTime, loop]);

  return text;
}
