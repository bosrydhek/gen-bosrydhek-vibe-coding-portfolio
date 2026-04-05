import React, { useState, useEffect } from 'react';
import { getGreeting, formatLongDate, formatTime24, getUKDate } from '@/utils/helpers';
import { MapPin, Clock } from 'lucide-react';

const Hero = () => {
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState('');
  const [longDate, setLongDate] = useState('');

  useEffect(() => {
    setGreeting(getGreeting());
    setTime(formatTime24());
    const uk = getUKDate();
    setLongDate(formatLongDate(uk));

    const interval = setInterval(() => {
      setTime(formatTime24());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="max-w-5xl mx-auto px-6 w-full pt-24 pb-16">
        <p className="font-mono text-sm text-primary mb-6 tracking-wide">
          // hello world
        </p>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-6">
          {greeting || 'Loading\u2026'}
          <span className="cursor-blink text-primary">_</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10 font-body font-light">
          I'm <span className="text-foreground font-normal">Gen Bosrydhek</span>, a vibe coder from Cornwall building AI-native web apps and websites. Available for MVP work and web design.
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground font-mono">
          <span className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            Cornwall, UK
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            {time || '--:--'} GMT
          </span>
          <span className="hidden sm:inline text-muted-foreground/60">
            {longDate}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
