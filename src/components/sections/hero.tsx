'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useLeadModal } from '@/hooks/use-lead-modal';

const Hero = () => {
  const { openModal } = useLeadModal();

  return (
    <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg"
          alt="People training in a modern gym"
          fill
          priority
          className="object-cover scale-105 animate-[zoom-in_20s_ease-out_forwards]"
          data-ai-hint="gym training"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-background" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 animated-fade-in-up">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter
          bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-200 to-neutral-400
        ">
          Transform Your Body, Transform Your Life
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-neutral-300" style={{ animationDelay: '0.2s' }}>
          Unleash your potential with our world-class trainers, state-of-the-art facilities, and a community that inspires you to be your best.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.4s' }}>
          <Button onClick={openModal} size="lg" className="w-full sm:w-auto">
              Join Now
              <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button onClick={openModal} size="lg" variant="outline" className="bg-transparent border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground w-full sm:w-auto">
            Book a Free Trial
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-neutral-400 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-3 bg-neutral-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
