import React from 'react';

const LandingC2 = () => {
  // Process steps ka data
  const steps = [
    {
      number: 1,
      title: 'Create Project',
      description: 'Share your vision, budget, and timeline',
      icon: (
        // File/Document Icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.25a.75.75 0 00-.75-.75h-2.25v-2.25a.75.75 0 00-.75-.75H12a.75.75 0 00-.75.75v.75m1.5 1.5a.75.75 0 01-.75.75h-3.75a.75.75 0 01-.75-.75v-3.75a.75.75 0 01.75-.75h3.75a.75.75 0 01.75.75v3.75zM12 21.75a9.75 9.75 0 100-19.5 9.75 9.75 0 000 19.5z" />
        </svg>
      ),
    },
    {
      number: 2,
      title: 'Get Quotes',
      description: 'Receive bids from verified contractors',
      icon: (
        // Contract/Quotes Icon (List/Clipboard)
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5v7.5m-3-7.5h6l-.75 3h-4.5l-.75-3zm6-1.5l.75 3h-7.5l.75-3h6zm-4.5 9a.75.75 0 00-.75.75v4.5a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75v-4.5a.75.75 0 00-.75-.75h-4.5z" />
        </svg>
      ),
    },
    {
      number: 3,
      title: 'Track Progress',
      description: 'Monitor milestones and approve payments',
      icon: (
        // Progress/Checkmark Icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: 4,
      title: 'Secure Delivery',
      description: 'Materials tracked from supplier to site',
      icon: (
        // Delivery/Truck Icon
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 011.5-1.5h2.25a1.5 1.5 0 011.5 1.5m-4.5 0h7.5m-7.5 0H9.75m7.5-9H10.5a2.25 2.25 0 00-2.25 2.25v4.5a2.25 2.25 0 002.25 2.25h3.75ZM18 10.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75ZM6 10.5a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75Z" />
        </svg>
      ),
    },
  ];

  return (
    // Section ka background dark blue hai, jaisa ki image mein hai
    <section className="bg-[#0F172A] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Heading and Subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-3">
            How BuildOS Works
          </h2>
          <p className="text-lg sm:text-xl text-gray-400">
            Four simple steps to bring your dream project to life
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Horizontal Line for Desktop View (Optional but visually helpful) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gray-700 mx-16"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center p-4">
              
              {/* Step Number and Icon Container */}
              <div className="relative z-10">
                {/* Step Number Circle */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#2563EB] text-white font-bold text-lg mb-8 mx-auto border-4 border-[#0F172A]">
                  {step.number}
                </div>
                
                {/* Icon Container (White box with blue border/icon) */}
                <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-white text-[#2563EB] mb-6 shadow-md border border-[#2563EB] mx-auto">
                  {step.icon}
                </div>
              </div>

              {/* Step Content */}
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingC2;