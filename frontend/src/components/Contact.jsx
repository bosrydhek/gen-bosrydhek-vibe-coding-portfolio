import React, { useState, useEffect } from 'react';
import { fetchSocial, submitContact } from '@/utils/api';
import { socialLinks as mockSocial } from '@/data/mock';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin, Mail, Send, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import { useInView } from '@/utils/helpers';

const iconMap = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  mail: Mail,
};

const Contact = () => {
  const [ref, isInView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [socials, setSocials] = useState(mockSocial);

  useEffect(() => {
    fetchSocial().then(setSocials);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields.');
      return;
    }
    setSending(true);
    const result = await submitContact(form);
    setSending(false);
    if (result.success) {
      setForm({ name: '', email: '', message: '' });
      toast.success(result.fallback
        ? 'Message saved locally (database not connected).'
        : 'Message sent successfully!');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // contact
        </p>
        <h2 className="font-heading text-3xl font-semibold text-foreground mb-2">
          Get in touch
        </h2>
        <p className="text-muted-foreground mb-[var(--vr-2)] max-w-2xl font-body font-light leading-relaxed">
          Got a project in mind? Want to collaborate? Or just fancy a chat about
          AI and the future of building? Drop me a message.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-[var(--vr-2)]">
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-[var(--vr)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--vr)]">
              <Input
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="bg-card border-border font-body"
              />
              <Input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="bg-card border-border font-body"
              />
            </div>
            <Textarea
              placeholder="Your message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="bg-card border-border resize-none font-body"
            />
            <Button
              type="submit"
              disabled={sending}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
            >
              {sending ? 'Sending\u2026' : 'Send message'}
              <Send className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-lg font-medium text-foreground mb-[var(--vr)]">
              Elsewhere
            </h3>
            <div className="space-y-3">
              {socials.map((link) => {
                const Icon = iconMap[link.icon] || ArrowUpRight;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-body">{link.platform}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                );
              })}
            </div>

            <div className="mt-[var(--vr-2)] p-4 rounded-lg bg-card border border-border">
              <p className="text-xs text-muted-foreground/60 font-mono leading-relaxed">
                Social links are placeholders. I'll update these with my
                real profiles soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
