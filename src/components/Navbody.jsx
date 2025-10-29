import React from 'react';

const Navbody = () => {
  return (
    <div className="bg-gradient-to-b from-[#0F172A] to-[#1E293B] text-white min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold mb-4">Build Your Dream Project From Anywhere in the World</h1>
      <p className="text-lg mb-6 max-w-2xl mx-auto">
        Connect with verified contractors, track every milestone, and manage your construction project seamlessly—all from the comfort of your home abroad.
      </p>
      <p className="text-sm mb-6">Trusted by 500+ diaspora clients</p>
      <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium px-4 py-2 rounded-md shadow-md transition-all duration-200">
        Start Project
      </button>
    </div>
    
  );
};

export default Navbody;
