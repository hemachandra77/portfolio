import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import profileImage from '../assets/ChatGPT Image Jun 6, 2026, 08_40_53 PM.png';

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${profileImage})` }}
    >
      {/* Content Container */}
      <div className="absolute inset-0 z-20 px-6 pb-20 md:pb-[8%] md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-start items-end text-left w-full">

        {/* Left Side: Text and Buttons */}
        <div className="flex flex-col items-start text-left max-w-2xl w-full">
          {/* Main Heading */}
          <h1
            data-aos="fade-up"
            className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight"
            style={{ textShadow: '0px 4px 20px rgba(0, 0, 0, 0.9), 0px 2px 5px rgba(0, 0, 0, 0.8)' }}
          >
            Hi, I’m <br /> <span>Hemachandra Musunuru</span>
          </h1>

          {/* Subheading */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white text-lg md:text-xl font-semibold mb-8 max-w-xl"
            style={{ textShadow: '0px 2px 10px rgba(0, 0, 0, 0.9), 0px 1px 3px rgba(0, 0, 0, 0.8)' }}
          >
            AI Full Stack Developer. Dedicated to building robust and scalable web applications from inception to completion.
          </p>

          {/* Buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-row flex-wrap items-center gap-3 w-full"
          >
            {/* Primary Button */}
            <a href="#projects" className="px-6 py-3 text-sm md:text-base rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-[0_4px_15px_rgba(0,0,0,0.5)] inline-block">
              View My Work
            </a>

            {/* Secondary Button */}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-sm md:text-base rounded-full bg-black/60 border border-white/50 text-white font-bold hover:bg-black/80 transition-all duration-300 backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.5)] inline-block">
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white drop-shadow-lg"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
