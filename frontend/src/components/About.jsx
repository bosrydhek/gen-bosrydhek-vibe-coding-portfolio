import React, { useState, useEffect } from 'react';
import { fetchProfile, fetchTools } from '@/utils/api';
import { profile as mockProfile, tools as mockTools } from '@/data/mock';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';
import { useInView } from '@/utils/helpers';

const categoryColors = {
  AI: 'bg-primary/10 text-primary border-primary/20',
  Builder: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Design: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Dev: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  Deploy: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Backend: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

const About = () => {
  const [ref, isInView] = useInView();
  const [profileData, setProfileData] = useState(mockProfile);
  const [toolsData, setToolsData] = useState(mockTools);

  useEffect(() => {
    fetchProfile().then(setProfileData);
    fetchTools().then(setToolsData);
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // about
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-[var(--vr-2)]">
          <div className="lg:col-span-3">
            <h2 className="font-heading text-3xl font-semibold text-foreground mb-[var(--vr)]">
              Building with AI, shipping for the web
            </h2>
            {profileData.about.split('\n\n').map((paragraph, i) => (
              <p
                key={i}
                className="text-muted-foreground leading-relaxed mb-[var(--vr)] font-body font-light"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex items-center gap-2 mt-[var(--vr)] p-4 rounded-lg bg-card border border-border">
              <Briefcase className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-sm text-foreground font-body">
                Available for remote MVP builds &amp; web design
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-lg font-medium text-foreground mb-[var(--vr)]">
              Toolset
            </h3>
            <div className="flex flex-wrap gap-2">
              {toolsData.map((tool) => (
                <Badge
                  key={tool.name}
                  variant="outline"
                  className={`font-mono text-xs font-normal py-1.5 px-3 ${categoryColors[tool.category] || 'text-muted-foreground border-border'}`}
                >
                  {tool.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
