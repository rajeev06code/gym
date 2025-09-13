import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const schedule = {
  Monday: [
    { time: '6:00 AM - 7:00 AM', name: 'Sunrise Yoga', trainer: 'Alice', imageUrl: 'https://images.pexels.com/photos/868483/pexels-photo-868483.jpeg', imageHint: 'yoga class' },
    { time: '5:00 PM - 6:00 PM', name: 'Strength Training', trainer: 'Bob', imageUrl: 'https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg', imageHint: 'strength training' },
    { time: '6:30 PM - 7:30 PM', name: 'HIIT Blast', trainer: 'Charlie', imageUrl: 'https://picsum.photos/seed/class3/400/300', imageHint: 'HIIT workout' },
  ],
  Tuesday: [
    { time: '7:00 AM - 8:00 AM', name: 'Zumba Party', trainer: 'Diana', imageUrl: 'https://picsum.photos/seed/class4/400/300', imageHint: 'zumba class' },
    { time: '5:30 PM - 6:30 PM', name: 'Core Crusher', trainer: 'Bob', imageUrl: 'https://picsum.photos/seed/class5/400/300', imageHint: 'core workout' },
    { time: '7:00 PM - 8:00 PM', name: 'Strength Training', trainer: 'Eve', imageUrl: 'https://images.pexels.com/photos/949134/pexels-photo-949134.jpeg', imageHint: 'weight lifting' },
  ],
  Wednesday: [
    { time: '6:00 AM - 7:00 AM', name: 'HIIT Blast', trainer: 'Charlie', imageUrl: 'https://picsum.photos/seed/class6/400/300', imageHint: 'intense workout' },
    { time: '5:00 PM - 6:00 PM', name: 'Power Yoga', trainer: 'Alice', imageUrl: 'https://images.pexels.com/photos/868483/pexels-photo-868483.jpeg', imageHint: 'power yoga' },
    { time: '6:30 PM - 7:30 PM', name: 'Zumba Party', trainer: 'Diana', imageUrl: 'https://picsum.photos/seed/class7/400/300', imageHint: 'dance fitness' },
  ],
  Thursday: [
    { time: '7:00 AM - 8:00 AM', name: 'Strength Training', trainer: 'Eve', imageUrl: 'https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg', imageHint: 'gym workout' },
    { time: '5:30 PM - 6:30 PM', name: 'Yoga Flow', trainer: 'Alice', imageUrl: 'https://picsum.photos/seed/class8/400/300', imageHint: 'yoga flow' },
    { time: '7:00 PM - 8:00 PM', name: 'HIIT Blast', trainer: 'Charlie', imageUrl: 'https://picsum.photos/seed/class9/400/300', imageHint: 'cardio blast' },
  ],
  Friday: [
    { time: '6:00 AM - 7:00 AM', name: 'Full Body Burnout', trainer: 'Bob', imageUrl: 'https://picsum.photos/seed/class10/400/300', imageHint: 'full body workout' },
    { time: '5:00 PM - 6:00 PM', name: 'Zumba Party', trainer: 'Diana', imageUrl: 'https://picsum.photos/seed/class11/400/300', imageHint: 'zumba dance' },
    { time: '6:30 PM - 7:30 PM', name: 'Strength Training', trainer: 'Eve', imageUrl: 'https://images.pexels.com/photos/949134/pexels-photo-949134.jpeg', imageHint: 'strength conditioning' },
  ],
  Saturday: [
    { time: '9:00 AM - 10:00 AM', name: 'Weekend Warrior HIIT', trainer: 'Charlie', imageUrl: 'https://picsum.photos/seed/class12/400/300', imageHint: 'weekend workout' },
    { time: '10:30 AM - 11:30 AM', name: 'Restorative Yoga', trainer: 'Alice', imageUrl: 'https://picsum.photos/seed/class13/400/300', imageHint: 'restorative yoga' },
  ],
};

const ClassSchedules = () => {
  return (
    <section id="classes" className="py-16 lg:py-24 bg-card animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Class <span className="text-primary">Schedules</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Find the perfect class to fit your schedule. We offer a variety of classes to help you achieve your fitness goals.
          </p>
        </div>
        <Tabs defaultValue="Monday" className="mt-12 w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-background border-border border">
            {Object.keys(schedule).map((day) => (
              <TabsTrigger key={day} value={day}>{day}</TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(schedule).map(([day, classes]) => (
            <TabsContent key={day} value={day}>
              {/* Grid for md and larger screens */}
              <div className="mt-8 hidden md:grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {classes.map((classItem, index) => (
                  <Card key={index} className={cn("bg-secondary border-primary/10 transition-all duration-300 hover:border-primary/50 animated-fade-in-up overflow-hidden group", "animated-fade-in-up")} style={{animationDelay: `${index * 100}ms`}}>
                    <div className="relative h-40 w-full">
                      <Image
                        src={classItem.imageUrl}
                        alt={classItem.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={classItem.imageHint}
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl text-primary">{classItem.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 text-accent" />
                        <span>{classItem.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-4 w-4 text-accent" />
                        <span>Trainer: {classItem.trainer}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
               {/* Carousel for mobile screens */}
              <div className="mt-8 md:hidden">
                <Carousel
                  opts={{
                    align: 'start',
                    loop: false,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {classes.map((classItem, index) => (
                      <CarouselItem key={index} className="basis-4/5">
                        <div className="p-1 h-full">
                          <Card className={cn("bg-secondary border-primary/10 h-full flex flex-col overflow-hidden group")}>
                            <div className="relative h-40 w-full">
                              <Image
                                src={classItem.imageUrl}
                                alt={classItem.name}
                                fill
                                className="object-cover"
                                data-ai-hint={classItem.imageHint}
                              />
                            </div>
                            <CardHeader>
                              <CardTitle className="text-xl text-primary">{classItem.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm flex-grow">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="h-4 w-4 text-accent" />
                                <span>{classItem.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <User className="h-4 w-4 text-accent" />
                                <span>Trainer: {classItem.trainer}</span>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                   <CarouselPrevious className="-left-4" />
                   <CarouselNext className="-right-4" />
                </Carousel>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ClassSchedules;
