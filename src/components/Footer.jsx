import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-16 px-6 md:px-12 w-full font-mono text-xs md:text-sm tracking-widest flex flex-col justify-between min-h-[50vh] relative overflow-hidden">
      
      {/* Top curved divider matching Contact background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 md:h-20" style={{ fill: '#0a0a0a' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium relative z-20 pt-16 md:pt-20">
        <div className="flex flex-col gap-2">
          <p className="text-black font-black uppercase tracking-widest">AI Full Stack Developer</p>
          <p className="text-gray-700 leading-relaxed">React, RAG, Fine-Tuning, Multi-Agent, Deployment</p>
          <p className="text-gray-700">Problem Solving & DSA</p>
        </div>
        
        <div className="flex flex-col gap-2 md:items-center">
          <p className="text-black font-black uppercase tracking-widest">Based in Bengaluru</p>
          <a href="#work" className="text-black font-bold underline hover:text-[#ff2a2a] transition-colors underline-offset-4 decoration-2">View Work</a>
        </div>
        
        <div className="flex flex-col gap-2 md:items-end">
          <p className="text-black font-black uppercase tracking-widest">Open to Opportunities</p>
          <p className="text-gray-700">{new Date().getFullYear()}</p>
        </div>
      </div>

      {/* Middle Huge Text */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden relative z-0">
        <h2 className="text-[12vw] md:text-[10vw] leading-none font-sans font-black tracking-tighter uppercase select-none text-[#ff2a2a] w-full text-center">
          HEMACHANDRA
        </h2>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium relative z-20">
        <div className="flex flex-col gap-6">
          <a href="#contact" className="underline hover:text-[#ff2a2a] text-black transition-colors underline-offset-4 decoration-2 font-black uppercase text-sm md:text-base tracking-widest">Contact</a>
          <p className="text-gray-500 font-mono text-[10px] md:text-xs">
            &copy; {new Date().getFullYear()} Hemachandra Musunuru | Built with React
          </p>
        </div>
        
        <div className="flex flex-col gap-2 md:items-center">
          <a href="mailto:musunuruhemachandra80@gmail.com" className="text-black font-bold underline hover:text-[#ff2a2a] transition-colors underline-offset-4 decoration-2 lowercase">musunuruhemachandra80@gmail.com</a>
          <a href="tel:+917661071196" className="text-black font-bold underline hover:text-[#ff2a2a] transition-colors underline-offset-4 decoration-2">+91-7661071196</a>
        </div>
        
        <div className="flex flex-col gap-2 md:items-end">
          <a href="https://linkedin.com/in/hemachandra-musunuru" target="_blank" rel="noreferrer" className="text-black font-bold underline hover:text-[#ff2a2a] transition-colors underline-offset-4 decoration-2">LinkedIn</a>
          <a href="https://github.com/hemachandra" target="_blank" rel="noreferrer" className="text-black font-bold underline hover:text-[#ff2a2a] transition-colors underline-offset-4 decoration-2">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
