'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const Booking = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Booking Submitted!",
      description: "We've received your request for a free trial. Our team will contact you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="booking" className="py-16 lg:py-24 bg-card animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-md">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Ready to <span className="text-primary">Ignite</span> Your Fitness Journey?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your transformation starts with a single step. Book a free trial class to experience the Apex Fitness difference firsthand. No commitment, just pure energy and expert guidance.
            </p>
          </div>
          <div>
            <Card className="bg-secondary border-primary/20">
              <CardHeader>
                <CardTitle>Book Your Free Trial</CardTitle>
                <CardDescription>Fill out the form below to get started.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(123) 456-7890" required />
                  </div>
                  <Button type="submit" className="w-full">
                    Claim Free Trial
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
