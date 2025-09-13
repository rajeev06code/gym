'use client';

import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/hooks/use-lead-modal";
import { ArrowRight } from "lucide-react";

const Booking = () => {
  const { openModal } = useLeadModal();

  return (
    <section id="booking" className="py-16 lg:py-24 bg-primary/5 animated-fade-in-up">
      <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Ready to <span className="text-primary">Ignite</span> Your Fitness Journey?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your transformation starts with a single step. Book a free trial class to experience the Apex Fitness difference firsthand. No commitment, just pure energy and expert guidance.
            </p>
            <Button onClick={openModal} size="lg" className="mt-8">
              Book Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
      </div>
    </section>
  );
};

export default Booking;
