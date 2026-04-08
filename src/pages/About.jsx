import React from 'react';
import { FaRocket, FaUsers, FaGlobe, FaAward, FaBoxOpen } from 'react-icons/fa';

const About = () => {
  const stats = [
    { id: 1, name: 'Active Users', value: '10K+', icon: FaUsers },
    { id: 2, name: 'Countries Reached', value: '25+', icon: FaGlobe },
    { id: 3, name: 'Products Managed', value: '1M+', icon: FaBoxOpen },
    { id: 4, name: 'Industry Awards', value: '15', icon: FaAward },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-6">
          About ProductManager
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600">
          We're on a mission to simplify inventory and product lifecycle management for businesses of all sizes through elegant, intuitive software.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center">
            <FaRocket className="text-blue-500 mr-3" />
            Our Story
          </h2>
          <p className="text-lg text-slate-600 mb-4 leading-relaxed">
            Founded in 2024, ProductManager started with a simple idea: that managing products shouldn't require complex, clunky legacy systems. We built our platform from the ground up to be lightning-fast, visually stunning, and incredibly powerful.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Today, ProductManager helps thousands of teams across the globe track their inventory, organize their catalogs, and scale their operations seamlessly. We believe in the power of beautiful design combined with robust engineering.
          </p>
        </div>
        <div className="relative">
          {/* Decorative background blob */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-cyan-100 rounded-[3rem] transform rotate-3 blur-2xl opacity-60"></div>
          
          <div className="relative bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-blue-50">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50/50 p-6 rounded-2xl text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">99.9%</div>
                <div className="text-sm font-medium text-slate-500">Uptime</div>
              </div>
              <div className="bg-cyan-50/50 p-6 rounded-2xl text-center mt-6">
                <div className="text-4xl font-black text-cyan-600 mb-2">24/7</div>
                <div className="text-sm font-medium text-slate-500">Support</div>
              </div>
              <div className="bg-indigo-50/50 p-6 rounded-2xl text-center -mt-6">
                <div className="text-4xl font-black text-indigo-600 mb-2">50+</div>
                <div className="text-sm font-medium text-slate-500">Integrations</div>
              </div>
              <div className="bg-sky-50/50 p-6 rounded-2xl text-center">
                <div className="text-4xl font-black text-sky-600 mb-2">10k</div>
                <div className="text-sm font-medium text-slate-500">Customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] py-16 px-8 shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/20 blur-[100px] rounded-full"></div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { id: 1, name: 'Active Users', value: '10K+', icon: FaUsers },
            { id: 2, name: 'Countries Reached', value: '25+', icon: FaGlobe },
            { id: 3, name: 'Products Managed', value: '1M+', icon: FaRocket },
            { id: 4, name: 'Industry Awards', value: '15', icon: FaAward },
          ].map((stat) => (
            <div key={stat.id} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 text-blue-400 mb-4 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="text-2xl" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 font-medium">{stat.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
