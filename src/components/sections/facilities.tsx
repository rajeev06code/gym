import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const facilities = [
  {
    id: 1,
    name: 'Cardio Zone',
    imageUrl: 'https://images.pexels.com/photos/4047159/pexels-photo-4047159.jpeg',
    imageHint: 'gym equipment',
  },
  {
    id: 2,
    name: 'Strength Area',
    imageUrl: 'https://images.pexels.com/photos/33879987/pexels-photo-33879987.jpeg',
    imageHint: 'weights dumbbells',
  },
  {
    id: 3,
    name: 'Yoga Studio',
    imageUrl: 'https://images.pexels.com/photos/33879988/pexels-photo-33879988.jpeg',
    imageHint: 'yoga studio',
  },
  {
    id: 4,
    name: 'Locker Rooms',
    imageUrl: 'https://picsum.photos/seed/facility4/600/400',
    imageHint: 'locker room',
  },
  {
    id: 5,
    name: 'Free Weights',
    imageUrl: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
    imageHint: 'barbell weights',
  },
  {
    id: 6,
    name: 'Group Fitness Room',
    imageUrl: 'https://picsum.photos/seed/facility6/600/400',
    imageHint: 'group fitness',
  }
];

const Facilities = () => {
  return (
    <section id="facilities" className="py-16 lg:py-24 animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            State-of-the-Art <span className="text-primary">Facilities</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our gym is equipped with top-of-the-line machines and amenities to provide you with the best workout experience.
          </p>
        </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {facilities.map((facility, index) => (
                  <Card key={facility.id} className={cn("flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1", `animated-fade-in-up`)} style={{animationDelay: `${index * 150}ms`}}>
                    <div className="relative h-56 w-full">
                      <Image
                        src={facility.imageUrl}
                        alt={facility.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={facility.imageHint}
                      />
                    </div>
                    <CardContent className="p-4 bg-secondary">
                      <h3 className="text-lg font-semibold text-foreground">{facility.name}</h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
      </div>
    </section>
  );
};

export default Facilities;
