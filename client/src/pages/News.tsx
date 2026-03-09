import Layout from "@/components/Layout";
import { Calendar, MapPin, Users } from "lucide-react";

export default function News() {
  const newsItems = [
    {
      date: "March 15, 2026",
      title: "Scholarship Program Launches with 50 Recipients",
      category: "Announcement",
      excerpt: "We are thrilled to announce the launch of our flagship scholarship program, supporting 50 deserving girls in their pursuit of higher education.",
      image: "🎓",
    },
    {
      date: "March 10, 2026",
      title: "Community Workshop Reaches 200+ Women",
      category: "Event",
      excerpt: "Our entrepreneurship workshop was a huge success, with over 200 women attending and learning valuable business skills.",
      image: "💼",
    },
    {
      date: "March 5, 2026",
      title: "New Mentorship Program Pairs 50 Mentees with Leaders",
      category: "Program",
      excerpt: "We have successfully matched 50 mentees with experienced women leaders who will guide them on their journey to success.",
      image: "👩‍🏫",
    },
    {
      date: "February 28, 2026",
      title: "Digital Skills Training Empowers 100 Girls",
      category: "Program",
      excerpt: "Our digital literacy program has equipped 100 girls with essential tech skills for the modern workforce.",
      image: "💻",
    },
    {
      date: "February 20, 2026",
      title: "Foundation Celebrates 5 Years of Impact",
      category: "Milestone",
      excerpt: "Five years of empowering girls and women! We reflect on our journey and the incredible impact we have made together.",
      image: "🎉",
    },
    {
      date: "February 15, 2026",
      title: "Financial Literacy Workshop Series Begins",
      category: "Event",
      excerpt: "Join us for our comprehensive financial literacy workshop series designed to help women achieve financial independence.",
      image: "💰",
    },
  ];

  const upcomingEvents = [
    {
      date: "April 5, 2026",
      time: "10:00 AM - 2:00 PM",
      title: "Spring Entrepreneurship Bootcamp",
      location: "Community Center, Main Hall",
      description: "12-week intensive program for aspiring female entrepreneurs. Limited spots available.",
      attendees: "30 participants",
    },
    {
      date: "April 12, 2026",
      time: "3:00 PM - 5:00 PM",
      title: "Leadership Development Workshop",
      location: "Virtual (Zoom)",
      description: "Learn essential leadership skills from successful women leaders in our community.",
      attendees: "100+ participants",
    },
    {
      date: "April 20, 2026",
      time: "9:00 AM - 4:00 PM",
      title: "Annual Women Empowerment Summit",
      location: "Grand Hall, Downtown",
      description: "Join us for our flagship annual event celebrating women's achievements and inspiring the next generation.",
      attendees: "500+ attendees",
    },
    {
      date: "May 3, 2026",
      time: "6:00 PM - 8:00 PM",
      title: "Networking Mixer for Women Entrepreneurs",
      location: "Business Hub, Downtown",
      description: "Connect with fellow entrepreneurs, investors, and business leaders in a casual networking environment.",
      attendees: "150+ participants",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">News & Events</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Stay updated with our latest announcements, community achievements, and upcoming events.
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12">Latest News</h2>
          <div className="space-y-8">
            {newsItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-r from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-accent hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0 text-5xl">{item.image}</div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-4 mb-3">
                      <p className="text-sm text-accent font-semibold">{item.date}</p>
                      <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.excerpt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-t-4 border-accent"
              >
                <div className="mb-6">
                  <p className="text-accent font-bold text-lg mb-2">{event.date}</p>
                  <h3 className="text-2xl font-bold text-primary mb-4">{event.title}</h3>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Users className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{event.attendees}</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{event.description}</p>

                <button className="w-full bg-primary hover:bg-purple-700 text-white font-bold py-2 rounded-lg transition-colors">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Subscribe to our newsletter to receive updates on news, events, and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-4 py-3 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="bg-accent hover:bg-yellow-600 text-primary font-bold py-3 px-8 rounded-lg transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
