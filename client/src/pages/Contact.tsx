import Layout from "@/components/Layout";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "volunteer",
    message: "",
    newsletter: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your interest! We will be in touch soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      interest: "volunteer",
      message: "",
      newsletter: false,
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join the Hive</h1>
          <p className="text-xl max-w-3xl text-purple-100">
            Get involved, volunteer, or support our mission. We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Email */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Email</h3>
              <p className="text-muted-foreground">info@ciecgirls.org</p>
              <p className="text-muted-foreground text-sm mt-2">We respond within 24 hours</p>
            </div>

            {/* Phone */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Phone</h3>
              <p className="text-muted-foreground">+1 (555) 123-4567</p>
              <p className="text-muted-foreground text-sm mt-2">Monday - Friday, 9 AM - 5 PM</p>
            </div>

            {/* Address */}
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Address</h3>
              <p className="text-muted-foreground">Ciec Manyiel Community</p>
              <p className="text-muted-foreground text-sm mt-2">Visit us in person</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-b from-background to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">Get Involved</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
              {/* Name */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Phone */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              {/* Interest */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary mb-2">
                  I am interested in *
                </label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="volunteer">Volunteering</option>
                  <option value="membership">Membership</option>
                  <option value="program">Joining a Program</option>
                  <option value="mentor">Becoming a Mentor</option>
                  <option value="donate">Making a Donation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Tell us more about your interest..."
                ></textarea>
              </div>

              {/* Newsletter */}
              <div className="mb-8 flex items-center">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  className="w-4 h-4 text-accent rounded focus:ring-2 focus:ring-accent cursor-pointer"
                />
                <label className="ml-3 text-sm text-muted-foreground cursor-pointer">
                  Subscribe to our newsletter for updates and opportunities
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-colors text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Ways to Get Involved</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-accent">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-primary mb-3">Volunteer</h3>
              <p className="text-muted-foreground mb-4">
                Join our team and make a direct impact. We need volunteers for events, mentoring, teaching, and more.
              </p>
              <button className="text-accent font-semibold hover:text-yellow-600 transition-colors">
                Learn More →
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-primary">
              <div className="text-4xl mb-4">💝</div>
              <h3 className="text-2xl font-bold text-primary mb-3">Donate</h3>
              <p className="text-muted-foreground mb-4">
                Your donation directly supports scholarships, programs, and initiatives that empower girls and women.
              </p>
              <button className="text-accent font-semibold hover:text-yellow-600 transition-colors">
                Make a Donation →
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-accent">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-primary mb-3">Become a Member</h3>
              <p className="text-muted-foreground mb-4">
                Join our community of supporters and get exclusive access to events, updates, and networking opportunities.
              </p>
              <button className="text-accent font-semibold hover:text-yellow-600 transition-colors">
                Join Now →
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-yellow-50 rounded-2xl p-8 border-l-4 border-primary">
              <div className="text-4xl mb-4">👩‍🏫</div>
              <h3 className="text-2xl font-bold text-primary mb-3">Become a Mentor</h3>
              <p className="text-muted-foreground mb-4">
                Share your expertise and experience with the next generation of leaders. We are looking for mentors in all fields.
              </p>
              <button className="text-accent font-semibold hover:text-yellow-600 transition-colors">
                Apply to Mentor →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Follow Us on Social Media</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-100">
            Stay connected with us for daily inspiration, updates, and community stories.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <a
              href="#"
              className="w-16 h-16 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors text-2xl"
              title="Facebook"
            >
              f
            </a>
            <a
              href="#"
              className="w-16 h-16 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors text-2xl"
              title="Instagram"
            >
              📷
            </a>
            <a
              href="#"
              className="w-16 h-16 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors text-2xl"
              title="WhatsApp"
            >
              💬
            </a>
            <a
              href="#"
              className="w-16 h-16 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors text-2xl"
              title="Twitter"
            >
              𝕏
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
