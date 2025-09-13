import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to High-Intensity Interval Training (HIIT)',
    excerpt: 'Discover how HIIT can revolutionize your fitness routine, burn more calories in less time, and boost your metabolism.',
    category: 'Workouts',
    imageUrl: 'https://picsum.photos/seed/blog1/600/400',
    imageHint: 'person running',
  },
  {
    id: 2,
    title: 'Top 10 Superfoods to Fuel Your Workouts',
    excerpt: 'Learn about the best foods to eat before and after your training sessions for optimal performance and recovery.',
    category: 'Nutrition',
    imageUrl: 'https://picsum.photos/seed/blog2/600/400',
    imageHint: 'healthy food',
  },
  {
    id: 3,
    title: 'Mindful Movement: The Benefits of Incorporating Yoga',
    excerpt: 'Explore how yoga can improve flexibility, reduce stress, and enhance your overall well-being, complementing any fitness regimen.',
    category: 'Wellness',
    imageUrl: 'https://picsum.photos/seed/blog3/600/400',
    imageHint: 'person yoga',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-16 lg:py-24 animated-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            From the <span className="text-primary">Blog</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get the latest fitness tips, nutrition advice, and wellness strategies from our expert trainers.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Card key={post.id} className={cn("flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1", `animated-fade-in-up`)} style={{animationDelay: `${index * 150}ms`}}>
              <div className="relative h-56 w-full">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={post.imageHint}
                />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="w-fit bg-primary/10 text-primary">{post.category}</Badge>
                <CardTitle className="mt-2 text-xl">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">{post.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Link href="#" className="flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
