'use client';

import AnimatedSection from '@/components/AnimatedSection';
import Image from 'next/image';

// Available banner images for manufacturing (placed under public/images/banners/manufacturing)
// Adjust this list as you add more files (e.g., "2.webp", "3.webp")
const manufacturingImages = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp","6.webp"];

const capabilities = [
  {
    title: "Precision Sheet Metal Fabrication",
    description: "Advanced CNC machines and laser cutting technology for precise manufacturing of air distribution components.",
    specs: ["CNC Machining", "Laser Cutting", "Sheet Metal Forming"]
  },
  {
    title: "Aluminium Processing",
    description: "Specialized equipment for aluminium extrusion, anodizing, and finishing processes.",
    specs: ["Extrusion Lines", "Anodizing Plant", "Surface Treatment"]
  },
  {
    title: "Quality Control Laboratory",
    description: "In-house testing facility with advanced measurement and testing equipment.",
    specs: ["Dimensional Testing", "Material Analysis", "Performance Testing"]
  },
  {
    title: "Assembly & Packaging",
    description: "Automated assembly lines with comprehensive quality checks and secure packaging systems.",
    specs: ["Automated Assembly", "Quality Inspection", "Custom Packaging"]
  },
  {
    title: "Research & Development",
    description: "Dedicated R&D facility for product development and testing of new air distribution technologies.",
    specs: ["Product Design", "Prototype Development", "Performance Testing"]
  },
  {
    title: "Quality Assurance",
    description: "Comprehensive quality management system ensuring consistent product quality and reliability.",
    specs: ["Inline Testing", "Quality Protocols", "Final Inspection"]
  }
];

export default function Manufacturing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="bg-[#F7F2E6] h-[100vh] pt-48 rounded-3xl my-2 mx-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-semibold mb-6">
                Our <span className="text-primary">Manufacturing</span> Infrastructure
              </h1>
              <p className="text-xl text-gray-900 mb-8 max-w-3xl mx-auto">
                State-of-the-art manufacturing facility in Noida with advanced machinery and quality control systems
              </p>
            
           
            </div>
             <Image
              src="/images/banners/manufacturing.webp"
              alt="Manufacturing Banner"
              width={1200}
              height={100}
              className="w-[35vw] h-full ml-[20vw]"
            />
          </div>
          
        </section>
      </AnimatedSection>

      {/* Manufacturing Capabilities */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-4">
                Advanced Manufacturing Capabilities
              </h2>
              <p className="text-base text-gray-900 max-w-3xl mx-auto">
                Our modern manufacturing floor is equipped with precision machinery and advanced technology
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1  gap-8">
            {capabilities.map((capability, index) => (
              <AnimatedSection key={index} animation="fadeInUp" delay={index * 0.1}>
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8">
                  <div className="flex items-center flex-row  gap-20">
                  <Image
                    src={`/images/banners/manufacturing/${manufacturingImages[index % manufacturingImages.length]}`}
                    alt={capability.title}
                    width={1200}
                    height={100}
                    className="lg:w-[40%] w-full rounded-3xl"
                  />
                    <div className="flex-1 ">
                      <h3 className="text-5xl leading-16 font-semibold text-gray-900 mb-4">
                        {capability.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}