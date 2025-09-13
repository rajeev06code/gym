import { AiWorkoutForm } from "@/components/ai-workout-form";

const AiWorkoutGenerator = () => {
  return (
    <section id="ai-workout" className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl text-primary">
            AI-Powered Workout Coach
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stuck in a rut? Let our AI craft a unique workout plan tailored to your goals, equipment, and experience level. Get started on your fitness journey with a plan that's truly yours.
          </p>
        </div>
        <div className="mt-12">
          <AiWorkoutForm />
        </div>
      </div>
    </section>
  );
};

export default AiWorkoutGenerator;
