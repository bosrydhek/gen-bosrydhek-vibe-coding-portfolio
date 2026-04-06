import React, { useState, useEffect } from 'react';
import { fetchCurrentWork } from '@/utils/api';
import { currentWork as mockWork } from '@/data/mock';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Radio, ArrowUpRight } from 'lucide-react';
import { useInView } from '@/utils/helpers';

const CurrentWork = () => {
  const [ref, isInView] = useInView();
  const [work, setWork] = useState(mockWork);

  useEffect(() => {
    fetchCurrentWork().then(setWork);
  }, []);

  return (
    <section
      id="work"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // currently building
        </p>

        <Card className="bg-card border-border card-lift">
          <CardContent className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Radio className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {work.project}
                  </h3>
                  <p className="text-sm text-muted-foreground font-mono">
                    {work.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary pulse-dot" />
                <span className="text-xs font-mono text-primary">
                  {work.status}
                </span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4 font-body font-light">
              {work.description}
            </p>

            <p className="text-sm text-muted-foreground/70 font-mono mb-6 italic">
              {work.stage}
            </p>

            <div className="flex flex-wrap gap-2">
              {work.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-xs font-normal text-muted-foreground border-border py-1 px-2.5"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CurrentWork;
