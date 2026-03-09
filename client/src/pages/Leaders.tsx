import Layout from "@/components/Layout";
import { Award } from "lucide-react";

export default function Leaders() {
  const leaders = [
    {
      name: "Amara Okonkwo",
      role: "Founder & Executive Director",
      bio: "Amara is a passionate advocate for women's education with over 15 years of experience in community development. She founded Ciec Girls Foundation to create lasting change in her community.",
      achievements: [
        "Led 50+ educational initiatives",
        "Mentored 200+ young women",
        "Secured $500K in scholarships",
      ],
      image: "👩‍💼",
    },
    {
      name: "Zainab Hassan",
      role: "Head of Education Programs",
      bio: "Zainab brings expertise in curriculum development and educational policy. She ensures all our programs meet the highest standards of quality and impact.",
      achievements: [
        "Designed 15 training programs",
        "Trained 300+ educators",
        "Improved literacy rates by 40%",
      ],
      image: "👩‍🏫",
    },
    {
      name: "Fatima Al-Mansouri",
      role: "Skills & Entrepreneurship Lead",
      bio: "Fatima is an accomplished entrepreneur who has built multiple successful businesses. She leads our economic empowerment initiatives and mentors aspiring female entrepreneurs.",
      achievements: [
        "Launched 25 women-owned businesses",
        "Generated $1M in revenue for participants",
        "Created 100+ jobs",
      ],
      image: "👩‍💼",
    },
    {
      name: "Dr. Nia Williams",
      role: "Mentorship Coordinator",
      bio: "Dr. Williams holds a PhD in Education and is committed to developing the next generation of leaders. She oversees our mentorship program connecting girls with successful women.",
      achievements: [
        "Coordinated 50+ mentorship pairs",
        "Organized 100+ mentoring sessions",
        "90% mentee success rate",
      ],
      image: "👩‍🎓",
    },
    {
      name: "Aisha Mohamed",
      role: "Community Outreach Manager",
      bio: "Aisha is deeply rooted in the community and works tirelessly to ensure our programs reach those who need them most. Her grassroots approach has expanded our reach significantly.",
      achievements: [
        "Reached 1000+ community members",
        "Organized 30+ community events",
        "Built partnerships with 15+ organizations",
      ],
      image: "👩‍💼",
    },
    {
      name: "Priya Sharma",
      role: "Digital Skills Trainer",
      bio: "Priya specializes in technology education and digital literacy. She equips girls with essential tech skills for the modern workforce.",
      achievements: [
        "Trained 200+ girls in digital skills",
        "Secured tech internships for 50+ students",
        "Developed 5 online courses",
      ],
      image: "👩‍💻",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Queen Bees</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Meet the inspiring women leaders driving change and empowering the next generation.
          </p>
        </div>
      </section>

      {/* Leaders Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {leaders.map((leader, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border-t-4 border-accent"
              >
                <div className="h-40 bg-gradient-to-br from-primary to-purple-800 flex items-center justify-center text-7xl">
                  {leader.image}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-1">{leader.name}</h3>
                  <p className="text-accent font-semibold mb-4">{leader.role}</p>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {leader.bio}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-primary flex items-center gap-2">
                      <Award className="w-4 h-4 text-accent" />
                      Achievements:
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {leader.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-accent mt-1">✓</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Bees - Mentorship Spotlight */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Guiding Bees</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-center mb-12">
            Our mentorship program connects aspiring girls and women with experienced leaders who provide guidance, support, and inspiration on their journey to success.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-accent">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <h3 className="text-2xl font-bold text-primary">Mentorship Matching</h3>
              </div>
              <p className="text-muted-foreground">
                We carefully match mentees with mentors based on interests, goals, and career aspirations to ensure meaningful connections and valuable guidance.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-primary">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <h3 className="text-2xl font-bold text-primary">Regular Sessions</h3>
              </div>
              <p className="text-muted-foreground">
                Mentors and mentees meet regularly to discuss challenges, celebrate wins, and work toward personal and professional goals.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-accent">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <h3 className="text-2xl font-bold text-primary">Skill Development</h3>
              </div>
              <p className="text-muted-foreground">
                Through mentorship, participants develop leadership skills, professional networks, and confidence to pursue their dreams.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-primary">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <h3 className="text-2xl font-bold text-primary">Community Support</h3>
              </div>
              <p className="text-muted-foreground">
                Our mentorship community provides ongoing support, resources, and networking opportunities to ensure long-term success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Mentor CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Become a Guiding Bee</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            If you are an accomplished woman ready to share your knowledge and inspire the next generation, we would love to have you as a mentor.
          </p>
          <button className="bg-accent hover:bg-yellow-600 text-primary font-bold py-3 px-8 rounded-lg transition-colors text-lg">
            Apply to Mentor
          </button>
        </div>
      </section>
    </Layout>
  );
}
