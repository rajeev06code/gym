import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  {
    id: 1,
    name: 'Sarah J.',
    story: 'Apex Fitness completely changed my life. The trainers are so supportive, and the community is amazing. I\'ve lost 50 pounds and feel better than ever!',
    beforeUrl: 'https://picsum.photos/seed/before1/400/400',
    beforeHint: 'woman portrait',
    afterUrl: 'https://picsum.photos/seed/after1/400/400',
    afterHint: 'fit woman',
  },
  {
    id: 2,
    name: 'Mike R.',
    story: 'I came to Apex to build muscle, and the results have been incredible. The personalized training plans made all the difference. Highly recommend!',
    beforeUrl: 'https://picsum.photos/seed/before2/400/400',
    beforeHint: 'man portrait',
    afterUrl: 'https://picsum.photos/seed/after2/400/400',
    afterHint: 'muscular man',
  },
  {
    id: 3,
    name: 'Emily C.',
    story: 'The group classes are so much fun and a great workout. I look forward to coming to the gym every day. The Zumba classes are my favorite!',
    beforeUrl: 'https://picsum.photos/seed/before3/400/400',
    beforeHint: 'woman smiling',
    afterUrl: 'https://picsum.photos/seed/after3/400/400',
    afterHint: 'happy woman',
  },
   {
    id: 4,
    name: 'David L.',
    story: 'As someone who was new to fitness, Apex was the perfect place to start. The trainers are patient and created a plan that was perfect for me.',
    beforeUrl: 'https://picsum.photos/seed/before4/400/400',
    beforeHint: 'man thinking',
    afterUrl: 'https://picsum.photos/seed/after4/400/400',
    afterHint: 'confident man',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-card animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Success <span className="text-primary">Stories</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't just take our word for it. See the incredible transformations our members have achieved.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="bg-secondary h-full">
                    <CardContent className="p-6 flex flex-col items-center text-center h-full">
                      <div className="grid grid-cols-2 gap-2 mb-6 w-full">
                        <div className="relative aspect-square">
                          <Image
                            src={testimonial.beforeUrl}
                            alt={`Before photo of ${testimonial.name}`}
                            fill
                            className="rounded-md object-cover"
                            data-ai-hint={testimonial.beforeHint}
                          />
                           <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">Before</div>
                        </div>
                        <div className="relative aspect-square">
                          <Image
                            src={testimonial.afterUrl}
                            alt={`After photo of ${testimonial.name}`}
                            fill
                            className="rounded-md object-cover"
                            data-ai-hint={testimonial.afterHint}
                          />
                          <div className="absolute bottom-1 left-1 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">After</div>
                        </div>
                      </div>
                      <blockquote className="text-muted-foreground italic flex-grow">
                        "{testimonial.story}"
                      </blockquote>
                      <p className="mt-4 font-bold text-primary">- {testimonial.name}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
