import Layout from "@/components/Layout";
import { Lightbulb, TrendingUp, Users, Zap } from "lucide-react";

export default function Skills() {
  const initiatives = [
    {
      title: "Entrepreneurship Bootcamp",
      description: "Intensive 12-week program for aspiring female entrepreneurs.",
      icon: "🚀",
      details: [
        "Business plan development",
        "Pitch practice and funding",
        "Mentorship from successful entrepreneurs",
        "Access to startup resources",
      ],
    },
    {
      title: "Financial Literacy",
      description: "Master personal finance, budgeting, and investment strategies.",
      icon: "💰",
      details: [
        "Money management fundamentals",
        "Savings and investment strategies",
        "Debt management",
        "Building financial independence",
      ],
    },
    {
      title: "Digital Skills Training",
      description: "Learn essential tech skills for the modern economy.",
      icon: "💻",
      details: [
        "Web development basics",
        "Data analysis and visualization",
        "Digital marketing",
        "Social media management",
      ],
    },
    {
      title: "Leadership & Management",
      description: "Develop leadership skills and business management expertise.",
      icon: "👑",
      details: [
        "Team leadership",
        "Project management",
        "Strategic planning",
        "Decision-making skills",
      ],
    },
  ];

  const successStories = [
    {
      name: "Amina Hassan",
      achievement: "Founded a successful catering business",
      quote: "The entrepreneurship bootcamp gave me the confidence and tools to turn my passion into a profitable business.",
      icon: "👩‍🍳",
    },
    {
      name: "Leah Okonkwo",
      achievement: "Launched a digital marketing agency",
      quote: "Through the digital skills training, I learned valuable techniques that helped me build my own agency.",
      icon: "👩‍💼",
    },
    {
      name: "Zara Mohamed",
      achievement: "Became a financial advisor",
      quote: "The financial literacy program opened my eyes to new career possibilities in the finance sector.",
      icon: "👩‍💼",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Honeycomb Skills</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Build economic independence through skills development and entrepreneurship initiatives.
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417777357/9N67qh8mZCmguik9sd5Wae/skills-entrepreneurship-MmUmRRvBgew8iG44gMHvTq.webp"
            alt="Skills and Entrepreneurship"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {initiatives.map((initiative, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-l-4 border-accent"
              >
                <div className="text-5xl mb-4">{initiative.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{initiative.title}</h3>
                <p className="text-muted-foreground mb-6">{initiative.description}</p>
                <ul className="space-y-2">
                  {initiative.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">200+</div>
              <p className="text-lg font-semibold text-primary mb-2">Entrepreneurs Trained</p>
              <p className="text-muted-foreground">Through our bootcamp programs</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">$5M+</div>
              <p className="text-lg font-semibold text-primary mb-2">Revenue Generated</p>
              <p className="text-muted-foreground">By women entrepreneurs</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">500+</div>
              <p className="text-lg font-semibold text-primary mb-2">Jobs Created</p>
              <p className="text-muted-foreground">In our community</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">95%</div>
              <p className="text-lg font-semibold text-primary mb-2">Success Rate</p>
              <p className="text-muted-foreground">Program completion rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-t-4 border-accent"
              >
                <div className="text-6xl mb-6 text-center">{story.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-2 text-center">{story.name}</h3>
                <p className="text-accent font-semibold text-center mb-4">{story.achievement}</p>
                <p className="text-muted-foreground italic text-center">
                  "{story.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Why Choose Our Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Practical Learning</h3>
                <p className="text-muted-foreground">
                  Hands-on training with real-world projects and case studies that prepare you for actual business scenarios.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Expert Mentorship</h3>
                <p className="text-muted-foreground">
                  Learn from successful entrepreneurs and business leaders who have walked the path before you.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Growth Support</h3>
                <p className="text-muted-foreground">
                  Ongoing support, resources, and networking opportunities to help your business grow and scale.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary">
                  <Zap className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Funding Access</h3>
                <p className="text-muted-foreground">
                  Connections to investors, grants, and microfinance options to fund your entrepreneurial dreams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Your Entrepreneurial Journey</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Join our skills development and entrepreneurship programs to build the confidence, knowledge, and network you need to succeed.
          </p>
          <button className="bg-accent hover:bg-yellow-600 text-primary font-bold py-3 px-8 rounded-lg transition-colors text-lg">
            Enroll Today
          </button>
        </div>
      </section>
    </Layout>
  );
}
