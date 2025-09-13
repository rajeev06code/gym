import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const facilities = [
  {
    id: 1,
    name: 'Cardio Zone',
    imageUrl: 'https://picsum.photos/seed/facility1/600/400',
    imageHint: 'gym equipment',
  },
  {
    id: 2,
    name: 'Strength Area',
    imageUrl: 'https://picsum.photos/seed/facility2/600/400',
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
    imageUrl: 'https://picsum.photos/seed/facility5/600/400',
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
    <section id="facilities" className="py-16 lg:py-24">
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
          {facilities.map((facility) => (
            <Card key={facility.id} className="overflow-hidden group relative aspect-square">
              <Image
                src={facility.imageUrl}
                alt={facility.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                data-ai-hint={facility.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <CardContent className="absolute bottom-0 left-0 p-4">
                <h3 className="font-semibold text-white">{facility.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
