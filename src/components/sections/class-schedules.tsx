import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const schedule = {
  Monday: [
    { time: '6:00 AM - 7:00 AM', name: 'Sunrise Yoga', trainer: 'Alice' },
    { time: '5:00 PM - 6:00 PM', name: 'Strength Training', trainer: 'Bob' },
    { time: '6:30 PM - 7:30 PM', name: 'HIIT Blast', trainer: 'Charlie' },
  ],
  Tuesday: [
    { time: '7:00 AM - 8:00 AM', name: 'Zumba Party', trainer: 'Diana' },
    { time: '5:30 PM - 6:30 PM', name: 'Core Crusher', trainer: 'Bob' },
    { time: '7:00 PM - 8:00 PM', name: 'Strength Training', trainer: 'Eve' },
  ],
  Wednesday: [
    { time: '6:00 AM - 7:00 AM', name: 'HIIT Blast', trainer: 'Charlie' },
    { time: '5:00 PM - 6:00 PM', name: 'Power Yoga', trainer: 'Alice' },
    { time: '6:30 PM - 7:30 PM', name: 'Zumba Party', trainer: 'Diana' },
  ],
  Thursday: [
    { time: '7:00 AM - 8:00 AM', name: 'Strength Training', trainer: 'Eve' },
    { time: '5:30 PM - 6:30 PM', name: 'Yoga Flow', trainer: 'Alice' },
    { time: '7:00 PM - 8:00 PM', name: 'HIIT Blast', trainer: 'Charlie' },
  ],
  Friday: [
    { time: '6:00 AM - 7:00 AM', name: 'Full Body Burnout', trainer: 'Bob' },
    { time: '5:00 PM - 6:00 PM', name: 'Zumba Party', trainer: 'Diana' },
    { time: '6:30 PM - 7:30 PM', name: 'Strength Training', trainer: 'Eve' },
  ],
  Saturday: [
    { time: '9:00 AM - 10:00 AM', name: 'Weekend Warrior HIIT', trainer: 'Charlie' },
    { time: '10:30 AM - 11:30 AM', name: 'Restorative Yoga', trainer: 'Alice' },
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
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {classes.map((classItem, index) => (
                  <Card key={index} className={cn("bg-secondary border-primary/10 transition-all duration-300 hover:border-primary/50 animated-fade-in-up")} style={{animationDelay: `${index * 100}ms`}}>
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
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ClassSchedules;
