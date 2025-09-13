import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const facilities = [
  {
    id: 1,
    name: 'Cardio Zone',
    imageUrl: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg',
    imageHint: 'gym equipment',
  },
  {
    id: 2,
    name: 'Strength Area',
    imageUrl: 'https://images.pexels.com/photos/4047159/pexels-photo-4047159.jpeg',
    imageHint: 'weights dumbbells',
  },
  {
    id: 3,
    name: 'Yoga Studio',
    imageUrl: 'https://picsum.photos/seed/facility3/600/400',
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
    imageUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    imageHint: 'barbell weights',
  },
  {
    id: 6,
    name: 'HIIT Zone',
    imageUrl: 'https://picsum.photos/seed/facility6/600/400',
    imageHint: 'gym class',
  },
  {
    id: 7,
    name: 'Supplement Counter',
    imageUrl: 'https://picsum.photos/seed/facility7/600/400',
    imageHint: 'protein powder',
  },
  {
    id: 8,
    name: 'Reception',
    imageUrl: 'https://picsum.photos/seed/facility8/600/400',
    imageHint: 'gym reception',
  },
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
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilities.map((facility, index) => (
            <Card key={facility.id} className={cn("overflow-hidden group relative aspect-w-1 aspect-h-1", "animated-fade-in-up")} style={{animationDelay: `${index * 100}ms`}}>
              <Image
                src={facility.imageUrl}
                alt={facility.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={facility.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-300 group-hover:from-black/60"></div>
              <CardContent className="absolute bottom-0 left-0 p-4">
                <h3 className="font-semibold text-lg text-white transition-all duration-300 group-hover:text-primary">{facility.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
