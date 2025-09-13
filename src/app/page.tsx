import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import ClassSchedules from '@/components/sections/class-schedules';
import Membership from '@/components/sections/membership';
import Trainers from '@/components/sections/trainers';
import Testimonials from '@/components/sections/testimonials';
import Facilities from '@/components/sections/facilities';
import WorkoutTips from '@/components/sections/workout-tips';
import Blog from '@/components/sections/blog';
import Booking from '@/components/sections/booking';
import { LeadModal } from '@/components/common/lead-modal';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LeadModal />
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="space-y-24 md:space-y-32">
          <ClassSchedules />
          <Membership />
          <Trainers />
          <Testimonials />
          <Facilities />
          <WorkoutTips />
          {/* <Blog /> */}
          <Booking />
        </div>
      </main>
      <Footer />
    </div>
  );
}
