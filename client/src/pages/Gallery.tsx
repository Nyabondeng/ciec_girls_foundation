import Layout from "@/components/Layout";
import { useState } from "react";
import { X } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    {
      title: "Scholarship Award Ceremony",
      category: "Events",
      image: "🎓",
      description: "50 girls receive scholarships for higher education",
    },
    {
      title: "Entrepreneurship Workshop",
      category: "Workshops",
      image: "💼",
      description: "Women entrepreneurs share their success stories",
    },
    {
      title: "Digital Skills Training",
      category: "Training",
      image: "💻",
      description: "Girls learn essential tech skills for the modern workforce",
    },
    {
      title: "Community Gathering",
      category: "Community",
      image: "👥",
      description: "Women leaders and mentees connect and network",
    },
    {
      title: "Leadership Summit",
      category: "Events",
      image: "👑",
      description: "Annual celebration of women's achievements",
    },
    {
      title: "Mentorship Program",
      category: "Programs",
      image: "👩‍🏫",
      description: "Experienced mentors guide the next generation",
    },
    {
      title: "Financial Literacy Workshop",
      category: "Workshops",
      image: "💰",
      description: "Women learn money management and investment strategies",
    },
    {
      title: "Community Service Day",
      category: "Community",
      image: "🤝",
      description: "Foundation members give back to the community",
    },
    {
      title: "Career Fair",
      category: "Events",
      image: "🎯",
      description: "Girls connect with employers and explore career opportunities",
    },
  ];

  const categories = ["All", "Events", "Workshops", "Training", "Programs", "Community"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Gallery</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Explore photos and videos from our events, workshops, and community gatherings.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-primary hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 bg-gradient-to-br from-purple-100 to-yellow-100 flex items-center justify-center overflow-hidden">
                  <div className="text-8xl group-hover:scale-110 transition-transform duration-300">
                    {item.image}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                </div>
                <div className="p-6">
                  <p className="text-accent font-semibold text-sm mb-2">{item.category}</p>
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="h-96 bg-gradient-to-br from-purple-100 to-yellow-100 flex items-center justify-center">
                <div className="text-9xl">{filteredItems[selectedImage]?.image}</div>
              </div>
              <div className="p-8">
                <p className="text-accent font-semibold text-sm mb-2">
                  {filteredItems[selectedImage]?.category}
                </p>
                <h2 className="text-3xl font-bold text-primary mb-4">
                  {filteredItems[selectedImage]?.title}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {filteredItems[selectedImage]?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Featured Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-100 to-yellow-100 rounded-2xl overflow-hidden shadow-lg h-80 flex items-center justify-center">
              <div className="text-8xl">🎥</div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Scholarship Recipients Share Their Stories</h3>
              <p className="text-muted-foreground mb-6">
                Watch as our scholarship recipients share how the Ciec Girls Foundation has transformed their lives and opened doors to new opportunities.
              </p>
              <button className="bg-primary hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Share Your Story</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Have a photo or video from one of our events? We would love to feature your story in our gallery.
          </p>
          <button className="bg-accent hover:bg-yellow-600 text-primary font-bold py-3 px-8 rounded-lg transition-colors text-lg">
            Submit Your Media
          </button>
        </div>
      </section>
    </Layout>
  );
}
