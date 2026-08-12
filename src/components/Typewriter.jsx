import React, { useState, useEffect, useMemo } from 'react';

export const Typewriter = ({
  text,
  as: Component = 'span',
  className = '',
  speed = 44,
  startDelay = 450,
  cursor = true,
  onComplete,
  ...props
}) => {
  const chars = useMemo(() => Array.from(text || ''), [text]);
  const [index, setIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setIndex(0);
    setIsComplete(false);

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIndex(chars.length);
      setIsComplete(true);
      onComplete?.();
      return;
    }

    let current = 0;
    let intervalId;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        current += 1;
        setIndex(current);
        if (current >= chars.length) {
          if (intervalId) window.clearInterval(intervalId);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [chars, speed, startDelay, onComplete]);

  const visibleText = chars.slice(0, index).join('');
  const combinedClass = ['typing-text', className].filter(Boolean).join(' ');

  return (
    <Component className={combinedClass} aria-label={text} {...props}>
      <span className="typing-text__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typing-text__visible" aria-hidden="true">
        <span className="typing-text__content">{visibleText}</span>
        {cursor && (
          <span
            className={isComplete ? 'typing-text__cursor typing-text__cursor--complete' : 'typing-text__cursor'}
            aria-hidden="true"
          />
        )}
      </span>
    </Component>
  );
};
