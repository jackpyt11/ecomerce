"use client";

import React, { useState, useEffect } from "react";

const FlashSaleTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 md:gap-3 bg-black/30 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 shadow-lg">
      <p className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-white/80 hidden sm:block">
        Ends In:
      </p>
      <div className="flex items-center gap-1.5">
        {[
          { label: 'H', value: timeLeft.hours },
          { label: 'M', value: timeLeft.minutes },
          { label: 'S', value: timeLeft.seconds }
        ].map((item, idx) => (
          <React.Fragment key={item.label}>
            <div className="flex flex-col items-center">
              <div className="bg-[#F85606] text-white w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center font-black text-sm md:text-lg shadow-lg">
                {item.value.toString().padStart(2, '0')}
              </div>
            </div>
            {idx < 2 && <span className="text-white font-black text-lg">:</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default FlashSaleTimer;
