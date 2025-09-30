
import React from 'react';
import { TURN_DURATION } from '../../constants';

interface TimerProps {
  timeLeft: number;
}

export const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / TURN_DURATION;
  const strokeDashoffset = circumference * (1 - progress);

  const color = timeLeft <= 5 ? 'text-red-400' : 'text-yellow-300';
  const trackColor = timeLeft <= 5 ? 'stroke-red-400/30' : 'stroke-yellow-300/30';
  const progressColor = timeLeft <= 5 ? 'stroke-red-400' : 'stroke-yellow-300';
  
  return (
    <div className="relative h-20 w-20">
      <svg className="absolute inset-0" width="100%" height="100%" viewBox="0 0 76 76">
        <circle
          className={`${trackColor} transition-colors duration-500`}
          strokeWidth="6"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="38"
          cy="38"
        />
        <circle
          className={`${progressColor} transition-all duration-1000 ease-linear`}
          strokeWidth="6"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="38"
          cy="38"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
        />
      </svg>
      <div className={`absolute inset-0 flex items-center justify-center text-3xl font-bold ${color} transition-colors duration-500`}>
        {timeLeft}
      </div>
    </div>
  );
};
