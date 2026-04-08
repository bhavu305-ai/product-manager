import React, { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-6">
          Get in Touch
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600">
          Have questions about our platform? Need support? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(8,_112,_184,_0.05)] border border-slate-100 flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-300">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
              <FaMapMarkerAlt className="text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Our Office</h3>
              <p className="text-slate-500 leading-relaxed">
                TOPS Technologies <br />
                Ahmedabad, Gujarat<br />
                India
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(8,_112,_184,_0.05)] border border-slate-100 flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-300">
            <div className="p-4 bg-cyan-50 text-cyan-600 rounded-2xl">
              <FaEnvelope className="text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Email Us</h3>
              <p className="text-slate-500 leading-relaxed">
                hello@productmanager.com<br />
                support@productmanager.com
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(8,_112,_184,_0.05)] border border-slate-100 flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-300">
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
              <FaPhoneAlt className="text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Call Us</h3>
              <p className="text-slate-500 leading-relaxed">
                +91 8200299806<br />
                Mon-Fri, 9am - 5pm EST
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(8,_112,_184,_0.05)] border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                  placeholder="How can we help you?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us everything..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center"
              >
                {status === 'sending' ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center text-green-300">Message Sent Successfully!</span>
                ) : (
                  <span className="flex items-center">
                    <FaPaperPlane className="mr-2" /> Send Message
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
