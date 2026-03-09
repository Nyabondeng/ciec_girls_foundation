import Layout from "@/components/Layout";
import { BookOpen, Award, Briefcase, Download } from "lucide-react";

export default function Opportunities() {
  const programs = [
    {
      title: "Scholarship Program",
      description: "Full and partial scholarships for deserving girls pursuing higher education.",
      icon: "🎓",
      details: [
        "Tuition coverage up to 100%",
        "Living allowance support",
        "Mentorship and career guidance",
        "Internship opportunities",
      ],
    },
    {
      title: "Skills Training Workshops",
      description: "Intensive workshops in various professional and technical skills.",
      icon: "🛠️",
      details: [
        "Digital literacy and coding",
        "Professional communication",
        "Leadership development",
        "Project management",
      ],
    },
    {
      title: "Career Readiness Program",
      description: "Comprehensive preparation for entering the job market with confidence.",
      icon: "💼",
      details: [
        "Resume and CV writing",
        "Interview preparation",
        "Job search strategies",
        "Professional networking",
      ],
    },
    {
      title: "Mentorship & Coaching",
      description: "One-on-one guidance from experienced professionals in your field of interest.",
      icon: "👩‍🏫",
      details: [
        "Personalized career planning",
        "Professional development",
        "Confidence building",
        "Network expansion",
      ],
    },
  ];

  const resources = [
    { title: "Career Guide 2026", type: "PDF", size: "2.4 MB" },
    { title: "Scholarship Application Handbook", type: "PDF", size: "1.8 MB" },
    { title: "Interview Tips & Tricks", type: "PDF", size: "1.2 MB" },
    { title: "Professional Skills Checklist", type: "PDF", size: "0.9 MB" },
    { title: "Financial Literacy Guide", type: "PDF", size: "2.1 MB" },
    { title: "Networking Strategies", type: "PDF", size: "1.5 MB" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Knowledge Nectar</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Education and opportunities designed to unlock your potential and build a brighter future.
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417777357/9N67qh8mZCmguik9sd5Wae/education-opportunities-section-RfmuokY2ZRhajStP4HC9jT.webp"
            alt="Education and Opportunities"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {programs.map((program, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 border-l-4 border-accent"
              >
                <div className="text-5xl mb-4">{program.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{program.title}</h3>
                <p className="text-muted-foreground mb-6">{program.description}</p>
                <ul className="space-y-2">
                  {program.details.map((detail, i) => (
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

      {/* Downloadable Resources */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Downloadable Resources</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mb-12">
            Access our comprehensive guides and materials to support your educational and career journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-xl p-6 border border-border hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Download className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{resource.title}</h3>
                      <p className="text-xs text-muted-foreground">{resource.size}</p>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-primary hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors text-sm">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">How to Apply</h2>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-primary font-bold text-lg">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Review Requirements</h3>
                  <p className="text-muted-foreground">
                    Check the eligibility criteria and requirements for the program you are interested in. Each program has specific guidelines and deadlines.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-lg">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Prepare Your Application</h3>
                  <p className="text-muted-foreground">
                    Gather all required documents including transcripts, essays, references, and any other materials specified in the application guidelines.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-primary font-bold text-lg">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Submit Your Application</h3>
                  <p className="text-muted-foreground">
                    Submit your completed application through our online portal before the deadline. You will receive a confirmation email upon submission.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-lg">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Interview & Selection</h3>
                  <p className="text-muted-foreground">
                    Shortlisted candidates will be invited for an interview. We will notify you of the results within two weeks of the interview.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-primary font-bold text-lg">
                    5
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Begin Your Journey</h3>
                  <p className="text-muted-foreground">
                    Once accepted, you will receive details about program start dates, orientation, and next steps. Welcome to the Ciec Girls Foundation family!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Future?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Apply now and take the first step toward unlocking your potential with our comprehensive education and opportunity programs.
          </p>
          <button className="bg-accent hover:bg-yellow-600 text-primary font-bold py-3 px-8 rounded-lg transition-colors text-lg">
            Apply Now
          </button>
        </div>
      </section>
    </Layout>
  );
}
