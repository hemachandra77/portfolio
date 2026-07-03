import React from 'react';
import Tilt from 'react-parallax-tilt';

const Projects = () => {
  const projects = [
    {
      title: "Hospital Management System with Chatbot",
      description: "An AI-powered hospital management platform facilitating patient management, doctor scheduling, prescription management, and symptom-based doctor recommendations.",
      tags: ["AI", "Machine Learning", "Python", "Django", "React"],
      featured: true
    },
    {
      title: "AI E-Commerce Recommender",
      description: "A recommendation engine built with Fine-Tuning and RAG to offer personalized product suggestions based on user behavior and vector embeddings.",
      tags: ["RAG", "Fine-Tuning", "Node.js", "MongoDB"]
    }
  ];

  return (
    <section id="projects" className="bg-[#ff2a2a] pt-32 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans text-white">
      {/* Top curved divider matching Services background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 md:h-20" style={{ fill: '#ffffff' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Featured <span className="text-black">AI Projects</span></h2>
          <p className="text-white/80 max-w-2xl text-lg font-medium">A selection of my recent full-stack and AI-driven solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={5}
              tiltMaxAngleY={5}
              perspective={1000}
              transitionSpeed={1500}
              scale={1.02}
              gyroscope={true}
              className={`${project.featured ? 'md:col-span-2' : ''} h-full`}
            >
              <div 
                data-aos="fade-up" 
                data-aos-delay={index * 150}
                className={`group relative rounded-3xl overflow-hidden bg-white border border-transparent hover:border-black transition-all duration-500 h-full shadow-2xl`}
              >
                {/* Project Card Inner */}
                <div className="p-8 md:p-12 flex flex-col justify-between h-full relative z-10">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 text-black group-hover:text-[#ff2a2a] transition-colors">{project.title}</h3>
                    <p className="text-gray-600 mb-8 max-w-2xl leading-relaxed text-sm md:text-base font-medium">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="px-3 py-1 bg-black text-white text-xs font-bold tracking-wider rounded-full shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/0 via-black/0 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
