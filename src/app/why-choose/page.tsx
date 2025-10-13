"use client";

import {
  Award,
  Clock,
  Shield,
  Users,
  Wrench,
  Leaf,
  CheckCircle,
  Star,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const differentiators = [
  {
    icon: Award,
    title: "20+ Years of Expertise",
    description:
      "Two decades of specialized experience in air distribution systems across industrial, commercial, and clean-room HVAC applications.",
    highlight: "Since 2000",
  },
  {
    icon: Users,
    title: "Trusted by Industry Leaders",
    description:
      "Proven track record with leading contractors and developers including Systemair, Cosmic, Manatec, and Tristar Aerodynamics.",
    highlight: "500+ Projects",
  },
  {
    icon: Shield,
    title: "Superior Material Quality",
    description:
      "High-grade aluminium and CRC sheets with mill or powder-coat finishes ensuring exceptional durability and corrosion resistance.",
    highlight: "Premium Materials",
  },
  {
    icon: CheckCircle,
    title: "ISO-Grade Internal QC",
    description:
      "Rigorous internal quality control protocols with comprehensive component testing and compliance verification.",
    highlight: "99.5% Pass Rate",
  },
  {
    icon: Award,
    title: "MSME & Udyam Certified",
    description:
      "Officially registered under Government of India's MSME and Udyam initiatives, ensuring compliance and reliability.",
    highlight: "Government Certified",
  },
  {
    icon: Wrench,
    title: "Custom Design Capability",
    description:
      "In-house engineering team capable of developing tailored solutions for unique applications and specifications.",
    highlight: "Bespoke Solutions",
  },
  {
    icon: Clock,
    title: "Timely Delivery Commitment",
    description:
      "Proven track record of on-time delivery with efficient production planning and supply chain management.",
    highlight: "On-Time Delivery",
  },
  {
    icon: Leaf,
    title: "Make in India & Sustainability",
    description:
      "Committed to local manufacturing with sustainable practices and environmental responsibility.",
    highlight: "Eco-Friendly",
  },
];

const certifications = [
  {
    title: "Udyam Registration",
    description:
      "Official registration under the Government of India's Udyam Registration portal for MSMEs",
    badge: "UDYAM-UP-06-0123456",
  },
  {
    title: "MSME Registration",
    description:
      "Registered under the Micro, Small & Medium Enterprises Development Act",
    badge: "MSME Certified",
  },
  {
    title: "Make in India",
    description:
      "Proud supporter of the Make in India initiative with local manufacturing",
    badge: "Make in India",
  },
];

const testimonials = [
  {
    company: "Systemair India Pvt Ltd",
    feedback:
      "GEE STAR has been our reliable partner for air distribution products. Their quality and timely delivery have been exceptional.",
    rating: 5,
  },
  {
    company: "Cosmic Equipments India Pvt Ltd",
    feedback:
      "The custom solutions provided by GEE STAR perfectly matched our project requirements. Highly recommended.",
    rating: 5,
  },
  {
    company: "Manatec Electronics Pvt Ltd",
    feedback:
      "Outstanding quality control and professional service. GEE STAR delivers exactly what they promise.",
    rating: 5,
  },
];

const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "500+", label: "Projects Completed" },
  { number: "99.5%", label: "Quality Pass Rate" },
  { number: "100%", label: "Client Satisfaction" },
];

export default function WhyChoose() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Why Choose <span className="text-primary">GEE STAR</span>?
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto">
                Two decades of excellence in air distribution solutions with
                unmatched quality, reliability, and customer satisfaction
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {stat.number}
                    </div>
                    <div className="text-primary-foreground/70 text-sm md:text-base">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Key Differentiators */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Key Differentiators
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                What sets GEE STAR apart in the air distribution industry
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((diff, index) => (
              <AnimatedSection
                key={index}
                animation="fadeInUp"
                delay={index * 0.1}
              >
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 h-full">
                  <div className="w-16 h-16 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mb-4">
                    <diff.icon className="w-8 h-8" />
                  </div>
                  <div className="text-sm font-semibold text-blue-600 mb-2">
                    {diff.highlight}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {diff.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{diff.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Certifications & Compliance
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Official certifications ensuring quality, compliance, and
                reliability
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <AnimatedSection
                key={index}
                animation="fadeInUp"
                delay={index * 0.1}
              >
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
                  <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{cert.description}</p>
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    {cert.badge}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Quality Control Excellence
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive quality assurance at every stage of production
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection animation="fadeInUp">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Material Inspection
                </h3>
                <p className="text-gray-600 text-sm">
                  Rigorous inspection of all raw materials before production
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeInUp" delay={0.1}>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Process Control
                </h3>
                <p className="text-gray-600 text-sm">
                  Continuous monitoring during manufacturing processes
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeInUp" delay={0.2}>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Final Testing
                </h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive testing of finished products before dispatch
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeInUp" delay={0.3}>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Compliance Check
                </h3>
                <p className="text-gray-600 text-sm">
                  Verification of industry standards and regulatory compliance
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Trusted by industry leaders across various sectors
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection
                key={index}
                animation="fadeInUp"
                delay={index * 0.1}
              >
                <div className="bg-gray-50 rounded-xl p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">
                    &quot;{testimonial.feedback}&quot;
                  </p>
                  <div className="font-semibold text-gray-900">
                    {testimonial.company}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience the GEE STAR Difference?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join hundreds of satisfied clients who trust GEE STAR for their
              air distribution needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/quote"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Your Quote Today
              </a>
              <a
                href="tel:+919818745945"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
              >
                Call +91 98187 45945
              </a>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
