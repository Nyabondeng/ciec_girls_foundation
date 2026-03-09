import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Link } from "wouter";
import { ArrowRight, Sparkles, BookOpen, Briefcase, Users, Heart } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417777357/9N67qh8mZCmguik9sd5Wae/hero-organic-bees-TpKikLENmzgGjnz4iLSKur.webp"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4 text-center text-white z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Together Like Bees
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
            We empower, build, and grow. Join the Ciec Girls Foundation in creating opportunities for girls and women in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-accent hover:bg-yellow-600 text-primary font-bold text-lg px-8 cursor-pointer"
              >
                Join the Hive
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/opportunities">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/20 font-bold text-lg px-8 cursor-pointer"
              >
                Gather the Nectar
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Hives of Opportunity
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our programs designed to empower girls and women through education, skills development, and community support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Program 1 */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-t-4 border-accent">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-yellow-500 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Knowledge Nectar
              </h3>
              <p className="text-muted-foreground mb-4">
                Educational programs including scholarships, training workshops, and career resources to unlock potential.
              </p>
              <Link href="/opportunities">
                <span className="text-accent font-semibold hover:text-yellow-600 transition-colors cursor-pointer flex items-center gap-2">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>

            {/* Program 2 */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-yellow-500 rounded-full flex items-center justify-center mb-6">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Honeycomb Skills
              </h3>
              <p className="text-muted-foreground mb-4">
                Skills development and entrepreneurship initiatives to build economic independence and business acumen.
              </p>
              <Link href="/skills">
                <span className="text-accent font-semibold hover:text-yellow-600 transition-colors cursor-pointer flex items-center gap-2">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>

            {/* Program 3 */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-t-4 border-accent">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-yellow-500 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Queen Bees
              </h3>
              <p className="text-muted-foreground mb-4">
                Meet inspiring women leaders and mentors who are guiding the next generation toward success.
              </p>
              <Link href="/leaders">
                <span className="text-accent font-semibold hover:text-yellow-600 transition-colors cursor-pointer flex items-center gap-2">
                  Meet Leaders <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Latest News & Updates
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay connected with our community achievements and upcoming events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* News Item 1 */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-300 to-yellow-300 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div className="p-6">
                <p className="text-sm text-accent font-semibold mb-2">March 2026</p>
                <h3 className="text-xl font-bold text-primary mb-3">
                  Scholarship Program Launches
                </h3>
                <p className="text-muted-foreground text-sm">
                  We're excited to announce our new scholarship program supporting 50 girls in higher education.
                </p>
              </div>
            </div>

            {/* News Item 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-yellow-300 to-purple-300 flex items-center justify-center">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <div className="p-6">
                <p className="text-sm text-accent font-semibold mb-2">February 2026</p>
                <h3 className="text-xl font-bold text-primary mb-3">
                  Community Workshop Success
                </h3>
                <p className="text-muted-foreground text-sm">
                  Over 200 women attended our entrepreneurship workshop last month. See highlights and testimonials.
                </p>
              </div>
            </div>

            {/* News Item 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-300 to-yellow-300 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <div className="p-6">
                <p className="text-sm text-accent font-semibold mb-2">January 2026</p>
                <h3 className="text-xl font-bold text-primary mb-3">
                  New Mentorship Program
                </h3>
                <p className="text-muted-foreground text-sm">
                  Meet our Queen Bees mentors who are dedicated to guiding the next generation of leaders.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/news">
              <Button
                size="lg"
                className="bg-primary hover:bg-purple-700 text-white font-bold cursor-pointer"
              >
                View All News
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Join the Hive?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Whether you want to volunteer, get involved, or support our mission, there's a place for you in our community.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-accent hover:bg-yellow-600 text-primary font-bold text-lg px-8 cursor-pointer"
            >
              Get Involved Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
