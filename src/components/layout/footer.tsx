import { Dumbbell, Twitter, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold">Apex Fitness</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Push your limits, break barriers, and achieve your peak fitness with us.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#classes" className="text-muted-foreground hover:text-primary transition-colors">Classes</Link></li>
              <li><Link href="#membership" className="text-muted-foreground hover:text-primary transition-colors">Membership</Link></li>
              <li><Link href="#trainers" className="text-muted-foreground hover:text-primary transition-colors">Trainers</Link></li>
              <li><Link href="#blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>123 Fitness Ave, Workout City, 45678</li>
              <li>(123) 456-7890</li>
              <li>contact@apexfitness.com</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Apex Fitness. All rights reserved.</p>
          <p className="mt-2">
            Designed by <Link href="https://pixelbuilders.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">PixelBuilders</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
