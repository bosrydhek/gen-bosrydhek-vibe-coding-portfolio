import React, { useState, useEffect } from 'react';
import { fetchPortfolio } from '@/utils/api';
import { portfolioItems as mockItems } from '@/data/mock';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useInView } from '@/utils/helpers';

const Portfolio = () => {
  const [ref, isInView] = useInView();
  const [items, setItems] = useState(mockItems);

  useEffect(() => {
    fetchPortfolio().then(setItems);
  }, []);

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // portfolio
        </p>
        <h2 className="font-heading text-3xl font-semibold text-foreground mb-2">
          Selected work
        </h2>
        <p className="text-muted-foreground mb-[var(--vr-2)] font-body font-light">
          A collection of AI-native projects and experiments.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--vr)]">
          {items.map((item) => (
            <Card
              key={item.id}
              className="bg-card border-border card-lift group cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Layers className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-2">
                    {item.status === 'placeholder' && (
                      <Badge
                        variant="outline"
                        className="text-[10px] font-mono text-muted-foreground/50 border-border/50"
                      >
                        Coming soon
                      </Badge>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                  </div>
                </div>

                <h3 className="font-heading text-lg font-medium text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-body font-light">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-muted-foreground/60 bg-secondary/50 rounded px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
