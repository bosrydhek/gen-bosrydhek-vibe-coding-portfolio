import React, { useState, useEffect } from 'react';
import { fetchServices } from '@/utils/api';
import { services as mockServices } from '@/data/mock';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Rocket,
  Paintbrush,
  Sparkles,
  FileCode,
  ArrowUpRight,
} from 'lucide-react';
import { useInView } from '@/utils/helpers';

const iconMap = {
  rocket: Rocket,
  paintbrush: Paintbrush,
  sparkles: Sparkles,
  'file-code': FileCode,
};

const Services = () => {
  const [ref, isInView] = useInView();
  const [data, setData] = useState(mockServices);

  useEffect(() => {
    fetchServices().then(setData);
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // services
        </p>
        <h2 className="font-heading text-3xl font-semibold text-foreground mb-2">
          What I can build for you
        </h2>
        <p className="text-muted-foreground mb-[var(--vr-2)] max-w-2xl font-body font-light leading-relaxed">
          Remote-first, AI-native development for founders, entrepreneurs,
          startups, and small businesses.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--vr)]">
          {data.map((service) => {
            const Icon = iconMap[service.icon] || Rocket;
            return (
              <Card
                key={service.id}
                className="bg-card border-border hover:border-primary/20 card-lift group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    {service.available && (
                      <Badge
                        variant="outline"
                        className="text-[10px] font-mono text-primary/70 border-primary/20"
                      >
                        Available
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-heading text-lg font-medium text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-body font-light">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
