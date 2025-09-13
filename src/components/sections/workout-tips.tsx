import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const tips = [
  {
    title: "Stay Consistent",
    description: "Consistency is key to achieving your fitness goals. Aim for at least 3-4 workouts per week.",
  },
  {
    title: "Proper Form Over Weight",
    description: "Always prioritize proper form to prevent injuries. It's better to lift lighter with good form than heavier with bad form.",
  },
  {
    title: "Listen to Your Body",
    description: "Rest days are just as important as workout days. Pay attention to signs of fatigue and overtraining.",
  },
  {
    title: "Hydrate and Fuel",
    description: "Drink plenty of water throughout the day and eat a balanced diet to fuel your workouts and aid recovery.",
  },
  {
    title: "Mix Up Your Routine",
    description: "Keep your body guessing by incorporating a variety of exercises and training styles into your routine.",
  },
  {
    title: "Set Realistic Goals",
    description: "Set small, achievable goals to stay motivated and track your progress over time.",
  },
];

const WorkoutTips = () => {
  return (
    <section id="workout-tips" className="py-16 lg:py-24 animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl text-primary">
            Expert Workout Tips
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Maximize your results with these essential tips from our professional trainers. A smart approach to fitness is the foundation of success.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, index) => (
            <Card key={index} className={cn("bg-card border-border transition-all duration-300 hover:border-primary/50 animated-fade-in-up")} style={{animationDelay: `${index * 100}ms`}}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span>{tip.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkoutTips;
