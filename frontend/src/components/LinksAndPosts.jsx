import React, { useState, useEffect } from 'react';
import { fetchLinks, fetchPosts } from '@/utils/api';
import { importantLinks as mockLinks, recentPosts as mockPosts } from '@/data/mock';
import { Card, CardContent } from '@/components/ui/card';
import {
  Wrench,
  BookOpen,
  Building,
  Monitor,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { useInView, formatRelativeTime } from '@/utils/helpers';

const iconMap = {
  wrench: Wrench,
  'book-open': BookOpen,
  building: Building,
  monitor: Monitor,
};

const LinksAndPosts = () => {
  const [linksRef, linksInView] = useInView();
  const [postsRef, postsInView] = useInView();
  const [links, setLinks] = useState(mockLinks);
  const [posts, setPosts] = useState(mockPosts);

  useEffect(() => {
    fetchLinks().then(setLinks);
    fetchPosts().then(setPosts);
  }, []);

  return (
    <>
      {/* Important Links */}
      <section
        id="links"
        ref={linksRef}
        className={`py-[var(--vr-4)] section-animate ${linksInView ? 'in-view' : ''}`}
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-sm text-primary mb-[var(--vr)]">
            // links
          </p>
          <h2 className="font-heading text-3xl font-semibold text-foreground mb-[var(--vr-2)]">
            Important links
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--vr-half)]">
            {links.map((link) => {
              const Icon = iconMap[link.icon] || ArrowUpRight;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  className="group flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-border hover:bg-card/50 transition-all"
                >
                  <div className="w-9 h-9 rounded-md bg-secondary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground font-body">
                      {link.label}
                    </p>
                    <p className="text-xs text-muted-foreground/70 font-body">
                      {link.description}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary/60 transition-colors flex-shrink-0" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section
        id="posts"
        ref={postsRef}
        className={`py-[var(--vr-4)] section-animate ${postsInView ? 'in-view' : ''}`}
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-sm text-primary mb-[var(--vr)]">
            // recent posts
          </p>
          <h2 className="font-heading text-3xl font-semibold text-foreground mb-[var(--vr-2)]">
            Writing &amp; thoughts
          </h2>

          <div className="space-y-[var(--vr-half)]">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.link}
                className="group block p-5 rounded-lg border border-border/50 hover:border-border hover:bg-card/50 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-heading text-base font-medium text-foreground group-hover:text-primary transition-colors mb-1.5">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body font-light leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary/60 transition-colors flex-shrink-0 mt-1" />
                </div>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground/60 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {post.readTime} read
                  </span>
                  <span>{formatRelativeTime(post.date)}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default LinksAndPosts;
