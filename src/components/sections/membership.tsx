'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLeadModal } from '@/hooks/use-lead-modal';

const plans = [
  {
    name: 'Monthly',
    price: '$59',
    period: '/month',
    features: [
      'Full access to all equipment',
      'Unlimited group classes',
      'Locker room access',
      'Flexible month-to-month',
    ],
    isRecommended: false,
  },
  {
    name: 'Quarterly',
    price: '$49',
    period: '/month',
    features: [
      'All benefits of Monthly plan',
      '1 free personal training session',
      'Nutritional guidance session',
      '10% off supplements',
    ],
    isRecommended: true,
  },
  {
    name: 'Yearly',
    price: '$39',
    period: '/month',
    features: [
      'All benefits of Quarterly plan',
      '3 free personal training sessions',
      'Personalized workout plan',
      '20% off supplements',
    ],
    isRecommended: false,
  },
];

const Membership = () => {
  const { openModal } = useLeadModal();

  return (
    <section id="membership" className="py-16 lg:py-24 animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Membership <span className="text-primary">Plans</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that's right for you and start your fitness journey today. No hidden fees, just results.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={cn(
                'flex flex-col border-2 transition-all duration-300 animated-fade-in-up',
                plan.isRecommended ? 'border-primary ring-4 ring-primary/20 shadow-2xl shadow-primary/20' : 'border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10',
              )}
              style={{animationDelay: `${index * 150}ms`}}
            >
              {plan.isRecommended && (
                <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 text-sm">Recommended</Badge>
              )}
              <CardHeader className="text-center pt-10">
                <CardTitle className="text-2xl font-semibold">{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button onClick={openModal} size="lg" className={cn('w-full', !plan.isRecommended && 'variant-outline')}>
                  Choose Plan
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
