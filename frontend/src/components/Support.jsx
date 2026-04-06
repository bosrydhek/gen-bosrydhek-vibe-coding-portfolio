import React, { useState, useEffect } from 'react';
import { fetchSupportTiers } from '@/utils/api';
import { supportTiers as mockTiers } from '@/data/mock';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Coffee, Wrench, Rocket, CreditCard, Check, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { useInView } from '@/utils/helpers';

const tierIcons = {
  'tier-1': Coffee,
  'tier-2': Wrench,
  'tier-3': Rocket,
};

const Support = () => {
  const [ref, isInView] = useInView();
  const [tiers, setTiers] = useState(mockTiers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [payAmount, setPayAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentState, setPaymentState] = useState('idle');

  useEffect(() => {
    fetchSupportTiers().then(setTiers);
  }, []);

  const openPayment = (amount) => {
    setPayAmount(amount);
    setPaymentState('idle');
    setDialogOpen(true);
  };

  const handleCustomPay = () => {
    const amount = parseFloat(customAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount.');
      return;
    }
    openPayment(amount);
  };

  const handlePay = () => {
    setPaymentState('processing');
    setTimeout(() => setPaymentState('success'), 1500);
  };

  return (
    <section
      id="support"
      ref={ref}
      className={`py-[var(--vr-4)] section-animate ${isInView ? 'in-view' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-sm text-primary mb-[var(--vr)]">
          // support my work
        </p>
        <h2 className="font-heading text-3xl font-semibold text-foreground mb-2">
          Help keep the lights on
        </h2>
        <p className="text-muted-foreground mb-[var(--vr-2)] max-w-2xl font-body font-light leading-relaxed">
          I'm building in public, learning as I go. Your support helps cover
          tools, subscriptions, and the occasional coffee that fuels late-night
          builds.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[var(--vr)]">
          {tiers.map((tier) => {
            const Icon = tierIcons[tier.id] || tierIcons[`tier-${tier.id}`] || Heart;
            return (
              <Card
                key={tier.id}
                className="bg-card border-border hover:border-primary/30 card-lift cursor-pointer group"
                onClick={() => openPayment(tier.amount)}
              >
                <CardContent className="p-6">
                  <Icon className="w-5 h-5 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <p className="font-mono text-2xl font-semibold text-foreground mb-1">
                    £{tier.amount}
                  </p>
                  <p className="text-sm font-medium text-foreground mb-2 font-body">
                    {tier.label}
                  </p>
                  <p className="text-sm text-muted-foreground font-body font-light">
                    {tier.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-[var(--vr)] flex items-center gap-3 max-w-sm">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-sm">
              £
            </span>
            <Input
              type="number"
              min="1"
              placeholder="Custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="pl-7 bg-card border-border font-mono"
            />
          </div>
          <Button
            onClick={handleCustomPay}
            variant="outline"
            className="border-border hover:border-primary/50 hover:text-primary transition-colors"
          >
            Support
          </Button>
        </div>

        <Badge
          variant="outline"
          className="mt-[var(--vr)] text-[10px] font-mono text-muted-foreground/50 border-border/50 uppercase tracking-wider"
        >
          Demo — Stripe integration coming soon
        </Badge>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-foreground">
              {paymentState === 'success' ? 'Thank you!' : `Support \u2014 \u00a3${payAmount}`}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-body">
              {paymentState === 'success'
                ? 'Your support means the world. This is a demo \u2014 no payment was processed.'
                : 'This is a demo. No real payment will be processed.'}
            </DialogDescription>
          </DialogHeader>

          {paymentState === 'success' ? (
            <div className="flex flex-col items-center py-8">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground text-center font-body">
                When Stripe is connected, your £{payAmount} will help keep the
                builds going.
              </p>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div className="h-11 rounded-md bg-secondary flex items-center px-4 gap-3">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-mono">
                  4242 •••• •••• ••••
                </span>
              </div>
              <Button
                onClick={handlePay}
                disabled={paymentState === 'processing'}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
              >
                {paymentState === 'processing'
                  ? 'Processing\u2026'
                  : `Pay \u00a3${payAmount}`}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Support;
