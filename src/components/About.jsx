import React from 'react';
import profileImage from '../assets/profile.jpg';
import reactImage from '../assets/about/react.png';
import nodeImage from '../assets/about/node.png';
import mongoImage from '../assets/about/mongodb.png';

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-32 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Top curved divider matching Hero background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 md:h-20" style={{ fill: '#000' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start relative z-20">
        
        {/* Left Side: ID Badge */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-20 left-1/2 w-3 h-24 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={profileImage} 
                  alt="Hemachandra Musunuru" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Objective</h2>
          <p className="text-lg font-bold mb-8 leading-relaxed max-w-3xl text-red-50">
            Certified in comprehensive AI full stack web development. Accomplished two full-scale AI projects from inception to completion. Dedicated to perpetually advancing my knowledge, skills, and experience by embracing challenging work environments, and utilizing them to foster personal and organizational development.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-red-50">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-black text-black mb-2">Education</h3>
              <p className="font-semibold">Master of Computer Applications (MCA)</p>
              <p className="text-sm">JNTU Anantapur, 2023</p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-black text-black mb-2">Skills</h3>
              <ul className="list-disc list-inside text-sm font-semibold space-y-1">
                <li>ReactJS, HTML, CSS, JavaScript, MySQL</li>
                <li>AI, Machine Learning, Deep Learning, RAG</li>
                <li>Fine-Tuning, Multi-Agent, Deployment</li>
                <li>Python, Node.js, Pandas, NumPy</li>
              </ul>
            </div>

            {/* Experience */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-black text-black mb-2">Experience</h3>
              
              <div className="mb-6">
                <p className="font-semibold text-lg text-black">Software Development Intern - Bytesfer Solutions</p>
                <p className="text-sm">June 2025 - February 2026 | Bengaluru</p>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>Designed and implemented front-end features using ReactJS, HTML, CSS, JS, and MySQL.</li>
                  <li>Collaborated effectively with back-end team for seamless integration.</li>
                  <li>Applied analytical thinking to address development challenges.</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-lg text-black">Intern - Suveera Technologies</p>
                <p className="text-sm">January 2024 - June 2024 | Chennai</p>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>Actively participated in design, development, and maintenance of websites.</li>
                  <li>Engaged in collaborative projects with experienced developers.</li>
                </ul>
              </div>
            </div>

            {/* Project */}
            <div>
              <h3 className="text-2xl font-black text-black mb-2">Key Project</h3>
              <p className="font-semibold">Hospital Management System with Chatbot</p>
              <p className="text-sm text-black font-bold mt-1">AI, ML, HTML/CSS and JS.</p>
              <p className="text-sm mt-2">Facilitating patient management, doctor scheduling, and symptom-based recommendations.</p>
            </div>
            
            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-black text-black mb-2">Certifications</h3>
              <ul className="list-disc list-inside text-sm font-semibold space-y-1">
                <li>AI full stack web development - Narayana Tech</li>
                <li>Web Development Course - IBM</li>
                <li>SQL for Data Science - Coursera</li>
                <li>MYSQL Course - Udemy</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default About;
