import React from 'react';

const Blog = () => {
  const articles = [
    {
      title: "Building an AI-Powered Hospital Management System",
      excerpt: "A deep dive into integrating a chatbot with patient management, scheduling, and symptom-based recommendations using React and Python.",
      date: "May 2026",
      readTime: "8 min read",
      category: "Case Study"
    },
    {
      title: "Optimizing Retrieval-Augmented Generation (RAG) Pipelines",
      excerpt: "Techniques for improving retrieval accuracy and generation quality in enterprise LLM applications.",
      date: "March 2026",
      readTime: "6 min read",
      category: "AI & ML"
    },
    {
      title: "Mastering Multi-Agent Systems",
      excerpt: "How to orchestrate multiple AI agents to handle complex backend workflows asynchronously.",
      date: "January 2026",
      readTime: "10 min read",
      category: "Architecture"
    }
  ];

  return (
    <section id="blog" className="bg-[#f4f4f4] pt-32 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Top curved divider matching Projects background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 md:h-20" style={{ fill: '#ff2a2a' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Technical <span className="text-[#ff2a2a]">Articles</span></h2>
            <p className="text-gray-500 max-w-2xl text-lg font-medium">Thoughts, tutorials, and case studies on AI and web development.</p>
          </div>
          <a href="#" className="px-6 py-3 rounded-full bg-black text-white font-semibold hover:bg-[#ff2a2a] transition-colors shadow-lg">
            View All Posts
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 150}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#ff2a2a]">{article.category}</span>
                  <span className="text-xs font-medium text-gray-400">{article.readTime}</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[#ff2a2a] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {article.excerpt}
                </p>
              </div>
              
              <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                <span className="text-xs font-medium text-gray-400">{article.date}</span>
                <span className="text-black group-hover:text-[#ff2a2a] transition-colors flex items-center gap-1 font-bold text-sm">
                  Read
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
