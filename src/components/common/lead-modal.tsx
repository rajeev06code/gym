"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLeadModal } from "@/hooks/use-lead-modal";
import { useToast } from "@/hooks/use-toast";

export const LeadModal = () => {
  const { isOpen, closeModal } = useLeadModal();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Booking Submitted!",
      description:
        "We've received your request. Our team will contact you shortly.",
    });
    (e.target as HTMLFormElement).reset();
    closeModal();
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[425px] bg-secondary border-primary/20">
        <DialogHeader>
          <DialogTitle>Book Your Free Trial</DialogTitle>
          <DialogDescription>
            Fill out the form below to get started.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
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
      </DialogContent>
    </Dialog>
  );
};
