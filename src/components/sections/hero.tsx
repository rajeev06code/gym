import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white">
      <Image
        src="https://picsum.photos/seed/hero/1920/1080"
        alt="People training in a modern gym"
        fill
        priority
        className="object-cover"
        data-ai-hint="gym training"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter
          bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-400
        ">
          Transform Your Body, Transform Your Life
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-neutral-300">
          Unleash your potential with our world-class trainers, state-of-the-art facilities, and a community that inspires you to be your best.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto">
            <Link href="#membership">
              Join Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto">
            <Link href="#booking">Book a Free Trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
