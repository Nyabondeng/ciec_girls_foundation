import Layout from "@/components/Layout";
import { Heart, Target, Lightbulb, Users } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Ciec Girls Foundation</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Dedicated to empowering girls and women from the Ciec Manyiel community through education, skills development, and collective growth.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-accent">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower girls and women from the Ciec Manyiel community by providing access to quality education, skills training, mentorship, and economic opportunities that enable them to lead fulfilling, independent lives and contribute meaningfully to their communities.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-primary">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                A thriving community where every girl and woman has the opportunity to realize her full potential, pursue her dreams, and contribute to the collective growth and prosperity of the Ciec Manyiel people.
              </p>
            </div>

            {/* Values */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-accent">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Values</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Unity:</strong> Strength in collective action</li>
                <li><strong>Empowerment:</strong> Building confidence and capability</li>
                <li><strong>Inclusion:</strong> Welcoming all voices</li>
                <li><strong>Excellence:</strong> Pursuing quality in all we do</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* History & Story */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8">Our Story</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                The Ciec Girls Foundation was founded on the belief that education and opportunity are the keys to transforming lives and communities. Our organization emerged from the recognition that girls and women in the Ciec Manyiel community face significant barriers to education, economic independence, and leadership opportunities.
              </p>
              <p>
                Since our inception, we have worked tirelessly to create pathways for girls and women to access quality education, develop valuable skills, and build networks of support. Through scholarships, training programs, mentorship initiatives, and community engagement, we have impacted hundreds of lives and continue to grow our reach.
              </p>
              <p>
                Today, the Ciec Girls Foundation stands as a beacon of hope and empowerment, demonstrating the transformative power of collective action and shared commitment to gender equality and community development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ciec Symbolism */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">
              The Meaning of "Ciec" - Bees
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  "Ciec" means "bees" in the Ciec Manyiel language, and this symbolism is central to our foundation's identity and mission. Bees represent far more than just insects—they embody the values and aspirations we hold dear.
                </p>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-50 to-yellow-50 p-6 rounded-xl border-l-4 border-accent">
                    <h4 className="font-bold text-primary mb-2">🐝 Unity & Collective Strength</h4>
                    <p className="text-sm text-muted-foreground">
                      Bees work together in harmony, each contributing their unique skills to the hive's success—just as we believe in the power of collective action.
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-yellow-50 p-6 rounded-xl border-l-4 border-primary">
                    <h4 className="font-bold text-primary mb-2">⚡ Hard Work & Dedication</h4>
                    <p className="text-sm text-muted-foreground">
                      Bees are tireless workers, demonstrating the value of dedication and persistence in achieving goals.
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-yellow-50 p-6 rounded-xl border-l-4 border-accent">
                    <h4 className="font-bold text-primary mb-2">🌻 Productivity & Growth</h4>
                    <p className="text-sm text-muted-foreground">
                      Bees create honey and pollinate flowers, fostering growth and abundance—symbols of the opportunities we create.
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-yellow-50 p-6 rounded-xl border-l-4 border-primary">
                    <h4 className="font-bold text-primary mb-2">👑 Leadership & Organization</h4>
                    <p className="text-sm text-muted-foreground">
                      The Queen Bee leads with purpose and vision, inspiring our focus on developing women leaders in our community.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-sm aspect-square bg-gradient-to-br from-purple-100 to-yellow-100 rounded-2xl flex items-center justify-center text-8xl">
                  🐝
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">500+</div>
              <p className="text-lg font-semibold text-primary mb-2">Girls Empowered</p>
              <p className="text-muted-foreground">Through education and skills programs</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">150+</div>
              <p className="text-lg font-semibold text-primary mb-2">Scholarships Awarded</p>
              <p className="text-muted-foreground">Supporting higher education</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">50+</div>
              <p className="text-lg font-semibold text-primary mb-2">Mentors</p>
              <p className="text-muted-foreground">Guiding the next generation</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-5xl font-bold text-accent mb-4">20+</div>
              <p className="text-lg font-semibold text-primary mb-2">Programs</p>
              <p className="text-muted-foreground">Across education and skills</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
