import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import ClassSchedules from '@/components/sections/class-schedules';
import Membership from '@/components/sections/membership';
import Trainers from '@/components/sections/trainers';
import Testimonials from '@/components/sections/testimonials';
import Facilities from '@/components/sections/facilities';
import AiWorkoutGenerator from '@/components/sections/ai-workout-generator';
import Blog from '@/components/sections/blog';
import Booking from '@/components/sections/booking';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <ClassSchedules />
        <Membership />
        <Trainers />
        <Testimonials />
        <Facilities />
        <AiWorkoutGenerator />
        <Blog />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
