import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const trainers = [
  {
    id: 1,
    name: 'Bob Johnson',
    specialization: 'Strength & Conditioning',
    imageUrl: 'https://picsum.photos/seed/trainer1/400/400',
    imageHint: 'male trainer',
    socials: { twitter: '#', instagram: '#', linkedin: '#' },
  },
  {
    id: 2,
    name: 'Alice Williams',
    specialization: 'Yoga & Flexibility',
    imageUrl: 'https://picsum.photos/seed/trainer2/400/400',
    imageHint: 'female trainer',
    socials: { twitter: '#', instagram: '#', linkedin: '#' },
  },
  {
    id: 3,
    name: 'Charlie Brown',
    specialization: 'HIIT & Cardio',
    imageUrl: 'https://picsum.photos/seed/trainer3/400/400',
    imageHint: 'fitness instructor',
    socials: { twitter: '#', instagram: '#', linkedin: '#' },
  },
];

const Trainers = () => {
  return (
    <section id="trainers" className="py-16 lg:py-24 animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Meet Our <span className="text-primary">Expert Trainers</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our certified trainers are dedicated to helping you achieve your goals with personalized guidance and motivation.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, index) => (
            <Card key={trainer.id} className={cn("text-center group overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1", "animated-fade-in-up")} style={{animationDelay: `${index * 150}ms`}}>
              <CardContent className="p-0">
                <div className="relative h-80 w-full">
                  <Image
                    src={trainer.imageUrl}
                    alt={`Photo of ${trainer.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={trainer.imageHint}
                  />
                </div>
              </CardContent>
              <CardHeader className="pt-6">
                <CardTitle className="text-2xl">{trainer.name}</CardTitle>
                <p className="text-primary font-semibold">{trainer.specialization}</p>
              </CardHeader>
              <CardFooter className="justify-center gap-4 pb-6">
                <Link href={trainer.socials.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                  <Twitter className="h-6 w-6" />
                </Link>
                <Link href={trainer.socials.instagram} className="text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link href={trainer.socials.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="h-6 w-6" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
