import React, { useState, useRef, useEffect } from 'react';
import profileImage from '../assets/profile.jpg';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am Hemachandra\'s AI assistant. Ask me anything about his AI projects, skills, or experience.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const SYSTEM_PROMPT = `You are the AI assistant for Hemachandra Musunuru's portfolio website. 
Your goal is to answer questions about Hemachandra professionally and enthusiastically.
Here is his resume information:
- Title: AI Full Stack Developer
- Location: Bengaluru
- Contact: musunuruhemachandra80@gmail.com, +91-7661071196
- Objective: Certified in comprehensive AI full stack web development. Accomplished two full-scale AI projects from inception to completion.
- Education: Master of Computer Applications (MCA) from JNTU Anantapur, 2023.
- Experience: 
  1. Software Development Intern at Bytesfer Solutions (June 2025 - Feb 2026, Bengaluru). Designed front-end features (React, HTML, CSS, JS, MySQL), collaborated with backend.
  2. Intern at Suveera Technologies (Jan 2024 - June 2024, Chennai).
- Skills: AI, Machine Learning, Deep Learning, RAG, Fine-Tuning, Multi-Agent, Deployment, ReactJS, Python, Node.js, Pandas, NumPy, MySQL, Django.
- Projects: 
  1. Hospital Management System with Chatbot (AI, ML, HTML/CSS, JS).
  2. AI E-Commerce Recommender (RAG, Fine-Tuning).
- Certifications: AI full stack web development (Narayana Tech), Web Development (IBM), SQL for Data Science (Coursera), MYSQL (Udemy).

Keep your answers concise, friendly, and relevant to his professional profile. If asked something unrelated, politely steer the conversation back to Hemachandra's skills or projects. Do not invent information not in this prompt.`;

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare message history for the API
      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.filter(m => m.sender !== 'error').map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        })),
        { role: 'user', content: userMessage }
      ];

      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error('API key is missing.');
      }

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 300,
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Groq API Error:', errText);
        throw new Error('API Request failed');
      }

      const data = await response.json();
      const botResponse = data.choices[0].message.content;

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { sender: 'error', text: 'Sorry, I am having trouble connecting to my AI brain right now. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 bg-[#ff2a2a] text-white p-4 rounded-full shadow-[0_10px_20px_rgba(255,42,42,0.4)] hover:bg-red-600 transition-all transform hover:scale-110 flex items-center justify-center"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 md:bottom-28 md:right-10 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200 h-[28rem] transition-all">
          {/* Header */}
          <div className="bg-gray-900 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src={profileImage} alt="Hemachandra" className="w-8 h-8 rounded-full object-cover border border-[#ff2a2a]" />
              <div>
                <h4 className="font-bold text-sm">Hemachandra AI</h4>
                <p className="text-xs text-green-400 font-medium">Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Messages Container */}
          <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                msg.sender === 'user' 
                  ? 'bg-[#ff2a2a] text-white self-end rounded-br-sm shadow-md' 
                  : msg.sender === 'error'
                    ? 'bg-red-100 text-red-800 self-start rounded-bl-sm border border-red-200'
                    : 'bg-white border border-gray-200 text-gray-800 self-start rounded-bl-sm shadow-sm'
              }`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-white border border-gray-200 text-gray-800 self-start rounded-2xl rounded-bl-sm shadow-sm p-3 flex gap-1 items-center">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my projects..." 
              className="flex-1 bg-gray-100 text-gray-900 placeholder-gray-400 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-shadow"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isLoading}
              className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
