import React, { useEffect, useState, useRef } from 'react';

export const AnimatedCounter = ({
  value,
  decimals = 1,
  duration = 400,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const startValueRef = useRef(value);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const startVal = displayValue;
    const endVal = Number(value);
    if (isNaN(endVal)) {
      setDisplayValue(value);
      return;
    }

    startValueRef.current = startVal;
    let animFrame;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (endVal - startVal) * ease;

      setDisplayValue(current);

      if (progress < 1) {
        animFrame = requestAnimationFrame(animate);
      } else {
        startTimeRef.current = null;
      }
    };

    animFrame = requestAnimationFrame(animate);

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      startTimeRef.current = null;
    };
  }, [value, duration]);

  const formattedNumber = typeof displayValue === 'number'
    ? displayValue.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : displayValue;

  return (
    <span className={`tabular-nums font-mono ${className}`}>
      {prefix}{formattedNumber}{suffix}
    </span>
  );
};
